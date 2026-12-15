---
source: https://learn.microsoft.com/windows/security/cloud-services/windows-laps
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "dsn2++06eqEDRaTd5LltdyCL3wA="
last_modified: Sat, 05 Dec 2026 03:44:54 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/cloud-services/windows-laps
sha256: e6a5036f12a9a601e5b875b5e05326e45643b2658bf4b77c716c0180dd12c467
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Local Administrator Password Solution (LAPS)

## Windows Local Administrator Password Solution (LAPS) at a glance

Windows Local Administrator Password Solution (LAPS) is a feature that automatically manages and backs up the password of a local administrator account on Microsoft Entra joined and Active Directory-joined devices. It helps enhance security by regularly rotating and managing local administrator account passwords, protecting against pass-the-hash and lateral-traversal attacks.

Windows LAPS can be configured via group policy or with a device management solution like Microsoft Intune^[\[3\]](../overview#references)^.

Several enhancements have been made to improve manageability and security. Administrators can now configure LAPS to automatically create managed local accounts, integrating with existing policies to enhance security and efficiency. Policy settings have been updated to generate more readable passwords by ignoring certain characters and to support the generation of readable passphrases, with options to choose from three separate word source list and control passphrase length. Additionally, LAPS can detect when a computer rolls back to a previous image, ensuring password consistency between the computer and Active Directory.

### Learn more

- [Windows LAPS overview](/en-us/windows-server/identity/laps/laps-overview)
- [Windows LAPS policy settings](/en-us/windows-server/identity/laps/laps-management-policy-settings)
- [Windows LAPS CSP reference](/en-us/windows/client-management/mdm/laps-csp)
- [Microsoft Intune](microsoft-intune)
