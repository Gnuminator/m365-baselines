---
source: https://learn.microsoft.com/entra/identity/enterprise-apps/configure-permission-classifications
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "mIyC+TMyo6LBlFfqC0Nxaz83xP8="
last_modified: Sat, 05 Dec 2026 08:52:36 GMT
learn_updated_at: 2026-06-15T17:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-permission-classifications
sha256: 67c294196867dccdd37d90139cbd83c61f9c8ad359d6434e5e012887a191c97e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure permission classifications - Microsoft Entra ID

In this article, you learn how to configure permissions classifications in Microsoft Entra ID. Permission classifications allow you to identify the impact that different permissions have based on your organization's policies and risk evaluations. For example, you can use permission classifications in consent policies to identify the set of permissions that users are allowed to consent to.

Three permission classifications are supported: "Low," "Medium" (preview), and "High" (preview). Currently, only delegated permissions that don't require admin consent can be classified.

The minimum permissions needed to do basic sign-in are `openid`, `profile`, `email`, and `offline_access`, which are all delegated permissions on the Microsoft Graph. With these permissions an app can read details of the signed-in user's profile, and can maintain this access even when the user is no longer using the app.

## Prerequisites

To configure permission classifications, you need:

- An Azure account with an active subscription. [Create an account for free](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn).
- One of the following roles: Application Administrator, or Cloud Application Administrator

## Manage permission classifications

::: zone pivot="portal"

Follow these steps to classify permissions using the Microsoft Entra admin center:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps** &gt; **Consent and permissions** &gt; **Permission classifications**.
3. Choose the tab for the permission classification you'd like to update.
4. Choose **Add permissions** to classify another permission.
5. Select the API and then select one or more delegated permissions.

In this example, we classify the minimum set of permission required for single sign-on:

![Permission classifications](media/configure-permission-classifications/permission-classifications.png)

::: zone-end

::: zone pivot="entra-powershell"

You can use the latest [Microsoft Entra PowerShell](/en-us/powershell/entra-powershell/?preserve-view=true&amp;view=entra-powershell) to classify permissions. Permission classifications are configured on the **ServicePrincipal** object of the API that publishes the permissions.

Run the following command to connect to Microsoft Entra PowerShell. To consent to the required scopes, sign in as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).

```powershell
Connect-Entra -scopes "Policy.ReadWrite.PermissionGrant", "Application.Read.All"
```

### List the current permission classifications using Microsoft Entra PowerShell

1. Retrieve the **ServicePrincipal** object for the API. Here we retrieve the ServicePrincipal object for the Microsoft Graph API:

    ```powershell
    $serviceprincipal = Get-EntraServicePrincipal `
        -Filter "servicePrincipalNames/any(n:n eq 'https://graph.microsoft.com')"
    ```
2. Read the delegated permission classifications for the API:

    ```powershell
    Get-EntraServicePrincipalDelegatedPermissionClassification `
        -ServicePrincipalId $serviceprincipal.ObjectId | Format-Table Id, PermissionName, Classification
    ```

### Classify a permission as "Low impact" using Microsoft Entra PowerShell

1. Retrieve the **ServicePrincipal** object for the API. Here we retrieve the ServicePrincipal object for the Microsoft Graph API:

    ```powershell
    $serviceprincipal = Get-EntraServicePrincipal `
        -Filter "servicePrincipalNames/any(n:n eq 'https://graph.microsoft.com')"
    ```
2. Find the delegated permission you would like to classify:

    ```powershell
    $delegatedPermission = $serviceprincipal.oauth2PermissionScopes | Where-Object { $_.Value -eq "User.ReadBasic.All" }
    ```
3. Set the permission classification using the permission name and ID:

    ```powershell
    Add-EntraServicePrincipalDelegatedPermissionClassification `
       -ServicePrincipalId $serviceprincipal.ObjectId `
       -PermissionId $delegatedPermission.Id `
       -PermissionName $delegatedPermission.Value `
       -Classification "low"
    ```

### Remove a delegated permission classification using Microsoft Entra PowerShell

1. Retrieve the **ServicePrincipal** object for the API. Here we retrieve the ServicePrincipal object for the Microsoft Graph API:

    ```powershell
    $serviceprincipal = Get-EntraServicePrincipal `
        -Filter "servicePrincipalNames/any(n:n eq 'https://graph.microsoft.com')"
    ```
2. Find the delegated permission classification you wish to remove:

    ```powershell
    $classifications = Get-EntraServicePrincipalDelegatedPermissionClassification `
        -ServicePrincipalId $serviceprincipal.ObjectId
    $classificationToRemove = $classifications | Where-Object {$_.PermissionName -eq "User.ReadBasic.All"}
    ```
3. Delete the permission classification:

    ```powershell
    Remove-EntraServicePrincipalDelegatedPermissionClassification `
        -ServicePrincipalId $serviceprincipal.ObjectId `
        -Id $classificationToRemove.Id
    ```

::: zone-end

::: zone pivot="ms-powershell"

You can use [Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/get-started?preserve-view=true&amp;view=graph-powershell-1.0), to classify permissions. Permission classifications are configured on the **ServicePrincipal** object of the API that publishes the permissions.

Run the following command to connect to Microsoft Graph PowerShell. To consent to the required scopes, sign in as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).

```powershell
Connect-MgGraph -Scopes "Policy.ReadWrite.PermissionGrant", "Application.Read.All"
```

### List current permission classifications for an API using Microsoft Graph PowerShell

1. Retrieve the servicePrincipal object for the API:

    ```powershell
    $serviceprincipal = Get-MgServicePrincipal -Filter "displayName eq 'Microsoft Graph'"
    ```
2. Read the delegated permission classifications for the API:

    ```powershell
    Get-MgServicePrincipalDelegatedPermissionClassification -ServicePrincipalId $serviceprincipal.Id
    ```

### Classify a permission as "Low impact" using Microsoft Graph PowerShell

1. Retrieve the servicePrincipal object for the API:

    ```powershell
    $serviceprincipal = Get-MgServicePrincipal -Filter "displayName eq 'Microsoft Graph'"
    ```
2. Find the delegated permission you would like to classify:

    ```powershell
    $delegatedPermission = $serviceprincipal.Oauth2PermissionScopes | Where-Object {$_.Value -eq "openid"}
    ```
3. Set the permission classification:

    ```powershell
    $params = @{
       PermissionId = $delegatedPermission.Id
       PermissionName = $delegatedPermission.Value
       Classification = "Low"
    }

    New-MgServicePrincipalDelegatedPermissionClassification -ServicePrincipalId $serviceprincipal.Id -BodyParameter $params
    ```

### Remove a delegated permission classification using Microsoft Graph PowerShell

1. Retrieve the servicePrincipal object for the API:

    ```powershell
    $serviceprincipal = Get-MgServicePrincipal -Filter "displayName eq 'Microsoft Graph'"
    ```
2. Find the delegated permission classification you wish to remove:

    ```powershell
    $classifications = Get-MgServicePrincipalDelegatedPermissionClassification -ServicePrincipalId $serviceprincipal.Id

    $classificationToRemove = $classifications | Where-Object {$_.PermissionName -eq "openid"}
    ```
3. Delete the permission classification:

```powershell
Remove-MgServicePrincipalDelegatedPermissionClassification -DelegatedPermissionClassificationId $classificationToRemove.Id   -ServicePrincipalId $serviceprincipal.id
```

::: zone-end

::: zone pivot="ms-graph"

To configure permissions classifications for an enterprise application, sign in to [Graph Explorer](https://developer.microsoft.com/graph/graph-explorer) as at least a [Cloud Application Administrator](../role-based-access-control/permissions-reference#cloud-application-administrator).

You need to consent to the `Policy.ReadWrite.PermissionGrant` and `Application.Read.All` permissions.

Run the following queries on Microsoft Graph explorer to add a delegated permissions classification for an application.

### List current permission classifications for an API using Microsoft Graph API

List current permission classifications for an API using the following Microsoft Graph API call.

```http
GET https://graph.microsoft.com/v1.0/servicePrincipals(appId='00000003-0000-0000-c000-000000000000')/delegatedPermissionClassifications
```

### Classify a permission as "Low impact" using Microsoft Graph API

In the following example, we classify the permission as "low impact."

Add a delegated permission classification for an API using the following Microsoft Graph API call.

```http
POST https://graph.microsoft.com/v1.0/servicePrincipals(appId='00000003-0000-0000-c000-000000000000')/delegatedPermissionClassifications
Content-type: application/json

{
   "permissionId": "b4e74841-8e56-480b-be8b-910348b18b4c",
   "classification": "low"
}
```

### Remove a delegated permission classification using Microsoft Graph API

Run the following query on Microsoft Graph explorer to remove a delegated permissions classification for an API.

```http
DELETE https://graph.microsoft.com/v1.0/servicePrincipals(appId='00000003-0000-0000-c000-000000000000')/delegatedPermissionClassifications/QUjntFaOC0i-i5EDSLGLTAE
```

::: zone-end
