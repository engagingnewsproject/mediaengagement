<?php

use NinjaForms\Includes\Abstracts\SotAction;
use NinjaForms\Includes\Traits\SotGetActionProperties;
use NinjaForms\Includes\Interfaces\SotAction as InterfacesSotAction;

if (! defined('ABSPATH')) exit;

/**
 * Class NF_Action_Redirect
 */
final class NF_Actions_Redirect extends SotAction implements InterfacesSotAction
{
    use SotGetActionProperties;

    /**
     * Schemes a browser runs as script, or as a document of the URL's own
     * making, when it navigates to them.
     *
     * @since 3.16.3
     */
    const SCRIPT_SCHEMES = array( 'javascript', 'vbscript', 'data' );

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

        $this->_name  = 'redirect';
        $this->_timing = 'late';
        $this->_priority = 20;
        $this->_documentation_url = 'https://ninjaforms.com/docs/redirect-action/';
        $this->_group = 'core';

        add_action('init', [$this, 'initHook']);
    }

    public function initHook()
    {

        $this->_nicename = esc_html__('Redirect', 'ninja-forms');

        $settings = Ninja_Forms::config('ActionRedirectSettings');

        $this->_settings = array_merge($this->_settings, $settings);
    }
    /*
    * PUBLIC METHODS
    */


    /** @inheritDoc */
    public function process(array $action_settings, int $form_id, array $data): array
    {
        $redirect_url = $action_settings['redirect_url'];

        // The URL can hold merge tags whose values the form builder does not
        // control, such as post meta, and the browser navigates to it. A URL
        // with a scheme that runs script on navigation (javascript:, vbscript:,
        // data:) is dropped; an empty redirect is not followed. Every other
        // scheme, app deep links included, is kept. Nothing is encoded, so
        // relative URLs and query strings are passed on exactly as resolved.
        if ( is_string( $redirect_url ) && $this->hasScriptScheme( $redirect_url ) ) {
            $redirect_url = '';
        }

        $data['actions']['redirect'] = $redirect_url;

        return $data;
    }

    /**
     * Does a URL begin with a scheme that can run script when navigated to?
     *
     * Read the way a browser reads a scheme: control characters and spaces
     * are ignored, and entities are decoded first so an encoded colon cannot
     * hide one. A URL with no scheme (relative, query, anchor) has none to
     * block, whatever colons appear later in it.
     *
     * @since 3.16.3
     *
     * @param string $url
     * @return bool
     */
    protected function hasScriptScheme( string $url ): bool
    {
        $normalized = preg_replace(
            '/[\x00-\x20\x7F]+/',
            '',
            html_entity_decode( $url, ENT_QUOTES | ENT_HTML5, 'UTF-8' )
        );

        if ( ! is_string( $normalized ) || ! preg_match( '/^([a-z][a-z0-9+.\-]*):/i', $normalized, $matches ) ) {
            return false;
        }

        return in_array( strtolower( $matches[1] ), self::SCRIPT_SCHEMES, true );
    }
}
