<?php

use NinjaForms\Includes\Abstracts\SotAction;
use NinjaForms\Includes\Traits\SotGetActionProperties;
use NinjaForms\Includes\Interfaces\SotAction as InterfacesSotAction;

if (! defined('ABSPATH')) exit;

/**
 * Class NF_Action_SuccessMessage
 */
final class NF_Actions_GoogleAnalytics extends SotAction implements InterfacesSotAction
{
    use SotGetActionProperties;

    /**
     * @var array
     */
    protected $_tags = array();

    /**
     * Constructor
     */
    public function __construct()
    {
        parent::__construct();

        $this->_name  = 'googleanalytics';
        $this->_timing = 'late';
        $this->_priority = 25;
        $this->_documentation_url = 'https://ninjaforms.com/docs/google-analytics-4/?utm_source=Ninja+Forms+Plugin&utm_medium=Form+Builder&utm_campaign=Documentation&utm_content=GA4';
        $this->_group = 'core';

        add_action('init', [$this, 'initHook']);
    }

    public function initHook()
    {
        $this->_nicename = esc_html__('Google Analytics 4', 'ninja-forms');

        $settings = Ninja_Forms::config('ActionGoogleAnalyticsSettings');

        $this->_settings = array_merge($this->_settings, $settings);
    }

    /*
    * PUBLIC METHODS
    */
    
    /** @inheritDoc */
    public function process(array $action_settings, int $form_id, array $data): array
    {
        if (isset($data['settings']['is_preview']) && $data['settings']['is_preview']) {
            return $data;
        }

        $eventName = $action_settings['event_name'];

        /*
        * Google rejects an event name that breaks its naming rules, and it
        * rejects it silently, so the action records nothing at all. Merge tags
        * in this setting routinely resolve to such a name. Repair it here.
        *
        * Only the direct GA4 path is repaired. On the GTM path the name is a
        * handshake with the customer's own Custom Event trigger, which matches
        * the string exactly and is not bound by Google's naming rules, so
        * repairing it there would stop a working trigger from matching.
        */
        if (isset($action_settings['method_type']) && 'ga4' === $action_settings['method_type']) {
            $eventName = $this->sanitizeEventName((string) $eventName);
        }

        $data['actions'][$action_settings['type']][] = [
            'method_type'   => $action_settings['method_type'],
            'event_name'    => $eventName,
            'label'         => $action_settings['label'],
            'id'            => $action_settings['id']
        ];

        return $data;
    }

    /*
    * PRIVATE METHODS
    */

    /**
     * Repair an event name so Google Analytics 4 will accept it.
     *
     * Google accepts plain A-Z letters, numbers and underscores only, requires
     * the name to begin with a letter, and caps it at 40 characters.
     *
     * A name that already satisfies those rules is returned untouched, so a
     * customer's existing event keeps the exact spelling and capitalization it
     * already reports under.
     *
     * @param string $eventName Resolved event name, merge tags already replaced.
     * @return string Event name Google will accept.
     */
    private function sanitizeEventName(string $eventName): string
    {
        $fallback = 'form_submission';

        if (1 === preg_match('/^[A-Za-z][A-Za-z0-9_]{0,39}$/', $eventName)) {
            return $eventName;
        }

        // Spaces and dashes carry the word break, so keep it as an underscore.
        $repaired = preg_replace('/[\s\-]+/', '_', $eventName);
        // Everything else Google rejects is dropped, accented letters included.
        $repaired = preg_replace('/[^A-Za-z0-9_]/', '', (string) $repaired);
        $repaired = preg_replace('/_+/', '_', (string) $repaired);
        $repaired = trim((string) $repaired, '_');

        if ('' === $repaired) {
            return $fallback;
        }

        if (1 !== preg_match('/^[A-Za-z]/', $repaired)) {
            $repaired = 'nf_' . $repaired;
        }

        if (40 < strlen($repaired)) {
            $repaired = rtrim(substr($repaired, 0, 40), '_');
        }

        return '' === $repaired ? $fallback : $repaired;
    }

}
