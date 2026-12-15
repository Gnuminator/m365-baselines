---
source: https://learn.microsoft.com/windows-365/business/apps-install-admin
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UDoE2n3Xr8ZHdnCoGUb5kCg86YY="
last_modified: Fri, 04 Dec 2026 07:52:02 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/apps-install-admin
sha256: 9d753a5b547c45ba5a2cf477969a7a163687d81dbd9dfdd64742fcd33ffa3bd1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Admins deploying apps to Windows 365 Business Cloud PCs

Admins can deploy apps to users' Cloud PCs by first enrolling Windows 365 Business Cloud PCs into [Microsoft Intune](/en-us/mem/intune/fundamentals/what-is-intune#key-features-and-benefits).

## Requirements

- You must have the Windows 365 Administrator role.
- An Intune license subscription. For more information, see [Microsoft Intune licensing](/en-us/mem/intune/fundamentals/licenses).

## Change setting to allow admins to enroll Cloud PCs in Intune

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Make sure that the [Mobile Device Management Authority in Intune is set to Intune MDM Authority](/en-us/mem/intune/fundamentals/mdm-authority-set).
3. Sign in to https://windows365.microsoft.com and select **Update organization settings**.
4. Select **Enroll new Cloud PCs in Microsoft Intune** &gt; **Save**.

After enrolling Cloud PCs in Intune, you can add apps as explained in [Add Microsoft 365 Apps to Windows 10/11 devices with Microsoft Intune](/en-us/mem/intune/apps/apps-add-office365).

Note

Enrolling Windows 365 Business Cloud PCs into Intune won't grant access to the **Cloud PC creation** page in Intune. Nor will enrollment grant access to any Windows 365 Enterprise-specific features like connection reports in Endpoint Analytics, custom images, provisioning policies.
