<?php
/**
 * Session garbage collection.
 *
 * Ninja Forms parks a halted submission in wp_options as `_wp_session_<id>` plus
 * `_wp_session_expires_<id>` whenever a form hands off to a payment provider.
 * This file removes those once they expire, and removes payload rows whose expiry
 * partner is missing, which no expiry-driven scan can ever reach (issue #8158).
 *
 * It is deliberately separate from wp-session.php. That file also registers
 * wp_session_start() on plugins_loaded, so loading it on every request would
 * start a session for visitors who never need one — the regression issue #2579
 * fixed by making session loading lazy. Lazy loading is also what left garbage
 * collection unreachable: the collector lived in the lazily loaded file, and its
 * scheduling was hooked to `wp`, which never fires on cron or admin-ajax
 * requests. So this file carries the collector alone, is loaded on every
 * request, and schedules from `init`, which fires on every request type.
 *
 * Because it loads on every request, it must never declare the WP Session
 * library's own function names (wp_session_cleanup(),
 * wp_session_register_garbage_collection()). Other plugins bundle that library,
 * some without function_exists() guards, and declaring those names first stops
 * the whole site with "Cannot redeclare". The collector and its scheduler use
 * Ninja Forms names instead, which also guarantees it is Ninja Forms' collector
 * that runs rather than whichever copy of the library loaded first.
 *
 * @see https://github.com/Saturday-Drive/ninja-forms/issues/8133
 * @see https://github.com/Saturday-Drive/ninja-forms/issues/8296
 *
 * @package Ninja Forms
 * @subpackage Libraries/Session
 */

// Exit if accessed directly
if ( ! defined( 'ABSPATH' ) ) exit;

if ( ! function_exists( 'nf_session_collect_expired_option_names' ) ) {
    /**
     * Gather the option names of every expired session.
     *
     * Scans only the `_wp_session_expires_` rows, which hold a bare timestamp, so
     * this never reads the payload rows — those are the large ones, routinely
     * hundreds of kilobytes each. The scan is paged and performs no deletes, so
     * the offsets stay stable while it runs.
     *
     * @return array<int,string> Option names to delete, data and expiry rows interleaved.
     */
    function nf_session_collect_expired_option_names() {
        global $wpdb;

        $names  = array();
        $now    = time();
        $page   = 500;
        $offset = 0;
        $like   = $wpdb->esc_like( '_wp_session_expires_' ) . '%';

        do {
            $rows = $wpdb->get_results(
                $wpdb->prepare(
                    "SELECT option_name, option_value FROM $wpdb->options
                    WHERE option_name LIKE %s
                    ORDER BY option_id ASC
                    LIMIT %d OFFSET %d",
                    $like,
                    $page,
                    $offset
                )
            );

            $rows = is_array( $rows ) ? $rows : array();

            foreach ( $rows as $row ) {
                // A non-numeric expiry is not ours to interpret; leave it alone.
                if ( ! is_numeric( $row->option_value ) ) {
                    continue;
                }

                if ( $now <= (int) $row->option_value ) {
                    continue;
                }

                // strlen( '_wp_session_expires_' ) === 20
                $session_id = substr( $row->option_name, 20 );

                // Skips the legacy -1 id and anything another plugin owns.
                if ( ! preg_match( '/^[a-f0-9]{32}$/', $session_id ) ) {
                    continue;
                }

                $names[] = $row->option_name;
                $names[] = '_wp_session_' . $session_id;
            }

            $offset += $page;
        } while ( count( $rows ) === $page );

        return $names;
    }
}

if ( ! function_exists( 'nf_session_collect_orphaned_option_names' ) ) {
    /**
     * Gather the option names of every session payload row that has no expiry row.
     *
     * Collection proper finds its work by scanning the `_wp_session_expires_` rows,
     * so a payload row whose expiry partner is missing is invisible to it and
     * survives every run. Two things produce that shape: a request that died
     * during the expiry handling in WP_Session, now written as single statements
     * but with every already-stranded row still stranded; and partial manual
     * cleanup, where a host or administrator removed the `_wp_session_expires_%`
     * rows directly without the matching `_wp_session_%` rows.
     *
     * Such a row is unreachable once the visitor's cookie lapses, at most thirty
     * minutes after it was stranded, and it carries a full halted submission,
     * routinely hundreds of kilobytes.
     *
     * Reads option names only, never option values. The payload rows are the large
     * ones, and the sites that most need collection to finish are exactly the ones
     * holding hundreds of megabytes of them. The scan is paged and performs no
     * deletes, so the offsets stay stable while it runs.
     *
     * @see https://github.com/Saturday-Drive/ninja-forms/issues/8158
     *
     * @return array<int,string> Payload option names to delete.
     */
    function nf_session_collect_orphaned_option_names() {
        global $wpdb;

        $names   = array();
        $page    = 500;
        $offset  = 0;
        $like    = $wpdb->esc_like( '_wp_session_' ) . '%';
        $exclude = $wpdb->esc_like( '_wp_session_expires_' ) . '%';

        do {
            $rows = $wpdb->get_col(
                $wpdb->prepare(
                    "SELECT option_name FROM $wpdb->options
                    WHERE option_name LIKE %s
                    AND option_name NOT LIKE %s
                    ORDER BY option_id ASC
                    LIMIT %d OFFSET %d",
                    $like,
                    $exclude,
                    $page,
                    $offset
                )
            );

            $rows = is_array( $rows ) ? $rows : array();

            // Keyed by the expiry name we are about to look for.
            $candidates = array();

            foreach ( $rows as $option_name ) {
                // strlen( '_wp_session_' ) === 12
                $session_id = substr( $option_name, 12 );

                // Skips the legacy -1 id and anything another plugin owns.
                if ( ! preg_match( '/^[a-f0-9]{32}$/', $session_id ) ) {
                    continue;
                }

                $candidates[ '_wp_session_expires_' . $session_id ] = $option_name;
            }

            if ( ! empty( $candidates ) ) {
                $expiry_names = array_keys( $candidates );
                $placeholders = implode( ',', array_fill( 0, count( $expiry_names ), '%s' ) );

                // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Placeholders are generated here; the values go through prepare().
                $present = $wpdb->get_col(
                    $wpdb->prepare(
                        "SELECT option_name FROM $wpdb->options WHERE option_name IN ($placeholders)",
                        $expiry_names
                    )
                );

                foreach ( (array) $present as $expiry_name ) {
                    unset( $candidates[ $expiry_name ] );
                }

                foreach ( $candidates as $orphan ) {
                    $names[] = $orphan;
                }
            }

            $offset += $page;
        } while ( count( $rows ) === $page );

        return $names;
    }
}

if ( ! function_exists( 'nf_session_delete_option_names' ) ) {
    /**
     * Delete the named options in bounded chunks.
     *
     * Sites that have been accumulating since 2017 hold hundreds of megabytes of
     * these rows, and a single unbounded DELETE is what managed hosts abort
     * part-way, which would leave the site exactly as full as it started. Each
     * chunk that completes is committed, so an interrupted run still makes
     * progress and the next run continues from there.
     *
     * @param array<int,string> $names         Option names to remove.
     * @param int               $per_statement Largest number of names per DELETE.
     * @return void
     */
    function nf_session_delete_option_names( array $names, $per_statement ) {
        global $wpdb;

        if ( empty( $names ) ) {
            return;
        }

        $per_statement = (int) $per_statement;

        if ( $per_statement < 1 ) {
            $per_statement = 100;
        }

        foreach ( array_chunk( $names, $per_statement ) as $chunk ) {
            $placeholders = implode( ',', array_fill( 0, count( $chunk ), '%s' ) );

            // phpcs:ignore WordPress.DB.PreparedSQL.InterpolatedNotPrepared -- Placeholders are generated here; the values go through prepare().
            $wpdb->query(
                $wpdb->prepare(
                    "DELETE FROM $wpdb->options WHERE option_name IN ($placeholders)",
                    $chunk
                )
            );
        }
    }
}

if ( ! function_exists( 'nf_session_cleanup' ) ) {
    /**
     * Clean up expired sessions by removing data and their expiration entries from
     * the WordPress options table.
     *
     * Deletes in bounded chunks. Sites that have been accumulating since 2017 hold
     * hundreds of megabytes of these rows, and a single unbounded DELETE is what
     * managed hosts abort part-way — which would leave the site exactly as full as
     * it started. Each chunk that completes is committed, so an interrupted run
     * still makes progress and the next run continues from there.
     *
     * This method should never be called directly and should instead be triggered as part
     * of a scheduled task or cron job.
     *
     * @return void
     */
    function nf_session_cleanup() {
        global $wpdb;

        if ( defined( 'WP_SETUP_CONFIG' ) ) {
            return;
        }

        if ( ! defined( 'WP_INSTALLING' ) ) {
            /*
             * Both scans run before either deletion, so their paged offsets stay
             * stable and an expired pair is never also counted as an orphan.
             */
            $expired_sessions  = nf_session_collect_expired_option_names();
            $orphaned_sessions = nf_session_collect_orphaned_option_names();

            if ( ! empty( $expired_sessions ) || ! empty( $orphaned_sessions ) ) {
                /**
                 * Number of expired sessions removed per DELETE statement.
                 *
                 * @param int $batch_size Sessions per statement.
                 */
                $batch_size = (int) apply_filters( 'ninja_forms_session_cleanup_batch_size', 100 );

                if ( $batch_size < 1 ) {
                    $batch_size = 100;
                }

                // Two option names per expired session, one per orphan.
                nf_session_delete_option_names( $expired_sessions, $batch_size * 2 );
                nf_session_delete_option_names( $orphaned_sessions, $batch_size );
            }
        }

        // Allow other plugins to hook in to the garbage collection process.
        do_action( 'wp_session_cleanup' );
    }
}

add_action( 'wp_session_garbage_collection', 'nf_session_cleanup' );

if ( ! function_exists( 'nf_session_register_garbage_collection' ) ) {
    /**
     * Register the garbage collector as a twice daily event.
     *
     * Hooked to `init` rather than `wp`. `wp` only fires on a rendered page view,
     * so a site whose Ninja Forms traffic is admin-ajax and cron — which is every
     * site — never scheduled the collector at all.
     *
     * Re-registers itself whenever the event is missing, so a cleared cron table
     * or a plugin that flushes schedules cannot silently switch collection off.
     *
     * @return void
     */
    function nf_session_register_garbage_collection() {
        if ( ! wp_next_scheduled( 'wp_session_garbage_collection' ) ) {
            wp_schedule_event( time(), 'twicedaily', 'wp_session_garbage_collection' );
        }
    }
}

add_action( 'init', 'nf_session_register_garbage_collection' );
