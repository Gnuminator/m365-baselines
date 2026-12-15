---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/reference-connect-government-cloud
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5Y5VYFJO8Y1IlPAGxzoD+8qa3pY="
last_modified: Tue, 08 Dec 2026 09:48:46 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-government-cloud
sha256: 672a86de0132841df2e875556b6292dc61909f6dd544b29c32bf16b716bc932b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Connect: Hybrid identity considerations for Azure Government cloud - Microsoft Entra ID

This article describes considerations for integrating a hybrid environment with the Microsoft Azure Government cloud. This information is provided as a reference for administrators and architects who work with the Azure Government cloud.

Note

To integrate a Microsoft Active Directory environment (either on-premises or hosted in an IaaS that is part of the same cloud instance) with the Azure Government cloud, you need to upgrade to the latest release of [Microsoft Entra Connect](https://www.microsoft.com/download/details.aspx?id=47594).

For a full list of United States government Department of Defense endpoints, refer to the [documentation](/en-us/microsoft-365/enterprise/microsoft-365-u-s-government-dod-endpoints).

## Microsoft Entra pass-through authentication

The following information describes implementation of Pass-through Authentication and the Azure Government cloud.

### Allow access to URLs

Before you deploy the Pass-through Authentication agent, verify whether a firewall exists between your servers and Microsoft Entra ID. If your firewall or proxy allows Domain Name System (DNS) blocked or safe programs, add the following connections.

Important

The following guidance applies only to the following:

- the pass-through authentication agent
- [Microsoft Entra private network connector](../../app-proxy/overview-what-is-app-proxy)

For information on URLS for the Microsoft Entra provisioning agent see the [installation pre-requisites](/en-us/azure/active-directory/cloud-sync/how-to-prerequisites) for cloud sync.

| URL | How it's used |
| --- | --- |
| \*.msappproxy.us \*.servicebus.usgovcloudapi.net | The agent uses these URLs to communicate with the Microsoft Entra cloud service. |
| `mscrl.microsoft.us:80` `crl.microsoft.us:80` `ocsp.msocsp.us:80` `www.microsoft.us:80` | The agent uses these URLs to verify certificates. |
| login.windows.us secure.aadcdn.microsoftonline-p.com \*.microsoftonline.us \*.microsoftonline-p.us \*.msauth.net \*.msauthimages.net \*.msecnd.net \*.msftauth.net \*.msftauthimages.net \*.phonefactor.net enterpriseregistration.windows.net management.azure.com policykeyservice.dc.ad.msft.net ctldl.windowsupdate.us:80 | The agent uses these URLs during the registration process. |

### Install the agent for the Azure Government cloud

Follow these steps to install the agent for the Azure Government cloud:

1. In the command-line terminal, go to the folder that contains the executable file that installs the agent.
2. Run the following commands, which specify that the installation is for Azure Government.

    For Pass-through Authentication:

    ```
    AADConnectAuthAgentSetup.exe ENVIRONMENTNAME="AzureUSGovernment"
    ```

    For Application Proxy:

    ```
    MicrosoftEntraPrivateNetworkConnectorInstaller.exe ENVIRONMENTNAME="AzureUSGovernment"
    ```

## Single sign-on

### Set up your Microsoft Entra Connect server

If you use Pass-through Authentication as your sign-on method, no additional prerequisite check is required. If you use password hash synchronization as your sign-on method and there is a firewall between Microsoft Entra Connect and Microsoft Entra ID, ensure that:

- You use Microsoft Entra Connect version 1.1.644.0 or later.
- If your firewall or proxy allows DNS blocked or safe programs, add the connections to the \*.msappproxy.us URLs over port 443.

    If not, allow access to the Azure datacenter IP ranges, which are updated weekly. This prerequisite applies only when you enable the feature. It isn't required for actual user sign-ons.

### Roll out Seamless Single Sign-On

You can gradually roll out Microsoft Entra seamless single sign-on to your users by using the following instructions. You start by adding the Microsoft Entra URL `https://autologon.microsoft.us` to all or selected users' Intranet zone settings by using Group Policy in Active Directory.

You also need to enable the intranet zone policy setting **Allow updates to status bar via script through Group Policy**.

## Browser considerations

### Mozilla Firefox (all platforms)

Mozilla Firefox doesn't automatically use Kerberos authentication. Each user must manually add the Microsoft Entra URL to their Firefox settings by following these steps:

1. Run Firefox and enter **about:config** in the address bar. Dismiss any notifications that you might see.
2. Search for the **network.negotiate-auth.trusted-uris** preference. This preference lists the sites trusted by Firefox for Kerberos authentication.
3. Right-click the preference name and then select **Modify**.
4. Enter `https://autologon.microsoft.us` in the box.
5. Select **OK** and then reopen the browser.

### Microsoft Edge based on Chromium (all platforms)

If you have overridden the `AuthNegotiateDelegateAllowlist` or `AuthServerAllowlist` policy settings in your environment, ensure that you add the Microsoft Entra URL `https://autologon.microsoft.us` to them.

### Google Chrome (all platforms)

If you have overridden the `AuthNegotiateDelegateWhitelist` or `AuthServerWhitelist` policy settings in your environment, ensure that you add the Microsoft Entra URL `https://autologon.microsoft.us` to them.
