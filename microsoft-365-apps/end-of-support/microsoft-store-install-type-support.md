---
source: https://learn.microsoft.com/microsoft-365-apps/end-of-support/microsoft-store-install-type-support
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "OXkGUewXGFc4JQYVhEJ/y1UFWdk="
last_modified: Sat, 05 Dec 2026 04:30:46 GMT
learn_updated_at: 2026-12-02T19:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/end-of-support/microsoft-store-install-type-support
sha256: 0828fb64f3e1dd6ff1e5a6ad23b97fccf821db44f1024629881b8ccf82026476
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# End of Support for the Microsoft Store installation type of Microsoft 365 Apps - Microsoft 365 Apps

Support for the Microsoft Store installation type of Microsoft 365 Apps is ending. Feature updates stopped in October 2025, and security updates end in December 2026.

If your organization has devices using this installation type, upgrade to the Click-to-Run installation to continue receiving feature and security updates. Upgrading doesn't require purchasing a new license.

## For End Users

Users can follow the detailed instructions in [End of support for the Microsoft Store installation type of Microsoft 365 Apps](https://support.microsoft.com/office/81e9fa8d-e903-4a27-9399-b69155267228).

## For Managed Deployments

For managed deployment, Microsoft 365 Apps installations through the Office Deployment Tool - including deployments via Intune and Configuration Manager - will automatically detect and remove the Microsoft Store installation type, and install the Click-to-Run type.

For advanced detection, use the following PowerShell command to determine if the Microsoft Store installation type is installed:

```powershell
Get-AppxPackage -Name Microsoft.Office.Desktop
```

If this command returns information, the Microsoft Store installation type is installed, and the device should be upgraded to the Click-to-Run installation type.
