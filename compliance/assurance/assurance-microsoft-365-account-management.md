---
source: https://learn.microsoft.com/compliance/assurance/assurance-microsoft-365-account-management
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "D145PTwnT8KdtHfXG5UJXDWAUrc="
last_modified: Sat, 05 Dec 2026 08:23:06 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-365-account-management
sha256: c65777f7c7715c6d86932c9bd5ddc3de1d136c5f132a9d04d6fe2ac5c96dbe9d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Account management in Microsoft 365 - Microsoft Service Assurance

Microsoft invests heavily in systems and controls that automate most Microsoft 365 operations while intentionally limiting the need for direct access to servers and customer data by service personnel. Humans govern the service and software operates the service. This structure enables Microsoft to manage Microsoft 365 at scale and minimizes the risks of both internal and external threats. Microsoft approaches access control with the assumption that everyone is a potential threat to Microsoft 365 services and customer data. For this reason, the Zero Standing Access (ZSA) principle lays the foundation for the entire access control structure used by Microsoft 365.

By default, Microsoft personnel have zero standing privileged access to any Microsoft 365 environment or customer data for an organization. Only through a robust system of checks and approvals can service team personnel gain privileged access with a narrow action and time scope. Through this system, Microsoft significantly reduces the potential for Microsoft 365 service personnel and attackers to gain unauthorized access or cause malicious or accidental harm to Microsoft services and customers.

## Account types

Microsoft 365 meets all organizational missions and business functions by using three categories of accounts: service team accounts, service accounts, and customer accounts. Managing these accounts is a shared responsibility between Microsoft and customers. Microsoft manages both service team and service accounts, which are used to operate and support Microsoft products and services. Customers manage customer accounts and can tailor account access to meet their internal access control requirements. Microsoft corporate accounts are considered customer accounts in this model and are managed by Microsoft.

![Shared responsibility for accounts](../media/assurance-shared-responsibility-for-accounts.png)

## Microsoft-managed accounts

**Service team accounts** are used by Microsoft 365 service team personnel developing and maintaining Microsoft 365 services. These accounts don't have standing privileged access to Microsoft 365 services. Instead, they can request temporary and limited privileged access to perform a specified job function. Not every service team account can perform the same actions. Separation of duties is enforced by using role-based access control (RBAC). Roles ensure that service team members and their accounts have only the minimum access required to perform specific job duties. Additionally, service team accounts can't belong to multiple roles where they can act as the approver for their own actions.

**Service accounts** are used by Microsoft 365 services to authenticate when communicating with other services through automated processes. Just as service team accounts are only given the minimum access necessary to perform the specific personnel's job duties, service accounts are only granted the bare minimum access needed for their intended purpose. Additionally, multiple types of service accounts are designed to fulfill a specific need. One Microsoft 365 service might have multiple service accounts, each with a different role to perform.

## Customer-managed accounts

**Customer accounts** are used to access Microsoft 365 service and are the only accounts each customer is responsible for. Customers must create and manage the accounts in their organization to maintain a secure environment. Management of customer accounts is done through Microsoft Entra ID or federated with on-premises Active Directory (AD). Each customer has a unique set of access control requirements they must meet, and customer accounts grant each customer the ability to satisfy their individual needs. Customer accounts can't access any data outside of their customer organization.

## Service team account management

Microsoft 365 manages service team accounts throughout their lifecycle by using an account management system called Identity Management (IDM). IDM uses a combination of automated verification processes and managerial approval to enforce the security requirements related to service team account access.

Service team members don't automatically get a service team account. They must first meet eligibility requirements and get approval from an authorized manager. To be eligible for a service team account, service team personnel at a minimum must first go through [pre-employment personnel screening](assurance-pre-employment-screening), a [cloud background check](assurance-cloud-background-check), and complete all standard and required role-based training. Additional eligibility requirements might be necessary depending on the scenario. Once all eligibility requirements are met, a request for a service team account can be made and must be approved by an authorized manager.

![Personnel screening process](../media/assurance-personnel-screening-process.png)

IDM is also responsible for tracking the periodic rescreening and training needed to maintain a service team account. The Microsoft cloud background check must be completed every two years and all training material must be reviewed annually. If either of these requirements isn't satisfied by the expiration date, their eligibility is revoked and the service team account is automatically disabled.

Additionally, [personnel transfer and termination](assurance-employee-transfer-termination) automatically update service team account eligibility. Changes made in the Human Resources Information System (HRIS) trigger IDM to take action, which varies depending on the situation. Personnel transferring to another service team have an expiration date set for their eligibilities. The service team member must submit a request to maintain eligibilities and get approval from their new manager. Terminated personnel automatically have all eligibilities revoked and their service team account disabled on their last day. An urgent request for account revocation can be made for involuntary terminations.

By default, service team accounts have limited read access to broad system metadata used for regular troubleshooting. Additionally, baseline service team accounts can't request privileged access to Microsoft 365 or customer data. You must make another request for the service team account to be added to a role that allows the service team member to request elevated privileges to perform specific tasks and operations.
