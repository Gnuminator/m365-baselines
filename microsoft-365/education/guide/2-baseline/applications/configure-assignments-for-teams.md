---
source: https://learn.microsoft.com/microsoft-365/education/guide/2-baseline/applications/configure-assignments-for-teams
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "5IuEukB69qACr+rqTjv01hX9UWQ="
last_modified: Sat, 05 Dec 2026 08:31:23 GMT
learn_updated_at: 2026-11-09T21:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/education/guide/2-baseline/applications/configure-assignments-for-teams
sha256: f1fb566d862bf88d0399afce1b7bcbbaf381c299af624737f551d0363eff2a76
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure assignments for Teams - M365 Education

The content stored in SharePoint includes metadata and details about Assignments and Submissions that are stored for Assignments. The export user data is supported for both Student and Teacher users. However, delete data is only supported for Students due to co-mingling and data retention compliance. Teachers can delete their data in app by deleting assignments or classes. For more information, review the [Assignments Admin documentation](assignments-admin-documentation).

There are three scripts to use depending upon the scenario:

## Shared common step for Export and Delete user data scenario:

Use the [Get-UserClasses.ps1 script](assignments-script-get) to create a list of classes that user is part of. If the user left the class, then a text file containing those class IDs can be provided to include data from those classes. Otherwise data won't be exported or deleted from those classes. Running this script creates a csv file that contains a list of classes, the role of the user in class, and whether or not export or delete for the user was processed (which is set to false by default).

## Exporting User data:

Use the [Export-EDUAssignments.ps1 script](assignments-script-export) to export data for the user. The csv file generated in the above step is input to this script. Running this script will get assignments and submissions of each assignment and generates two files. The assignment file (assignment.json) contains assignments and submissions and report file(GetAssignmentsReport.csv) - status of running the script. After running the script, it updates the GetSubmissionsProcessed column in the csv input file to true for that specific class so that if there's a failure the script can be rerun.

## Deleting User data:

Use the [Delete-EDUAssignments.ps1 script](assignments-script-delete) to delete data for the user. The script reads the class details of user from input csv file generated in the previous shared step. It then deletes the submissions, and generates a report file(DeleteAssignmentsReport.csv) for status of running the script. When the deletion of submission is done it updates the DeleteSubmissionsProcessed column to true for that specific class, so that if there's a failure the script can be rerun. The script also removes students from the class unless optionally specified to not do so by the Tenant Admin, failing that the student will get all the assignments applicable to them be redistributed to them.
