---
source: https://learn.microsoft.com/windows/client-management/client-tools/manage-settings-app-with-group-policy
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8FlsSbe5bPVkU/1cIclLWV770bs="
last_modified: Fri, 04 Dec 2026 21:45:09 GMT
learn_updated_at: 2025-08-18T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/client-tools/manage-settings-app-with-group-policy
sha256: 4ca78961b966e4bfb7b024b3c1b65838a16059e432af01aa3b46de21b293bdb6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage the Settings app with Group Policy

You can manage the pages that are shown in the Settings app by using Group Policy. When you use Group Policy to manage pages, you can hide specific pages from users.

Note

To make use of the Settings App group policies on Windows server 2016, install fix [4457127](https://support.microsoft.com/help/4457127/windows-10-update-kb4457127) or a later cumulative update. Each server that you want to manage access to the Settings App must be patched.

If your organization uses the [Central Store](/en-us/troubleshoot/windows-client/group-policy/create-and-manage-central-store) for Group Policy management, to manage the policies, copy the ControlPanel.admx and ControlPanel.adml file to PolicyDefinitions folder.

This policy is available for both User and Computer configurations.

- **Computer Configuration** &gt; **Administrative Templates** &gt; **Control Panel** &gt; **Settings Page Visibility**.
- **User Configuration** &gt; **Administrative Templates** &gt; **Control Panel** &gt; **Settings Page Visibility**.

![Settings page visibility policy.](images/settings-page-visibility-gp.png)

## Configuring the Group Policy

The Group Policy can be configured in one of two ways: specify a list of pages that are shown or specify a list of pages to hide. To do this, add either **ShowOnly:** or **Hide:** followed by a semicolon-delimited list of URIs in **Settings Page Visibility**. For a full list of URIs, see the URI scheme reference section in [Launch the Windows Settings app](/en-us/windows/uwp/launch-resume/launch-settings-app#ms-settings-uri-scheme-reference).

Important

When you specify the URI in the Settings Page Visibility textbox, don't include **ms-settings:** in the string.

For example:

- To show only the Ethernet and Proxy pages, set the **Settings App Visibility** textbox to **ShowOnly:Network-Proxy;Network-Ethernet**.
- To hide the Ethernet and Proxy pages, set the **Settings App Visibility** textbox to **Hide:Network-Proxy;Network-Ethernet**.
