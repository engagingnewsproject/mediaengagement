<?php if ( ! defined( 'ABSPATH' ) ) exit;

class NF_Database_Migrations_Forms extends NF_Abstracts_Migration
{

    /**
     * Constructor method for the NF_Database_Migrations_Actions class.
     * 
     * @since 3.0.0
     */
    public function __construct()
    {
        parent::__construct(
            'nf3_forms',
            'nf_migration_create_table_forms'
        );
    }


    /**
     * Function to run our initial migration.
     * 
     * @since 3.0.0
     * 
     * @updated 3.4.0
     */
    public function run()
    {
        $query = "CREATE TABLE IF NOT EXISTS {$this->table_name()} (
            `id` int NOT NULL AUTO_INCREMENT,
            `title` longtext,
            `key` longtext,
            `created_at` TIMESTAMP NULL DEFAULT NULL,
            `updated_at` DATETIME,
            `views` int(11),
            `subs` int(11),
            `form_title` longtext,
            `default_label_pos` varchar(15),
            `show_title` bit,
            `clear_complete` bit,
            `hide_complete` bit,
            `logged_in` bit,
            `seq_num` int,
            PRIMARY KEY  (`id`)
        ) {$this->charset_collate( true )};";

        dbDelta( $query );
    }

    /**
     * Remove legacy implicit auto-update behavior without changing stored dates.
     *
     * @return bool|WP_Error True on success, otherwise a retryable database error.
     */
    public function fix_form_created_at_timestamp()
    {
        global $wpdb;

        $table = $this->table_name();
        $column = $wpdb->get_row("SHOW COLUMNS FROM `{$table}` WHERE Field = 'created_at'", ARRAY_A);
        if ( ! $column ) {
            return new WP_Error('nf_created_at_schema', __('Could not inspect the form creation-date column.', 'ninja-forms'), $wpdb->last_error);
        }
        if ( false === stripos($column['Extra'], 'on update') ) {
            return true;
        }

        // Old installs may contain zero dates that a newer strict SQL mode rejects
        // during ALTER. Relax only the zero-date rules for this connection, then
        // restore them, including when ALTER fails. No stored date is rewritten.
        $sql_mode = $wpdb->get_var('SELECT @@SESSION.sql_mode');
        if ( null === $sql_mode ) {
            return new WP_Error('nf_created_at_sql_mode', __('Could not read the database date settings.', 'ninja-forms'), $wpdb->last_error);
        }
        $migration_mode = implode(',', array_diff(explode(',', $sql_mode), array('NO_ZERO_DATE', 'NO_ZERO_IN_DATE')));
        $changed_mode = $migration_mode !== $sql_mode;
        if ( $changed_mode && false === $wpdb->query($wpdb->prepare('SET SESSION sql_mode = %s', $migration_mode)) ) {
            return new WP_Error('nf_created_at_sql_mode', __('Could not prepare the database date settings.', 'ninja-forms'), $wpdb->last_error);
        }

        $restored = true;
        $restore_error = '';
        try {
            $result = $wpdb->query("ALTER TABLE `{$table}` MODIFY `created_at` TIMESTAMP NULL DEFAULT NULL");
            $error = $wpdb->last_error;
        } finally {
            if ( $changed_mode ) {
                $restored = $wpdb->query($wpdb->prepare('SET SESSION sql_mode = %s', $sql_mode));
                $restore_error = $wpdb->last_error;
            }
        }
        if ( false === $restored ) {
            return new WP_Error('nf_created_at_sql_mode', __('Could not restore the database date settings.', 'ninja-forms'), $restore_error);
        }
        if ( false === $result ) {
            return new WP_Error('nf_created_at_alter', __('Could not update the form creation-date column.', 'ninja-forms'), $error);
        }
        return true;
    }

    /**
     * Function to be run as part of our CacheCollateForms required update.
     *
     * @since 3.4.0
     */
    public function cache_collate_forms()
    {
        global $wpdb;

        // If the form_title column exists...
        if ( $this->column_exists( 'form_title' ) ) {
            // Update our existing columns.
            $query = "ALTER TABLE {$this->table_name()}
                MODIFY `form_title` longtext {$this->charset_collate()},
                MODIFY `default_label_pos` varchar(15) {$this->charset_collate()};";
        } // Otherwise... (The form_title column does not exist.)
        else {
            // Create the new columns.
            $query = "ALTER TABLE {$this->table_name()}
                ADD `form_title` longtext {$this->charset_collate()},
                ADD `default_label_pos` varchar(15) {$this->charset_collate()},
                ADD `show_title` bit,
                ADD `clear_complete` bit,
                ADD `hide_complete` bit,
                ADD `logged_in` bit,
                ADD `seq_num` int;";
        }
        $wpdb->query( $query );
    }

}
