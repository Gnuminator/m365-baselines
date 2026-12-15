---
source: https://learn.microsoft.com/entra/agent-id/authenticate-local-agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "I2Wlge4nDGusmV3iCBNXDrT0p/k="
last_modified: Tue, 08 Dec 2026 09:51:29 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/agent-id/authenticate-local-agent
sha256: f195e9e082823a5a38c84fd294bdbb57ce2fcc1f3cf29aadc1af4445eb283acf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Sign in users from a local agent - Microsoft Entra Agent ID

A local agent runs on an endpoint device and can't securely store a client secret or certificate. Configure it as an OAuth public client and use authorization code flow with Proof Key for Code Exchange (PKCE).

The user signs in through a browser. The agent receives an authorization code at its registered redirect URI and redeems the code without a client credential.

Important

Local agent authentication is in preview. This preview is provided without a service-level agreement and isn't recommended for production workloads. Some features might be unsupported or have constrained capabilities. For more information, see [Universal License Terms for Online Services](https://www.microsoft.com/licensing/terms/product/ForOnlineServices/all).

## Prerequisites

You need a Microsoft Entra tenant where you can register an Agent ID, or a tenant that supports Client ID Metadata Documents (CIMD).

## Choose a client ID

| Option | Client ID | Use when |
| --- | --- | --- |
| Register an Agent ID in Microsoft Entra | Client ID assigned by Microsoft Entra | Recommended when you know the agent connects to Microsoft Entra. |
| Use a CIMD | Public HTTPS URL of the client's metadata document | Use when the same distributed client connects to independently operated authorization servers and preregistration isn't practical. |

Prefer a registered Agent ID when possible. For more information about CIMD, see [Client ID Metadata Documents in Microsoft Entra ID](client-id-metadata-documents#when-to-use-cimd).

## Register the Agent ID

1. [Create a single-instance blueprint and provision its Agent ID](create-single-instance-agent). Choose the instance mode when you create the blueprint; you can't change it afterward.
2. Add the redirect URI recommended by your authentication library under the blueprint's `publicClient` platform.
3. Record the Agent ID's client ID and tenant ID.

Every installation uses the same client ID. Don't create a separate Agent ID for each device, and don't add a client secret, certificate, or federated identity credential for this flow.

For redirect URI options, see [Desktop app that calls web APIs: Code configuration](/en-us/entra/identity-platform/scenario-desktop-app-configuration).

## Sign in with MSAL.NET

Install MSAL.NET:

```dotnetcli
dotnet add package Microsoft.Identity.Client
```

Create a public-client application:

```csharp
using Microsoft.Identity.Client;

var app = PublicClientApplicationBuilder
    .Create("<agent-client-id>")
    .WithAuthority("https://login.microsoftonline.com/<tenant-id>")
    .WithDefaultRedirectUri()
    .Build();
```

Sign in the user without requesting delegated permissions for an API:

```csharp
var result = await app
    .AcquireTokenInteractive(Array.Empty<string>())
    .ExecuteAsync();

Console.WriteLine($"Signed in as {result.Account.Username}");
```

`AcquireTokenInteractive` doesn't have a parameterless overload. Pass an empty scope collection when the agent only needs to sign in the user. MSAL adds the reserved OpenID Connect scopes required for sign-in, but it doesn't request a delegated scope for an API.

MSAL opens the system browser, uses PKCE, validates the response, and caches the account. Use a tenant-specific authority for a registered Agent ID. Don't use the account name or ID token to authorize access to an API. Request the API's delegated scopes in the next step.

## Use a CIMD client for delegated API access (preview)

Use the CIMD URL as the client ID in an OAuth library that supports URL-valued client IDs. The library must use authorization code flow with PKCE and must not send a client credential when it redeems the code.

CIMD doesn't support ID tokens for user sign-in. This branch uses browser authentication to obtain delegated API access, not the sign-in-only MSAL.NET result shown earlier. Request the resource's delegated scopes by following the CIMD configuration procedure.

For metadata and redirect URI requirements, see [Configure a client with a Client ID Metadata Document](configure-client-id-metadata-document).
