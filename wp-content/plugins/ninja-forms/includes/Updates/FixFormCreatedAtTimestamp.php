<?php

if (!defined('ABSPATH')) {
    exit;
}

/** Protect form creation dates on existing installations, with retryable errors. */
class NF_Updates_FixFormCreatedAtTimestamp extends NF_Abstracts_RequiredUpdate
{
    private const SLUG = 'FixFormCreatedAtTimestamp';

    /**
     * Support the existing required-update queue as well as automatic upgrades.
     *
     * @param array $data Request data.
     * @param array $running Remaining required updates.
     */
    public function __construct($data = array(), $running = array())
    {
        parent::__construct(array('slug' => self::SLUG, 'class_name' => __CLASS__));
        $result = self::maybe_update();
        if (is_wp_error($result)) {
            wp_send_json_error(array('message' => $result->get_error_message()), 500);
            return;
        }
        array_shift($running);
        update_option('ninja_forms_doing_required_updates', $running);
        $this->response = array('stepsTotal' => 1, 'currentStep' => 1, 'updatesRemaining' => count($running));
        if (empty($running)) {
            parent::cleanup();
            return;
        }
        $this->respond();
    }

    /**
     * Apply once per site; a failed inspection, ALTER or option write stays pending.
     *
     * @return bool|WP_Error True if complete, otherwise the database error.
     */
    public static function maybe_update()
    {
        $completed = get_option('ninja_forms_required_updates', array());
        if (!is_array($completed)) {
            $completed = array();
        }
        if (isset($completed[self::SLUG])) {
            return true;
        }
        $migration = new NF_Database_Migrations_Forms();
        $result = $migration->fix_form_created_at_timestamp();
        if (is_wp_error($result)) {
            return $result;
        }
        $completed[self::SLUG] = gmdate('Y-m-d H:i:s');
        update_option('ninja_forms_required_updates', $completed);
        $saved = get_option('ninja_forms_required_updates', array());
        if (!is_array($saved) || !isset($saved[self::SLUG])) {
            return new WP_Error('nf_created_at_completion', __('Could not record the form creation-date update. It will be retried.', 'ninja-forms'));
        }
        return true;
    }

    /** Run on an administrator request and make failures visible without claiming completion. */
    public static function admin_update()
    {
        $result = self::maybe_update();
        if (!is_wp_error($result)) {
            return;
        }
        add_action('admin_notices', static function () use ($result) {
            echo '<div class="notice notice-error"><p>';
            echo esc_html__('Ninja Forms could not protect form creation dates. The update will be retried on your next admin visit.', 'ninja-forms');
            echo ' ' . esc_html($result->get_error_message());
            $detail = $result->get_error_data();
            if (is_string($detail) && '' !== $detail) {
                echo ' ' . esc_html($detail);
            }
            echo '</p></div>';
        });
    }
}
