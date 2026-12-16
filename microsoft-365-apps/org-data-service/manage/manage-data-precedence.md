---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/manage-data-precedence
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "TlH+ufXCs4+fSux2n2Qz2TvQOLo="
last_modified: Sat, 05 Dec 2026 18:03:32 GMT
learn_updated_at: 2026-09-09T05:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/manage/manage-data-precedence
sha256: a9e92bedc99136c13a2a016a534560535b0e78e9aaac843861bdeccaba63165a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage data precedence for organizational data - Microsoft 365 Apps

Profile source precedence lets tenant admins control the source of profile data for their organization's users. Profile data might originate from Microsoft Entra ID, Microsoft 365 Organizational Data Service, user profile synchronization, or other sources. When multiple sources provide overlapping data, a tenant administrator can configure the authoritative source of profile data for users in their organization. [Learn more](/en-us/graph/profilepriority-configure-profilepropertysetting).

The following guide explains how to configure profile source precedence in Microsoft 365 Organizational Data Service.

## How to assign data precedence

*Applies to: Microsoft 365 Global Administrator*

To use the value from organizational data in the Microsoft 365 User Profile, you can override the default precedence. To update data precedence:

1. In the Microsoft 365 admin center, navigate to **Microsoft 365 Organizational Data Service**.
2. On the left, select **Settings**.
3. Under **Data prioritization**, select **Edit data prioritization**.

    [![Screenshot that shows how to prioritize organizational data on the Settings page.](../media/modis-data-precedence-01.png)](../media/modis-data-precedence-01.png#lightbox)
4. Use the arrows in the table to re-order the list of connectors based on how you'd like to prioritize the data.

    ![Screenshot that shows how to re-order the list of connectors.](../media/data-precedence-settings.png)
5. At the bottom, select **Save**.
6. Confirm you've read and understand the change and impact to Microsoft 365 User Profile data. Select **Confirm change**.

Note

Any connectors you set up previously are also shown in the list, identified as a **Legacy** connector. Data prioritization for any new connectors you create in Microsoft 365 Organizational Data Service can't be ordered below this **Legacy** connector. If you previously set up a connector operating on a refresh schedule, such as the SAP SuccessFactors connector, it's listed automatically as a new connector once the import completes. The new connector is shown as **Microsoft 365 Organizational Data Service - [connector type]**. However, if you have multiple new connectors, they're all shown under **Microsoft 365 Organizational Data Service**.

The data precedence you assign **only** impacts the returned value in Microsoft 365 services and non-Microsoft services when there are different values for the same attribute from different sources. For example, using the preceding example, let's say an end user has "Software Engineer" as the **jobTitle** property in Microsoft Entra ID, and the Organizational Data Source Administrator for your organization uses the Microsoft 365 Organizational Data Service feature to upload a value of "Senior Software Engineer" for the **Microsoft\_JobTitle** attribute for that same end user. If you assign data precedence to organizational data, when an experience like Profile cards in Microsoft 365 queries the Microsoft 365 User Profile to get the **jobTitle** property for that end user, "Senior Software Engineer" is returned instead of "Software Engineer."

To ensure that the data in the Microsoft 365 User Profile remains up to date and accurate, we recommend that you upload refreshed organizational data regularly (for example, weekly). This regular upload prevents the data in the user profile from becoming stale when compared to the data in your organization's human capital management systems.

Ensure that the data you upload matches attribute names and descriptions listed in the [Attribute reference](../import/orgdata-attributes). Also avoid uploading sensitive personal data.

## How to un-assign data precedence

*Applies to: Microsoft 365 Global Administrator*

If you changed the default data precedence to Microsoft 365 Organizational Data Service, and you want to change it back to Entra, follow these steps:

1. In the Microsoft 365 admin center, navigate to **Microsoft 365 Organizational Data Service**, then on the left select **Settings**.
2. Under **Data prioritization**, select **Edit data prioritization**.
3. Use the arrows in the table to re-order the list of connectors based on how you'd like to prioritize the data.
4. At the bottom, select **Save**.
5. Confirm you've read and understand the change and impact to Microsoft 365 User Profile data. Select **Confirm change**.
