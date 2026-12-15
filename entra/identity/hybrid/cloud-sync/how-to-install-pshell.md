---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-install-pshell
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "PHA+UmiDn2SGpb7GqlzqP+MBwHc="
last_modified: Tue, 08 Dec 2026 19:52:36 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-install-pshell
sha256: 267e6aeb26e114408f9ee79d41df2064d125e6ae8cc0f6afcb07f273adcb0f2a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Install the Microsoft Entra Connect cloud provisioning agent using a command-line interface (CLI) and PowerShell - Microsoft Entra ID

This article shows you how to install the Microsoft Entra provisioning agent by using PowerShell cmdlets.

Note

This article deals with installing the provisioning agent by using the command-line interface (CLI). For information on how to install the Microsoft Entra provisioning agent by using the wizard, see [Install the Microsoft Entra provisioning agent](how-to-install).

## Prerequisite

The Windows server must have TLS 1.2 enabled before you install the Microsoft Entra provisioning agent by using PowerShell cmdlets. To enable TLS 1.2, follow the steps in [Prerequisites for Microsoft Entra Cloud Sync](how-to-prerequisites#tls-requirements).

Important

The following installation instructions assume that all the [prerequisites](how-to-prerequisites) were met.

## Install the Microsoft Entra provisioning agent by using PowerShell cmdlets

Note

By default, the Microsoft Entra provisioning agent is installed in the default Azure environment.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.

    [![Screenshot that shows the Microsoft Entra Connect Cloud Sync home page.](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png)](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png#lightbox)

1. Select **Manage**.
2. Select **Download provisioning agent**
3. On the right, select **Accept terms and download**.
4. For the purposes of these instructions, the agent was downloaded to the C:\temp folder.
5. Install ProvisioningAgent in quiet mode.

    ```
    $installerProcess = Start-Process 'c:\temp\ProvisioningAgentSetup.exe' /quiet -NoNewWindow -PassThru
    $installerProcess.WaitForExit()

    ```
6. Import the Provisioning Agent PS module.

    ```
    Import-Module "C:\Program Files\Microsoft Azure AD Connect Provisioning Agent\Microsoft.CloudSync.PowerShell.dll"
    ```
7. Connect to Microsoft Entra ID by using an account with the hybrid identity role. You can customize this section to fetch a password from a secure store.

    ```
    $hybridAdminPassword = ConvertTo-SecureString -String "Hybrid Identity Administrator password" -AsPlainText -Force

    $hybridAdminCreds = New-Object System.Management.Automation.PSCredential -ArgumentList ("HybridIDAdmin@contoso.onmicrosoft.com", $hybridAdminPassword)

    Connect-AADCloudSyncAzureAD -Credential $hybridAdminCreds
    ```
8. Add the gMSA account, and provide credentials of the domain admin to create the default gMSA account.

    ```
    $domainAdminPassword = ConvertTo-SecureString -String "Domain admin password" -AsPlainText -Force

    $domainAdminCreds = New-Object System.Management.Automation.PSCredential -ArgumentList ("DomainName\DomainAdminAccountName", $domainAdminPassword)

    Add-AADCloudSyncGMSA -Credential $domainAdminCreds
    ```
9. Or use the preceding cmdlet to provide a precreated gMSA account.

    ```
    Add-AADCloudSyncGMSA -CustomGMSAName preCreatedGMSAName$
    ```
10. Add the domain.

    ```
    $contosoDomainAdminPassword = ConvertTo-SecureString -String "Domain admin password" -AsPlainText -Force

    $contosoDomainAdminCreds = New-Object System.Management.Automation.PSCredential -ArgumentList ("DomainName\DomainAdminAccountName", $contosoDomainAdminPassword)

    Add-AADCloudSyncADDomain -DomainName contoso.com -Credential $contosoDomainAdminCreds
    ```
11. Or use the preceding cmdlet to configure preferred domain controllers.

    ```
    $preferredDCs = @("PreferredDC1", "PreferredDC2", "PreferredDC3")

    Add-AADCloudSyncADDomain -DomainName contoso.com -Credential $contosoDomainAdminCreds -PreferredDomainControllers $preferredDCs
    ```
12. To add more domains, repeat the previous step. Provide the account names and domain names of the respective domains.
13. Restart the service.

    ```
    Restart-Service -Name AADConnectProvisioningAgent
    ```
14. To create the cloud sync configuration, go to the Microsoft Entra admin center.

## Provisioning agent gMSA PowerShell cmdlets

After you install the agent, you can apply more granular permissions to the gMSA. For information and step-by-step instructions on how to configure the permissions, see [Microsoft Entra Connect cloud provisioning agent gMSA PowerShell cmdlets](how-to-gmsa-cmdlets).
