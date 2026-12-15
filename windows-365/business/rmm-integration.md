---
source: https://learn.microsoft.com/windows-365/business/rmm-integration
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e+l4HCIAYPr+P9vNXAZ/QUkq0/E="
last_modified: Sat, 05 Dec 2026 08:15:53 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/rmm-integration
sha256: bdf876970cea02b068209771cd8ddcf024f240f70f479891f207f35013b1f1db
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# RMM Integration

The RMM integration with Windows 365 Business lets supported Remote Monitoring and Management (RMM) providers deploy their RMM agent to Business Cloud PCs. This helps MSPs and customers manage Business Cloud PCs alongside other endpoints from their existing RMM experience.

## Set up overview

To set up an RMM integration for Windows 365 Business, complete the Microsoft setup steps first, then follow the partner-specific setup instructions for your RMM provider.

1. The MSP must have granular delegated admin privileges (GDAP) from the customer. For more information, see Customer approval of partner GDAP request in Partner Center.
2. Register an application in Microsoft Entra ID and grant the required permissions:

| API | Permission name | Type |
| --- | --- | --- |
| Azure Active Directory Graph | Directory.AccessAsUser.All | Delegated |
| Azure Active Directory Graph | User.Read | Delegated |
| Microsoft Graph | CloudPC.ReadWrite.All | Delegated |
| Microsoft Partner Center | user\_impersonation | Delegated |
| Azure Active Directory Graph | Directory.Read.All | Application |
| Microsoft Graph | Directory.Read.All | Application |
| Microsoft Graph | SecurityEvents.Read.All | Application |

1. Complete the remaining setup steps using your RMM provider’s documentation.

    | Partner | Supported product | Supported service plans | Setup documentation |
    | --- | --- | --- | --- |
    | NinjaOne | NinjaOne RMM | Windows 365 Business | [NinjaOne Windows 365 deployment documentation](https://www.ninjaone.com/docs/endpoint-management/windows-365-deployment/) |
    | Kaseya / Datto | Datto RMM | Windows 365 Business | [Datto RMM Microsoft 365 Integration documentation](https://rmm.datto.com/help/en/Content/3NEWUI/Setup/Integrations/Microsoft365Integration.htm) |

Note

Partner setup experiences are owned by the RMM provider. For Datto RMM, Windows 365 Cloud PC agent deployment settings are available in the Microsoft 365 integration experience. See the Datto RMM setup documentation for the latest navigation and setup steps.
