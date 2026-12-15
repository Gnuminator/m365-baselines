---
source: https://learn.microsoft.com/windows-365/enterprise/requirements-omnissa-horizon
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2crnl8MYRYLgbHH3pozzJ8f1xnI="
last_modified: Sat, 05 Dec 2026 08:16:18 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/requirements-omnissa-horizon
sha256: 3355600e7b538b021d1a3cd6a9f575ed8692b122e6b1c0d05da87890a08378d2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Requirements to set up Omnissa Horizon for Windows 365 Enterprise

To use Omnissa Horizon for Windows 365, you must meet the following requirements:

## Omnissa requirements

- An Omnissa Horizon Cloud Service – Next Gen tenant
- A Horizon Cloud Service Subscription that includes:
    - Horizon Universal Licenses for Apps
    - Horizon Universal License for Desktops and Apps support brokering to Windows 365 Cloud PCs
- An Omnissa Cloud Service Portal (CSP) account
- The same identity provider access being used by your Windows 365 Tenant
- Tenant to tenant connectivity
- Entitle users
- Cloud PC Must have access to the following ports:
    - Agent facing: 8444
    - Client facing: 443 and 8443
- Omnissa UAG as a Service (Preview) is required for brokering to Windows 365 Cloud PCs. It's enabled by default when you turn on the Windows 365 provider type in Horizon Cloud Service – next-gen.
- The customer must have a bring-your-own-network (BYON) and use an Azure network connection.

## Microsoft requirements

- Microsoft Intune entitlement
- Microsoft Entra domain in the same tenant as Microsoft Intune
- Windows 365 Enterprise licenses in the same tenant as Microsoft Intune
- Azure admin account:
    - Intune Administrator for required authorizations in the Omnissa Cloud.
    - Intune Administrator for enabling the Omnissa connector in Microsoft Intune.
    - For more information about the Windows 365 requirements, see [Windows 365 requirements](requirements).

## Supported configurations

Omnissa Horizon for Windows 365 supports integrating with Windows 365 deployments with for Microsoft Entra joined Cloud PCs and Microsoft Entra hybrid joined Cloud PCs.
