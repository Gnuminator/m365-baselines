---
source: https://learn.microsoft.com/windows/configuration/settings/page-visibility
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CJGPHOxfUYmOXrA1y6JtGCIKlHQ="
last_modified: Fri, 04 Dec 2026 11:15:12 GMT
learn_updated_at: 2026-02-03T18:57:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/settings/page-visibility
sha256: 397a5aa1ecd342d1dbec0c47b7f3a1c88b5954cd46d80b64a799ee2caa072e0f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the Settings Page Visibility in Windows

*Settings* is a Windows application that offers a unified interface to manage the system settings. In certain scenarios, you might want to restrict access to specific Settings pages to ensure a more controlled and secure environment. This is especially beneficial for devices used in specific environments, such as kiosks or student devices, where limiting access to certain options can prevent unauthorized changes and maintain a consistent user experience.

![Screenshot of the Settings app configured with a policy setting to limit the categories displayed.](images/settings-page-visibility.png)

This article explains how to configure the Settings app and how to implement the configurations using Microsoft Intune, Configuration Service Provider (CSP), and Group Policy Object (GPO).

## Page visibility list policy setting

You can configure the visibility of Settings pages using the *page visibility list* policy setting. This policy allows you to block a given set of pages from the Settings app. Blocked pages aren't visible in the app and can't be accessed through direct navigation via Uniform Resource Identifier (URI), context menu in Explorer, or other means. Direct navigation to a blocked page results in the first page of Settings displayed instead.

The page visibility list policy has two modes:

- **Show Specific Pages**
    - Start the policy string with `showonly:`
    - Follow it with a list of Settings page identifiers, separated by semicolons
- **Hide Specific Pages**
    - Start the policy string with `hide:`
    - Follow it with a list of Settings page identifiers, separated by semicolons

Note

The identifier for any Settings page is the published URI for that page, minus the `ms-settings:` protocol part. For the list of categories and page identifiers, see [ms-settings: URI scheme reference](https://go.microsoft.com/fwlink/?linkid=2102995#ms-settings-uri-scheme-reference).

## Examples

Show only the **About** and **Bluetooth** pages. Their respective URIs are `ms-settings:about` and `ms-settings:bluetooth`:

>
> `showonly:about;bluetooth`

Hide only the Bluetooth page, which has the URI `ms-settings:bluetooth`:

>
> `hide:bluetooth`

## Configuration

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name | Value |
| --- | --- | --- |
| **Settings** | - Page Visibility List- Page Visibility List (User) | List of URIs to show or hide, separated by semicolons. |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp)
You can configure devices using the [Policy CSP](/en-us/windows/client-management/mdm/policy-csp-settings#pagevisibilitylist).

| Setting |
| --- |
| - **OMA-URI:** `./Device/Vendor/MSFT/Policy/Config/Settings/PageVisibilityList` - **Data type:** string - **Value:** List of URIs to show or hide, separated by semicolons. Or- **OMA-URI:** `./User/Vendor/MSFT/Policy/Config/Settings/PageVisibilityList` - **Data type:** string - **Value:** List of URIs to show or hide, separated by semicolons. |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration\Administrative Templates\Control Panel** Or **User Configuration\Administrative Templates\Control Panel** | Settings Page Visibility | List of URIs to show or hide, separated by semicolons. |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

## User Experience

By controlling the visibility of Settings pages, you can create a customized user experience tailored to your organization's specific needs. Once the policy is applied, users have access only to the Settings pages you explicitly allow, ensuring a focused and streamlined interface.
