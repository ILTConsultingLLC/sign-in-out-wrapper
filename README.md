# Resource Fair Sign-In/Sign-Out Wrapper

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

> Originally created for Northside ISD. Generalized for public use.

A Google Apps Script bound script that serves as the caller layer for the
[ResourceFairLib library](https://github.com/ILTConsultingLLC/sign-in-out-library).
It connects a Google Form-linked spreadsheet to the library's report generation
functions, enabling staff to generate attendance and time reports for resource
fair events with a single button click.

---

## What It Does

This script is bound to a Google Sheet that collects sign-in/sign-out responses
from a Google Form. It provides five callable functions — each wired to a button
on a dedicated output sheet — that delegate to the `ResourceFairLib` library to
produce the following reports:

| Function | Output Sheet | Description |
|---|---|---|
| `filterParentResponses` | Parents | Lists all parent/guardian attendees |
| `workerTimeReport` | Worker Time Report | Calculates hours worked by paid event staff |
| `volunteerTimeReport` | Volunteer Time Report | Calculates hours volunteered by student volunteers |
| `cpeTETimeReport` | CPE/TE Time Report | Calculates CPE/TE hours earned by employees |
| `rankCampuses` | Campus Numbers | Counts and ranks attendance by campus |

---

## Setup

### 1. Copy the Script

You can either:
- Clone this repo and push to a new Apps Script project using [clasp](https://github.com/google/clasp), or
- Manually copy the contents of `src/Code.js` into your Apps Script project bound to your spreadsheet.

### 2. Add the ResourceFairLib Library

In the Apps Script editor, go to **Libraries** and add the `ResourceFairLib` library:

- **Script ID:** `1qUtsJGZAlHigsjeCPnLWG5vQzN33Ma24DjZIlNu4ZJW4n1-y7u4QDkQd`
- **Version:** Use the latest stable version
- **Identifier:** `ResourceFairLib`

### 3. Configure Script Properties

In the Apps Script editor, go to **Project Settings → Script Properties** and add
the following key/value pairs:

| Property Key | Description | Example Value |
|---|---|---|
| `FORM_RESPONSES_SHEET_NAME` | Name of the sheet tab containing raw form responses | `Form Responses 1` |
| `PARENT_ROLE_VALUE` | Exact text from the form identifying a parent/guardian | `Parent / Guardian` |
| `WORKER_ROLE_VALUE` | Exact text from the form identifying a paid worker | `Paid Worker` |
| `VOLUNTEER_ROLE_VALUE` | Exact text from the form identifying a student volunteer | `Student Volunteer` |
| `CPETE_ROLE_VALUE` | Exact text from the form identifying a CPE/TE employee | `CPE/TE Employee` |

> The values must match exactly what respondents see and select on the Google Form.

### 4. Add Buttons to the Spreadsheet

Each output sheet should have a drawing or button shape assigned to the
corresponding function. To assign a script to a button:
1. Right-click the button shape → **Assign script**
2. Enter the function name (e.g., `filterParentResponses`)

---

## Triggers

This script does not use any time-based or event-based triggers. All functions
are invoked manually via buttons in the spreadsheet.

---

## Dependencies

- **[ResourceFairLib](https://github.com/ILTConsultingLLC/sign-in-out-library)** —
  Google Apps Script library that contains all report generation logic.
  Must be added to the project as a library dependency (see Setup above).

---

## License

MIT — see [LICENSE](./LICENSE) for details.

---

## Attribution

Originally created for Northside Independent School District (NISD).
Generalized and released for public use.
