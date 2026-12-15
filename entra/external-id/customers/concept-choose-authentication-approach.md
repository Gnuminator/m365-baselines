---
source: https://learn.microsoft.com/entra/external-id/customers/concept-choose-authentication-approach
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "r6OcZRA/s4EVl/WY8gIwp0N1fvU="
last_modified: Tue, 08 Dec 2026 08:52:30 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/external-id/customers/concept-choose-authentication-approach
sha256: 51fb025d4254d7e45bff75f8f67083cf9207159d05e18480b88340fac759c2f4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Choose an Authentication Approach - Microsoft Entra External ID

Choose how your customer-facing application presents Microsoft Entra External ID authentication. Compare where the interface runs, what your team maintains, and which capabilities you need. Different applications can use different approaches.

**Applies to**: ![Green circle with a white check mark symbol that indicates the following content applies to external tenants.](../media/common/applies-to-yes.png) External tenants ([learn more](/en-us/entra/external-id/tenant-configurations))

## Authentication approach options

| Approach | How required authentication steps are presented | What your team controls |
| --- | --- | --- |
| **Microsoft-hosted authentication** | On Microsoft-hosted pages reached through a browser redirect. | **Company branding:** Tenant-wide logos, text, and styling. **Branding themes:** Customization for selected applications. |
| **Embedded native authentication** | In authentication screens your app implements. | Screens and their integration with your app. |
| **Bring Your Own UX (BYO UX)** | On a separate authentication website your team hosts. | The website, its presentation, and its integration. |

### Common policy foundation

All approaches use user flows and authentication policies configured in Microsoft Entra External ID. External ID provides the authentication service; the approaches differ in how the interface is hosted and integrated.

For each application, consider your sign-up, sign-in, account recovery, identity provider, and policy requirements. Confirm that your chosen integration supports those journeys by using the [methods and journeys comparison](concept-supported-features-customers#methods-and-journeys-by-approach). Feature availability can differ by approach and API or SDK version.

## Application and audience requirements

Match each requirement to a candidate, then verify its journeys and integration requirements.

| Requirement | Approach to evaluate | Verification or next step |
| --- | --- | --- |
| **Microsoft-managed authentication pages** | Microsoft-hosted authentication. | Review [company branding](concept-branding-customers), application-specific themes, and [sign-up and sign-in availability](concept-supported-features-customers#methods-and-journeys-by-approach). Plan the app integration and presentation settings. |
| **Authentication screens integrated into your app** | Embedded native authentication. | Review [platform support](../../identity-platform/concept-native-authentication#how-to-use-native-authentication) and [method availability](concept-supported-features-customers#methods-and-journeys-by-approach). Plan the app screens and authentication-state handling. |
| **An authentication website with its own UI and release cycle** | Bring Your Own UX. | Review the website and domain requirements for one or more applications. Plan the website's API and browser integration. |
| **Different interaction requirements across applications** | Combine approaches. | Evaluate each application's interface, integration, session, and journey requirements. |

Important

The Native Authentication API V2 and Bring Your Own UX (BYO UX) are in preview. The Native Authentication API V1 remains generally available. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for legal terms that apply to preview features.

Plan how your team updates the authentication interface:

- Configure company branding and themes for Microsoft-hosted pages.
- Release Embedded native authentication screens with your application.
- Deploy a BYO UX website on its own release schedule.

## Microsoft-hosted authentication

Evaluate Microsoft-hosted authentication when you want authentication pages hosted and managed by Microsoft. Configure [company branding](concept-branding-customers) across the tenant, or use [branding themes](../../fundamentals/how-to-customize-branding-themes-apps) for selected applications. Your team integrates the app and configures policy.

## Embedded native authentication

Evaluate Embedded native authentication when you want authentication interactions integrated into your application's interface. Your team builds the screens and handles credentials, state, and integration. Confirm platform and SDK support in the [native authentication overview](../../identity-platform/concept-native-authentication). For method and journey support, use the [methods and journeys comparison](concept-supported-features-customers#methods-and-journeys-by-approach) and [browser fallback requirements](../../identity-platform/concept-native-authentication-web-fallback).

The Native Authentication API V2 requires a [tenant-verified custom domain](concept-custom-url-domain) for browser-based apps, such as single-page applications (SPAs), to help protect against cross-site request forgery (CSRF). Also plan a cross-origin resource sharing (CORS) proxy or edge policy for cross-origin browser calls. Non-browser clients, such as Android and iOS apps using native HTTP transports, don't require a custom domain or CORS configuration. Enable the required methods in your tenant and test the journeys your app needs.

## Bring Your Own UX

With Bring Your Own UX (BYO UX), you control and operate the authentication website instead of using Microsoft-hosted pages. Unlike embedded native authentication, the authentication website runs separately from your applications and can serve multiple apps.

Choose BYO UX when you want more control over the presentation and user experience than Microsoft-hosted custom branding provides, or if you want a sign-in website you can share across applications and update independently of their releases. Your team takes responsibility for hosting and maintaining the website. For details, see the [Bring Your Own UX overview](concept-bring-your-own-ux).

## Ownership and security responsibilities

For every approach, your team configures authentication policies, integrates the application, and protects application sessions and tokens. Plan accessibility, testing, monitoring, security updates, incident response, and release coordination for the components your team operates.

Microsoft maintains Microsoft-hosted sign-in pages. With Embedded native authentication, your team maintains app screens and state handling. With BYO UX, your team hosts and manages the website, proxy, and browser integration.

Protect any credentials, continuation state, and tokens your integration handles. Avoid exposing them in URLs or logs. Test what happens when policy requires another verification step and when a session expires. Identify the team responsible for deploying fixes to the components your organization operates.

## Feature comparison

Use the [authentication approach support matrix](concept-supported-features-customers#authentication-approach-supportability) to compare methods, policies, and journeys.

| Requirement | Coverage to review |
| --- | --- |
| **Sign-up, sign-in, and password reset** | Confirm [method and journey availability](concept-supported-features-customers#methods-and-journeys-by-approach) for your approach. For tenant configuration, see [identity providers and authentication methods](concept-authentication-methods-customers). |
| **Additional verification** | Confirm method availability and factor registration requirements in the [multifactor authentication (MFA) guidance](concept-multifactor-authentication-customers). |
| **Session behavior** | Review [Conditional Access](concept-supported-features-customers#conditional-access), [sign-in frequency](../../identity/conditional-access/concept-session-lifetime#user-sign-in-frequency), and [single sign-on](concept-supported-features-customers#single-sign-on). Plan sign-out for each app's session. |
| **Custom business logic** | Confirm which [custom authentication extension events](concept-custom-extensions) your integration supports. |

### Supported languages and frameworks

For Microsoft-hosted integration, see [Samples by app type and language](samples-ciam-all) and [Register an app](../../identity-platform/quickstart-register-app). For Embedded native authentication, confirm platform and SDK requirements in the [native authentication overview](../../identity-platform/concept-native-authentication). For BYO UX, plan a self-hosted browser authorization flow with a web-type redirect URI.
