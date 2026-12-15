---
source: https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/reference-managed-identity-libraries
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gSphHmKtLcNfb9pONiad4dQYMms="
last_modified: Sat, 05 Dec 2026 09:54:30 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/reference-managed-identity-libraries
sha256: 8d0453496c3031e11275eb10bc5ab04492bb7fcd121d7089336102a168e87cc9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Client libraries for managed identity authentication - Managed identities for Azure resources

This document provides an overview of the client libraries available for authenticating your applications using managed identities for Azure resources. These libraries include the Azure Identity libraries and Microsoft Authentication Libraries (MSAL).

Some Azure services built client libraries on top of these libraries. For example, the `Microsoft.Data.SqlClient` package can be used to authenticate to an Azure SQL database using managed identities. Behind the scenes, the Azure Identity library for .NET is being used.

## Choosing the right library

MSAL libraries offer lower-level abstractions than libraries like Azure Identity. Both MSAL and Azure Identity libraries allow you to acquire tokens via managed identity. Internally, Azure Identity libraries use MSAL and provide higher-level APIs such as `DefaultAzureCredential` that remove the need to implement manual switches between identity types when developing and deploying your application.

- If your application already uses one of the libraries, continue using the same library.
- If you're developing a new application and plan to call other Azure resources, use an Azure Identity library. This library provides an improved developer experience by allowing the app to authenticate on local developer machines where managed identities are not available.
- If you need to call other downstream web APIs like Microsoft Graph or your own web API, use MSAL. For .NET applications, use the *Microsoft.Identity.Web* library, which is built on top of MSAL.

In cases where an Azure service built a client library on top of these libraries, consider using the service-specific client library. For example, for Azure SQL, use the [`Microsoft.Data.SqlClient`](/en-us/sql/connect/ado-net/sql/azure-active-directory-authentication#using-managed-identity-authentication) package.

## Language-specific API references

| Language | Azure Identity | MSAL |
| --- | --- | --- |
| .NET | [Azure Identity client library for .NET](/en-us/dotnet/api/overview/azure/identity-readme#managed-identity-support) | [MSAL .NET](/en-us/dotnet/api/microsoft.identity.client.managedidentityapplication) |
| C++ | [Azure Identity client library for C++](https://azure.github.io/azure-sdk-for-cpp/identity.html) |  |
| Java | [Azure Identity client library for Java](/en-us/java/api/overview/azure/identity-readme#managed-identity-support) | [MSAL Java](/en-us/java/api/com.microsoft.aad.msal4j.managedidentityapplication) |
| JavaScript | [Azure Identity client library for JavaScript](/en-us/javascript/api/overview/azure/identity-readme#managed-identity-support) | [MSAL JavaScript](https://github.com/AzureAD/microsoft-authentication-library-for-js/blob/dev/lib/msal-node/docs/managed-identity.md) |
| Python | [Azure Identity client library for Python](/en-us/python/api/overview/azure/identity-readme#managed-identity-support) | [MSAL Python](/en-us/python/api/msal/msal.managed_identity) |
| Go | [Azure Identity client library for Go](https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/azidentity) | [MSAL Go](https://pkg.go.dev/github.com/AzureAD/microsoft-authentication-library-for-go) |
