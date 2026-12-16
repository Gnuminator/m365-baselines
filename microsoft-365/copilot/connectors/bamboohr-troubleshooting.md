---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/bamboohr-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "weUutv+v/OiHtLzq54cuGLWR+hU="
last_modified: Sat, 05 Dec 2026 08:29:14 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/bamboohr-troubleshooting
sha256: 622cf608bab2ee511cfc3c0627057bc900c0d956190e3943a85c6507eb1c70ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot issues with the BambooHR connector - Microsoft 365 Copilot connectors

The BambooHR Microsoft 365 Copilot connector allows organizations to index employee profiles from BambooHR into Microsoft Graph to make them accessible across Microsoft 365 experiences, including Microsoft 365 Copilot and Microsoft Search. This article provides troubleshooting information for common errors that you might encounter when you deploy the BambooHR connector.

For more support or to provide feedback, contact [People connectors support](mailto:peopleconnectorsfeedback@microsoft.com).

To verify BambooHR configuration information to help troubleshoot errors, see [Set up the BambooHR service for connector ingestion](bamboohr-admin-setup).

## BambooHR connector troubleshooting

The following table lists common errors that you might encounter and possible resolutions.

| Configuration step | Error message | Resolution |
| --- | --- | --- |
| Authentication | `Invalid Credentials` | - Verify the credential information from the BambooHR developer portal.<br>- Ensure that you select the required read-only scopes in the BambooHR developer portal. For more information, see [Select application scopes](bamboohr-admin-setup#select-application-scopes).<br>- Verify that the app client ID and client secret match the values in your BambooHR developer portal credentials.<br>- Verify that the redirect URLs are configured as described in [Configure redirect URLs](bamboohr-admin-setup#configure-redirect-urls); for Microsoft 365 Enterprise, add `https://gcs.office.com/v1.0/admin/oauth/callback`, and select **Authorize** again. |
| User mapping | `User mapping failed due to an invalid mapping formula or no Azure AD user with this property.` | Ensure that user work email addresses in BambooHR have a 1:1 mapping with user email addresses in Microsoft Entra. Because transformations aren't supported, email addresses must match between BambooHR and Microsoft Entra for successful indexing. |
