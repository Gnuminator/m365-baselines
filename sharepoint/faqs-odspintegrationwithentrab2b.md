---
source: https://learn.microsoft.com/sharepoint/faqs-odspintegrationwithentrab2b
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Gwgk+hwESYW3LhG8xpmIoOPyruU="
last_modified: Fri, 04 Dec 2026 04:13:24 GMT
learn_updated_at: 2026-10-07T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/faqs-odspintegrationwithentrab2b
sha256: 74f27fbee02d86faf35eb9c2a8ed5b1ac44aa74207fe45d7901c397322a61702
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frequently Asked Questions: Improvements to external sharing in OneDrive and SharePoint - SharePoint in Microsoft 365

1. **Is OTP being retired as a supported authentication method for guests?**

    SharePoint Online (SPO) one-time passcode (OTP) authentication will be retired for commercial tenants during October 2026. Microsoft Entra B2B email one-time passcode (OTP) authentication isn't being retired.

    When enabled, Microsoft Entra B2B email OTP is a fallback for guests who can't sign in through another supported authentication method. For more information, see [Email one-time passcode authentication](/en-us/entra/external-id/one-time-passcode).
2. **Can I opt out of this change?**

    No. Commercial tenants can't opt out of SharePoint OTP retirement or disable Microsoft Entra B2B integration for new external sharing.
3. **Can I choose when SharePoint OTP is retired for my tenant?**

    No. Retirement rolls out to commercial tenants during October 2026. Tenants are selected automatically, and you can't choose a specific date.
4. **Do all previously shared links need to be reshared?**

    No. External users with a matching Microsoft Entra B2B guest account in your directory retain access to previously shared links. If a guest account is missing, you can create one in Microsoft Entra B2B, or share or reshare at least one file, folder, or site to create the guest account automatically. You don't need to reshare each item individually.
5. **How can I identify guests who don't have a guest account yet?**

    At site level, use the external sharing report to get a list of guests invited via SPO OTP who do not yet have a Microsoft Entra B2B guest account. Refer to the "User E-mail" column. [Learn more](/en-us/sharepoint/sharing-reports). For guests without a Microsoft Entra B2B guest account, you can proactively create the account in your directory to retain access to all previously shared files.
6. **Do I need to enable Microsoft Entra B2B integration for my commercial tenant?**

    No. Integration is already enabled for new external sharing in commercial tenants. The `EnableAzureADB2BIntegration` setting no longer controls sharing behavior for these tenants, and the integration can't be disabled.
7. **Are duplicate guest accounts created?**

    No. If a Microsoft Entra B2B guest account already exists for a collaborator outside your organization, a duplicate is not created.
8. **Do my guest users retain access to files shared before the integration?**

    External users with a matching Microsoft Entra B2B guest account in your directory retain access. Once SharePoint OTP retirement reaches your commercial tenant during October 2026, users without a matching guest account receive access denied on previously shared **Specific people** links. See FAQ #9 for how to restore access.
9. **How is a guest account created in my directory?**

    An administrator can create a Microsoft Entra B2B guest account using the email address associated with the original sharing link. Alternatively, a user with sharing permissions can share or reshare at least one file, folder, or site with the external user. This automatically creates the guest account in Microsoft Entra B2B.

    Once a matching guest account exists, the external user can access previously shared links without each item being reshared.
10. **Is there any impact on Anyone/Anonymous links?**

    No, SPO OTP retirement and use of Entra B2B for external sharing does not impact Anyone/Anonymous links.
