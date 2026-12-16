---
source: https://learn.microsoft.com/microsoft-365-apps/outlook/configuration/manage-outlook-social-connector
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "tDbzrDQJUygwTwzNzXtlC44+SaQ="
last_modified: Sat, 05 Dec 2026 21:19:44 GMT
learn_updated_at: 2026-05-29T21:13:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/configuration/manage-outlook-social-connector
sha256: 3fc87eff465c4bb49c5d6001f47b5ebd0ee95e4e73a48812fa1b4f9544579643
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage the Outlook Social Connector by using Group Policy

## Summary

This article provides detailed steps to manage several features and components of the Outlook Social Connector (OSC) by using a Group Policy.

## List of tasks managed by Group Policy

You can use a custom Group Policy template to manage the following tasks:

- Loading the Outlook Social Connector
- Configuring People Pane notifications
- Specifying the activity synchronization interval period
- Specifying the global address list (GAL) synchronization interval
- Specifying the social network contact synchronization interval period
- Blocking social network activity synchronization
- Block social network contact synchronization
- Blocking Global Address List synchronization with local contacts
- Preventing configuration of social network accounts
- Blocking the download of Active Directory details
- Blocking on-demand activity synchronization
- Blocking specific providers
- Configuring the specific providers to load
- Displaying contact photos
- Configuring the maximum number of items to display in the People Pane

## Group policy template

Use the following steps:

1. [Download the Group Policy template](https://www.microsoft.com/download/details.aspx?id=49030)
2. Extract the admintemplates\_32bit.exe or admintemplates\_64bit.exe, and then copy the Outlk16.admx file to the *C:\Windows\PolicyDefinitions* folder.
3. Copy the Outlk16.adml file to the C:\Windows\PolicyDefinitions\xx-xx directory, where xx-xx is a Language Culture name. For example, for English (US), the Language Culture name is en-us. For more information about Language Culture names, see [Table of Language Culture Names, Codes, and ISO Values \[C++\]](/en-us/previous-versions/commerce-server/ee797784%28v=cs.20%29)
4. Start the Group Policy Object Editor or the Group Policy Management Console.

    Note

    Because you might be applying the policy setting to an organizational unit and not to the whole domain, the steps will vary in this aspect of applying a policy setting. Therefore, check your Windows documentation for more information.
5. In the Group Policy Object Editor or the Group Policy Management console, under **User Configuration**, expand **Administrative Templates**, expand your version of **Microsoft Outlook**, and then select the **Outlook Social Connector** node.
6. Double-click an option in the details pane to configure the Group Policy setting. For example, double-click **Do not show social network info-bars** to manage the display of info-bar messages in the People Pane.
7. In the dialog box for the policy setting, select **Enabled** to enable the policy and then select **OK**.
8. Configure any other policy settings for the Outlook Social Connector as needed.

## Group Policy Setting Details

Each of the Group Policy settings for the Outlook Social Connector is discussed in detail in the following table. All these settings are available in the OutlookSocialConnector.adm template but not all are available in the Outlk16.adm template.

| Group Policy Setting | Available in OutlookSocialConnector.adm | Available in Outlk16.admx |
| --- | --- | --- |
| Turn off Outlook Social Connector | yes | yes |
| Do not show social network info-bars | yes | yes |
| Specify activity feed synchronization interval | yes | yes |
| Set GAL contact synchronization interval | yes | yes |
| Set network contact synchronization interval | yes | no |
| Block network activity synchronization | yes | yes |
| Block social network contact synchronization | yes | yes |
| Block Global address list synchronization | yes | yes |
| Prevent social network connectivity **or** Disable Office connections to social networks | yes | yes |
| Do not download details from Active Directory **or** Do not download photos from Active Directory | yes | yes |
| Do not allow on-demand activity synchronization | yes | yes |
| Block specific social network providers | yes | yes |
| Specify list of social network providers to load | yes | yes |
| Do not display contact photo | yes | no |
| Maximum number of items displayed in the People Pane | yes | no |

The following items provide details about the Group Policy settings and about the registry data that is associated with them.

### Turn off Outlook Social Connector

You can use a policy setting to turn the Outlook Social Connector on or off. If you enable this policy setting, the Outlook Social Connector is turned off. If you disable this policy setting or if you don't configure it, the Outlook Social Connector is turned on.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **RunOSC** Values: 0 = Policy enabled. The Outlook Social Connector doesn't display any user interface options and synchronize with the Global Address List (GAL). 1 = Policy disabled. This is the default value. The Outlook Social Connector is turned on.

Note

If **RunOSC** = 0, the Outlook Social Connector add-in is still loaded by Outlook. However, it doesn't provide any functionality.

### Don't show the social network info-bar

You can use a policy setting to control whether the messages in the info-bar that prompt you to install social network providers are displayed in the People Pane. If you enable this policy setting, the info-bar messages aren't shown in the People Pane. If you disable or don't configure this policy setting, the info-bar messages are shown in the People Pane.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **UnmanagedInfobars** Values: 1 = Policy enabled. The People Pane doesn't display info-bar prompts to add social network providers. 0 = Policy disabled. This is the default value. The People Pane displays info-bar prompts to add social network providers.

Note

The following info-bar message is displayed in the People Pane that is affected by this policy.

Connect to social networks to show profile photos and activity updates of your colleagues in Outlook. Select here to add networks.

![The info-bar message that is affected by this policy setting.](../media/how-to-manage-outlook-social-connector-via-group-policy/connect-to-social-networks-to-show-profile-photos-message.png)

You're prompted with the info-bar message when you don't have any social network providers configured in your Outlook profile.

### Specify activity feed synchronization interval

This policy setting controls how frequently activity feed information is synchronized between Outlook and connected social networks (in minutes). If you enable this policy setting, you can specify the interval in which activity information is synchronized. If you disable or you don't configure this policy setting, activity information is synchronized at the default interval (60 minutes).

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **ActivitySyncInterval** Values: Any integer between 1 and 10080.

Note

Activity feed synchronization includes information displayed on the **Activities** tab and on the **Status Updates** tab in the People Pane.

### Set GAL contact synchronization interval

This policy setting controls how frequently contact information is synchronized between Outlook and the global address list (in minutes). If you enable this policy setting, you might specify the specified interval (in minutes) in which contact information is synchronized. If you disable or you don't configure this policy setting, contact information is synchronized at the default interval (one time every 4 days, or 5,760 minutes).

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **ContactSyncInterval** Values: Any integer between 1 and 10080.

### Set network contact synchronization interval (not available in the Outlk14.adm template)

This policy setting controls how frequently contact information is synchronized between Outlook and connected social networks (in minutes). If you enable this policy setting, you may specify the specified interval (in minutes) in which contact information is synchronized. If you disable or you don't configure this policy setting, contact information is synchronized at the default interval (one time per day, or 1,440 minutes).

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **NetContactSyncInterval** Values: Any integer between 1 and 10080.

### Block network activity synchronization

This policy setting lets you block synchronization of activities and status updates between Outlook and social networks. If you enable this policy setting, social network activity synchronization is blocked. If you disable or you don't configure this policy setting, social network activity synchronization is allowed.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **DisableActivityDownload** Values: 1 = Policy enabled. The Outlook Social Connector doesn't synchronize activities and status updates from social networks. 0 = Policy disabled. This is the default value. The Outlook Social Connector synchronizes activities and status updates from social networks.

Note

Activity feed synchronization includes information displayed on the **Activities** tab and **Status Updates** tab in the People Pane.

The following figure displays the expected results in the People Pane when **DisableActivityDownload** = 1.

![The expected results in the People Pane when Disable Activity Download is set to 1.](../media/how-to-manage-outlook-social-connector-via-group-policy/activities-info-when-disableactivitydownload-is-1.png)

### Block social network contact synchronization

This policy setting lets you block synchronization of contacts between Outlook and social networks. If you enable this policy setting, social network contact synchronization is blocked. If you disable or you don't configure this policy setting, social network contact synchronization is allowed.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **DisableContactDownload** Values: 1 = Policy enabled. The Outlook Social Connector doesn't synchronize contacts with a social network provider. 0 = Policy disabled. This is the default value. The Outlook Social Connector synchronizes contacts with a social network provider.

When a social network synchronizes network contact information with Outlook, the network contact is stored in a local contacts folder in your mailbox. The following screenshot shows the LinkedIn contacts folder that was created by the default synchronization with a LinkedIn account.

![The LinkedIn contacts folder in your mailbox.](../media/how-to-manage-outlook-social-connector-via-group-policy/linkedin-contacts-folder.png)

This folder isn't created if **DisableContactDownload** = 1.

Note

Activity synchronization with the social network still occurs when **DisableContactDownload** = 1 as shown in the following screenshot.

![The activity synchronization with the social network still occurs when Disable Contact Download is set to 1.](../media/how-to-manage-outlook-social-connector-via-group-policy/activity-synchronization-still-works-when-disablecontactdownload-is-1.png)

In this scenario, the contact photo isn't displayed in the People Pane because the photo isn't available when the local contacts folder isn't in your mailbox.

### Block global address list synchronization

This policy setting lets you block the synchronization of contacts between Outlook and the global address list (GAL). If you enable this policy setting, GAL contact synchronization is blocked. If you disable or you don't configure this policy setting, GAL contact synchronization is allowed.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **DisableContactGALSync** Values: 1 = Policy enabled. The OSC doesn't synchronize Active Directory information with contacts (from the GAL) saved in your Contacts folder. 0 = Policy disabled. This is the default value. The OSC synchronizes Active Directory information with contacts (from the GAL) saved in your Contacts folder.

Note

The contact item inspector displays the **Update** button even when **DisableContactGALSync** = 1. Select **Update** in the contact item to force a synchronization of the Active Directory information with the local contact item.

![The Update button is still shown when Disable Contact G A L Sync is set to 1.](../media/how-to-manage-outlook-social-connector-via-group-policy/update-button-in-contacts-card.png)

### Prevent social network connectivity or Disable Office connections to social networks

This policy setting lets you prevent social network connectivity in the Outlook Social Connector. If you enable this policy setting, you can't configure social network accounts using the Outlook Social Connector, and existing social network accounts are disabled. If you disable or you don't configure this policy setting, social network connectivity is allowed.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **DisableSocialNetworkConnectivity** Values: 1 = policy enabled. The Outlook Social Connector doesn't display any providers in the Social Network Accounts dialog box. 0 = policy disabled. This is the default value. The Outlook Social Connector displays all installed providers in the Social Network Accounts dialog box.

Note

If it's enabled, GAL contact synchronization still occurs when **DisableSocialNetworkConnectivity** = 1.

The following figure shows the **Social Network Accounts** dialog box when **DisableSocialNetworkConnectivity** = 1.

![The screenshot of the Social Network Accounts dialog box when Disable Social Network Connectivity is set to 1.](../media/how-to-manage-outlook-social-connector-via-group-policy/social-network-accounts-dialog-box.png)

### Don't download details from Active Directory (not available in the Outlk14.adm and Outlk15.admx templates)

This policy setting controls whether contact user details are downloaded from Active Directory. If you enable this policy setting, contact details (photo, title, and company) aren't downloaded. If you disable or you don't configure this policy setting, contact details are downloaded and displayed in the People Pane.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **DownloadDetailsFromAD** Values: 0 = policy enabled. The information displayed in the People Pane depends on the source location for the contact details. If the information is available only in Active Directory, the information isn't displayed in the People Pane. 1 = policy disabled. This is the default value. The OSC displays contact photos, title and company details, when they're available, in the People Pane.

Note

When **DownloadDetailsFromAD** = 0, the information displayed in the People Pane depends on whether you're using a cached or online mode profile, and the location of the contact information.

#### Cached mode

When you are in cached mode and **DownloadDetailsFromAD** = 0, you will see contact details (photo, company name, or title) if it comes from the following sources:

Offline Address Book (OAB) Contacts folder in your mailbox Network contact

If the contact details are stored only in Active Directory, such as a photo, the People Pane doesn't display the details. In the following screenshot, the contact's photo is available only in Active Directory, but their company name `Wingtiptoys` and title (Tester) are available from the OAB.

![The screenshot of the contact details when the contact details are stored only in Active Directory.](../media/how-to-manage-outlook-social-connector-via-group-policy/contact-detials-not-showing-photo.png)

#### Online mode

When you are in online mode and **DownloadDetailsFromAD** = 0, you will see contact details (photo, company name, or title) if it comes from the following sources:

Contacts folder in your mailbox Network contact

If the contact details are stored only in Active Directory, the People Pane doesn't display the contact details. In the following screenshot, the first contact's photo, company name and title aren't displayed.

![The screenshot of the contact details in online mode when the contact details are stored only in Active Directory.](../media/how-to-manage-outlook-social-connector-via-group-policy/contact-details-in-online-mode.png)

In this same figure, the second contact's details are available in the local Contacts folder, so they're displayed in the People Pane. The source of the contact details is confirmed if you put your pointer over the contact photo.

![The screenshot of the contact details in online mode when the contact details are stored in the local Contacts folder.](../media/how-to-manage-outlook-social-connector-via-group-policy/contact-details-available-in-local-contacts-folder.png)

### Don't allow on-demand activity synchronization

This policy setting lets you prevent on-demand synchronization of activity information between Outlook and social networks. If you enable this policy setting, on-demand synchronization is blocked. If you disable or you don't configure this policy setting, on-demand synchronization is allowed.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **OnDemandActivitySync** Values: 0 = policy enabled. The OSC doesn't perform on-demand retrieval of contact activity information when a contact is selected in the People Pane. 1 = policy disabled. This is the default value. The OSC performs on-demand retrieval of contact activity information when a contact is selected in the People Pane.

Note

On-demand activity retrieval by the OSC applies only to social network providers that support the dynamicActivitiesLookup capability. Contact the vendor of your social network provider to determine whether it supports the dynamicActivitiesLookup capability. Dynamic activity lookup makes sure that you always see the latest activities for contacts in the People Pane, but it increases the number of calls from the provider to the social network.

### Block specific social network providers

This policy setting lets you specify the list of social network providers that the Outlook Social Connector will never load. If you enable this policy setting, the Outlook Social Connector will never load the social network providers added to the list. This list is semicolon (;) delimited. If you disable or you don't configure this policy setting, the Outlook Social Connector can load any installed provider.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` String: **DisabledProvidersList** Value: Semicolon delimited list of currently installed providers.

SharePoint: **OscAddin.SharePointProvider** LinkedIn: **OscAddIn.LinkedInProvider** MySpace: **MySpace.OSC** Windows Live Messenger: **OscAddin.WindowsLiveProvider** Facebook: **OscAddin.FacebookProvider**

Note

If the **DisabledProvidersList** string value exists but is empty, all installed providers are displayed in the OSC.

### Specify a list of social network providers to load

This policy setting determines the list of social network providers that the Outlook Social Connector loads. If you enable this policy setting, you can enter a list of provider progIDs of social network providers that the Outlook Social Connector will load. This list is semicolon delimited. If you enable this policy setting, the Outlook Social Connector will load only the social network providers that are on this list. No other social network providers are loaded. If you disable or you don't configure this policy setting, the Outlook Social Connector can load any installed provider, except the providers specified under **DisabledProvidersList**.

The following registry information controls the policy setting (note there are two values):

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **ProviderSecurityMode** Values: 1 = Policy enabled. The OSC only loads the list of providers specified in the **TrustedProvidersList** string value. 0 = Policy disabled. This is the default value. The OSC loads all installed providers except the providers listed in the **DisabledProvidersList** string value.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` String: **TrustedProvidersList** Values: semicolon delimited list of currently installed providers.

SharePoint: **OscAddin.SharePointProvider** LinkedIn: **OscAddIn.LinkedInProvider** MySpace: **MySpace.OSC** Windows Live Messenger: **OscAddin.WindowsLiveProvider** Facebook: **OscAddin.FacebookProvider**

Note

Make sure that you set **ProviderSecurityMode** = 1 if you want the OSC to only load the providers specified under **TrustedProvidersList**.

The SharePoint provider for the OSC isn't available in Outlook 2003 or in Outlook 2007.

### Maximum number of items displayed in the People Pane

This policy controls the maximum number of items displayed in the People Pane. The default number is 100 items. If you enable this policy, you can specify a different value for the maximum number of items displayed in the People Pane. If you disable or you don't configure this policy setting, the default value of 100 items is used by the Outlook Social Connector.

Key: `HKEY_CURRENT_USER\Software\Policies\Microsoft\Office\Outlook\SocialConnector` DWORD: **MaxWDSSearchResults** Values: an integer between 1 and 100

Note

It's untested to use a value that's greater than 100.

## Additional information

The LinkedIn Social Connector feature and the Facebook Connect feature are no longer available with the Outlook Social Connector. For more information, see the following articles:

- [LinkedIn is no longer available in the Outlook Social Connector](/en-us/outlook/troubleshoot/contacts/linkedin-is-no-longer-available-in-outlook-social-connector)
- [Facebook Connect is no longer available](https://support.microsoft.com/office/facebook-connect-is-no-longer-available-f31c8107-7b5a-4e3d-8a22-e506dacb6db6)
