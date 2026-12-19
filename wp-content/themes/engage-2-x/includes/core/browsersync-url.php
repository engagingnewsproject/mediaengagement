<?php
/**
 * Keep BrowserSync local URLs on mediaengagement.localhost.
 *
 * Local App still serves WordPress at its own host/port. These filters run only
 * when the request is coming through the theme's BrowserSync proxy.
 *
 * @package Engage
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Host header from the browser, including BrowserSync's forwarded host.
 *
 * @return string
 */
function engage_browsersync_request_host() {
	if ( ! empty( $_SERVER['HTTP_X_FORWARDED_HOST'] ) ) {
		return strtolower( (string) $_SERVER['HTTP_X_FORWARDED_HOST'] );
	}

	if ( ! empty( $_SERVER['HTTP_HOST'] ) ) {
		return strtolower( (string) $_SERVER['HTTP_HOST'] );
	}

	return '';
}

/**
 * Unfiltered Local App origin stored in WordPress options.
 *
 * @return string
 */
function engage_local_backend_origin() {
	$home = get_option( 'home' );
	if ( ! is_string( $home ) || $home === '' ) {
		return '';
	}

	return untrailingslashit( $home );
}

/**
 * Port used by the Local App WordPress site.
 *
 * @return string
 */
function engage_local_backend_port() {
	$parts = wp_parse_url( engage_local_backend_origin() );
	if ( ! empty( $parts['port'] ) ) {
		return (string) $parts['port'];
	}

	return ( isset( $parts['scheme'] ) && $parts['scheme'] === 'https' ) ? '443' : '80';
}

/**
 * Whether this request is the BrowserSync local dev URL.
 *
 * @return bool
 */
function engage_is_browsersync_local_request() {
	if ( function_exists( 'wp_get_environment_type' ) && wp_get_environment_type() !== 'development' ) {
		return false;
	}

	$host = engage_browsersync_request_host();
	if ( $host === '' ) {
		return false;
	}

	if ( preg_match( '/^mediaengagement\.localhost(?::\d+)?$/', $host ) ) {
		return true;
	}

	if ( preg_match( '/^(localhost|127\.0\.0\.1|\[::1\]):(\d+)$/', $host, $matches ) ) {
		return $matches[2] !== engage_local_backend_port();
	}

	return false;
}

/**
 * Public origin for the current BrowserSync request.
 *
 * @return string
 */
function engage_browsersync_public_origin() {
	$host = engage_browsersync_request_host();
	$port = '3000';

	if ( preg_match( '/:(\d+)$/', $host, $matches ) ) {
		$port = $matches[1];
	}

	return 'http://mediaengagement.localhost:' . $port;
}

/**
 * Rewrite local WordPress URLs onto the BrowserSync origin.
 *
 * @param string $url URL to rewrite.
 * @return string
 */
function engage_rewrite_browsersync_url( $url ) {
	if ( ! is_string( $url ) || $url === '' || ! engage_is_browsersync_local_request() ) {
		return $url;
	}

	$parts = wp_parse_url( $url );
	if ( empty( $parts['host'] ) ) {
		return $url;
	}

	$host        = strtolower( $parts['host'] );
	$local_hosts = array( 'localhost', '127.0.0.1', '::1', 'mediaengagement.localhost' );
	if ( ! in_array( $host, $local_hosts, true ) ) {
		return $url;
	}

	$path  = isset( $parts['path'] ) ? $parts['path'] : '';
	$query = isset( $parts['query'] ) ? '?' . $parts['query'] : '';
	$frag  = isset( $parts['fragment'] ) ? '#' . $parts['fragment'] : '';

	return engage_browsersync_public_origin() . $path . $query . $frag;
}

/**
 * Rewrite upload directory URLs onto the BrowserSync origin.
 *
 * @param array $dirs Upload dir data.
 * @return array
 */
function engage_rewrite_browsersync_upload_dir( $dirs ) {
	if ( ! is_array( $dirs ) ) {
		return $dirs;
	}

	foreach ( array( 'url', 'baseurl' ) as $key ) {
		if ( ! empty( $dirs[ $key ] ) ) {
			$dirs[ $key ] = engage_rewrite_browsersync_url( $dirs[ $key ] );
		}
	}

	return $dirs;
}

/**
 * Send leftover localhost BrowserSync requests to the project hostname.
 *
 * @return void
 */
function engage_redirect_browsersync_bare_localhost() {
	if ( ! engage_is_browsersync_local_request() ) {
		return;
	}

	$host = isset( $_SERVER['HTTP_HOST'] ) ? strtolower( (string) $_SERVER['HTTP_HOST'] ) : '';
	if ( ! preg_match( '/^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/', $host ) ) {
		return;
	}

	$request_uri = isset( $_SERVER['REQUEST_URI'] ) ? (string) $_SERVER['REQUEST_URI'] : '/';
	wp_redirect( engage_browsersync_public_origin() . $request_uri, 302 );
	exit;
}

/**
 * Replace leftover Local App URLs in a BrowserSync response body.
 *
 * @param string $html Response HTML.
 * @return string
 */
function engage_rewrite_browsersync_html( $html ) {
	if ( ! is_string( $html ) || $html === '' || ! engage_is_browsersync_local_request() ) {
		return $html;
	}

	$backend = engage_local_backend_origin();
	$public  = engage_browsersync_public_origin();
	if ( $backend === '' || $backend === $public ) {
		return $html;
	}

	$search = array(
		$backend,
		str_replace( 'http://', 'https://', $backend ),
		str_replace( 'http://localhost', 'http://127.0.0.1', $backend ),
	);

	return str_replace( $search, $public, $html );
}

/**
 * Buffer front-end HTML so plugin hard-coded Local URLs stay on the Timing host.
 *
 * @return void
 */
function engage_start_browsersync_html_rewrite() {
	if ( engage_is_browsersync_local_request() ) {
		ob_start( 'engage_rewrite_browsersync_html' );
	}
}

add_action( 'template_redirect', 'engage_redirect_browsersync_bare_localhost', 0 );
add_action( 'template_redirect', 'engage_start_browsersync_html_rewrite', 1 );
add_action( 'login_init', 'engage_start_browsersync_html_rewrite', 1 );

add_filter( 'home_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'site_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'network_home_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'network_site_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'content_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'plugins_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'includes_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'admin_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'rest_url', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'wp_redirect', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'script_loader_src', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'style_loader_src', 'engage_rewrite_browsersync_url', 99 );
add_filter( 'upload_dir', 'engage_rewrite_browsersync_upload_dir', 99 );
