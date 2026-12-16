---
source: https://learn.microsoft.com/microsoft-365/document-collaboration-partner-program/test-launch/auth-best-practices
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "JvJDHIxAw+hO9cAFJ1OJk/uA7Qg="
last_modified: Sat, 05 Dec 2026 08:30:42 GMT
learn_updated_at: 2025-08-20T22:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/document-collaboration-partner-program/test-launch/auth-best-practices
sha256: 430b454c45b2bfe4b891107e20d513ba05ac1db5fb36afe903435888af0ed48e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Best practices for authentication in the Microsoft 365 Document Collaboration Partner Program

The Microsoft 365 Document Collaboration Partner Program (MDCPP) enables your users to view and edit Excel, PowerPoint, and Word documents directly in your collaboration application. Consider the following authentication best practices as you develop and test your solution.

## Fewer sign-in prompts with single sign-on (SSO)

If you choose to implement SSO, we recommend that you use WebView2 hosting inside of desktop versions of Office applications (i.e., on Windows and Mac) so that you have the highest reliability for authentication.

In order for your users to have fewer sign-in prompts when SSO is implemented, be sure to set the [CoreWebView2EnvironmentOptions.AllowSingleSignOnUsingOSPrimaryAccount](/en-us/dotnet/api/microsoft.web.webview2.core.corewebview2environmentoptions.allowsinglesignonusingosprimaryaccount) property in WebView2.

For the sign-in prompts that must be displayed, allow pop-up windows for `https://login.microsoftonline.com`.

- Windows: Handle the WebView2 [CoreWebView2.NewWindowRequested Event](/en-us/dotnet/api/microsoft.web.webview2.core.corewebview2.newwindowrequested), allowing navigation to that domain.
- Mac: In the [WKWebView](https://developer.apple.com/documentation/webkit/wkwebview), filter pop-up windows based on URL by inspecting the `navigationAction.request.url` property inside the [WKUIDelegate.webView(_:createWebViewWith:for:windowFeatures:)](https://developer.apple.com/documentation/webkit/wkuidelegate/webview%28_:createwebviewwith:for:windowfeatures:%29) method.

## IT Admin configuration of single sign-on (SSO) on Mac

If your solution implements SSO, be sure to share the following guidance with organizations deploying your solution so their IT admins can allow their users to use SSO on Mac.

- [Microsoft Enterprise SSO plug-in for Apple devices](/en-us/entra/identity-platform/apple-sso-plugin)

## Continuous Access Evaluation (CAE) and how it may impact performance

The APIs implemented for the MDCPP use [Continuous Access Evaluation](/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation). Be sure to consider the following and related articles so that your authentication flows account for how CAE may impact performance of your solution.

- [Claims challenges, claims requests and client capabilities](/en-us/entra/identity-platform/claims-challenge)
