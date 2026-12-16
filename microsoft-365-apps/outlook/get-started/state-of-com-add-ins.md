---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/get-started/state-of-com-add-ins
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "A8X8RiQWWNqpHtdpd5Z7iZm1hnY="
last_modified: Fri, 04 Dec 2026 12:38:46 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/state-of-com-add-ins
sha256: 907b655d2a1512d2a98c84104ad9cfe75058cb40543ec9f8f7bd709478434db9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Identify COM add-ins in your organization

This article helps you determine whether your organization and its users still rely on Microsoft COM add-ins. These add-ins are now in maintenance mode. Therefore, it's important to evaluate their use within your systems. This article can help you identify active COM add-ins, understand their functions, and plan for future replacements to ensure compatibility with the enhanced functionality of newer Microsoft Office technologies.

Note

Because these COM add-ins are in maintenance mode, no new development will be done on them. The [new Outlook for Windows](https://support.microsoft.com/office/656bb8d9-5a60-49b2-a98b-ba7822bc7627) doesn't support COM add-ins, but it does support Office web add-ins. To learn more about Office Add-ins, see [Office Add-ins platform overview](/en-us/office/dev/add-ins/overview/office-add-ins).

For guidance to migrate COM add-ins to web add-ins, see [Migrate from COM to web add-ins](migrate-com-to-web-addins).

## View installed COM add-ins

You can view the COM add-ins that are installed for your organization's users in the **Inventory** page in the [Microsoft 365 Apps admin center](https://config.office.com). To locate your installed apps, follow the instructions in [Add-ins Insights](/en-us/microsoft-365-apps/admin-center/inventory#add-ins-insight).

You use the Microsoft 365 Apps admin center to view and export add-in data.

To create and export an inventory bulk report that contains all installed COM add-ins on devices and includes the available drill-down level details, an administrator can query the registry in which Microsoft stores the installed COM add-ins data. The COM add-ins data is stored on each device in the following registry subkey:

>
> HKEY\_LOCAL\_MACHINE\SOFTWARE\Microsoft\Office\Outlook\Addins\*

This query can be run for any device management tool that's currently in use in the organization (for example, Microsoft Intune or any non-Microsoft device management tool).

Individual users can learn which COM add-ins are installed on their devices by navigating to **File** &gt; **Options** &gt; **Add-ins** in Outlook.

## Microsoft COM add-ins

The following table describes some of the most widely used COM add-ins and lists their replacements that are supported in the new Outlook for Windows. Replacements are in the form of Office web add-ins or native Outlook capabilities. For COM add-ins that are deprecated, alternative solutions are provided, if available.

| Add-in | Details |
| --- | --- |
| **Microsoft Teams add-in** | This add-in, installed by Microsoft Teams, enables the scheduling of Teams meetings from Outlook Desktop. The new Outlook for Windows features native Teams integration, allowing users to turn a meeting into a Teams meeting by activating the toggle.[![Screenshot of the Outlook calendar event creation interface. It shows options to add a title, invite attendees, set the date from February 6, 2024, at 11:00 PM to 11:30 PM, mark as an in-person event, and insert a Teams meeting.](../media/state-of-com-add-ins/calendar-event-creation.small.png)](../media/state-of-com-add-ins/calendar-event-creation.large.png#lightbox)Additionally, new Outlook for Windows supports the Share to Teams web add-in that allows users to share email conversations in Teams.[![Close-up screenshot of a 'Share to Teams' button, illustrating the icon and functionality to share content directly to Microsoft Teams.](../media/state-of-com-add-ins/share-to-teams-button.png)](../media/state-of-com-add-ins/share-to-teams-button.png#lightbox) |
| **OneNote Notes about Outlook Items** | This COM add-in enables the Send to OneNote feature, allowing users to transfer Outlook content, such as calendar events, emails, and contacts, to OneNote for Windows. Use cases only supported by the COM add-in include:<br>- Sending Outlook content to OneNote on classic Outlook while user's device is offline.<br>- Accessing the original Meeting Details layout that excludes integrated Microsoft 365 features, like meeting collateral and Loop Meeting Notes. The updated Meeting Details experience is available in the OneNote web add-in starting April 2024.<br>- Opening content in OneNote for Windows after sending it from classic Outlook to OneNote. Currently, the web add-in doesn't respect app defaults. |
| **Microsoft Azure Information Protection (AIP)** | This add-in is being replaced with native Office integration - new Outlook for Windows supports native sensitivity labels. For more information, see [Manage sensitivity labels in Office apps](/en-us/purview/sensitivity-labels-office-apps). This COM add-in, installed with the AIP Unified Labeling client for Office, allows users to label and protect documents directly from the Office ribbon. The labeling client also offers labeling and protection for file types not covered by Azure Rights Management. Files that Office apps can't open due to protection require a separate viewer. This viewer includes features to track and revoke access to protected files. The AIP Unified Labeling add-in for Office was retired on April 11, 2024. Customers need to migrate to built-in labeling for Office apps. |
| **Dynamics 365** | This COM add-in was deprecated in favor of its web add-in in 2020. |
| **Microsoft Exchange Add-in** | This add-in supports these scenarios:<br>- Unified Messages: Unified Messages combine voice messaging and email messaging into one mailbox that can be accessed from many different devices.<br>- Legacy Room Finder Protect-Before-Send Outlook protection rules: [Exchange 2013 Help](https://techcommunity.microsoft.com). |
| **Microsoft SharePoint Server Colleague Import Add-in** | This add-in scans your Sent Items folder to determine which colleagues are being offered on the *Add Colleagues* page on a user's SharePoint My Site. It reached end-of-support in October 2020, and we don't expect organizations to currently rely on this add-in. |
| **Outlook Social Connector** | This add-in no longer works to connect to LinkedIn and other social networks. However, it still supports the scenario of keeping local contact information in sync with GAL (Global Address Library) when a user copies a contact from it into their local Contacts. This add-in isn't needed in new Outlook for Windows because the sync issue is now natively fixed. |
| **Microsoft VBA for Outlook Addin** | This add-in provides support for writing and managing scripts/macros within classic Outlook for Windows to run VBA. It typically invokes the Outlook Object Model. The easiest way to determine if you're using macros is to open the editor and see if anything is there. If your organization isn't using Macros in Outlook, this add-in isn't relevant. **Note**: New Outlook for Windows doesn't support VBA. |
| **Microsoft Access Outlook Add-in for Data Collection and Publishing** | This add-in enables users to sync emails and contacts with Access. If your organization isn't using Access integration with Outlook, this add-in isn't relevant for you. |
| **Skype Meeting Add-in for Microsoft Office** | When you install Skype for Business (included with Microsoft 365 ProPlus), this add-in activates integration features, such as the New Skype Meeting button in the Calendar. Although Skype for Business Online was deprecated in 2021, on-premises organizations could continue using Skype. For organizations using Teams, this add-in is no longer relevant. |
| **Microsoft IME Outlook アドイン** | This add-in generates the IME Dictionary for Japanese phonetic to kanji conversion. This function isn't supported in the classic Outlook for Windows in versions 1806 or later. If your organization's users are on these versions, they don't have a dependency on this add-in when they switch to new Outlook for Windows. |
| **Conversation History Add-in for Microsoft Office** | This add-in is required to see Skype chat items in Conversation History. If your organization is using Teams, this add-in is no longer relevant. |
