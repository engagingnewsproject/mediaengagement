<?php
/*
 * Custom user roles
 */

add_action('init', function () {
	if (!get_role('spam_user')) {
		add_role('spam_user', 'Spam User', []);
	}

	// Developer: same capabilities as Administrator, used to see ACF admin UI on production.
	$admin = get_role('administrator');
	if (!$admin) {
		return;
	}

	$developer = get_role('developer');
	if (!$developer) {
		add_role('developer', 'Developer', $admin->capabilities);
		return;
	}

	// Keep Developer caps aligned with Administrator when that role gains new caps.
	foreach ($admin->capabilities as $cap => $granted) {
		if ($granted) {
			$developer->add_cap($cap);
		}
	}
});

// To block spam_user from logging in entirely:
add_action('wp_login', function ($user_login, $user) {
	if (in_array('spam_user', (array) $user->roles, true)) {
		wp_logout();
		wp_die('Access denied.');
	}
}, 10, 2);
