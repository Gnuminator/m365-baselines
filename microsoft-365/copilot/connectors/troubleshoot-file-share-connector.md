---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/troubleshoot-file-share-connector
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "9XyKdMw7WFQK1i+b19mDflnihMM="
last_modified: Sat, 05 Dec 2026 08:29:48 GMT
learn_updated_at: 2026-09-22T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/troubleshoot-file-share-connector
sha256: ff00b6b06cc9f3c52a126e6b60c2317451f64baf3a0004f1cf9daf552ff58192
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting the File Share connector - Microsoft 365 Copilot connectors

### Common errors observed while configuring the connector

| Configuration step | Error message | Possible reason |
| --- | --- | --- |
| Authentication | There are errors with file paths or URLs. `The Graph connector agent associated with the connection is not reachable.` | Check if the agent is running or if the app credentials have expired or been revoked. |
| Authentication | There are errors with file paths or URLs. `No files were found in the path provided. The client doesn't have permission to perform the action.` | Check if the path is correct and the account provided has access to the files. |
| Authentication | There are errors with file paths or URLs. `The user account provided does not have permissions for the files in this location.` | Check if the client does have permission to perform the action, if the path is correct and the account provided has access to the files. |
| Authentication | There are errors with file paths or URLs. `Incorrect username or password.` | Check the authentication details with the data source. The username or password is incorrect, if the credentials are not correct, we don't check the file path access. |
| Crawling | There are errors with file paths or URLs. `You don't have permission to access this data source. You can contact the owner of this data source to request permission. “Preserve Last Access" is enabled for the connection which requires "write" permissions on the file to update the access time.` | Check if "write" permissions are provided to the file/root directory. This occurs when provided credentials do not have 'Write' permission needed to preserve file's last access time. |

To view more error types, select the connection and click **error details** &gt; **error code**. For more information, see [Monitor your connections](manage-connector)
