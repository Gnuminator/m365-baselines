---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-workplace
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "e1jshy4Y/BP0FW6UoKDJWLhdJfs="
last_modified: Fri, 04 Dec 2026 10:28:14 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-workplace
sha256: b9521ce6960f0cedfaecbff23468a3add75f881a1578a4f40d5186f499ef0e63
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Workplace

Use Workplace settings to configure bulk user enrollment to a mobile device management (MDM) service. For more information, see [Bulk enrollment step-by-step](/en-us/windows/client-management/mdm/bulk-enrollment-using-windows-provisioning-tool).

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| Enrollments | ✅ | ✅ |  | ✅ |

## Enrollments

Select **Enrollments**, enter a UPN, and then select **Add** to configure the settings for the enrollment. The UPN is a unique identifier for enrollment. For bulk enrollment, this value must be a service account that's allowed to enroll multiple users. For example, use `generic-device@contoso.com`.

| Settings | Value | Description |
| --- | --- | --- |
| AuthPolicy | - OnPremise - Certificate | The authentication policy used by the MDM service |
| DiscoveryServiceFullUrl | URL | The full URL for the discovery service |
| EnrollmentServiceFullUrl | URL | The full URL for the enrollment service |
| PolicyServiceFullUrl | URL | The full URL for the policy service |
| Secret | - Password string for on-premises authentication enrollment - Federated security token for federated enrollment - Certificate thumb print for certificate-based enrollment | Enter the appropriate value for the selected AuthPolicy. |
