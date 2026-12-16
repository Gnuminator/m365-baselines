---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/start-users-new-outlook
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "LGw9qAz2JfdQmu2wy/LJ/rIwRRg="
last_modified: Sat, 05 Dec 2026 08:40:26 GMT
learn_updated_at: 2026-12-02T21:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/start-users-new-outlook
sha256: 13e0399e06ca17b404efc9c9726d2506679c056f0071451100f6865e86ee7fa1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Start new users in new Outlook

The modern redesign of Outlook for Windows offers your business reduced ownership costs, quicker AI access, and streamlined IT management with a consistent user experience.

**Microsoft suggests onboarding new users directly in the new Outlook, rather than classic Outlook.** This approach reduces later migrations and allows users to access the latest features and AI tools from the start.

This article outlines recommended strategies for IT administrators to use to onboard new users in new Outlook.

## Pin new Outlook to the Windows Taskbar

Pinning new Outlook to the Windows Taskbar allows users to easily discover and get started using the app. For instructions on app pinning, see [Configure the Windows Taskbar Pinned Apps with Policy Settings](/en-us/windows/configuration/taskbar/pinned-apps).

## Set new Outlook as the default app handler

You can also set new Outlook as the default app handler for files that Outlook can manage, so users have a consistent experience in the app.

To create an image with custom app defaults and add it, follow the instructions in [Export or Import Default Application Associations](/en-us/windows-hardware/manufacture/desktop/export-or-import-default-application-associations).

Entries for different filetypes and protocols supported by new Outlook:

- For .eml file type: &lt;Association Identifier=".eml" ProgId="AppXn1scph4yxkh5tvym038c6zjjfpmdg2fg" ApplicationName="Outlook" /&gt;
- For .ics file type: &lt;Association Identifier=".ics" ProgId="AppX18q1gk8kdws5gt2g5c62cxc6qydq7tsw" ApplicationName="Outlook" /&gt;
- For .msg file type: &lt;Association Identifier=".msg" ProgId="AppXtked0qbwdp1v44z1p7ts8bc7kkwea1mh" ApplicationName="Outlook" /&gt;
- For .oft file type: &lt;Association Identifier=".oft" ProgId="AppXbyq8sebsp9xh069xkxaaystpjztdp9h3" ApplicationName="Outlook" /&gt;
- For the mailto protocol: &lt;Association Identifier="mailto" ProgId="AppXbx2ce4vcxjdhff3d1ms66qqzk12zn827" ApplicationName="Outlook" /&gt;
- For the webcal protocol: &lt;Association Identifier="webcal" ProgId="AppX4vt5c8cbxd42btbp6br6zs9v25a1kh5j" ApplicationName="Outlook" /&gt;

## Automatically switch users from classic to new Outlook if classic Outlook is installed by using the Windows registry

If new users have both classic and new Outlook installed on their device, you can still ensure that they get started in new Outlook by setting the `UseNewOutlook` registry key to 1. This setting automatically switches users to new Outlook when they launch classic Outlook. Users can easily [switch back](https://support.microsoft.com/outlook/toggle-out-of-the-new-outlook-for-windows) to classic Outlook using the toggle in the new Outlook, if needed.

To enable automatic switch from classic to new Outlook, set the following Windows registry key:

`*[HKEY_CURRENT_USER\Software\Microsoft\office\16.0\outlook\preferences]" UseNewOutlook"=dword:00000001*`

To disable automatic switching from classic to new Outlook, set the following Windows registry key:

`*[HKEY_CURRENT_USER\Software\Microsoft\office\16.0\outlook\preferences]"UseNewOutlook"=dword:00000000*`

## Admin-controlled migration for new users

To encourage new users to switch to new Outlook from classic Outlook through in-app nudges, use the admin-controlled migration policy. Setting this policy triggers a few rounds of in-app notices before automatically switching users to new Outlook. Users can always [switch back](https://support.microsoft.com/en-us/outlook/toggle-out-of-the-new-outlook-for-windows) to classic Outlook if they'd like. For more information about this policy, see [Policy for Admin-Controlled Migration to new Outlook for Windows](/en-us/microsoft-365-apps/outlook/manage/admin-controlled-migration-policy).
