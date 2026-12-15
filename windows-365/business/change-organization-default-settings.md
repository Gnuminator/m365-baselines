---
source: https://learn.microsoft.com/windows-365/business/change-organization-default-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AIP4UnNqbMK37C7LDna/BzydX28="
last_modified: Fri, 04 Dec 2026 06:36:17 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/change-organization-default-settings
sha256: a304f94f940584781c05db3353fdc76d37eb540d21e74527d91c80dd0a3d8882
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change organizational default settings in Windows 365 Business

By default, new Cloud PCs are created with the following settings:

- **Single sign-on**: Off
- **Account type**: Standard User
- **Operating system**: Windows 11
- **Language and region**: English (United States)
- **Enroll new Cloud PCs in Intune**: Off

You can change these defaults by following these steps:

1. Sign in to https://windows365.microsoft.com with an account that has the Windows 365 Administrator role.
2. Select **Your organization’s Cloud PCs** &gt; **Update organization settings**.
3. Select your preferred option for the following settings:
    - **Single sign-on**: Select this option to enable a single sign-on experience for users when accessing their Cloud PC. Before turning this option on, review the information to [configure single sign-on](configure-single-sign-on).
    - **Account type**: Standard User or Local Administrator.
    - **Operating system**: Windows 11 (recommended) or Windows 10.
    - **Language and region**: Sets the display language, time/date formats, and automatically installs any [Features on Demand](/en-us/windows-hardware/manufacture/desktop/features-on-demand-language-fod) like text-to-speech and speech recognition. If the user signs in and doesn't see the correct language, [reset](remotely-manage-business-cloud-pcs) the Cloud PC.
    - **Enroll new Cloud PCs in Intune**: Select this option to automatically enroll new Cloud PCs in Intune. This option is only visible to admin accounts that have:
        - An Intune license subscription. For more information, see [Microsoft Intune licensing](/en-us/mem/intune/fundamentals/licenses).
        - [Set up Intune](/en-us/mem/intune/fundamentals/setup-steps) through step 6 (Set the MDM authority).
4. Select **Save**.

When single sign-on is modified, it applies to all new and existing Cloud PCs. For all the other options, the option only applies to new Cloud PCs created after the chosen setting was modified. When these settings are changed, they won’t change the operating system, account type, language/region, or Intune enrollment of existing Cloud PCs.

You can also change your organization's default settings in the Microsoft 365 admin center. For more information, see [Change your organization's address, technical contact, and more](/en-us/microsoft-365/admin/manage/change-address-contact-and-more).

## Notes

### Operating system

The 1 vCPU/2 GB RAM/64 GB storage license doesn’t support the Windows 11 minimum hardware requirements. When this license is assigned to a user, they'll always receive a Windows 10 Cloud PC.

### Language and region

To change the language settings on an already-created Cloud PC, see [Language packs for Windows 10](https://support.microsoft.com/windows/language-packs-for-windows-a5094319-a92d-18de-5b53-1cfc697cfca8#WindowsVersion=Windows_10) and [Language packs for Windows 11](https://support.microsoft.com/windows/language-packs-for-windows-a5094319-a92d-18de-5b53-1cfc697cfca8#WindowsVersion=Windows_11).

### Enrolling Cloud PCs in Intune

To enroll devices that have already been created, ask your users to follow this [guide for enrollment in Intune](/en-us/mem/intune/enrollment/quickstart-enroll-windows-device).

Windows 365 Enterprise-specific features, like custom images and provisioning policies, aren’t available to Windows 365 Business customers, even if Cloud PCs are enrolled in Intune.
