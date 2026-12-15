---
source: https://learn.microsoft.com/entra/architecture/deployment-external-customer-authentication
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "bzqm9bEq8WfdtAUSCGt190IdMfg="
last_modified: Tue, 08 Dec 2026 19:48:34 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/deployment-external-customer-authentication
sha256: 8fb5b23465903d4429a933566e3ec883d5126310a7891088b4ebe65a93b74215
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra External ID deployment guide for customer authentication experience - Microsoft Entra

Customer interface and seamless application integration are a highly visible aspect of a customer identity management solution. Applications integrate the identity experiences with a browser redirect, or you can integrate the user experience by calling the identity APIs.

There are three **self-service user flows**:

- Web browser redirect-based authentication
- Embedded or native authentication
- Microsoft Graph API experience

## Web browser redirect

A web redirect user experience occurs in a browser window. A defined user flow in Microsoft Entra External ID is processed in a browser so users can authenticate.

When users attempt to authenticate at an application, they're redirected to a Microsoft Entra External ID user flow for authentication, or identity related functions, such as password reset.

After users complete the flow, a token, an authorization code, or an error goes to the application via a browser redirect. The flow appears in the following diagram.

[![Diagram of a browser redirect flow.](media/deployment-external/user-flow-browser-redirect.png)](media/deployment-external/user-flow-browser-redirect-expanded.png#lightbox)

## Native user experience

A native experience enables the user flow user in application UI. Developers can use Microsoft Entra native authentication to host app user interface in the client application, instead of delegating authentication to browsers. This scenario can result in a natively integrated authentication experience. Experience the control over the look and feel of the sign-in and sign-up interfaces.

Use the [native authentication](../external-id/customers/concept-native-authentication) SDK to build native user experiences for iOS and Android mobile applications.

Microsoft implementation of these authentication APIs is based on the draft standard [OAuth 2.0 Direct Interaction Grants](https://drafts.aaronpk.com/oauth-direct-interaction-grant/draft-parecki-oauth-direct-interaction-grant.html). See a flow in the following diagram.

[![Diagram of native authentication.](media/deployment-external/native-authentication.png)](media/deployment-external/native-authentication-expanded.png#lightbox)

The client direct interactions pattern enables the client to manage and render the user interface, offering a native application experience. This approach uses native authentication APIs for authentication tasks.

Native authentication APIs are available for platform native iOS and Android clients and has user interface customization capabilities. Use APIs for sign-up, sign in, password reset, and profile edits. Profile edits are done with user tokens against Microsoft Graph API.

Note

Microsoft has a goal to add support for single-page applications (SPAs).

## Microsoft Graph API experience

Enable Microsoft Graph API to create, read, update, and delete objects in the Microsoft Entra External ID user directory. For user-facing portals, an application token, or a delegated token (application + user) processes data using the Microsoft Graph API.

Learn more about [delegated access](../identity-platform/delegated-access-primer).

See the following example profile edit in the diagram.

[![Diagram illustrating a profile edit.](media/deployment-external/profile-edit.png)](media/deployment-external/profile-edit-expanded.png#lightbox)

Learn more about setting up a Node.js web application for profile editing.

Learn how to [edit a user profile](../external-id/customers/how-to-web-app-node-edit-profile-prepare-app). Discover how profile edit applications work with middleware API for additional security. The following diagram illustrates middleware API and MFA.

[![Diagram of a profile edit.](media/deployment-external/middleware-api.png)](media/deployment-external/middleware-api-expanded.png#lightbox)
