---
source: https://learn.microsoft.com/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "hS+NJJXPC3BcVb43YlErauzo0sU="
last_modified: Wed, 09 Dec 2026 23:19:30 GMT
learn_updated_at: 2026-12-09T21:29:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/outlook-for-ios-and-android/outlook-for-ios-and-android
sha256: ab5ec2ca4399645215643df62635f8505612db42efa5bc4e16c896f085448f54
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Outlook for iOS and Android in Exchange Online

The Outlook app for iOS and Android is designed to bring together email, calendar, contacts, and other files, enabling users in your organization to do more from their mobile devices. This article provides an overview of the architecture, so that administrators can deploy and maintain Outlook for iOS and Android in their organizations.

Note

The [Outlook for iOS and Android Help Center](https://support.microsoft.com/office/cd84214e-a5ac-4e95-9ea3-e07f78d0cde6) is available for users, including help for using the app on specific devices and troubleshooting information.

## Outlook for iOS and Android architecture

The Outlook for iOS and Android app is fully powered by the Microsoft Cloud. All Office 365 Enterprise, Government, Business, and Education accounts are supported natively, which means there's no mailbox data cached outside of Microsoft 365 or Office 365. Data simply stays in its current Exchange Online mailbox, and it's secured with TLS version 1.2 over HTTPS connections end-to-end, between Microsoft 365 or Office 365 and the app. Outlook for iOS and Android is fully delivered through Microsoft services that provide a strong commitment to security, privacy, and compliance.

The Microsoft 365- or Office 365-based architecture provides the following benefits:

1. **Data locality**: User mailbox data stays in place, and therefore continues to respect the data locality and regionality promises of Microsoft 365 or Office 365 for data at rest. In other words, the user's mailbox data is stored within the region in which the tenant (or mailbox in the case of a [Multi-Geo](/en-us/microsoft-365/enterprise/multi-geo-capabilities-in-exchange-online) tenant) is located.
2. **Device ID**: Each Outlook for iOS and Android connection registers in the Microsoft 365 or Office 365 Admin console and is able to be managed as a unique connection.
3. **Modern Authentication (OAuth)**: Outlook for iOS and Android leverages Modern Authentication (OAuth) to protect user's credentials. Modern authentication provides Outlook for iOS and Android with a secure mechanism to access Microsoft 365 or Office 365 data without ever touching a user's credentials. At sign in, the user authenticates directly against an identity platform (either Microsoft Entra ID or an on-premises identity provider like ADFS) and receives an access token in return, which grants Outlook for iOS and Android access to the user's mailbox or files. At no time does the service have access to the user's password in any form.
4. **Enterprise Mobility + Security support**: Customers can take advantage of Microsoft Enterprise Mobility + Security (EMS) including Microsoft Intune and Microsoft Entra ID P1 or P2, to enable conditional access and Intune app protection policies, which control and secure corporate messaging data on the mobile device.

Within the Microsoft 365- or Office 365-based architecture, Outlook for iOS and Android uses the native Microsoft sync technology as the protocol for data synchronization.

![new synch image.](../../exchangeonline/media/newsync.png)

The native Microsoft sync technology offers several benefits:

1. **Eliminates middle tier services**: Data synchronization with the native Microsoft sync technology occurs between the app and Microsoft 365 or Office 365, eliminating the need for any middle tier services.
2. **Latency reduction**: By replacing the proprietary Outlook device API and Stateless Protocol Translator, there's a reduction in end-to-end latency between the app and Microsoft 365 or Office 365.
3. **Additional instance support**: Removing the intermediary Stateless Protocol Translator for data connections enables Microsoft to support other unique Microsoft 365 or Office 365 instances, like Office 365 Government Community Cloud High and Office 365 Department of Defense, that were previously blocked from using Outlook for iOS and Android.
4. **Protocol consolidation**: Today, each Outlook client platform utilizes a different data sync protocol, which hinders the ability to innovate and deploy new features quickly across all Outlook clients. The native Microsoft sync technology that Outlook for iOS and Android is adopting has been in use by the native Windows 10 mail client for many years, and Outlook for Mac will use this technology in the future.
5. **Unlocking new features**: The native Microsoft sync technology enables Outlook for iOS and Android to take advantage of native Microsoft 365 or Office 365 features it doesn't support today, such as S/MIME, sensitivity labels, and shared mailboxes. These and more Microsoft 365 or Office 365 features will roll out soon after the architecture update.
