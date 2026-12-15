---
source: https://learn.microsoft.com/compliance/assurance/assurance-employee-transfer-termination
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pyfff85dEwBT2oy5us2O/cOiFig="
last_modified: Sat, 05 Dec 2026 08:23:04 GMT
learn_updated_at: 2026-01-27T23:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/assurance/assurance-employee-transfer-termination
sha256: 9d5f605cb6296f44bf671b2fc69a19ec42785d4960680d96a794c2e845297cf3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft employee transfer and termination - Microsoft Service Assurance

Microsoft, like every other organization, handles employee transfers and terminations as a part of its normal business operation. When an employee changes positions or leaves the company, it's essential to either revoke their access privileges and eligibilities entirely or revoke those access privileges and eligibilities that are no longer necessary for their new role in a timely manner. To facilitate efficient access changes and revocations, Microsoft uses standardized procedures and automated processes to coordinate the Human Resources Information System (HRIS) with the Identity Management (IDM) system. Automated orchestration between these two systems is essential to maintaining operational consistency, preventing privilege creep, and reducing risks related to insider threats.

Microsoft online services are designed to operate without standing administrative access to production environments. Instead, they use a Just-In-Time (JIT), Just-Enough-Access (JEA) model to provide engineers with the temporary role-based access needed to support their service.

To learn more about how Microsoft implements this access system, see [Identity and access management](assurance-identity-and-access-management).

## Transfer and reassignment

Employee transfers start when the employee's manager submits a transfer transaction request. The manager creates a requisition and works with Global Talent Acquisition for the offer letter process. Once the employee accepts the offer for the new role, HR services completes the transfer in the HR core tools. This action triggers IDM to set an expiration date for all the employee's eligibilities. The employee must submit a request and get approval from their new manager to keep their eligibilities. If the employee doesn't submit a request or get manager approval, the transferred employee's eligibilities are revoked. For transfers that include specific security implications, system accesses and security group memberships are reevaluated immediately to reflect the employee's new role.

## Termination

Microsoft uses clearly defined policies and procedures to promptly revoke physical and logical access to Microsoft systems and resources when an employee is terminated. When an employee gives their notice, the employee's manager enters the termination date into the HRIS. After the employee's last working day, the HRIS marks the employee as terminated and shares the information with IDM. IDM automatically removes all service team accounts and eligibilities.

For involuntary terminations, HR works with the employee's manager to follow the appropriate steps to terminate and offboard the employee. Similar to a voluntary termination, the termination information is entered into the HRIS along with any necessary steps such as effective date coordination, access removal, and any other steps relative to transitioning out of role.
