---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/application-sign-in-unexpected-user-consent-error
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "zEpprxmCNnYEAY9IG6TfPyeE67o="
last_modified: Mon, 07 Dec 2026 09:53:42 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/application-sign-in-unexpected-user-consent-error
sha256: 9d8ae2a40b2241373b1ee9024f2d4264ffa219cc518d6070f01f0765c9ff356d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Unexpected Error When Performing Consent to an Application - Microsoft Entra ID

This article discusses errors that can occur during the process of consenting to an application. If you're troubleshooting unexpected consent prompts that don't contain any error messages, see [Authentication scenarios for Microsoft Entra ID](../../identity-platform/authentication-vs-authorization).

Many applications that integrate with Microsoft Entra ID require permissions to access other resources in order to function. When these resources are also integrated with Microsoft Entra ID, the permission to access them is often requested through the common consent framework. A consent prompt appears, generally the first time that an application is in use. It can also occur on a subsequent use of the application.

Certain conditions must be true for a user to consent to the permissions that an application requires. If these conditions aren't met, the following errors can occur.

## Requesting unauthorized permissions

- **AADSTS90093**: `clientAppDisplayName` is requesting one or more permissions that you aren't authorized to grant. Contact an administrator, who can consent to this application on your behalf.
- **AADSTS90094**: `clientAppDisplayName` needs permission to access resources in your organization that only an admin can grant. Ask an admin to grant permission to this app before you can use it.

This error occurs when a user who isn't an administrator attempts to use an application that's requesting permissions that only an administrator can grant. To resolve this error, an administrator should grant access to the application on behalf of their organization.

This error can also occur when a user is prevented from consenting to an application because Microsoft detects that the permissions request is risky. In this case, an audit event is also logged with a category of **ApplicationManagement**, activity type of **Consent to application**, and status reason of **Risky application detected**.

Another scenario in which this error might occur is when the user assignment is required for the application, but no administrator consent was provided. In this case, the administrator must first provide tenant-wide admin consent for the application.

## Policy prevents granting permissions

- **AADSTS90093**: An administrator of `tenantDisplayName` set a policy that prevents you from granting `name of app` the permissions it's requesting. Contact an administrator of `tenantDisplayName`, who can grant permissions to this app on your behalf.

This error occurs when an administrator turns off the ability for users to consent to applications. Then a non-administrator user attempts to use an application that requires consent. To resolve this error, an administrator should grant access to the application on behalf of their organization.

## Intermittent problem

- **AADSTS90090**: The sign-in process encountered an intermittent problem recording the permissions you attempted to grant to `clientAppDisplayName`. Try again later.

This error indicates that an intermittent service-side problem occurred. The resolution is to attempt to consent to the application again.

## Resource not available in the tenant

- **AADSTS65005**: `clientAppDisplayName` is requesting access to a resource `resourceAppDisplayName` that isn't available in your organization `tenantDisplayName`.

Ensure that the resources that provide the requested permissions are available in your tenant, or contact an administrator of `tenantDisplayName`. Otherwise, there's a misconfiguration in how the application requests resources, and you should contact the application developer.

## Permissions mismatch

- **AADSTS65005**: The app requested consent to access resource `resourceAppDisplayName`. This request failed because it doesn't match how the app was preconfigured during app registration. Contact the app vendor.

This error occurs when the app that a user is trying to consent to requests permissions to access a resource application that can't be found in the organization's directory (tenant). This situation can occur for these reasons:

- The client application developer configured the application incorrectly, causing it to request access to an invalid resource. In this case, the application developer must update the configuration of the client application to resolve this problem.
- A service principal that represents the target resource application doesn't exist in the organization, or it existed in the past but is removed. To resolve this problem, you must provision a service principal for the resource application in the organization so that the client application can request permissions to it. The method that you use for provisioning the service principal depends on the type of application:

    - Acquiring a subscription for the resource application (Microsoft-published applications)
    - Consenting to the resource application
    - Granting the application permissions via the Microsoft Entra admin center
    - Adding the application from the Microsoft Entra application gallery

## Risky app

- **AADSTS900941**: Administrator consent is required. App is considered risky. (AdminConsentRequiredDueToRiskyApp)

    This app might be risky. If you trust this app, ask your admin to grant you access.
- **AADSTS900981**: An admin consent request was received for a risky app. (AdminConsentRequestRiskyAppWarning)

    This app might be risky. Only continue if you trust this app.

These messages appear when Microsoft determines that the consent request might be risky. Among many other factors, these errors might occur if a [verified publisher](../../identity-platform/publisher-verification-overview) isn't added to the app registration. The first error code and message appear to users when the [admin consent workflow](configure-admin-consent-workflow) is turned off. The second code and message appear to users and to admins when the admin consent workflow is turned on.

Users can't grant consent to apps that Microsoft detects as risky. Admins can grant the consent, but they should evaluate the app carefully and proceed with caution. If the app seems suspicious upon further review, admins can report it to Microsoft from the consent dialog.

## User declined to consent to access the app

- **AADSTS65004**: User declined to consent to access the app.

This error occurs during the admin consent workflow. After a user submits an admin consent approval for an application, another dialog appears with a **Back to app** button. When the user selects the button, Microsoft Entra ID sends an AADSTS65004 error to the redirect URI specified in the original authentication request. This error is an expected part of the admin consent workflow.

After the administrator review, and after the user approves the submitted admin consent, the user needs to begin a new authentication process with the application.
