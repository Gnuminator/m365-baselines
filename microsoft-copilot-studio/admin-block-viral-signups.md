---
source: https://learn.microsoft.com/microsoft-copilot-studio/admin-block-viral-signups
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gFlJifR/5i+cv2XfHHycS4WQg+M="
last_modified: Fri, 04 Dec 2026 11:27:26 GMT
learn_updated_at: 2026-10-07T01:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-block-viral-signups
sha256: 38d97f52b8c137528a56f6e426c1ff87c3fb09e83676be7ff5a86a7de161ba76
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Block unauthorized self-service sign-ups and purchases - Microsoft Copilot Studio

Note

- Graph PowerShell is required.
- Azure PowerShell and MSOnline are deprecated.
- [Find Azure AD and MSOnline cmdlets in Microsoft Graph PowerShell](/en-us/powershell/microsoftgraph/azuread-msoline-cmdlet-map).

To prevent users from signing up for free trials or services without administrative approval, Microsoft Entra ID allows administrators to block email-based self-service sign-ups. This approach avoids the creation of unmanaged tenants and ensures centralized control over service access.

## Block email-based sign-ups

As an administrator, you can prevent users in your organization from signing up for free trials when they don't have administrative permission. To block unauthorized (viral) self-service sign-ups at a company-wide level, follow these steps:

1. In Graph PowerShell, use the following script. For more information, learn more in [Graph PowerShell](/en-us/powershell/module/microsoft.graph.identity.signins/update-mgpolicyauthorizationpolicy).

    ```powershell
      Import-Module Microsoft.Graph.Identity.SignIns
    Connect-MgGraph -Scopes "Policy.ReadWrite.Authorization"
    $param = @{
        allowedToSignUpEmailBasedSubscriptions = $true
        allowEmailVerifiedUsersToJoinOrganization = $false
    }
    Update-MgPolicyAuthorizationPolicy -BodyParameter $param
    ```
2. Remove existing users from viral license assignment by using either the Microsoft 365 admin center or PowerShell.

    - **Microsoft 365 admin center**: Sign in to the Microsoft 365 portal and unassign in bulk.

        1. Sign in at [admin.cloud.microsoft](https://go.microsoft.com/fwlink/p/?linkid=2024339) and go to the **Billing** &gt; **Licenses** page.
        2. Select a product.
        3. Select the users for whom you want to unassign licenses.
        4. Select **Unassign licenses**.
        5. In the **Unassign licenses** box, select **Unassign**.

            Confirm that the self-service sign-ups are disabled.

## List products that support self-service purchase

To list all Microsoft 365 products that support self-service purchase, use the following command:

```powershell
Get-MSCommerceProductPolicies -PolicyId AllowSelfServicePurchase
```

When you run this command, it shows whether each product currently has self-service purchase enabled or disabled. The command returns details such as:

- ProductName
- ProductId
- PolicyId
- PolicyValue (Enabled or Disabled)

```
ProductName                  ProductId        PolicyId                   PolicyValue
-----------                  ---------        --------                   -----------
Microsoft 365 Copilot        CFQ7TTC0MM8R     AllowSelfServicePurchase   Disabled
Power BI Pro                 CFQ7TTC0H9MP     AllowSelfServicePurchase   Disabled
Teams Premium                CFQ7TTC0RM8K     AllowSelfServicePurchase   Disabled
...
```

## Disable self-service purchase for a product

To disable self-service purchase for a specific product, use the following command, replacing `<ProductId>` with the actual product ID.

```powershell
Update-MSCommerceProductPolicy -PolicyId AllowSelfServicePurchase -ProductId <ProductId> -Enabled $False
```

When you disable self-service purchase for a product, users can't sign up for trials or purchase licenses independently for that product.
