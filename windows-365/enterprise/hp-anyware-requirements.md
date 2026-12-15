---
source: https://learn.microsoft.com/windows-365/enterprise/hp-anyware-requirements
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Oy7Hwq3w3zT7j8DevqmgQP++uis="
last_modified: Sat, 05 Dec 2026 08:16:09 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/hp-anyware-requirements
sha256: 79c5a1c12126eff97c0fdf27b38c8e212aab01683dc580394abcae48e5b3f4c1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements for using HP Anyware for Windows 365 Enterprise

To use HP Anyware for Windows 365, you must meet the following requirements:

## HP Anyware requirements

- HP Anyware Standard or HP Anyware Professional
- Cloud PCs must have access to:
    - https://cas.teradici.com on TCP 443 for Broker connectivity.
- Consult the [Anyware Session Planning Guide](https://www.teradici.com/web-help/pcoip/session_planning_guide/2023.12/network/network_requirements/) for more requirements.

## Microsoft requirements

- Microsoft Intune entitlement
- Microsoft Entra domain in the same tenant as Microsoft Intune
- Windows 365 Enterprise licenses in the same tenant as Microsoft Intune
- Azure admin account:
    - Intune Administrator for required authorizations in HP Anyware Service.
    - Intune Administrator for enabling the HP Anyware connector in Microsoft Intune.
    - For more information about the Windows 365 requirements, see [Windows 365 requirements](requirements).

## Supported configurations

HP Anyware for Windows 365 supports integrating with Windows 365 deployments for Microsoft Entra joined Cloud PCs and Microsoft Entra hybrid joined Cloud PCs. Also, the supported identity providers include Microsoft Entra ID and Okta.
