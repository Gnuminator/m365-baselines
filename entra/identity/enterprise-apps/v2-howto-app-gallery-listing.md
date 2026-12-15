---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/v2-howto-app-gallery-listing
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "hmBlUW7Eb5daWlem10KQldpTJx8="
last_modified: Mon, 07 Dec 2026 09:28:28 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/v2-howto-app-gallery-listing
sha256: ec471e3e70af400bd8811f94db5e527a9ed13b7f8b9ec8425d7399be57ca315a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Prerequisites to validate and publish your app - Microsoft Entra ID

Microsoft Entra App Gallery is a catalog of thousands of applications. When Microsoft publishes your application in the gallery, customers can discover it and add it to their tenants. For more information, see [Overview of Microsoft Entra App Gallery](overview-application-gallery).

Before you validate your application, review the shared prerequisites and the requirements for each capability that you plan to publish.

## Choose the capabilities to publish

Review the requirements that apply to your application:

- For Security Assertion Markup Language (SAML) or OpenID Connect (OIDC) integration, see [SSO requirements for Microsoft Entra App Gallery](app-gallery-sso-requirements).
- For System for Cross-Domain Identity Management (SCIM) integration, see [User provisioning requirements for Microsoft Entra App Gallery](app-gallery-user-provisioning-requirements).

If your application supports both SSO and user provisioning, complete the requirements and validation for both capabilities.

## Shared prerequisites

Before you submit an application, complete these prerequisites:

- Read and agree to the [Microsoft Entra App Gallery terms and conditions](https://azure.microsoft.com/support/legal/active-directory-app-gallery-terms/).
- Prepare a production-ready application that customers can access.
- Establish engineering and support contacts for onboarding and post-onboarding support.
- Prepare public customer documentation for each capability that you plan to publish.
- Create a test tenant and test accounts. You can join the [Microsoft 365 Developer Program](/en-us/office/developer-program/microsoft-365-developer-program) to get a renewable development subscription with Microsoft Entra features.
- Associate your organization with the [Microsoft AI Cloud Partner Program](https://partner.microsoft.com/partnership).
- Provide a **Partner One ID (formerly Microsoft Partner Network (MPN) ID)** associated with your organization. This identifier is used during the Microsoft Entra App Gallery onboarding and publishing process.

## Partner One ID

A Partner One ID identifies your organization in the Microsoft AI Cloud Partner Program. Provide the Partner One ID associated with the organization that will be listed as the application's publisher in Microsoft Entra App Gallery.

Note

If you don't know your Partner One ID, contact your organization's Microsoft AI Cloud Partner Program administrator. For information about Partner One IDs and partner accounts, see [Partner Center documentation](/en-us/partner-center/).

## Prepare customer documentation

Clear documentation helps customers configure and support your integration. Include the following information:

- Supported capabilities, protocols, versions, and SKUs.
- Licensing requirements.
- Roles required to configure the integration.
- Configuration and testing steps.
- Troubleshooting information, including error codes and messages.
- Support options.

The SSO and user provisioning requirement articles describe the capability-specific information to include.

## Publish your application

After your application meets the applicable requirements and passes validation, see [Publish your app to Microsoft Entra App Gallery](publish-app-gallery).
