---
source: https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-viewer-mode
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ebnByCSeS4mR1TgqcSufq02GEPA="
last_modified: Fri, 04 Dec 2026 06:02:32 GMT
learn_updated_at: 2025-08-22T20:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/licensing-activation/overview-viewer-mode
sha256: 6c362d04a1ecdde92ef64f9501f29beb59105ff62c82e23de142d8c83f51eacb
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of viewer mode for Microsoft 365 Apps - Microsoft 365 Apps

Viewer mode allows unlicensed users of Microsoft 365 Apps to view and print Office files without being prompted to activate Office. To use viewer mode, you must use a supported version of Microsoft 365 Apps for enterprise.

Viewer mode is designed for users who need to view or print Office files without creating or editing them. For example, a doctor or nurse can use this mode to open files in Office from a health-care line-of-business application. Viewer mode applies to the desktop apps and is distinct from Office for the web, which already allows viewing without a license.

When viewer mode is enabled, an unlicensed user of Microsoft 365 Apps for enterprise isn't prompted to activate Office when they open Word, Excel, or PowerPoint. Instead, they see the following banner message underneath the ribbon in their Office apps that informs them Office is in viewer mode.

![Screenshot of Microsoft Word with a yellow banner below the ribbon stating 'Office is configured for view and print only.'](../media/overview-viewer-mode/viewer-mode-notification.png)

## Enable viewer mode with Group Policy

To enable viewer mode for unlicensed users in your organization with Group Policy:

- Enable the `Use Viewer Mode` policy setting. You can find this policy setting under: `Computer Configuration\Policies\Administrative Templates\Microsoft Office 2016 (Machine)\Licensing Settings`
- If you're using Version 2204 or earlier, disable the **Automatically activate Office with federated organization credentials** policy setting. You can find this setting under: `User Configuration\Policies\Administrative Templates\Microsoft Office 2016\Subscription Activation`

Disabling this setting ensures that Office isn't automatically activated with federated organization credentials.

To use these policy settings, download and install the [Administrative Template files (ADMX/ADML) for Office](https://www.microsoft.com/download/details.aspx?id=49030) from the Microsoft Download Center.

## Considerations when using viewer mode

- Viewer mode is supported for the following apps:
    - Version 1902 or later of Word, Excel, and PowerPoint.
    - Version 2005 or later of Project and Visio.
- Updates, such as new features and security updates, are still applied when Office is in viewer mode.
- The **Activate Product** button under **File** &gt; **Account** is hidden when Office is in viewer mode.
- *(For Version 2205 and later)* If viewer mode is enabled, but the user has a license for the product, such as Visio, then the user has an activated, fully functional version of that product. The other unlicensed products on the device, such as Project, remains in viewer mode.
- Even when viewer mode is enabled, users need to accept the license agreement when Office is opened for the first time. You can automatically accept the license agreement for your users when you deploy Office by configuring the [AcceptEULA attribute](../deploy/office-deployment-tool-configuration-options#accepteula-attribute-part-of-display-element).
