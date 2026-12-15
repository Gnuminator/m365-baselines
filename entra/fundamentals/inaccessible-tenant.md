---
source: https://learn.microsoft.com/entra/fundamentals/inaccessible-tenant
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "GGtb6sK5scNGyaOOmoZg1giIG9o="
last_modified: Sat, 05 Dec 2026 08:48:31 GMT
learn_updated_at: 2026-04-09T22:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/fundamentals/inaccessible-tenant
sha256: d6d9b161f4ebff52c1cb8a398410d3eb2dd0e2f336d8db9dbf1d990826fcd7b5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot inaccessible tenants - Microsoft Entra

## Overview

Configured tenants no longer in use might still generate costs for your organization. Making a tenant inaccessible due to inactivity helps reduce unnecessary expenses. This article discusses how to handle an inaccessible tenant, reactivation, and guidance for both administrators and application developers.

If you try to access the tenant, you receive a message similar to the example shown.

Error message `Error message: AADSTS5000225: This tenant has been blocked due to inactivity. To learn more about ...` is expected for tenants inaccessible due to inactivity.

[![Screenshot showing an error when tenant access blocked due to inactivity.](media/tenant-inaccessible/tenant-block.png)](media/tenant-inaccessible/tenant-block.png#lightbox)

Administrators can request a tenant to be reactivated within 20 days of the tenant entering an inactive state. Tenants that remain in this state for longer than 20 days are deleted.

Take the appropriate steps depending on your goals for the tenant and your role in the environment.

## Administrators

If you need to reactivate your tenant:

- Contact Microsoft, see the [global support phone numbers](https://support.microsoft.com/topic/global-customer-service-phone-numbers-c0389ade-5640-e588-8b0e-28de8afeb3f2).
- Refrain from submitting another assistance request while your existing case is in process and until you receive a response with a decision on this case.

If you don't plan to reactivate your tenant:

- The tenant is deleted after 20 days of being inaccessible due to inactivity and it isn't recoverable.
- Review [Microsoft's data protection policies](https://www.microsoft.com/trust-center/privacy/data-management#leave).

## Application owners/developers

- Minimize the number of authentication requests sent to this deactivated tenant until the tenant is reactivated.
- Refrain from submitting another assistance request. Microsoft contacts you once a decision is made.
- Review Microsoft's [data protection policies](https://www.microsoft.com/trust-center/privacy/data-management#leave).
