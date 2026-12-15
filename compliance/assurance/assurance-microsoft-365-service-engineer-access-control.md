---
source: https://learn.microsoft.com/compliance/assurance/assurance-microsoft-365-service-engineer-access-control
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ipDGyxMxhJfemfNIGvAm6XomS0o="
last_modified: Fri, 04 Dec 2026 03:33:35 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-365-service-engineer-access-control
sha256: ab8e45531bcd57205a317803e592f4bb5a755d32cf1af760a719b6c4b5fa9f46
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft 365 service engineer access control - Microsoft Service Assurance

Zero Standing Access (ZSA) means that Microsoft service team personnel don't have any standing privileged access to the Microsoft 365 production environment or to customer data. When a Microsoft service team member wants to update the service or access customer data for any reason, they must submit a request justifying the need and receive approval from an authorized manager. At scale, it isn't feasible to manually provide and remove access as required to maintain Microsoft 365 services, so Microsoft developed an automated solution to manage privileged access as needed.

## Lockbox

Lockbox brokers all access to Microsoft 365 systems and customer data. This access control system uses a Just-In-Time (JIT) and Just-Enough-Access (JEA) model to provide service engineers with temporary privileged access to specified Microsoft 365 services and data. Additionally, all requests and actions are logged for auditing purposes and are accessible by using the [Office 365 Management Activity API](/en-us/office/office-365-management-api/get-started-with-office-365-management-apis) and the [Security and Compliance Center](https://protection.office.com/).

Before a Microsoft service engineer can connect to any Microsoft 365 systems or access customer data, they must submit an access request through Lockbox. This request can only be approved if certain criteria are met:

- The service engineer meets the [eligibility requirements for a service team account](assurance-microsoft-365-account-management),
- They belong to the Lockbox role associated with the work in the request,
- The requested access time doesn't exceed the maximum permitted time,
- They have a legitimate business justification,
- The requested resource they wish to access is within their work scope, and
- They receive manager approval

Once Lockbox verifies that all criteria are met, it grants temporary access to perform the specific action requested. After the time for the request elapses, Lockbox revokes the access.

![Lockbox flow.](../media/assurance-lockbox-flow.png)

Additionally, if a customer licenses and enables the [Customer Lockbox](/en-us/microsoft-365/compliance/customer-lockbox-requests) feature, an administrator in the customer tenant must approve any attempt from a Microsoft service engineer to access customer data. The need to access customer data can arise from both customer and Microsoft. For example, an incident raised by a customer might require access to their data to fix the issue or when Microsoft needs data access to apply a specific update.

Customers don't have any tools to initiate a Customer Lockbox request; they must submit a ticket to Microsoft that requires a Customer Lockbox request to be raised. A Customer Lockbox request raised by a Microsoft service engineer must be approved by a Microsoft Manager and an authorized administrator in the customer tenant.

![Customer lockbox flow.](../media/assurance-customer-lockbox-flow.png)

### Lockbox roles

To enforce separation of duties and the principle of least privilege, service engineers must belong to a Lockbox role that corresponds to their role on the team. You manage Lockbox roles within the Identity Management tool. These roles define the privileges and actions a service team member can be approved for through the Lockbox request process. Service team personnel must request to be a member of a Lockbox role and receive managerial approval. If approved, the employee's service team account is placed in a security group enforced by Active Directory (AD) and Microsoft Entra ID.

## Constrained management interfaces

Service engineers use two management interfaces to perform administrative tasks: Remote Desktop from a Secure Admin Workstation (SAW) through a secured Terminal Service Gateway (TSG) and Remote PowerShell. Within these management interfaces, access controls based on the approved Lockbox request and software policies place significant restrictions on which applications are executed and which commands and cmdlets are available.

## Remote Desktop

Service team members administrating their service by using Remote Desktop must connect from a SAW, specially designed and manufactured laptops managed by Microsoft specifically for this use case. Microsoft partners with suppliers to build SAWs, creating a short and secure supply chain. SAWs use hardened operating systems that are configured to limit all functionality except what is needed for defined management tasks. These limitations include disabling of all USB ports, strict application access lists, removal of email access, limiting internet browsing, and enforcing inactivity screensaver lockouts. Microsoft access control systems examine SAW machines periodically to ensure they're compliant with the latest security controls and automatically disables machines if they're determined to be non-compliant.

Service engineers are only permitted to connect to one TSG at a time and multiple sessions aren't allowed. However, TSGs allow Microsoft 365 service team administrators to connect to multiple servers, each with only one concurrent session, so that administrators can effectively perform their duties. Service team administrators don't have any permissions on the TSGs themselves. The TSG is used only to enforce multifactor authentication (MFA) and encryption requirements. Once the service team administrator connects to a specific server through a TSG, the specific server enforces a session limit of one per administrator.

Active Directory group policies establish usage restrictions, connection, and configuration requirements for Microsoft 365 personnel. These policies include the following TSG characteristics:

- Use only [FIPS 140-2](/en-us/compliance/regulatory/offering-FIPS-140-2) validated encryption
- Sessions disconnect after 15 minutes of inactivity
- Sessions automatically sign out after 24 hours

Connections to TSGs also require MFA by using a separate physical smart card. Service engineers are issued different smart cards for various platforms and secrets management platforms ensure secure storage of credentials. TSGs use Active Directory group policies to control who can log into remote servers, the number of allowed sessions, and idle timeout settings.

## Remote PowerShell

In addition to remote access by using specially configured TSGs, service team personnel with the Service Engineer Operations Lockbox role can access certain administrative functionality on production servers by using Remote PowerShell. To use this access, the user must be authorized for read-only (debug) access to the Microsoft 365 production environment. Privilege escalation is enabled the same way it's enabled for TSGs by using the Lockbox process.

For remote access, each datacenter has a load-balanced virtual IP that serves as a single point of access. The available Remote PowerShell cmdlets are based on the privilege level identified in the access claim obtained during authentication. These cmdlets provide the only administrative functionality accessible by users connecting by using this method. Remote PowerShell limits the scope of commands available to the engineer and is based on the level of access granted via the Lockbox process. For example, in Exchange Online, the Get-Mailbox cmdlet might be available, but the Set-Mailbox cmdlet wouldn't.

## Resources

- [Isolation in Microsoft 365](assurance-isolation-in-microsoft-365)
- [Microsoft pre-employment screening](assurance-pre-employment-screening)
- [Microsoft cloud background check](assurance-cloud-background-check)
