<?php

/**
 * One-time repair that gives existing sites the keys that new installations
 * now get from the table definitions themselves.
 *
 * Two keys were missing. Tables created before this repair declared their `id`
 * column with a plain uniqueness index rather than a PRIMARY KEY (issue
 * #6446), and none of them indexed `parent_id`, the column every "give me this
 * form's data" lookup searches by (issue #6371). Without that index the
 * database answers each lookup by reading every row for every form on the
 * site, so submitting one form gets slower as unrelated forms are added.
 *
 * Changing the definitions only helps new installations: the migrations run
 * their CREATE statements through dbDelta() with `IF NOT EXISTS`, which dbDelta
 * cannot parse, so it never compares or alters a table that already exists.
 *
 * This class closes that gap quietly. It repairs at most one table per admin
 * request, because adding a key rebuilds the table and a site with large meta
 * tables must never have ten rebuilds stacked into one page load. It never runs
 * on the front end or during a form submission, never reports anything to the
 * site owner, and tolerates a table the database refuses to alter by recording
 * it and moving on.
 *
 * @package NinjaForms
 * @subpackage Database
 */

namespace NinjaForms\Includes\Database;

class PrimaryKeyRepair
{
    /**
     * Option holding the repair's progress. Absent until the first run.
     */
    public const STATE_OPTION = 'ninja_forms_primary_key_repair';

    /**
     * Every core table defined with an auto-incrementing `id`. `nf3_upgrades`
     * is absent on purpose: it has always declared a correct primary key.
     */
    public const TABLES = [
        'nf3_forms',
        'nf3_form_meta',
        'nf3_fields',
        'nf3_field_meta',
        'nf3_actions',
        'nf3_action_meta',
        'nf3_objects',
        'nf3_object_meta',
        'nf3_relationships',
        'nf3_chunks',
    ];

    /**
     * Progress format. Raised when the repair learns to fix something new, so
     * a site that finished an earlier version is re-examined once rather than
     * reporting itself complete forever.
     */
    private const STATE_VERSION = 2;

    /**
     * The column each table is looked up by, and therefore must index. Tables
     * absent from this list are never read by a parent id: `nf3_forms` and
     * `nf3_objects` are themselves the parent, and `nf3_chunks` is addressed by
     * name.
     */
    public const LOOKUP_INDEXES = [
        'nf3_form_meta'     => ['parent_id'],
        'nf3_fields'        => ['parent_id'],
        'nf3_field_meta'    => ['parent_id'],
        'nf3_actions'       => ['parent_id'],
        'nf3_action_meta'   => ['parent_id'],
        'nf3_object_meta'   => ['parent_id'],
        'nf3_relationships' => ['parent_id', 'child_id'],
    ];

    /**
     * @var \wpdb
     */
    private $db;

    /**
     * @var string Table prefix this instance repairs.
     */
    private $prefix;

    /**
     * @var string Option name holding this instance's progress.
     */
    private $stateOption;

    /**
     * @var array|null Progress, loaded on first use.
     */
    private $state = null;

    /**
     * @param string $prefix      Table prefix to repair. Defaults to this site's prefix.
     * @param string $stateOption Option to record progress in. Defaults to STATE_OPTION.
     */
    public function __construct(string $prefix = '', string $stateOption = '')
    {
        global $wpdb;

        $this->db = $wpdb;
        $this->prefix = '' !== $prefix ? $prefix : $wpdb->prefix;
        $this->stateOption = '' !== $stateOption ? $stateOption : self::STATE_OPTION;
    }

    /**
     * Repair one table if any still needs it. Registered on admin_init.
     *
     * Deliberately silent: there is nothing here for a site owner to decide,
     * and nothing worth interrupting them for.
     */
    public static function maybeRepair(): void
    {
        if (! is_admin()) {
            return;
        }

        // A form submission arrives through admin-ajax, which also fires
        // admin_init. Rebuilding a table there would make a visitor wait.
        if (wp_doing_ajax() || wp_doing_cron() || (defined('REST_REQUEST') && REST_REQUEST)) {
            return;
        }

        if (! current_user_can('manage_options')) {
            return;
        }

        $repair = new self();

        if ($repair->isComplete()) {
            return;
        }

        $repair->repairNextTable();
    }

    /**
     * Whether there is nothing left to repair on this site.
     */
    public function isComplete(): bool
    {
        $state = $this->state();

        return (bool) $state['complete'];
    }

    /**
     * Full names of the tables still waiting to be repaired.
     *
     * @return string[]
     */
    public function pendingTables(): array
    {
        $state = $this->state();

        return array_values($state['pending']);
    }

    /**
     * Full names of the tables the database refused to repair.
     *
     * @return string[]
     */
    public function skippedTables(): array
    {
        $state = $this->state();

        return array_values($state['skipped']);
    }

    /**
     * Repair at most one table.
     *
     * @return string The table repaired, or an empty string when nothing was.
     */
    public function repairNextTable(): string
    {
        $state = $this->state();

        if ($state['complete'] || empty($state['pending'])) {
            return '';
        }

        $table = (string) array_shift($state['pending']);

        $this->addPrimaryKey($table);
        $this->addLookupIndexes($table);

        // A table counts as repaired only when nothing it needed is still
        // missing, whichever of the two keys the database refused.
        $repaired = ! $this->needsRepair($table);

        if (! $repaired) {
            $state['skipped'][] = $table;
        }

        $state['complete'] = empty($state['pending']);
        $this->saveState($state);

        return $repaired ? $table : '';
    }

    /**
     * Give one table its primary key and drop the index it replaces.
     *
     * @param string $table Full table name.
     * @return bool Whether the table now has `id` as its primary key.
     */
    private function addPrimaryKey(string $table): bool
    {
        if (! $this->tableExists($table)) {
            return false;
        }

        if ($this->hasPrimaryKeyOnId($table)) {
            return true;
        }

        $suppressed = $this->db->suppress_errors(true);

        // Order matters. The uniqueness index is the only key on the
        // auto-incrementing column, so dropping it first is refused outright.
        $this->db->query('ALTER TABLE `' . $table . '` ADD PRIMARY KEY (`id`)');
        $this->db->last_error = '';

        $added = $this->hasPrimaryKeyOnId($table);

        if ($added && $this->hasIndexNamed($table, 'id')) {
            $this->db->query('ALTER TABLE `' . $table . '` DROP INDEX `id`');
            $this->db->last_error = '';
        }

        $this->db->suppress_errors($suppressed);

        return $added;
    }

    /**
     * Give one table the indexes it is looked up by.
     *
     * A column the table does not have is nothing to index: older sites and the
     * tables that have no parent are both left alone rather than erroring.
     *
     * @param string $table Full table name.
     */
    private function addLookupIndexes(string $table): void
    {
        if (! $this->tableExists($table)) {
            return;
        }

        $suppressed = $this->db->suppress_errors(true);

        foreach ($this->lookupColumns($table) as $column) {
            if ($this->hasIndexLedBy($table, $column)) {
                continue;
            }

            $this->db->query(
                'ALTER TABLE `' . $table . '` ADD INDEX `' . $column . '` (`' . $column . '`)'
            );
            $this->db->last_error = '';
        }

        $this->db->suppress_errors($suppressed);
    }

    /**
     * Whether a table is still missing either kind of key.
     *
     * @param string $table Full table name.
     */
    private function needsRepair(string $table): bool
    {
        if (! $this->tableExists($table)) {
            return false;
        }

        if (! $this->hasPrimaryKeyOnId($table)) {
            return true;
        }

        foreach ($this->lookupColumns($table) as $column) {
            if (! $this->hasIndexLedBy($table, $column)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Columns this table must index, limited to the ones it actually has.
     *
     * @param string $table Full table name.
     * @return string[]
     */
    private function lookupColumns(string $table): array
    {
        $suffix = substr($table, strlen($this->prefix));
        $wanted = isset(self::LOOKUP_INDEXES[$suffix]) ? self::LOOKUP_INDEXES[$suffix] : [];
        $present = [];

        foreach ($wanted as $column) {
            if ($this->columnExists($table, $column)) {
                $present[] = $column;
            }
        }

        return $present;
    }

    /**
     * Progress so far, built from the live schema on first use.
     *
     * @return array
     */
    private function state(): array
    {
        if (is_array($this->state)) {
            return $this->state;
        }

        $stored = get_option($this->stateOption, false);

        $storedVersion = (is_array($stored) && isset($stored['version'])) ? (int) $stored['version'] : 1;

        if (
            is_array($stored)
            && isset($stored['pending'], $stored['skipped'], $stored['complete'])
            && $storedVersion >= self::STATE_VERSION
        ) {
            $this->state = [
                'version' => $storedVersion,
                'pending' => array_values((array) $stored['pending']),
                'skipped' => array_values((array) $stored['skipped']),
                'complete' => (bool) $stored['complete'],
            ];

            return $this->state;
        }

        $pending = [];

        foreach (self::TABLES as $table) {
            $full = $this->prefix . $table;

            if (! $this->tableExists($full)) {
                continue;
            }

            if (! $this->needsRepair($full)) {
                continue;
            }

            $pending[] = $full;
        }

        $state = [
            'version' => self::STATE_VERSION,
            'pending' => $pending,
            'skipped' => [],
            'complete' => empty($pending),
        ];

        $this->saveState($state);

        return $this->state;
    }

    /**
     * @param array $state Progress to persist.
     */
    private function saveState(array $state): void
    {
        $this->state = $state;

        // autoload off: this is read once per admin request at most, and only
        // until the repair is finished.
        update_option($this->stateOption, $state, false);
    }

    private function tableExists(string $table): bool
    {
        return (bool) $this->db->get_var($this->db->prepare('SHOW TABLES LIKE %s', $table));
    }

    private function columnExists(string $table, string $column): bool
    {
        return (bool) $this->db->get_var(
            $this->db->prepare(
                'SELECT 1 FROM information_schema.COLUMNS
                 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = %s AND COLUMN_NAME = %s
                 LIMIT 1',
                $table,
                $column
            )
        );
    }

    /** Whether an index exists whose first column is $column. */
    private function hasIndexLedBy(string $table, string $column): bool
    {
        return (bool) $this->db->get_var(
            $this->db->prepare(
                'SELECT 1 FROM information_schema.STATISTICS
                 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = %s
                 AND COLUMN_NAME = %s AND SEQ_IN_INDEX = 1
                 LIMIT 1',
                $table,
                $column
            )
        );
    }

    private function hasPrimaryKeyOnId(string $table): bool
    {
        $columns = $this->db->get_col(
            $this->db->prepare(
                'SELECT COLUMN_NAME FROM information_schema.STATISTICS
                 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = %s AND INDEX_NAME = %s
                 ORDER BY SEQ_IN_INDEX',
                $table,
                'PRIMARY'
            )
        );

        return ['id'] === array_map('strval', (array) $columns);
    }

    private function hasIndexNamed(string $table, string $index): bool
    {
        return (bool) $this->db->get_var(
            $this->db->prepare(
                'SELECT 1 FROM information_schema.STATISTICS
                 WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = %s AND INDEX_NAME = %s
                 LIMIT 1',
                $table,
                $index
            )
        );
    }
}
