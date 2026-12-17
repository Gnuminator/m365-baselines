---
source: https://learn.microsoft.com/power-bi/collaborate-share/service-embed-secure
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "VNcK5U77UJNS0Q+Wk7tx5Lms0no="
last_modified: Fri, 04 Dec 2026 02:36:52 GMT
learn_updated_at: 2026-11-20T22:09:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-embed-secure
sha256: 778688e04892e91408c7369d6c58011dabee35f0c8c716a31c338b73061924e4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Embed a report in a secure portal or website - Power BI

By using the **Embed** option for Power BI reports, you can easily and securely embed reports in internal web portals. These portals can be **cloud-based** or **hosted on-premises**, such as SharePoint 2019. Embedded reports respect all item permissions and data security through [row-level security (RLS)](/en-us/fabric/security/service-admin-row-level-security) and Analysis Services tabular model [object-level security (OLS)](/en-us/analysis-services/tabular-models/object-level-security). The secure embedding ensures that only authenticated and authorized users can access reports. They provide no-code embedding into any portal that accepts a URL or iframe.

The **Embed** option supports [URL filters](service-url-filters) and URL settings. It allows you to integrate with portals by using a low-code approach that requires only basic HTML and JavaScript knowledge.

Important

Due to ongoing Chromium security updates, the **Embed** option no longer works exactly as it used to, and users might need to authenticate more than once. To address this change, consider creating your own [Power BI embedded solution](/en-us/power-bi/developer/embedded/embed-sample-for-your-organization).

## How to embed Power BI reports into portals

1. Open a report in the Power BI service.
2. On the **File** menu, select **Embed report** &gt; **Website or portal**.
3. In the **Secure embed code** dialog that appears, select the value under **Here's a link you can use to embed this content**. Or if you'd like to use an iframe in a blog or website, select the value under **HTML you can paste into a website**. Changing the width or height from what is specified in the iframe code might result in certain features not working as expected.

    ![Screenshot of the Embed option dialog box.](media/service-embed-secure/securely-embed-report-in-website-or-portal.png)
4. Whether a user opens a report URL directly, or one that's embedded in a web portal, report access requires authentication. The following screen appears if a user hasn't signed in to Power BI in their browser session. When they select **Sign-In**, a new browser window or tab should open. They should check for pop-up blockers if they don't get prompted to sign in.

    ![Screenshot of Power BI Sign-in page displaying sign-in to view this report dialogue.](media/service-embed-secure/sign-in-power-bi-report.png)
5. After the user signs in, the report opens, showing the data and allowing page navigation and filter setting. Only users with view permission can see the report in Power BI. All [row-level security (RLS)](/en-us/fabric/security/service-admin-row-level-security) rules also apply. Each viewer needs a Power BI Pro or Premium Per User (PPU) license unless both the report and its semantic model are stored on Fabric F64 or higher or Power BI Premium capacity. Users need to sign in each time they open a new browser window. However, after they sign in, other reports load automatically.

    ![Screenshot of Sales and Marketing sample report.](media/service-embed-secure/sales-and-marketing-sample-1.png)
6. When you use an iframe, you might need to edit the **height**, and **width** values to have it fit in your portal's web page.

```html
<iframe width="1080" height="760" src="https://app.powerbi.com/reportEmbed?reportId=aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb&autoAuth=true" frameborder="0" allowFullScreen="true"></iframe>
```

In this example, `aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb` represents your report's unique ID (GUID). Replace this value with your actual report ID, which you find in the embed code dialog when you select **Embed report** &gt; **Website or portal**.

## Grant report access

The **Embed** option doesn't automatically permit users to view the report. Set view permissions in the Power BI service.

In the Power BI service, you can share embedded reports with users who require access. If you use a Microsoft 365 Group, you can list the user as a workspace member.

## Licensing

To view the embedded report, each viewer needs a Power BI Pro or Premium Per User (PPU) license unless both the report and its semantic model are stored on [Power BI Premium capacity](../enterprise/service-premium-what-is#capacities-and-skus) or [Fabric F64 or higher capacity](/en-us/fabric/enterprise/licenses#capacity).

Free users receive a prompt to upgrade their license when the report or its semantic model isn't stored on qualifying capacity. Assign the viewer a Pro or PPU license, or move both items to qualifying capacity.

## Customize your embed experience by using URL settings

You can customize the user experience by using the embed URL's input settings. In the provided iframe, you can update the URL's **src** settings.

| Property | Description |
| --- | --- |
| pageName | Use the **pageName** query string parameter to set which report page to open. Find this value at the report URL's end when you view a report in the Power BI service, as shown later in this article. |
| URL Filters | Use [URL Filters](service-url-filters) in the embed URL that you receive from the Power BI UI to filter the embed content. By using this method, you can build low-code integrations with only basic HTML and JavaScript experience. |

## Set which page opens for an embedded report

Find the **pageName** value at the end of report's URL when you view a report in the Power BI service.

1. Open the report from the Power BI service in your web browser, and then copy the address bar URL.

    ```http
    https://app.powerbi.com/groups/me/reports/aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb/ReportSection2
    ```

    In this example:

    - `me` indicates the report is in your personal workspace (or replace with a workspace ID for a shared workspace)
    - `aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb` represents the report ID (replace with your actual report ID)
    - `ReportSection2` is the page name
2. Append the **pageName** property and its value to the end of the URL.

    ```http
    https://app.powerbi.com/reportEmbed?reportId=aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb&autoAuth=true&pageName=ReportSection2
    ```

## Filter report content by using URL filters

You can use [URL Filters](service-url-filters) to provide different report views. For example, the following URL filters the report to show data for the energy industry.

Using the combination of **pageName** and [URL Filters](service-url-filters) can be powerful. You can build experiences by using basic HTML and JavaScript.

For example, here's a button you can add to an HTML page:

```html
<button class="textLarge" onclick='show("ReportSection", "Energy");' style="display: inline-block;">Show Energy</button>
```

When selected, the button calls a function to update the iframe with an updated URL, which includes the Energy industry filter.

```javascript
function show(pageName, filterValue)

{

var newUrl = baseUrl + "&pageName=" + pageName;

if(null != filterValue && "" != filterValue)

{

newUrl += "&$filter=Industries/Industry eq '" + filterValue + "'";

}

//Assumes there's an iFrame on the page with id="iFrame"

var report = document.getElementById("iFrame")

report.src = newUrl;

}
```

```http
https://app.powerbi.com/reportEmbed?reportId=aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb&autoAuth=true&pageName=ReportSection&$filter=Industries/Industry eq 'Energy'
```

In this example:

- `reportId=aaaaaaaa-0000-1111-2222-bbbbbbbbbbbb` - Your unique report ID (replace with your actual report ID)
- `autoAuth=true` - Enables automatic authentication
- `pageName=ReportSection` - Opens a specific page
- `$filter=Industries/Industry eq 'Energy'` - Filters to show only Energy industry data

Important

URL filters are **not a security feature** and shouldn't be used to restrict access to sensitive data. Users can modify or remove URL parameters to view unfiltered data or data with different filters. URL filters are only for convenience and initial view customization. To properly secure data and restrict what users can see based on their identity or permissions, use [row-level security (RLS)](/en-us/fabric/security/service-admin-row-level-security) or [object-level security (OLS)](/en-us/analysis-services/tabular-models/object-level-security) in your data model.

You can add as many buttons as you want to create a low-code custom experience.

## Enable Copilot in secure embedded reports

You can activate Copilot for secure web or portal embedded reports by selecting the **Enable Copilot** checkbox in the embedded reports dialog. This feature requires an active Copilot tenant switch and either Power BI Premium or paid Fabric capacity in your workspace. When you enable it, users can interact directly with Copilot within the embedded report.

1. From the **File** menu, select **Embed report**, and then select **Website or portal**.

    [![Screenshot of selection of Embed Report menu and selection of Website or portal menu option.](media/service-embed-secure/embed-report-menu.png)](media/service-embed-secure/embed-report-menu.png#lightbox)
2. Select the **Enable Copilot** checkbox.

    [![Screenshot of Embed dialog with Enable Copilot option checked.](media/service-embed-secure/embed-report-enable-copilot.png)](media/service-embed-secure/embed-report-enable-copilot.png#lightbox)

## Considerations and limitations

- Secure embed scenarios support paginated reports, and they also support paginated reports with URL parameters. For more information, see [Pass a report parameter in a URL for a paginated report in Power BI](../paginated-reports/parameters/pass-report-parameter-url).
- The secure embed option works for reports that you publish to the Power BI service.
- To host securely embedded content, you must use HTTPS for your top-level page. The Power BI service doesn't support using an unsecured host page to access securely embedded content.
- You need to sign in to view the report whenever you open a new browser window or tab.
- For authentication, you need to enable popup windows.
- If you successfully accessed reports in the past but now encounter issues, clear your browser cache.
- Some browsers require you to refresh the page after sign-in, especially when you use InPrivate or Incognito modes.
- You might encounter issues if you use unsupported browser versions. For a list of browsers that Power BI supports, see [Supported browsers for Power BI](../fundamentals/power-bi-browsers).
- If your website sets the Cross-Origin-Opener-Policy (COOP) header to `same-origin`, you can't sign in to view your embedded content because MSAL doesn't support this header. Instead, choose either `restrict-properties` (for Chromium-based browsers) or `same-origin-allow-popups`. Alternatively, if you can't change the Cross-Origin-Opener-Policy, link to the embedded URL directly instead of embedding it in an iframe.
- The Power BI service doesn't support the classic SharePoint Server, because it requires Internet Explorer versions earlier than 11, or enabling the compatibility view mode.
- To achieve a single sign-on experience, use the [Embed in SharePoint Online option](office-integration/service-embed-report-spo), or build a custom integration by using the [user-owns-data](../developer/embedded/embed-sample-for-your-organization) embedding method.
- The automatic authentication capabilities provided with the **Embed** option don't work with the Power BI JavaScript API. They're blocked in PBI embedded client SDK starting with the version 2.10.4. For the Power BI JavaScript API, use the [user-owns-data](../developer/embedded/embed-sample-for-your-organization) embedding method.
- The automatic authentication capabilities don't work when they're embedded in applications, including in mobile and desktop applications.
- Your Microsoft Entra settings control the authentication token lifetime. When the authentication token expires, the user needs to sign in again to get an updated authentication token. The default lifetime is one hour, but it might be shorter or longer in your organization. You can't automatically refresh the token in this scenario.
- The Power BI service doesn't support Azure B2B Guest user accounts, and the option **Embed report** &gt; **Website or portal** isn't visible.
- When you right-click a visual in a secure embedded report, the visual menu differs from the standard right-click menu in a non-secure embedded report and offers fewer options.
