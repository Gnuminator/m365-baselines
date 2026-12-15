---
source: https://learn.microsoft.com/windows/client-management/mdm/provisioning-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ds56ApMhOJ+2TaYBhkakOub+a+s="
last_modified: Fri, 04 Dec 2026 04:28:21 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/provisioning-csp
sha256: b4ffd907528531dd5a56c782e2ba816d48a8acda614f50039fd4dc77e1b019cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Provisioning CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | Yes | Yes |
| Pro | Yes | Yes |
| Windows SE | No | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The Provisioning configuration service provider is used for bulk user enrollment to an MDM service.

Note

 Bulk enrollment does not work when two-factor authentication is enabled.

For bulk enrollment step-by-step guide, see [Bulk enrollment](../bulk-enrollment-using-windows-provisioning-tool).

The following shows the Provisioning configuration service provider in tree format.

```
./Vendor/MSFT/ProvisioningCommands
ProvisioningCommands
----DeviceContext
--------CommandSet
------------Default
----------------CommandLine
----PrimaryContext
--------CommandSet
------------CommandName
----------------CommandLine
----------------ReturnCodeSuccess
----------------ReturnCodeRestart
----------------RestartRequired
----------------ContinueInstall
```

**./Vendor/MSFT/ProvisioningCommands** Root node for Provisioning CSP.

**Provisioning/Enrollments** Node for defining bulk enrollment of users into an MDM service.

**Provisioning/Enrollments/*UPN*** Unique identifier for the enrollment. For bulk enrollment, this must be a service account that is allowed to enroll multiple users. For example, "generic-device@contoso.com".

**Provisioning/Enrollments/*UPN*/DiscoveryServiceFullURL** The full URL for the discovery service.

**Provisioning/Enrollments/*UPN*/Secret** This information is dependent on the AuthPolicy being used. Possible values:

- Password string for on-premises authentication enrollment
- Federated security token for federated enrollment
- Certificate thumbprint for certificated based enrollment

**Provisioning/Enrollments/*UPN*/AuthPolicy** Specifies the authentication policy used by the MDM service. Valid values:

- OnPremise
- Certificate

**Provisioning/Enrollments/*UPN*/PolicyServiceFullURL** Specifies the policy service URL.

**Provisioning/Enrollments/*UPN*/EnrollmentServiceFullURL** Specifies the enrollment service URL.
