---
source: https://learn.microsoft.com/defender-office-365/step-by-step-guides/utilize-microsoft-defender-for-office-365-in-sharepoint-online
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fakf/WGgPA6Zi6feXdIM7yCX7pU="
last_modified: Sat, 05 Dec 2026 09:23:13 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/utilize-microsoft-defender-for-office-365-in-sharepoint-online
sha256: 748d2209c58b006ba077315408df1d0829080bf8c65c2a151c616f529ea195ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Defender for Office 365 in SharePoint and OneDrive - Microsoft Defender for Office 365

SharePoint in Microsoft 365 is a widely used user collaboration and file storage tool. The following steps help reduce the attack surface area in SharePoint and that help keep this collaboration tool in your organization secure. However, it's important to note there's a balance to strike between security and productivity, and not all these steps might be relevant for your organizational risk profile. Take a look, test, and maintain that balance.

## Prerequisites

- Microsoft Defender for Office 365 Plan 1
- Sufficient permissions (SharePoint administrator/security administrator)
- Microsoft SharePoint (part of Microsoft 365)
- [SharePoint Online Management Shell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online) installed and configured
- Five to 10 minutes to perform these steps

## Turn on Microsoft Defender for Office 365 in SharePoint

If you're licensed for Microsoft Defender for Office 365 **(free 90-day evaluation available at aka.ms/trymdo)**, you can ensure seamless protection from zero day malware and time of click protection within Microsoft Teams.

To learn more, read [Step 1: Use the Microsoft Defender portal to turn on Safe Attachments for SharePoint, OneDrive, and Microsoft Teams](../safe-attachments-for-spo-odfb-teams-configure#step-1-use-the-microsoft-defender-portal-to-turn-on-safe-attachments-for-sharepoint-onedrive-and-microsoft-teams).

1. Sign in to the [security center's safe attachments configuration page](https://security.microsoft.com/safeattachmentv2).
2. Select **Global settings**.
3. Ensure that **Turn on Defender for Office 365 for SharePoint, OneDrive, and Microsoft Teams** is set to **on**.
4. Select **Save**.

## Stop infected file downloads from SharePoint

By default, users can't open, move, copy, or share malicious files that are detected by Safe Attachments for SharePoint, OneDrive, and Microsoft Teams. However, the *Download* option is still available and should be *disabled*.

To learn more, read [Step 2: (*Recommended*) Use SharePoint Online PowerShell to prevent users from downloading malicious files](../safe-attachments-for-spo-odfb-teams-configure#step-2-recommended-use-sharepoint-online-powershell-to-prevent-users-from-downloading-malicious-files).

1. Open and connect to [SharePoint Online PowerShell](/en-us/powershell/sharepoint/sharepoint-online/connect-sharepoint-online).
2. Run the following command: **Set-SPOTenant -DisallowInfectedFileDownload $true**.
