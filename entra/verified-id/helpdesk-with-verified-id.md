---
source: https://learn.microsoft.com/entra/verified-id/helpdesk-with-verified-id
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "QXSOzHI8iraOSEkQMEpZF00h7ck="
last_modified: Sat, 05 Dec 2026 09:25:08 GMT
learn_updated_at: 2026-03-25T05:05:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/verified-id/helpdesk-with-verified-id
sha256: 43ed81f5e5f6475c027d91c17d05d1ff7985cd77daf44dfe45ddafba897a7cdd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Verified helpdesk with Microsoft Entra Verified ID - Microsoft Entra Verified ID

## Overview

An ongoing challenge for helpdesk is verifying the identity of callers seeking help, especially in remote interactions via phone, chat, or email. Traditional methods such as personally identifiable information (PII) and knowledge-based authentication are no match for today’s sophisticated attackers, who use phishing, social engineering, and even AI-powered voice cloning to bypass defenses. The consequences are serious: under pressure, helpdesk agents may unintentionally expose sensitive data or authorize fraudulent actions.

## The way forward: Stronger and phish-resistant authentication

To defend against these evolving threats without compromising user experience, organizations must adopt modern verification strategies built for today’s threat landscape. This includes:

- Phish-resistant authentication (for example, passkeys)
- AI-driven fraud detection to flag anomalous behavior
- Zero Trust principles enforcing strict identity checks
- Enterprise-grade identity validation—without relying on PII.

Microsoft offers solutions that enable admins to enhance security without sacrificing user experience. Organizations can adopt the two key patterns:

1. Strong Authentication: Users authenticate with their existing corporate credentials before requesting helpdesk support. User is prompted to present strong phish-resistant credentials before they're granted access to resources. Microsoft platform offers solutions like Azure Communication Services that supports multichannel communication APIs for adding voice, video, chat, text messaging/SMS, email, and more to all your applications. [Azure Communication Services (ACS)](https://azure.microsoft.com/products/communication-services/?msockid=27ae7d5196f463891a416cf192f46589#Features-3) supports a security pattern where users visit a URL to initiate a direct, encrypted voice/video/chat session with a helpdesk via an ACS-integrated app. Authentication is managed using Microsoft Entra ID, and secure ACS tokens ensure controlled access, preventing unauthorized connections.
2. Total loss recovery: In cases where a user has lost all authentication credentials, a secure, policy-driven recovery process is implemented to re-establish access without compromising security. Microsoft Entra Verified ID could help such enterprises add verification processes seamlessly into their existing helpdesk and service desk operations. Upon successful verification, service desk could offer tasks such as password resets, Temporary Access Pass (TAP) provision, MFA (multifactor authentication) onboarding, and account updates, potentially enabling self-service automation. This article explains how to use Microsoft Entra Verified ID for the total loss recovery scenario.

## When to use this pattern

- You have a service desk system with API support.
- Your service desk system allows programmatic integration to query Microsoft Entra ID or any other directory services system to do a reliable matching and updates to user profiles.

## Solution

To deploy verification flows, an enterprise must follow three main steps:

1. Set up Microsoft Entra Verified ID in your Microsoft 365 tenant and enable VerifiedEmployee credential for issuance. Alternatively, an enterprise can also issue Verified ID based on Identity verification flow by working with IDV (Identity Proofing and Verification) partners https://aka.ms/verifiedidisv.
2. Issue Verified ID to your users.
3. Add verification flow to your existing service desk solution.

### Set up Microsoft Entra Verified ID

To set up the Microsoft Entra Verified ID service, follow the instructions for Quick Configuration - [Set up a tenant for Microsoft Entra Verified ID](verifiable-credentials-configure-tenant-quick). Alternatively, customers could use [Advanced set up](verifiable-credentials-configure-tenant) for setting up Verified ID where you as an admin must configure Azure Key Vault, take care of registering your decentralized ID and verifying your domain.

### Get started with issuing VerifiedEmployee Verified ID

1. Create a test user in your [Microsoft Entra tenant](https://entra.microsoft.com/#view/Microsoft_AAD_UsersAndTenants/UserManagementMenuBlade/%7E/AllUsers/menuId/) and upload a photo of [yourself](https://support.microsoft.com/office/add-your-profile-photo-to-microsoft-365-2eaf93fd-b3f1-43b9-9cdc-bdcd548435b7).
2. Go to [MyAccount](verifiable-credentials-configure-tenant-quick#myaccount-available-now-to-simplify-issuance-of-workplace-credentials), sign in as the test user and issue a VerifiedEmployee credential for the user.

    ![Screenshot of getting started with VerifiedEmployee.](media/helpdesk-with-verified-id/get-started-with-verifiedemployee.png)

You first select who can request issuance of a Verified ID by selecting all users or a specific group of users. Then sign in to https://myaccount.microsoft.com and get your [Face Check](using-facecheck) ready credential using [Microsoft Authenticator](https://www.microsoft.com/security/mobile-authenticator-app).

### Add verification flows to service desk solution

An enterprise can set up Microsoft Entra Verified ID integration by either:

- Add it as an inline process like a `Get Verified` button in the Service desk webapp, follow the steps to add a presentation request to verify Verified ID with Face Check. Steps are mentioned in the link https://aka.ms/verifiedidfacecheck.
- Set up a dedicated web application that could accept Microsoft Entra Verified ID `VerifiedEmployee` with [Face Check](using-facecheck). Use the GitHub [sample](https://github.com/Azure-Samples/active-directory-verifiable-credentials-dotnet/tree/main/6-woodgrove-helpdesk) to deploy the custom webapp. Select `Deploy to Azure` to deploy the [ARM template](/en-us/azure/azure-resource-manager/templates/) that uses Managed Identity.

    ![Screenshot of Deploy to Azure using ARM template.](media/helpdesk-with-verified-id/deploy-to-azure.png)

An enterprise could add a webhook to send the response of Verified ID verification with [Face Check](using-facecheck) to the ServiceDesk tool. You can refer this example of [adding webhook](/en-us/microsoftteams/platform/webhooks-and-connectors/what-are-webhooks-and-connectors) to a Teams channel. This GitHub sample deploys a verification webapp on Azure using Azure App Service.

An enterprise can add self-service automation services like generate a [Temporary Access Pass](../identity/authentication/howto-authentication-temporary-access-pass) post successful verification of Verified ID taking claims from Verified ID. GitHub [sample](https://github.com/Azure-Samples/active-directory-verifiable-credentials-dotnet/tree/main/5-onboard-with-tap) explains this self-service automation process.

If you're a **Managed Services provider (MSP)** or **Cloud Solutions Provider (CSP)**, you could also add this pattern to your existing Service Desk process. Deploy the verification flow inline or as a custom web application. For the presentation flow, add the `acceptedIssuers` field in the payload and specify the decentralized identifiers (DIDs) for your customers to verify VerifiedEmployee with Face Check.

```json
...
"requestedCredentials": [
  {
    "type": "VerifiedEmployee",
    "acceptedIssuers": [ "<authority1>", "<authority2>", "..." ],
    "configuration": {
      "validation": {
        "allowRevoked": false,
        "validateLinkedDomain": true,
        "faceCheck": {
          "sourcePhotoClaimName": "photo",
          "matchConfidenceThreshold": 70
        }
      }
  ...
```

![Sequence diagram of Face Check.](media/helpdesk-with-verified-id/sequence-diagram-of-facecheck.png)
