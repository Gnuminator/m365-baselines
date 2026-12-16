---
source: https://learn.microsoft.com/microsoft-365-apps/end-of-support/end-of-support-32bit-arm
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "pJrndT/DY406GFNj8tgxQW/zwZw="
last_modified: Fri, 04 Dec 2026 05:18:32 GMT
learn_updated_at: 2026-12-02T19:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/end-of-support/end-of-support-32bit-arm
sha256: 97fb486993fa5c966deae94b852e480506f349d80babd7cfae0bc8702cb37b3f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# End of Support for 32-bit Microsoft 365 Apps on Windows Arm-based PCs - Microsoft 365 Apps

Support for the 32-bit edition of Microsoft 365 Apps on Windows Arm-based devices is ending. New feature updates stopped in October 2025, and security updates end in December 2026.

If your organization has Windows Arm-based devices running the 32-bit edition of Microsoft 365 Apps, upgrade to the 64-bit edition to continue receiving feature and security updates. Upgrading doesn't require purchasing a new license.

Note

The 64-bit edition of Microsoft 365 Apps for Windows Arm-based PCs requires Windows 11.

## For End Users

Users can follow the detailed instructions in [End of support for 32-bit Microsoft 365 Apps on Windows Arm-based PCs](https://support.microsoft.com/office/1b4d51b7-7bf3-406e-9fe7-d913e31efdd6).

## For Managed Deployments

For managed deployments, installing Microsoft 365 Apps with the Office Deployment Tool, Intune, or Configuration Manager removes the 32-bit edition on Windows Arm-based PCs and installs the 64-bit edition.

For advanced detection, the following registry value can determine whether a Microsoft 365 Apps installation is 32-bit or 64-bit:

```
HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Office\ClickToRun\Inventory\Office\OfficePackageArchitecture
```

If this key is present with a value of `x86` on a Windows Arm-based PC, the device should be upgraded to the 64-bit edition.
