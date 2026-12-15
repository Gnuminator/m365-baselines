---
source: https://learn.microsoft.com/purview/archive-android-archiver-data
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Z5eR5DR88tlWQcjxjK+BDLdTlmQ="
last_modified: Wed, 09 Dec 2026 06:48:37 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/archive-android-archiver-data
sha256: f82460e031fca9864d9767e32d59b4207d2e84f434c2473fd7d06140efd33255
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up a connector to archive Android mobile data

Use a TeleMessage connector to import and archive SMS, MMS, voice calls, and call logs from Android mobile phones. After you set up and configure a connector, it connects to your organization's TeleMessage account once every day and imports the mobile communication of employees using the TeleMessage Android Archiver to mailboxes in Microsoft 365.

After storing data from Android mobile phones in user mailboxes, you can apply Microsoft Purview features such as Litigation Hold, eDiscovery, and Microsoft 365 retention policies to Android Archiver data. For example, you can search Android Archiver mobile communication by using eDiscovery or associate the mailbox that contains the Android Archiver connector data with a custodian in an eDiscovery (Premium) case. Using an Android Archiver connector to import and archive data in Microsoft 365 can help your organization stay compliant with government and regulatory policies.

## Overview of archiving Android mobile data

The following overview explains the process of using a connector to archive Android mobile data in Microsoft 365.

![Android Archiver connector workflow diagram showing data flow from mobile phones to Microsoft 365.](media/androidarchiverconnectorworkflow.png)

1. Your organization works with TeleMessage to set up an Android Archiver connector. For more information, see [Android Archiver](https://www.telemessage.com).
2. In real time, SMS, MMS, voice calls, and call logs from your organization's Android mobile phones are copied to the TeleMessage site.
3. The Android Archiver connector that you create in the [Microsoft Purview portal](purview-portal) connects to the TeleMessage site every day and transfers the Android data from the previous 24 hours to a secure Azure Storage location in the Microsoft cloud. The connector also converts the Android data to an email message format.
4. The connector imports the mobile communication items to the mailbox of a specific user. A new folder named Android Archiver is created in the specific user's mailbox, and the items are imported to the folder. The connector does mapping by using the value of the *User's Email address* property. Every email message contains this property, which is populated with the email address of every participant of the email message. In addition to automatic user mapping by using the value of the *User's Email address* property, you can also define a custom mapping by uploading a CSV mapping file. This mapping file should contain the mobile number and corresponding Microsoft 365 mailbox address for each user. If you enable automatic user mapping and provide a custom mapping, for every email item the connector first looks at custom mapping file. If it doesn't find a valid Microsoft 365 user that corresponds to a user's mobile number, the connector uses the user's email address property of the email item. If the connector doesn't find a valid Microsoft 365 user in either the custom mapping file or the *User's email address* property of the email item, the item won't be imported.

## Before you begin

Important

All partner third-party data connector configurations require a provisioned [service principal](/en-us/entra/architecture/service-accounts-principal) for the partner application. This requirement isn't applicable for native Microsoft third-party data connector configurations.

To provision a service principal using PowerShell, see [Provision a service principal for partner third-party data connectors](archive-third-party-data#provision-a-service-principal-for-third-party-data-connectors).

Some of the implementation steps required to archive Android communication data are external to Microsoft 365. You must complete these steps before you can create the connector in the Microsoft Purview portal.

- Order the [Android Archiver service from TeleMessage](https://www.telemessage.com) and get a valid administration account for your organization. You need to sign in to this account when you create the connector.
- Register all users that require the Android Archiver service in the TeleMessage account. When registering users, use the same email address that's used for their Microsoft 365 account.
- Install and activate the TeleMessage Android Archiver app on the mobile phones of your employees.
- Assign the Data Connector Admin role to the user who creates a Android Archiver connector. This role is required to add connectors on the **Data connectors** page in the Microsoft Purview portal. Multiple role groups include this role by default. For a list of these role groups, see [Roles in Microsoft Defender for Office 365 and Microsoft Purview](/en-us/microsoft-365/security/office-365-security/scc-permissions#roles-in-microsoft-defender-for-office-365-and-microsoft-purview-compliance). Alternatively, an admin in your organization can create a custom role group, assign the Data Connector Admin role, and then add the appropriate users as members. For instructions, see [Permissions in the Microsoft Purview portal](purview-permissions) and [Roles and role groups in Microsoft Defender for Office 365 and Microsoft Purview](/en-us/microsoft-365/security/office-365-security/scc-permissions).
- This data connector is available in GCC environments in the Microsoft 365 US Government cloud. Third-party applications and services might involve storing, transmitting, and processing your organization's customer data on third-party systems that are outside of the Microsoft 365 infrastructure and therefore aren't covered by the Microsoft Purview and data protection commitments. Microsoft makes no representation that use of this product to connect to third-party applications implies that those third-party applications are FedRAMP compliant.

## Create an Android Archiver connector

After completing the prerequisite tasks, create an Android Archiver connector in the Microsoft Purview portal. The connector uses the information you provide to connect to the TeleMessage site and transfer Android communication to the corresponding user mailboxes in Microsoft 365.

1. Sign in to the [Microsoft Purview portal](https://purview.microsoft.com).
2. Select **Settings** &gt; **Data connectors**.
3. Select **My connectors**, then select **Add connector**.
4. From the list, select **Android Archiver**.
5. On the **Terms of service** page, select **Accept**.
6. On the **Login to TeleMessage** page, enter the required information in the following boxes and then select **Next**.

    - **Username:** Your TeleMessage username.
    - **Password:** Your TeleMessage password.
7. After you create the connector, close the pop-up window and select **Next**.
8. On the **User mapping** page, enable automatic user mapping and select **Next**. If you need custom mapping, upload a CSV file, and select **Next**.
9. Review your settings, then select **Finish** to create the connector.

## Android Archiver connector limits

The connector supports importing attachments or items up to 10 MB.
