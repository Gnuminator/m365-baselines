---
source: https://learn.microsoft.com/entra/external-id/customers/troubleshooting-known-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "S0DiO7LC2S3K6lD/1Gc9C9VCb0M="
last_modified: Tue, 08 Dec 2026 08:41:17 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/troubleshooting-known-issues
sha256: 6900a304c8f58b2e1010667d575ac4326b35a5d2733fe60852e3fa23adcb3f82
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Known issues in external tenants - Microsoft Entra External ID

This article describes known issues that you may experience when you use Microsoft Entra External ID for your external-facing apps, and provides help to resolve these issues.

## Tenant creation and management

### Using your admin email to create a local customer account prevents you from administering the tenant

If you're the admin who created the external tenant and you use the same email address as your admin account to create a local customer account in that same tenant, you can't sign in directly to the tenant with admin privileges.

**Cause**: Using your tenant admin email to create a customer account via self-service sign-up creates a second user with the same email address, but with customer-level privileges. When you sign in to the tenant via `https://entra.microsoft.com/<tenantID>` or `<tenantName>.onmicrosoft.com`, the least-privileged account takes precedence, and you're signed in as the customer instead of the admin. You have insufficient privileges to manage the tenant.

**Workaround**: Take one of the following actions.

- When creating a local customer account, use a different email address than the one used by the admin who created the tenant.
- If you've already created a customer account with the same email address as the admin, sign out of the admin center, and then use `https://entra.microsoft.com` instead of `https://entra.microsoft.com/<tenantID>` or `<tenantName>.onmicrosoft.com` to sign in with the correct admin account.

## Token version in Web API

### Error when running a web API

When you create your own web API in an external tenant (without using the app creation scripts in the web API samples), and then run it and send an access token, you enable logging and see the following error:

`IDX20804: Unable to retrieve document from: https://<tenant>.ciamlogin.com/common/discovery/keys`

**Cause**: This error occurs if you haven't set the accepted access token version to 2.

**Workaround**: Do the following.

1. Go to the app registration for your application.
2. Choose to edit the manifest.
3. Change the **accessTokenAcceptedVersion** property from null to **2**.
