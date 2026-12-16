---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/smartsheet-sheet-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ClaJTIknjbTZzoRvIA9u23eVajw="
last_modified: Sat, 05 Dec 2026 08:29:46 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/smartsheet-sheet-troubleshooting
sha256: bc15e21c4920384775121e03bc535ba56cfb23d463854a606c9bc018bbb68ceb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Smartsheet Sheet connector troubleshooting - Microsoft 365 Copilot connectors

The Smartsheet Sheet Microsoft 365 Copilot connector indexes Smartsheet content so users can retrieve and analyze it in Microsoft 365 Copilot and Microsoft Search experiences. This article provides troubleshooting information for common issues you might encounter.

## Smartsheet Sheet connector troubleshooting

If you encounter issues with the connector, consider the following areas:

- **Authentication errors**: Make sure that the API Access Token is valid and belongs to a System Admin user.
- **Connectivity**: Verify that you selected the correct Smartsheet instance region (`https://api.smartsheet.com` or `https://api.smartsheet.eu`).
- **Permissions**: If users can't see content they expect, check the identity mapping settings. Make sure that Smartsheet email addresses match Microsoft Entra ID user principal names (UPNs) or that a correct custom mapping rule is in place.

For more information about index browser search and Smartsheet IDs, see [How to get Smartsheet IDs](https://help.smartsheet.com/articles/2482711-get-smartsheet-ids) in the Smartsheet Learning Center.
