---
source: https://learn.microsoft.com/security/zero-trust/assessment/connect-services
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "9NYRM5XTLSDl0GQ58kzHeh5QrlY="
last_modified: Fri, 04 Dec 2026 08:56:05 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/assessment/connect-services
sha256: e0bb2b150ce413913a1c6157af0dfeb4ab6eea1b1e5f62fc69f1e611db77599a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connect to Zero Trust Assessment Services

Connect the Zero Trust Assessment to the Microsoft 365 and Azure services you want to assess. Use interactive sign-in for a user-run assessment or certificate authentication for app-only access without storing user credentials. Prepare the module and service permissions before connecting.

These instructions describe the development connector. App-only support and connection options can differ between published packages.

## Prerequisites

- Completion of the [assessment installation](get-started#install-the-powershell-modules).
- The [interactive user access](permissions#interactive-user-access) or [application permissions and roles](permissions#app-only-permissions-and-roles) for the services and resource scopes to assess.
- For app-only access, an app registration and a certificate with its private key available to the assessment machine, as described in the certificate procedure in the following section.

## Connect interactively

Choose the tenant explicitly to reduce the risk of assessing the wrong organization.

1. Activate eligible roles through Microsoft Entra Privileged Identity Management before connecting. Arrange consent separately from the assessment user's runtime roles.
2. Connect to the tenant you want to assess, replacing the example domain:

    ```powershell
    Connect-ZtAssessment -Tenant contoso.onmicrosoft.com
    ```
3. Complete the service prompts and review the connection status messages. Services authenticate separately, but cached sessions and single sign-on can reduce prompts. SharePoint interactive authentication uses the system browser.
4. Reconnect after changing access or context. Use `-Force` when you need to refresh existing connections.

`-Tenant` is an alias for `-TenantId` and accepts a tenant GUID or verified domain name for interactive sign-in. If you don't include this parameter, Microsoft Graph uses an organizations context and derives the tenant from sign-in.

Consent is requested when the application lacks the required grants. New scopes can require consent again.

## Select services and connection options

By default, `Connect-ZtAssessment` connects to all available services. Select services only after considering the effect on assessment coverage.

1. Identify the services you want to assess:

    | Service selector | Underlying command |
    | --- | --- |
    | **`Graph`** | `Connect-MgGraph`. |
    | **`Azure`** | `Connect-AzAccount`. |
    | **`AipService`** | `Connect-AipService`. |
    | **`SharePointOnline`** | `Connect-SPOService`. |
    | **`ExchangeOnline`** | `Connect-ExchangeOnline`. |
    | **`SecurityCompliance`** | `Connect-IPPSSession`. |
2. Use `-Service` to select services. For example, `Connect-ZtAssessment -Tenant contoso.onmicrosoft.com -Service Graph,Azure` selects Graph and Azure. The connector adds Graph first if it isn't already connected.
3. Review connection outcomes before running the assessment. Skipping Azure limits Infrastructure, Network, and security operations (SecOps) coverage, not just audit and sign-in log export checks.

Use these additional options when needed:

| Option | Purpose or constraint |
| --- | --- |
| **`-Force`** | Refresh existing connections after access or context changes. |
| **`-SharePointAdminUrl`** | Supply the tenant admin URL if the connector can't infer it. |
| **`-UserPrincipalName`** | Supply the user identity for Security & Compliance. |
| **`-Environment`**, **`-ExchangeEnvironmentName`** | Select cloud environments. Use the values documented by `Get-Help Connect-ZtAssessment -Full`. |
| **`-UseDeviceCode`** | Not an all-service unattended mode. Security & Compliance doesn't support that flow in this connector. SharePoint and Azure Information Protection (AIP) have their own authentication behavior. |

## Connect with an application certificate

Authorize the application identity at each service, not just the person who configures it.

1. Register an application in the target tenant. Record its application/client ID and tenant GUID.
2. Configure and grant consent for the [app-only permissions](permissions#app-only-permissions-and-roles). Assign workload and Azure resource roles to the service principal.
3. Upload the certificate's public key to the app registration. Install the corresponding certificate and private key in the local user's certificate store on the assessment machine. For Exchange, follow the certificate-provider requirements in the [app-only authentication guide](/en-us/powershell/exchange/app-only-auth-powershell-v2?view=exchange-ps).
4. If connecting to SharePoint, provide an exportable private key. The current connector passes a temporary certificate file into its Windows PowerShell compatibility session. Protect the key and follow any temporary-file cleanup warning.
5. Connect with the client ID, tenant GUID, and certificate thumbprint. Replace the placeholders with your values:

    ```powershell
    Connect-ZtAssessment -ClientId '<application-id>' -TenantId '<tenant-guid>' -Certificate '<certificate-thumbprint>' -Service All
    ```
6. Review each service's connection status and any authorization errors before running the assessment.

Both `-ClientId` and `-TenantId` are required with `-Certificate`. Don't combine certificate authentication with `-UseDeviceCode`. For cross-service app-only connections, use the tenant GUID rather than assuming every service accepts a domain name. The connector resolves the initial `.onmicrosoft.com` domain for Exchange and Security & Compliance.

App-only coverage depends on the package, dependency versions, permissions, and commands used by individual checks. Missing connections produce service-related skips; other authorization errors can appear in test diagnostics. Review those outcomes before treating an unattended run as complete.
