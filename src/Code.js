/**
 * @fileoverview Caller script for the Resource Fair Sign-In/Sign-Out Library.
 *
 * This script is bound to a Google Sheet used to manage sign-in/sign-out data
 * for a resource fair event. It delegates all report generation logic to the
 * ResourceFairLib library.
 *
 * Each function reads configuration from Script Properties and passes the active
 * spreadsheet into the corresponding library function. Functions are triggered
 * manually via buttons embedded in each output sheet.
 *
 * Required Script Properties:
 * - FORM_RESPONSES_SHEET_NAME  The name of the sheet containing form responses (e.g., "Form Responses 1")
 * - PARENT_ROLE_VALUE          Exact form response text identifying a parent/guardian respondent
 * - WORKER_ROLE_VALUE          Exact form response text identifying a paid worker respondent
 * - VOLUNTEER_ROLE_VALUE       Exact form response text identifying a student volunteer respondent
 * - CPETE_ROLE_VALUE           Exact form response text identifying a CPE/TE employee respondent
 *
 * Library dependency: ResourceFairLib
 * - GitHub: https://github.com/ILTConsultingLLC/sign-in-out-library
 * - Consulting contact: Alvaro Gomez | alvaro.gomez@ILTConsulting.net | 210-363-1577
 */


/**
 * Filters parent/guardian responses and writes the results to the Parents sheet.
 * Triggered by the refresh button on the Parents sheet.
 *
 * @return {void}
 */
function filterParentResponses() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  ResourceFairLib.filterParentResponses(
    ss,
    props.getProperty('FORM_RESPONSES_SHEET_NAME'),
    props.getProperty('PARENT_ROLE_VALUE')
  );
}

/**
 * Calculates time worked for paid event workers and writes the results to the Worker Time Report sheet.
 * Triggered by the refresh button on the Worker Time Report sheet.
 *
 * @return {void}
 */
function workerTimeReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  ResourceFairLib.workerTimeReport(
    ss,
    props.getProperty('FORM_RESPONSES_SHEET_NAME'),
    props.getProperty('WORKER_ROLE_VALUE')
  );
}

/**
 * Calculates time volunteered for student volunteers and writes the results to the Volunteer Time Report sheet.
 * Triggered by the refresh button on the Volunteer Time Report sheet.
 *
 * @return {void}
 */
function volunteerTimeReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  ResourceFairLib.volunteerTimeReport(
    ss,
    props.getProperty('FORM_RESPONSES_SHEET_NAME'),
    props.getProperty('VOLUNTEER_ROLE_VALUE')
  );
}

/**
 * Calculates CPE/TE hours earned by employees and writes the results to the CPE/TE Time Report sheet.
 * Triggered by the refresh button on the CPE/TE Time Report sheet.
 *
 * @return {void}
 */
function cpeTETimeReport() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  ResourceFairLib.cpeTETimeReport(
    ss,
    props.getProperty('FORM_RESPONSES_SHEET_NAME'),
    props.getProperty('CPETE_ROLE_VALUE')
  );
}

/**
 * Counts and ranks campus attendance and writes the results to the Campus Numbers sheet.
 * Triggered by the refresh button on the Campus Numbers sheet.
 *
 * @return {void}
 */
function rankCampuses() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const props = PropertiesService.getScriptProperties();
  ResourceFairLib.rankCampuses(
    ss,
    props.getProperty('FORM_RESPONSES_SHEET_NAME')
  );
}
