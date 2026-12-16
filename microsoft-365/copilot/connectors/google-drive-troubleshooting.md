---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/google-drive-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "X2juep/80Tku5CCamWOJKnw5dkU="
last_modified: Sat, 05 Dec 2026 08:29:32 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/google-drive-troubleshooting
sha256: db70449dedeb324f3934f72472e5990518b06ff9a918c6ee5bcd9c4976110a3e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Google Drive connector troubleshooting - Microsoft 365 Copilot connectors

The Google Drive Microsoft 365 Copilot connector allows your organization in Microsoft 365 to index files from Google Drive, making them available to Microsoft 365 Copilot and Microsoft 365 Search. This article provides troubleshooting information for common errors you might encounter when deploying or managing this connector.

To verify Google Drive service configuration and help troubleshoot errors, see [Set up the Google Workspace service for connector ingestion](google-drive-admin-setup).

## Google Drive connector troubleshooting

### Invalid credentials detected

**Error:** Invalid credentials detected. Check the credential info and check the permissions of the service account.

**Resolution:** This error occurs when the service account lacks the necessary permissions for Google Drive access.

- Check the credentials info of the account.
- Ensure that credentials are correctly filled in on the setup page.

### Missing required permissions for users or files

**Error:** Authentication error: one or more required OAuth scopes for your service account are missing.

**Resolution:** Your service account must include all of the following API scopes:

- `https://www.googleapis.com/auth/admin.directory.user.readonly`
- `https://www.googleapis.com/auth/drive.readonly`
- `https://www.googleapis.com/auth/admin.directory.group.readonly`
- `https://www.googleapis.com/auth/admin.reports.audit.readonly`

### Failed to capture file information

**Error:** Failed to capture file information. Ensure the workspace isn't empty and has files accessible to the admin.

**Resolution:** During the connector setup, you must have at least one file in your organization's workspace to test the connection successfully.

### Encrypted files might fail to be ingested

**Error:** Encrypted files aren't decrypted on the Google Drive side, and the Google Drive API doesn't indicate whether a file is encrypted. As a result, encrypted files might not ingest properly, or ingestion might fail due to size limits.

**Cause:** The document parser can't extract encrypted content. The connector tries to ingest the full encrypted content, which can exceed size limits and fail ingestion.

**Workaround:** Currently, there's no direct mitigation because encryption status isn't detectable via the API. To manage this issue:

- Monitor ingestion logs for encrypted-file-related ingestion failures.
- Consider excluding encrypted files from the sync scope if they consistently cause failures.
