---
source: https://learn.microsoft.com/autopilot/partner-registration
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "d61jX0QUBS51VS9BNazf6qBLFyg="
last_modified: Fri, 04 Dec 2026 08:23:09 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/autopilot/partner-registration
sha256: 9cdde0b63ee7ec859295696e03bfcd0020f1402e33cee96c211dd9597249f6f2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reseller, Distributor, or Partner Registration of Windows Autopilot Devices

Customers can purchase devices from resellers, distributors, or other partners. If these resellers, distributors, and partners are part of the [Cloud Solution Partners (CSP) program](https://partner.microsoft.com/cloud-solution-provider), they can register devices for the customer.

As with manufacturers, CSP partners must be granted permission to register devices for an organization. This process is described in the [CSP authorization](registration-auth#csp-authorization) section of the Windows Autopilot customer consent article. In summary:

- The CSP partner requests a relationship with the organization. That organization's Global Administrator approves the request.
- After the approval, CSP partners add devices by using [Partner Center](https://partner.microsoft.com/pcv/dashboard/overview), either directly through the website or by using available APIs that can automate the same tasks.

For Surface devices, Microsoft Support can help with device registration. For more information, see [Surface Registration Support for Windows Autopilot](/en-us/surface/surface-autopilot-registration-support).

Windows Autopilot doesn't require delegated administrator permissions when it establishes the relationship between the CSP partner and the organization. As part of the Global Administrator's approval process, they can choose to unselect **Include delegated administration permissions**.

Important

The [Microsoft Entra Global Administrator](/en-us/entra/identity/role-based-access-control/privileged-roles-permissions) role is a highly privileged role that should only be used when another role can't be used. This feature requires the Global Administrator role. For other features, Microsoft recommends using roles with the fewest permissions.

Tip

While resellers, distributors, or partners could boot each new Windows device to get the hardware hash so they can provide it to customers or register the device directly, we don't recommend this method. Instead, register devices by using the PKID information from the device packaging, such as the barcode, or get it electronically from the manufacturer or upstream partner or distributor.

Note

Partner Center doesn't have access to profiles you create in Intune or Microsoft Store for Business. It only has access to the Windows Autopilot profiles you create through Partner Center.
