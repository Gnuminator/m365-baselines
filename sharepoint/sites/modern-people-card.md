---
source: https://learn.microsoft.com/sharepoint/sites/modern-people-card
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dg/6e6FJlWTQpFtFUEXsw3LnUOo="
last_modified: Fri, 04 Dec 2026 19:28:18 GMT
learn_updated_at: 2025-09-05T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/modern-people-card
sha256: aefdeba92312694cc898c98102edcd70af12a07dd71293d50eaaa6d9ef61320f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Modern People Card - SharePoint Server

**APPLIES TO:**![no-img-13](../sharepointserver/media/no.png)2013 ![no-img-16](../sharepointserver/media/no.png)2016 ![no-img-19](../sharepointserver/media/no.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

This article describes the "Modern People Card" feature, which is one of the new features introduced in the SharePoint Server Subscription Edition Version 25H2 feature update.

Note

The Modern People Card was initially introduced in SharePoint Server Subscription Edition Version 25H2, with availability limited to SharePoint farms configured for the Early release ring. Beginning with Version 26H1, the feature is available to all farms, regardless of whether they're configured for Early release or Standard release.

## Modern People Card

This feature enhances the user experience in Lists and Document Libraries by displaying essential user information directly within the interface. When you hover over or select a user field, the People Card appears, offering a compact and informative view.

![UserInfo](../sharepointserver/media/modern-people-card-user-info.png)

### Displayed Information

The Modern People Card presents the following details (fields not populated are omitted):

- Basic Information
    - Avatar
    - Name (for example, user01)
    - Job (for example, software engineer)
    - Department (for example, SharePoint Server)
- Contact Information
    - Sip Address (for example, user01-sip-address)
    - Phone (for example, 123456789)
    - Email (for example, user01​@microsoft.com)
- Reporting Structure
    - Manager Avatar
    - Manager name (for example, user03)
    - Manager job (for example, leader)

When a user selects a contact item (such as an email address or phone number), the default application launches or prompts the user to choose one. For example, clicking on the email address might open Outlook with the recipient prefilled.

## How to Configure User Information

User data displayed in the Modern People Card is sourced from:

- **User Profile Service Application (UPA)**
- **Active Directory (AD)**

### User Profile Service Application

To configure user profiles:

1. Navigate to **Central Admin &gt; Application Management &gt; Manage service applications &gt; User Profile Service Application &gt; Manage User Profiles**.

    [![ManageUserProfiles](../sharepointserver/media/modern-people-card-manage-user-profiles.png)](../sharepointserver/media/modern-people-card-manage-user-profiles.png#lightbox)
2. Add or edit User Profiles. ![EditUserProfile](../sharepointserver/media/modern-people-card-edit-user-profile.png)

    The following table maps User Profile properties to People Card fields:

    | User Profiles Properties | Information in People Card |
    | --- | --- |
    | AccountName | Name (without domain) |
    | SPS-JobTitle | Job |
    | SPS-Department | Department |
    | PictureURL | Avatar |
    | WorkPhone | Phone |
    | SPS-SipAddress | Sip Address |
    | WorkEmail | Email |
    | Manager | Manager |

    Note

    - Manager details (for example, job title) must be configured in the manager's own profile.
    - Set visibility to "Show to Everyone" for fields like SPS-Department to ensure they appear on the card.

### Active Directory

If a user exists in AD but not in User Profile Service Application, the user's email is shown on the People Card if it's set in Active Directory. This email is also be used as the SIP address.
