---
source: https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/how-to-view-managed-identity-service-principal
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LWEfB+Fu6Mdil3xPiCB3yKjymh8="
last_modified: Mon, 07 Dec 2026 09:35:21 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/how-to-view-managed-identity-service-principal
sha256: aa0a6ec0360e3f1f20c1cdb43db75f4f5b4de74cca856f98a8aaf37daf2efa7c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# View service principal for a managed identity - Managed identities for Azure resources

Managed identities for Azure resources provide Azure services with an automatically managed identity in Microsoft Entra ID. You can use this identity to authenticate to any service that supports Microsoft Entra authentication without having credentials in your code.

In this article, you'll learn how to view the service principal of a managed identity.

Note

Service principals are enterprise applications.

## Prerequisites

- If you're unfamiliar with managed identities for Azure resources, see [What are managed identities for Azure resources?](overview).
- If you don't already have an Azure account, [sign up for a free account](https://azure.microsoft.com/pricing/purchase-options/azure-account?cid=msft_learn) before continuing.
- Enable [system assigned identity on a virtual machine](qs-configure-portal-windows-vm#system-assigned-managed-identity) or [application](/en-us/azure/app-service/overview-managed-identity#add-a-system-assigned-identity).

::: zone pivot="identity-mi-service-principal-portal"

## View the service principal for a managed identity using the Azure portal

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/).
2. Browse to **Entra ID** &gt; **Enterprise apps**.
3. In the **Manage** section select **All applications**.
4. Set a filter for "Application type == Managed Identities" and select **Apply**.
5. (Optional) In the search filter box, enter the name of the Azure resource that has system managed identities enabled or the name of the user assigned managed identity.

    [![Screenshot of the View managed identity service principal.](media/how-to-view-managed-identity-service-principal-portal/view-managed-identity-service-principal-portal.png)](media/how-to-view-managed-identity-service-principal-portal/view-managed-identity-service-principal-portal.png#lightbox)

::: zone-end

::: zone pivot="identity-mi-service-principal-cli"

## View the service principal of a managed identity using Azure CLI

- Use the Bash environment in [Azure Cloud Shell](/en-us/azure/cloud-shell/overview). For more information, see [Get started with Azure Cloud Shell](/en-us/azure/cloud-shell/quickstart).

    [![](../../reusable-content/azure-cli/media/hdi-launch-cloud-shell.png)](https://shell.azure.com)
- If you prefer to run CLI reference commands locally, [install](/en-us/cli/azure/install-azure-cli) the Azure CLI. If you're running on Windows or macOS, consider running Azure CLI in a Docker container. For more information, see [How to run the Azure CLI in a Docker container](/en-us/cli/azure/run-azure-cli-docker).

    - If you're using a local installation, sign in to the Azure CLI by using the [az login](/en-us/cli/azure/reference-index#az-login) command. To finish the authentication process, follow the steps displayed in your terminal. For other sign-in options, see [Authenticate to Azure using Azure CLI](/en-us/cli/azure/authenticate-azure-cli).
    - When you're prompted, install the Azure CLI extension on first use. For more information about extensions, see [Use and manage extensions with the Azure CLI](/en-us/cli/azure/azure-cli-extensions-overview).
    - Run [az version](/en-us/cli/azure/reference-index?#az-version) to find the version and dependent libraries that are installed. To upgrade to the latest version, run [az upgrade](/en-us/cli/azure/reference-index?#az-upgrade).

The following command demonstrates how to view the service principal of a virtual machine (VM) or application with managed identity enabled. Replace `<Azure resource name>` with your own values.

```azurecli
az ad sp list --display-name <Azure resource name>
```

::: zone-end

::: zone pivot="identity-mi-service-principal-powershell"

## View the service principal for a managed identity using PowerShell

To run the scripts for this example, you have two options:

- Use the [Azure Cloud Shell](/en-us/azure/cloud-shell/overview), which you can open using the **Try It** button on the top right corner of code blocks.
- Run scripts locally by installing the latest version of [Azure PowerShell](/en-us/powershell/azure/install-azure-powershell), then sign in to Azure using `Connect-AzAccount`.

The following command demonstrates how to view the service principal of a virtual machine (VM) or application with *system assigned identity* enabled. Replace `<Azure resource name>` with your own values.

```powershell
Get-AzADServicePrincipal -DisplayName <Azure resource name>
```

::: zone-end
