---
source: https://learn.microsoft.com/windows-365/enterprise/3p-partner-responsibilities
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bLsV2momIMDRV10+fGg1ndahFx0="
last_modified: Sat, 05 Dec 2026 08:15:54 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/3p-partner-responsibilities
sha256: bf59e88f380d7308f8c412b7e79cd91da75e81d0e0587c5a8d300249c0ca7ba9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Partner, Microsoft, and customer roles and responsibilities in Windows 365

There is a clear divide of responsibilities between Microsoft, third-party partners, and customers.

- **Infrastructure security and compliance**: Microsoft is responsible for the security and compliance of the cloud infrastructure.
- **Partner agents**:

    - Partners (Citrix, Omnissa, HP Anyware) are responsible for operating and maintaining their agents, connection protocols, and workspace portals.
    - Microsoft is responsible for installing partner agents to Cloud PCs upon partner license assignment.
- **Cloud security and compliance**: Customers are responsible for managing and configuring security and compliance in the cloud according to their specific needs and risk tolerance.

For complete information about the split responsibilities between Microsoft and customers, reference [Microsoft and customer responsibilities for Windows 365 | Microsoft Learn.](/en-us/windows-365/customer-microsoft-responsibilities)

[![Chart that outlines the responsibilities between Microsoft, Partners, and Customers when using a partner-enabled Cloud PC solution.](media/3p-partner-responsibilities/image.png)](media/3p-partner-responsibilities/image.png#lightbox)

## Partner Responsibilities

**Connection protocol connectivity infrastructure**: Partner is responsible for the protocol infrastructure that connects end-users to their Cloud PCs. For Citrix specifically, user connections no longer go through Microsoft’s AVD/DS gateways. Omnissa and HP do not block DS.

**Software (agent and client):** Partners are responsible for developing, updating, and maintaining the agents (installed on Cloud PCs) and the workspace portal.

**Security and compliance:** Partners are responsible for the security, compliance, and reliability of their services and software.

**Support and troubleshooting:** Partners provide customer support for issues related to their portion of the solution. In general, any connectivity issue over partner protocol is handled by the partner’s support team.

## Customer Responsibilities

**Licensing**: Customers must procure, manage, and assign the appropriate licenses for both Windows 365 and partner solutions.

## Microsoft, Partner, and Customer Shared Responsibilities

**Support and troubleshooting:** Microsoft provides platform-level support. Partners provide support specifically towards workspace portals and connection protocols. If an investigation finds that the root cause lies with the partner’s service, Microsoft will advise the customer to contact the partner and vice versa. Customers handle OS-level issues, application troubleshooting, and user-related concerns.

**User management and authentication**: Partners and customers share the responsibilities of managing user accounts, access permissions, and identity security.
