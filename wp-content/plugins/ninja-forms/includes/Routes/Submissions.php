<?php if ( ! defined( 'ABSPATH' ) ) exit;

use NinjaForms\Includes\Admin\Processes\DeleteBatchFile;
use NinjaForms\Includes\Contracts\SubmissionHandler;

use NinjaForms\Includes\Entities\SingleSubmission;
use NinjaForms\Includes\Entities\SubmissionExtraHandlerResponse;
use NinjaForms\Includes\Factories\SubmissionAggregateFactory;
use NinjaForms\Includes\Factories\SubmissionFilterFactory;


/**
 * Class NF_Routes_SubmissionsActions
 */
class NF_Routes_Submissions extends NF_Abstracts_Routes
{

    /**
     * Register REST API routes related to submissions actions
     * 
     * @since 3.4.33
     * 
     * @route "ninja-forms-submissions/export"
     * @route 'ninja-forms-submissions/email-action"
     */
    function register_routes() {

        register_rest_route('ninja-forms-submissions', 'submissions/get', array(
            'methods' => 'GET',
            'args' => [
                'form_ids' => [
                    'required' => true,
                    'description' => esc_attr__('Form IDs', 'ninja-forms'),
                    'type' => 'array',
                    'validate_callback' => 'rest_validate_request_arg',
                ]
            ],
            'callback' => [ $this, 'get_submissions' ],
            'permission_callback' => [ $this, 'get_submissions_permission_callback' ]
        ));

        register_rest_route('ninja-forms-submissions', 'submissions/delete', array(
            'methods' => 'POST',
            'args' => [
                'submissions' => [
                    'required' => true,
                    'description' => esc_attr__('Submissions', 'ninja-forms'),
                    'type' => 'array',
                    'validate_callback' => 'rest_validate_request_arg',
                ]
            ],
            'callback' => [ $this, 'delete_submissions' ],
            'permission_callback' => [ $this, 'delete_submissions_permission_callback' ]
        ));

        register_rest_route('ninja-forms-submissions', 'submissions/update', array(
            'methods' => 'POST',
            'args' => [
                'singleSubmission' => [
                    'required' => true,
                    'description' => esc_attr__('Update single Submission', 'ninja-forms'),
                    'type' => 'JSON encoded array',
                    'validate_callback' => 'rest_validate_request_arg',
                ]
            ],
            'callback' => [ $this, 'update_submission' ],
            'permission_callback' => [ $this, 'update_submission_permission_callback' ]
        ));

        register_rest_route('ninja-forms-submissions', 'submissions/restore', array(
            'methods' => 'POST',
            'args' => [
                'restore' => [
                    'required' => true,
                    'description' => esc_attr__('Update Submission', 'ninja-forms'),
                    'type' => 'boolean',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'submissions' => [
                    'required' => true,
                    'description' => esc_attr__('Array of Submissions', 'ninja-forms'),
                    'type' => 'array',
                    'validate_callback' => 'rest_validate_request_arg',
                ]
            ],
            'callback' => [ $this, 'restore_submissions' ],
            'permission_callback' => [ $this, 'update_submission_permission_callback' ]
        ));

        register_rest_route('ninja-forms-submissions', 'submissions/handle-extra', array(
            'methods' => 'POST',
            'args' => [
                'singleSubmission' => [
                    'required' => true,
                    'description' => esc_attr__('Update Submission', 'ninja-forms'),
                    'type' => 'JSON encoded array',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'handleExtra' => [
                    'required' => true,
                    'description' => esc_attr__('Extra Handler of Submission', 'ninja-forms'),
                    'type' => 'string',
                    'validate_callback' => 'rest_validate_request_arg',
                ]
            ],
            'callback' => [ $this, 'handle_extra_submission' ],
            'permission_callback' => [ $this, 'handle_extra_submission_permission_callback' ]
        ));

        register_rest_route('ninja-forms-submissions', 'export', array(
            'methods' => 'POST',
            'args' => [
                'form_ids' => [
                    'required' => false,
                    'description' => esc_attr__('Array of Form IDs we want to get the submissions from.', 'ninja-forms'),
                    'type' => 'array',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'start_date' => [
                    'required' => false,
                    'description' => esc_attr__('Start date of the submissions to retrieve, as a Unix timestamp.', 'ninja-forms'),
                    'type' => 'string',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'end_date' => [
                    'required' => false,
                    'description' => esc_attr__('End date of the submissions to retrieve, as a Unix timestamp.', 'ninja-forms'),
                    'type' => 'string',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'singleSubmission' => [
                    'required' => false,
                    'description' => esc_attr__('Export single submission if a JSON encoded submission is passed', 'ninja-forms'),
                    'type' => 'JSON encoded array',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'submissions' => [
                    'required' => false,
                    'description' => esc_attr__('Export submissions based on array of submissions IDs', 'ninja-forms'),
                    'type' => 'array',
                    'validate_callback' => 'rest_validate_request_arg',
                ]             
            ],
            'callback' => [ $this, 'bulk_export_submissions' ],
            'permission_callback' => [ $this, 'get_submissions_permission_callback' ],
        ));

        register_rest_route('ninja-forms-submissions', 'download-all', array(
            'methods' => 'POST',
            'args' => [
                'form_ids' => [
                    'required' => false,
                    'description' => esc_attr__('Array of Form IDs we want to get the submissions from.', 'ninja-forms'),
                    'type' => 'array',
                    'validate_callback' => 'rest_validate_request_arg',
                ],           
            ],
            'callback' => [ $this, 'download_all_submissions' ],
            'permission_callback' => [ $this, 'get_submissions_permission_callback' ],
        ));

        /**
         * Delete the temp file created from the `download-all` request
         */
        register_rest_route('ninja-forms-submissions', 'delete-download-file', array(
            'methods' => 'POST',
            'args' => [
                'file_path' => [
                    'required' => true,
                    'description' => esc_attr__('File path of the file to delete', 'ninja-forms'),
                    'type' => 'string',
                    'validate_callback' => 'rest_validate_request_arg',
                ],           
            ],
            'callback' => [ $this, 'delete_download_file' ],
            // Uses the same permissions as the `download-all` request
            'permission_callback' => [ $this, 'delete_submissions_files_permission_callback' ],
        ));

        register_rest_route('ninja-forms-submissions', 'set-submissions-settings', array(
            'methods' => 'POST',
            'args' => [
                'settingName' => [
                    'required' => true,
                    'description' => esc_attr__('Setting name in the submissionsSettings array', 'ninja-forms'),
                    'type' => 'string',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'data' => [
                    'required' => false,
                    'description' => esc_attr__('Settings data', 'ninja-forms'),
                    'type' => 'object',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'formID' => [
                    'required' => false,
                    'description' => esc_attr__('Form ID of the setting saved', 'ninja-forms'),
                    'type' => 'string',
                    'validate_callback' => 'rest_validate_request_arg',
                ]
            ],
            'callback' => [ $this, 'set_submissions_settings' ],
            'permission_callback' => [ $this, 'get_submissions_permission_callback' ],
        ));

        register_rest_route('ninja-forms-submissions', 'get-submissions-settings', array(
            'methods' => 'GET',
            'callback' => [ $this, 'get_submissions_settings' ],
            'permission_callback' => [ $this, 'get_submissions_permission_callback' ],
        ));

        register_rest_route('ninja-forms-submissions', 'email-action', array(
            'methods' => 'POST',
            'args' => [
                'submission' => [
                    'required' => true,
                    'description' => esc_attr__('Submission ID', 'ninja-forms'),
                    'type' => 'int',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
                'action_settings' => [
                    'required' => true,
                    'description' => esc_attr__('Email Action Settings', 'ninja-forms'),
                    'type' => 'object',
                    'validate_callback' => 'rest_validate_request_arg',
                ],
            ],
            'callback' => [ $this, 'trigger_email_action' ],
            'permission_callback' => [ $this, 'permission_callback' ],
        ));

    }

   /**
     * Secure endpoint to allow users to read submissions
     * 
     * @since 3.5.8
     * 
     * Already passed Nonce validation via wp_rest and x_wp_nonce header checked against rest_cookie_check_errors()
     */
    public function get_submissions_permission_callback(WP_REST_Request $request) {
        
        //Set default to false
        $allowed = false;

        // Allow only admin to export personally identifiable data
        $permissionLevel = 'manage_options';  
        $allowed= \current_user_can($permissionLevel);
        
		/**
		 * Filter permissions for Reading Submissions
		 *
		 * @param bool $allowed Is request authorized?
		 * @param WP_REST_Request $request The current request
		 */
		return apply_filters( 'ninja_forms_api_allow_get_submissions', $allowed, $request );
    }

    /**
     * Secure endpoint to allow users to delete submissions
     * 
     * @since 3.5.8
     * 
     * Already passed Nonce validation via wp_rest and x_wp_nonce header checked against rest_cookie_check_errors()
     */
    public function delete_submissions_permission_callback(WP_REST_Request $request) {
        
        //Set default to false
        $allowed = false;

        // Allow only admin to export personally identifiable data
        $permissionLevel = 'manage_options';  
        $allowed= \current_user_can($permissionLevel);
        
		/**
		 * Filter permissions for Reading Submissions
		 *
		 * @param bool $allowed Is request authorized?
		 * @param WP_REST_Request $request The current request
		 */
		return apply_filters( 'ninja_forms_api_allow_delete_submissions', $allowed, $request );
    }

    /**
     * Secure endpoint to allow users to update a submission
     * 
     * @since 3.5.8
     * 
     * Already passed Nonce validation via wp_rest and x_wp_nonce header checked against rest_cookie_check_errors()
     */
    public function update_submission_permission_callback(WP_REST_Request $request) {
        
        //Set default to false
        $allowed = false;

        // Allow only admin to export personally identifiable data
        $permissionLevel = 'manage_options';  
        $allowed= \current_user_can($permissionLevel);
        
		/**
		 * Filter permissions for updating a submission
		 *
		 * @param bool $allowed Is request authorized?
		 * @param WP_REST_Request $request The current request
		 */
		return apply_filters( 'ninja_forms_api_allow_update_submission', $allowed, $request );
    }

    /**
     * Secure endpoint to allow users to perform extra handling
     * 
     * @since 3.5.8
     * 
     * Already passed Nonce validation via wp_rest and x_wp_nonce header checked against rest_cookie_check_errors()
     */
    public function handle_extra_submission_permission_callback(WP_REST_Request $request) {
        
        //Set default to false
        $allowed = false;

        // Allow only admin to export personally identifiable data
        $permissionLevel = 'manage_options';  
        $allowed= \current_user_can($permissionLevel);
        
		/**
		 * Filter permissions for updating a submission
		 *
		 * @param bool $allowed Is request authorized?
		 * @param WP_REST_Request $request The current request
		 */
		return apply_filters( 'ninja_forms_api_allow_handle_extra_submission', $allowed, $request );
    }

    /**
     * Secure endpoint to allowed users and uploads folder
     * 
     * Used to delete files from the uploads directory. Tmp file in our case
     *
     * @since 3.6.25
     *
     * Already passed Nonce validation via wp_rest and x_wp_nonce header checked
     * against rest_cookie_check_errors()
     */
    public function delete_submissions_files_permission_callback(WP_REST_Request $request) {
        
        //Set default to false
        $allowed = false;

        // Allow users with manage_options capability and only within wp_upload_dir
        $permissionLevel = 'manage_options'; 
        $dir = wp_get_upload_dir();
        $fileinfo = pathinfo(json_decode($request->get_body())->file_path);
        $allowed_dir = $dir['basedir'] . '/ninja-forms-tmp' === $fileinfo['dirname'];
        $allowed = \current_user_can($permissionLevel) && $allowed_dir;
        
		/**
		 * Filter permissions for deleting files from the uploads directory. Tmp file in our case
		 *
		 * @param bool $allowed Is request authorized?
		 * @param WP_REST_Request $request The current request
		 */
		return apply_filters( 'ninja_forms_api_allow_delete_current_uploads_file', $allowed, $request );
    }

    /**
     * Secure endpoint to allowed users
     *
     * Security disclosure regarding <=3.5.7 showed that any logged in user
     * could export form data, possibly exposing personally identifiable
     * information.  Permissions changed such that only admin can export
     * submission data; a filter enables one to override that permission if
     * desired.
     * 
     * @since 3.4.33
     *
     * Already passed Nonce validation via wp_rest and x_wp_nonce header checked
     * against rest_cookie_check_errors()
     */
    public function permission_callback(WP_REST_Request $request) {
        
        //Set default to false
        $allowed = false;

        // Allow only admin to export personally identifiable data
        $permissionLevel = 'manage_options';  
        $allowed= \current_user_can($permissionLevel);
        
		/**
		 * Filter permissions for Triggering Email Actions
		 *
		 * @param bool $allowed Is request authorized?
		 * @param WP_REST_Request $request The current request
		 */
		return apply_filters( 'ninja_forms_api_allow_email_action', $allowed, $request );
    }

     /**
     * Bulk_export_submissions
     * 
     * @since 3.4.33
     * 
     * @return array of CSVs by form
     */
    public function bulk_export_submissions(WP_REST_Request $request)
    {
        //Gather data from the request
        $data = json_decode($request->get_body());

        //TODO organize queries to work with a single method instead of defining a method depending on the data received 
        if (!empty($data->form_ids) && !empty($data->start_date) && !empty($data->end_date)) { // export by date from multiple forms

            $form_ids = explode(",", $data->form_ids);
            $start_date = $data->start_date;
            $end_date = $data->end_date;
            $requestType = 'filterByDates';

        } elseif (!empty($data->singleSubmission)) { // export a single submission

            $singleSubmissionJson = $data->singleSubmission;
            $requestType = 'getSingleSubmission';

        } else if (!empty($data->submissions) && !empty($data->form_ids)) { // export multiple submissions from a single form

            $form_ids = explode(",", $data->form_ids);
            $submissionsIDs = $data->submissions;
            $requestType = 'getSubmissions';

        } else {

            return new WP_Error('malformed_request', __('This request is missing data', 'ninja-forms'));
        }

        if ('filterByDates' === $requestType) {

            foreach ($form_ids as $formId) {
                $params = (new SubmissionFilterFactory())->maybeLimitByLoggedInUser()
                    ->setStartDate($start_date)
                    ->setEndDate($end_date)
                    ->setNfFormIds([$formId])
                    ->setStatus(['active', 'publish']);

                // construct aggregate within CSV adapter, applying filter to aggregate
                $submissionAggregateCsvExportAdapter = (new SubmissionAggregateFactory())->SubmissionAggregateCsvExportAdapter();
                $submissionAggregateCsvExportAdapter->submissionAggregate->filterSubmissions($params);
                $csvObject = (new NF_Exports_SubmissionCsvExport())->setUseAdminLabels(true)
                    ->setSubmissionAggregateCsvExportAdapter($submissionAggregateCsvExportAdapter);

                $csv[$formId] = $csvObject->handle();
            }
        } elseif ('getSingleSubmission' === $requestType) {
            $singleSubmission = SingleSubmission::fromArray(json_decode($singleSubmissionJson, true));
            $formId = $singleSubmission->getFormId();
            // construct aggregate within CSV adapter, applying filter to aggregate
            $submissionAggregateCsvExportAdapter = (new SubmissionAggregateFactory())->SubmissionAggregateCsvExportAdapter();
            $submissionAggregateCsvExportAdapter->submissionAggregate->requestSingleSubmission($singleSubmission);
            $csvObject = (new NF_Exports_SubmissionCsvExport())->setUseAdminLabels(true)
                ->setSubmissionAggregateCsvExportAdapter($submissionAggregateCsvExportAdapter);

            $csv[$formId] = $csvObject->handle();
        } elseif ('getSubmissions' === $requestType) {
            $params = (new SubmissionFilterFactory())->maybeLimitByLoggedInUser()
                ->setNfFormIds($form_ids)
                ->setStartDate(0)
                ->setEndDate(time())
                ->setSubmissionsIDs($submissionsIDs);

            $submissionAggregateCsvExportAdapter = (new SubmissionAggregateFactory())->SubmissionAggregateCsvExportAdapter();
            $submissionAggregateCsvExportAdapter->submissionAggregate->filterSubmissions($params);
            $csvObject = (new NF_Exports_SubmissionCsvExport())->setUseAdminLabels(true)->setSubmissionAggregateCsvExportAdapter($submissionAggregateCsvExportAdapter);

            $csv[$form_ids[0]] = $csvObject->handle();

        }


        // Return CSV objects
        return $csv;
    }

    /**
     * Download all submissions
     * 
     * 
     * @return array 
     */
    public function download_all_submissions(WP_REST_Request $request)
    {
        //Gather data from the request
        $data = json_decode($request->get_body());

        if (!empty($data->form_ids)) { // download all submissions
            $form_ids = explode(",", $data->form_ids);
            $formId = $form_ids[0];
        } else {

            return new WP_Error('malformed_request', __('This request is missing data', 'ninja-forms'));
        }

        $export = (new NF_Admin_Processes_ExportSubmissions($formId));
        $downloadUrl = $export->getFileUrl();
        $filePath = $export->getFilePath();
        $response =[
            'formId'=>$formId,
            'downloadUrl'=>$downloadUrl,
            'filePath'=>$filePath
        ];
        
        return $response;
    }


    /**
     * Delete a file when provided valid file path
     *
     * @param WP_REST_Request $request Object with `file_path` property
     * @return void
     */
    public function delete_download_file(WP_REST_Request $request)
    {
        //Gather data from the request
        $data = json_decode($request->get_body());

        if(!empty($data->file_path)){
            
            $filePath = (string)$data->file_path;

            $deleteFile = (new DeleteBatchFile())->delete($filePath);
            
            $response=[
                'result'=>$deleteFile
            ];

            return $response;

        }else{
            return new WP_Error('malformed_request', __('This request is missing data for method delete_download_file', 'ninja-forms'));
        }

    }


    /**
     * Trigger Email Action endpoint callback
     * 
     * @since 3.4.33
     * 
     * @return bool|int depending on the value returned by wp_mail
     */
    public function trigger_email_action(WP_REST_Request $request) {
        //Extract required data
        $data = json_decode($request->get_body());  
        $form = Ninja_Forms()->form( $data->formID );
        $sub = $form->get_sub( $data->submission );
        $field_values = $sub->get_field_values();

        //Throw error if we're missing data
        if( !isset($data) || empty($form) || empty($sub) ) {
            return new WP_Error( 'malformed_request', __('This request is missing data', 'ninja-forms') );
        }

        /*
         * Flatten the Action's settings to arrays beneath the top level. The body
         * decodes into nested stdClass objects, but merge-tag replacement only
         * recurses into arrays and calls preg_match_all() on anything else, which
         * is fatal for an Action carrying conditions. Every other path into these
         * filters supplies arrays. The top level stays an object because this
         * method and process_merge_tags() address it by property.
         *
         * @see https://github.com/Saturday-Drive/ninja-forms/issues/8252
         */
        if ( isset( $data->action_settings ) ) {
            $data->action_settings = (object) $this->to_array_deep( $data->action_settings );
        }

        $formSettings = Ninja_Forms()->form($data->formID)->get_settings();


        $data_send = [
            'fields'    => [],
            'fields_by_key' => [],
            'settings'=>$formSettings,
            'form_id'=>$data->formID,
            'extra' => []
        ];

        // Reconstruct field data and process each field through its type handler
        foreach($field_values as $index => $field_value){
            $id = str_replace('_field_', '', $index);
            $model = Ninja_Forms()->form($data->formID)->get_field( $id );
            $settings = $model->get_settings();

            // Get the RAW field value from post meta (not imploded)
            // This preserves arrays for checkbox lists, etc.
            $raw_value = get_post_meta($sub->get_id(), '_field_' . $id, TRUE);

            // Use raw value if it exists, otherwise use the retrieved value
            $field_value = $raw_value !== '' ? $raw_value : $field_value;

            // Create field array with proper structure
            $field = array(
                'id' => $id,
                'settings' => $settings
            );

            // Add value to both top level and settings
            $field['value'] = $field_value;
            $field['settings']['value'] = $field_value;

            // Flatten the field array (merge settings to top level)
            $field = array_merge( $field, $field['settings'] );

            // Process the field through its type-specific handler
            $this->process_retriggered_field( $field, $data_send );

            // Store processed field data
            if($id === $index){
                $data_send['fields_by_key'][$id] = $field;
            } else {
                $data_send['fields'][$id] = $field;
                $data_send['fields_by_key'][$field['key']] = $field;
            }
        }

        //Process Merge tags (calculations will be processed inside this method)
        $action_settings = $this->process_merge_tags( $data->action_settings, $data->formID, $sub, $data_send, $formSettings );

        /*
         * Give add-ons the same opportunity to disable this Action that an ordinary
         * submission does. Without this filter Conditional Logic never evaluates an
         * Email Action's conditions on retrigger, so a stored submission that fails
         * those conditions is emailed anyway.
         *
         * @see https://github.com/Saturday-Drive/ninja-forms-conditional-logic/issues/392
         */
        $action_label = isset( $action_settings->label ) ? $action_settings->label
            : ( isset( $action_settings['label'] ) ? $action_settings['label'] : '' );

        $retrigger_actions = [
            [
                'id'       => isset( $data->action_settings->id ) ? $data->action_settings->id : 0,
                'settings' => $this->to_array_deep( $action_settings ),
            ],
        ];

        //Whether the Action was switched on in the builder, read before any listener
        //sees it. An Action that arrives switched off was not stopped by its
        //conditions, and must not be reported as though it were.
        $was_active = empty( $retrigger_actions[0]['settings']['active'] ) ? false : true;

        $retrigger_actions = apply_filters( 'ninja_forms_submission_actions', $retrigger_actions, $data_send, $data_send );

        $filtered_action = isset( $retrigger_actions[0] ) ? $retrigger_actions[0] : null;

        if ( is_array( $filtered_action ) && isset( $filtered_action['settings'] ) ) {
            $action_settings = $filtered_action['settings'];
        }

        $is_active = ! is_array( $filtered_action )
            || ! isset( $filtered_action['settings']['active'] )
            || ! empty( $filtered_action['settings']['active'] );

        if ( ! $is_active ) {
            $stopped_by_conditions = $was_active;

            return [
                'sent'              => false,
                'skipped'           => true,
                //A listener - Conditional Logic, in practice - turned this Action off
                //for this submission, or the Action was already switched off in the
                //builder. The two read very differently to the person resending.
                'reason'            => $stopped_by_conditions ? 'conditions_not_met' : 'action_inactive',
                'action_label'      => $action_label,
                'condition_summary' => $stopped_by_conditions
                    ? $this->describe_action_condition( $filtered_action, $data_send )
                    : '',
                'submission'        => $sub->get_seq_num(),
            ];
        }

        //Process Email Action
        $email_action = new NF_Actions_Email();
        $result = $email_action->process( (array) $action_settings, $data->formID, $data_send );

        //Return true if wp_mail returned true or the submission ID if it failed.
        $return = !empty($result['actions']['email']['sent']) && true === $result['actions']['email']['sent'] ? $result['actions']['email']['sent'] : $sub->get_seq_num();
        
        return $return;
        
    }

    /**
     * Describe an Action's condition in plain language, when it can be stated plainly.
     *
     * Only a single-clause rule is summarised; a compound rule returns an empty
     * string so the caller can fall back to a generic message rather than
     * presenting a half-described condition.
     *
     * @since 3.16.3
     * @param array|null $action
     * @param array      $form_data
     * @return string
     */
    protected function describe_action_condition( $action, $form_data ) {
        if ( ! is_array( $action ) || empty( $action['settings']['conditions']['when'] ) ) {
            return '';
        }

        $when = $action['settings']['conditions']['when'];

        if ( ! is_array( $when ) || 1 !== count( $when ) ) {
            return '';
        }

        $clause = reset( $when );

        if ( ! is_array( $clause ) || empty( $clause['key'] ) ) {
            return '';
        }

        $label = $this->find_field_label( $clause['key'], $form_data );

        $comparators = [
            'equal'        => __( 'is', 'ninja-forms' ),
            'notequal'     => __( 'is not', 'ninja-forms' ),
            'contains'     => __( 'contains', 'ninja-forms' ),
            'greater'      => __( 'is greater than', 'ninja-forms' ),
            'less'         => __( 'is less than', 'ninja-forms' ),
            'greaterequal' => __( 'is greater than or equal to', 'ninja-forms' ),
            'lessequal'    => __( 'is less than or equal to', 'ninja-forms' ),
        ];

        $comparator = isset( $clause['comparator'], $comparators[ $clause['comparator'] ] )
            ? $comparators[ $clause['comparator'] ]
            : __( 'matches', 'ninja-forms' );

        $value = isset( $clause['value'] ) && is_scalar( $clause['value'] ) ? (string) $clause['value'] : '';

        return trim( sprintf( '%1$s %2$s %3$s', $label, $comparator, $value ) );
    }

    /**
     * Find a field's label by its key, for display in a message.
     *
     * Resolved from the numerically keyed field list rather than
     * $form_data['fields_by_key']: that map is also written under non-numeric
     * submission meta keys, whose entries carry no field settings. Falls back to
     * the key itself so a message always names something.
     *
     * @since 3.16.3
     * @param string $key
     * @param array  $form_data
     * @return string
     */
    protected function find_field_label( $key, $form_data ) {
        if ( ! empty( $form_data['fields'] ) && is_array( $form_data['fields'] ) ) {
            foreach ( $form_data['fields'] as $field ) {
                if ( ! is_array( $field ) ) {
                    continue;
                }

                if ( isset( $field['key'], $field['label'] ) && $field['key'] === $key && '' !== $field['label'] ) {
                    return $field['label'];
                }
            }
        }

        if ( ! empty( $form_data['fields_by_key'][ $key ]['label'] ) ) {
            return $form_data['fields_by_key'][ $key ]['label'];
        }

        return $key;
    }

    /**
     * Recursively convert decoded request data into arrays.
     *
     * The retrigger route decodes its request body into objects, but add-ons
     * listening on ninja_forms_submission_actions are handed plain arrays on
     * every other code path and index into them directly. A shallow (array)
     * cast leaves nested settings - notably an Action's conditions - as
     * stdClass, which is fatal for those listeners.
     *
     * @since 3.16.3
     * @param mixed $value
     * @return mixed
     */
    protected function to_array_deep( $value ) {
        if ( is_object( $value ) ) {
            $value = get_object_vars( $value );
        }

        if ( is_array( $value ) ) {
            foreach ( $value as $key => $item ) {
                $value[ $key ] = $this->to_array_deep( $item );
            }
        }

        return $value;
    }

    /**
     * Process a field through its type-specific handler
     *
     * Similar to process_field() in AJAX/Controllers/Submission.php
     * but adapted for email retriggering context
     *
     * @since 3.7.0
     * @param array $field_settings Field settings array
     * @param array $form_data Form data array (for reference compatibility)
     * @return void
     */
    protected function process_retriggered_field( $field_settings, &$form_data ) {
        if( ! isset( $field_settings['type'] ) || ! is_string( $field_settings['type'] ) ) return;

        if( ! isset( Ninja_Forms()->fields[ $field_settings['type'] ] ) ) return;

        $field_class = Ninja_Forms()->fields[ $field_settings['type'] ];

        // If $field_class is not object or string, return without checking for method_exists
        if(!is_object($field_class) && !is_string($field_class)){
            return;
        }

        if( ! method_exists( $field_class, 'process' ) ) return;

        if( $data = $field_class->process( $field_settings, $form_data )  ){
            $form_data = $data;
        }
    }

    /**
     * Process Merge tags for a given Value
     *
     * @since 3.4.33
     * @param object $data Action settings data
     * @param int $form_id Form ID
     * @param object $sub Submission object
     * @param array $form_data Optional form data with processed fields
     * @param array $formSettings Optional form settings (for calculation processing)
     *
     * @return object of Email Action Model with merge tags settingsprocessed
     *
     */
    public function process_merge_tags( $data, $form_id, $sub, $form_data = null, $formSettings = null) {

        // Get form settings for merge tag initialization
        if( ! $formSettings ) {
            $formSettings = Ninja_Forms()->form($form_id)->get_settings();
        }

        // Init Form Merge Tags
        $form_merge_tags = Ninja_Forms()->merge_tags[ 'form' ];
        $form_merge_tags->set_form_id( $form_id );
        $form_merge_tags->set_form_title( $formSettings['title'] );

        // A re-sent email never fires 'ninja_forms_save_sub', the action that loads the
        // submission sequence while a submission is being saved, so {submission:sequence}
        // renders empty unless it is loaded here for the submission being re-sent. #5968
        if( is_object( $sub ) && method_exists( $sub, 'get_id' ) ) {
            $form_merge_tags->setSubSeq( $sub->get_id() );
        }

        // Init Field Merge Tags.
        $fields_merge_tag_object = Ninja_Forms()->merge_tags[ 'fields' ];
        $fields_merge_tag_object->set_form_id($form_id);

        // Init Calc Merge Tags
        $calcs_merge_tags = Ninja_Forms()->merge_tags[ 'calcs' ];

        // Give Hidden fields the saved form's rules, as on submission, so a value a
        // Conditional Logic rule set is kept in re-sent calculations.
        // @see https://github.com/Saturday-Drive/ninja-forms/issues/8257
        if( $form_data && isset( $form_data['fields'] ) && is_array( $form_data['fields'] ) ) {
            $form_conditions = ( isset( $formSettings['conditions'] ) && is_array( $formSettings['conditions'] ) ) ? $formSettings['conditions'] : array();
            foreach( $form_data['fields'] as $index => $field ){
                if( is_array( $field ) && isset( $field['type'] ) && 'hidden' === $field['type'] ) {
                    $form_data['fields'][ $index ]['form_conditions'] = $form_conditions;
                }
            }
        }

        //Process Fields Merge Tags
        // If we have processed form data, use those fields directly (they're already processed)
        if( $form_data && isset( $form_data['fields'] ) ) {
            foreach( $form_data['fields'] as $field ){
                $fields_merge_tag_object->add_field( $field );
            }
        } else {
            // Fallback to adapter method (for backward compatibility)
            $fields = Ninja_Forms()->form( $form_id )->get_fields();
            $fields = new NF_Adapters_SubmissionsSubmission( $fields, $form_id, $sub );
            foreach( $fields as $field ){
                $fields_merge_tag_object->add_field( $field );
            }
        }
        //Add All Fields merge tags
        $fields_merge_tag_object->include_all_fields_merge_tags();
        //include fields to the {all_fields_table} and {fields_table} mrerge tags
        if( $form_data && isset( $form_data['fields'] ) ) {
            foreach( $form_data['fields'] as $field ){
                $fields_merge_tag_object->add_field( $field );
            }
        } else {
            // Fallback to adapter method
            $fields = isset($fields) ? $fields : new NF_Adapters_SubmissionsSubmission( Ninja_Forms()->form( $form_id )->get_fields(), $form_id, $sub );
            foreach( $fields as $field ){
                $fields_merge_tag_object->add_field( $field );
            }
        }

        // Process calculations AFTER field merge tags are initialized
        // This allows calculation equations to use field merge tags
        if( $form_data && isset( $formSettings['calculations'] ) && !empty( $formSettings['calculations'] ) ) {
            $form_data['extra']['calculations'] = [];

            // Evaluate each calc after the calcs it uses (#8264).
            foreach( NF_MergeTags_Calcs::get_evaluation_order( $formSettings['calculations'] ) as $calc ){
                // Apply filter which replaces merge tags in the equation
                $eq = apply_filters( 'ninja_forms_calc_setting', $calc['eq'] );

                // Scrub unmerged tags (ie deleted/non-existent fields/calcs, etc).
                $eq = preg_replace( '/{([a-zA-Z0-9]|:|_|-)*}/', 0, $eq);

                // Empty, whitespace or non-number Decimal Places means the default of 2 (#8157).
                $dec = NF_MergeTags_Calcs::get_decimal_places( isset( $calc['dec'] ) ? $calc['dec'] : '' );

                // Initialize calc merge tags with processed equation
                $calcs_merge_tags->set_merge_tags(
                    $calc['name'],
                    $eq,
                    $dec,
                    isset($formSettings['decimal_point']) ? $formSettings['decimal_point'] : '.',
                    isset($formSettings['thousands_sep']) ? $formSettings['thousands_sep'] : ','
                );

                // Store calculation data
                $form_data['extra']['calculations'][ $calc['name'] ] = array(
                    'raw' => $calc['eq'],
                    'parsed' => $eq,
                    'value' => $calcs_merge_tags->get_formatted_calc_value(
                        $calc['name'],
                        $dec,
                        isset($formSettings['decimal_point']) ? $formSettings['decimal_point'] : '.',
                        isset($formSettings['thousands_sep']) ? $formSettings['thousands_sep'] : ','
                    )
                );
            }
        }

        // Re-sent emails need the same display context as the initial email action.
        // Keep the caller's settings shape while supplying the action filter's context.
        $email_settings = apply_filters( 'ninja_forms_run_action_settings', array_merge(
            (array) $data,
            array( 'objectType' => 'Action', 'type' => 'email' )
        ), $form_id, isset( $data->id ) ? $data->id : 0, $formSettings );
        foreach ( $data as $key => $value ) {
            if ( array_key_exists( $key, $email_settings ) ) {
                $data->$key = $email_settings[$key];
            }
        }

        // The action filter above has already run every merge tag group, so no
        // second pass: it would re-read the substituted values as merge tags.

        return $data;
    }

    /**
     * Get Submissions
     * 
     * @since 3.5.8
     * 
     * @return array of submissions for a Form
     */
    public function get_submissions(WP_REST_Request $request) {

        //Gather data from the request
        if( empty( $_GET["type"] ) || empty( $_GET["form_ids"] )){

            return new WP_Error( 'malformed_request', __('This request is missing data', 'ninja-forms') );

        } else {
            //Set Usefull data
            $type = $_GET["type"];
            $form_ids = $_GET["form_ids"];
            $page_size = !empty( $_GET["page_size"] ) ? $_GET["page_size"] : "10";
            $current_page = !empty( $_GET["current_page"] ) ? $_GET["current_page"] : "1";
            $start_date = $_GET["start_date"] != 0 ? $_GET["start_date"] : 378687600;

            // If no end date is specified, then use current time plus one day
            // to ensure it goes beyond all time zones
            $end_date = $_GET["end_date"] != 0 ? $_GET["end_date"] : time()+(60*60*24);
            $search_term = !empty($_GET["search_term"]) ? $_GET["search_term"] : null;
            $status = !empty($_GET["status"]) && $_GET["status"] === "trash" ? ["trash"] : ['active', 'publish'];
        }

        //Get aggregated submissions
        $params = (new SubmissionFilterFactory())->maybeLimitByLoggedInUser()->setNfFormIds([$form_ids]);

        if(!empty($start_date) && !empty($end_date)){
            $params->setStartDate($start_date);
            $params->setEndDate($end_date);
        }
        if($search_term){
            $params->setSearchString( $search_term );
        }
        $params->setStatus( $status );
        $submissionAggregate = (new SubmissionAggregateFactory())->submissionAggregate();
        $filteredSubmissions = $submissionAggregate->filterSubmissions( $params );
        
        //Get values of needed submissions
        if( $type === "columns" ){

            $response = $submissionAggregate->getFieldDefinitionCollection();

        } else if( $type === "data" ){

            $response = [];
            $aggregatedSubmissions = $submissionAggregate->getAggregatedSubmissions();
            $offset = ($current_page - 1) * $page_size;
            $submissions_needed = array_slice( $aggregatedSubmissions, $offset, $page_size );
            foreach( $submissions_needed as $key => $params ){
                $response['data'][$key] = $submissionAggregate->getSubmissionValuesByAggregatedKey( $key );
            } 
            $response['count'] = $submissionAggregate->getSubmissionCount();

        }

        // Return submissions data from request
        return rest_ensure_response( $response );
    }

    /**
     * Save submissions interface settings
     *
     * Data passes a json string
     *
     * @param WP_REST_Request $request
     * @return void
     */
    public function set_submissions_settings(WP_REST_Request $request){
        //Extract required data
        $data = $request->get_json_params();
        $setting = $data['settingName'];
        $new_data = $data['data'];
        $form_id = $data['formID'];
        //Get data stored and create the new value for the correct setting
        $option = get_option( 'ninja_forms_submissions_settings' );
        $current_setting_value = $option[$form_id][$setting];
        $updated_option = $option;
        $updated_option[$form_id][$setting] = $new_data;

        $response = (object)[];
        if ( false !== $option ) {
            // option exist
            if ( $current_setting_value === $new_data ) {
                $response->message = "unchanged";
                $response->status = false;
            } else {
                $response->message = "update_option";
                $response->status = update_option( 'ninja_forms_submissions_settings', $updated_option );
            }
        } else {
            // option don't exist
            $response->message = "add_option";
            $response->status = add_option( 'ninja_forms_submissions_settings', $updated_option );
        }

        return rest_ensure_response( json_encode( $response ) );
    }
    /**
     * Get submissions interface settings
     *
     * @param WP_REST_Request $request
     * @return array of settings
     */
    public function get_submissions_settings(WP_REST_Request $request){

        $settings = get_option( 'ninja_forms_submissions_settings' );

        return rest_ensure_response( json_encode( $settings ) );
    }

    /**
     * Request deletion of a collection of submissions
     *
     * Data passes as a collection of single submission entities keyed
     * under submissions
     * 
     * {"submissions": SingleSubmission[]}
     *
     * @param WP_REST_Request $request
     * @return void
     */
    public function delete_submissions(WP_REST_Request $request){
        //Extract required data
        $data = json_decode($request->get_body());  
        
        $submissions = $data->submissions;
        
        $submissionAggregate = (new SubmissionAggregateFactory())->submissionAggregate();
        
        foreach($submissions as $obj){
            
            $singleSubmission = SingleSubmission::fromArray((array)$obj);
            
            $submissionAggregate->deleteSingleSubmission($singleSubmission);
        }

        return 'ok';
    }

    /**
     * Request restoration of a collection of submissions
     *
     * Data passes as a collection of single submission entities keyed
     * under submissions
     * 
     * {"submissions": SingleSubmission[]}
     *
     * @param WP_REST_Request $request
     * @return void
     */
    public function restore_submissions(WP_REST_Request $request){
        //Extract required data
        $data = json_decode($request->get_body());  
        
        $submissions = $data->submissions;
        
        $submissionAggregate = (new SubmissionAggregateFactory())->submissionAggregate();
        
        foreach($submissions as $obj){
            
            $singleSubmission = SingleSubmission::fromArray((array)$obj);
            
            $submissionAggregate->restoreSingleSubmission($singleSubmission);
        }

        return 'ok';
    }

    /**
     * Request update of a single submission
     *
     * Data passes as a single submission entity keyed under submission
     * 
     * {"submission": SingleSubmission}
     *
     * @param WP_REST_Request $request
     * @return void
     */
    public function update_submission(WP_REST_Request $request){
        //Extract required data
        $data = json_decode($request->get_body(),true);  

        $singleSubmissionArray = $data['singleSubmission'];

        $singleSubmission = SingleSubmission::fromArray($singleSubmissionArray);

        $submissionAggregate = (new SubmissionAggregateFactory())->submissionAggregate();
                    
        $submissionAggregate->updateSingleSubmission($singleSubmission);
        
        return 'ok';
    }
    /**
     * Handle extra request for submissions
     *
     * This is a starting proof of concept that triggers a download for the PDF submissions add-on
     * 
     * Data passes as a single submission entity keyed under submission and a Class to call the handler under handleExtra key
     * 
     * {
     *  "submission": SingleSubmission,
     *  "handleExtra": HandleExtraClassName
     * }
     * 
     * @param WP_REST_Request $request
     * @return object with string of responseType, blob of PDF download and string of blobType
     */
    public function handle_extra_submission(WP_REST_Request $request){
        
        // set default response
        $response = [ ];
        
        //Extract required data
        $data = json_decode($request->get_body(),true);  

        $singleSubmissionArray = $data['singleSubmission'];

        $singleSubmission = SingleSubmission::fromArray($singleSubmissionArray);
        $submissionAggregate = (new SubmissionAggregateFactory())->submissionAggregate();

        $populatedSubmission = $submissionAggregate->requestSingleSubmission($singleSubmission);
        $extraHandler = $data['handleExtra'];
        
        /** @var SubmissionHandler $object */
        if($used = class_implements($extraHandler, false)) {
            // Ensure we only load classes that implement the submission handler contract.
            if(in_array('NinjaForms\Includes\Contracts\SubmissionHandler', $used)) {
                $object = new $extraHandler;
                $response = $object->handle($populatedSubmission);
            } else {
                die(esc_html__('Submission handler not recognized.', 'ninja-forms'));
            }
        }

        // Handlers using NinjaForms\Includes\Abstracts\SubmissionHandler
        // already pass through entity, but it is not guaranteed that all
        // handlers will use the abstract
        $arrayFromEntity = (SubmissionExtraHandlerResponse::fromArray($response))->toArray();

        return $arrayFromEntity;
    }

}