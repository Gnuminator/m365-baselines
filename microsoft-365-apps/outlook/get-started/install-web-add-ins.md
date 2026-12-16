---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/install-web-add-ins
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "YQjrWU19vY9aGWdoZo/r2vX6bI8="
last_modified: Sat, 05 Dec 2026 06:14:28 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/install-web-add-ins
sha256: fe8f5286d6f602304fb87f5209cf4da3c2c416793b1a828be7cc6fc33d519f41
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install web add-in counterparts of existing COM add-ins in new Outlook for Windows

When a user switches to new Outlook for Windows for the first time, they can import their settings and install existing add-ins from classic Outlook for Windows. This option provides them with a familiar experience and minimizes any disruptions in their work. Because COM add-ins aren't supported in new Outlook for Windows, their Office web add-in counterparts are installed instead.

## Identify the Office web add-ins to be installed

The installation of Office web add-in counterparts during the switch to new Outlook for Windows is only supported for some COM add-ins. For a list of supported add-ins, see the "List of add-ins installed from classic Outlook for Windows" section of [Import settings and install add-ins on new Outlook for Windows](https://support.microsoft.com/office/b85ce5ff-bef3-45ae-9e95-9d63c514abdc).

Note

Existing Office web add-ins installed by the user in classic Outlook for Windows remain installed when they switch to the new client.

If a user switches back to classic Outlook for Windows, web add-ins that were installed are removed and only their COM add-in counterparts are visible to the user.

## Prevent add-ins from being installed during setup

There might be scenarios where your organization wouldn't want to install web add-in counterparts of a user's existing COM add-ins during the switch. In this case, you must configure the **Disable web add-in installation on migration to new Outlook for Windows** Group Policy setting on every applicable machine in your organization.

[![Screenshot of the 'Disable web add-in installation on migration to new Outlook for Windows' Group Policy setting set to 'Not Configured'.](../media/install-web-add-ins/com-to-web-add-in-gpo-setting.png)](../media/install-web-add-ins/com-to-web-add-in-gpo-setting.png#lightbox)

By default, the setting is set to **Not Configured**. To prevent installing web add-in counterparts of existing COM add-ins during the switch, perform the following steps.

1. Download the latest [Administrative Templates for Microsoft 365 Apps](https://www.microsoft.com/download/details.aspx?id=49030) tool.
2. Open the **Local Group Policy Editor (gpedit.msc)**.
3. Navigate to **User Configuration\Administrative Templates\Microsoft Outlook 2016\Miscellaneous**.
4. Open the **Disable web add-in installation on migration to new Outlook for Windows** setting.
5. In the dialog that appears, select **Enabled**.
6. Select **OK** or **Apply** to save your change.
