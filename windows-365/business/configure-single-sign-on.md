---
source: https://learn.microsoft.com/windows-365/business/configure-single-sign-on
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Cp36SBvMklnJsyCSYrkftUxedZk="
last_modified: Sat, 05 Dec 2026 08:15:52 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/business/configure-single-sign-on
sha256: 89b5361b7771ba1781b853729f1faffe518089caf4dc3e8c3aae8d9b481ca061
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure single sign-on for Windows 365 Business

This article explains the process of configuring single sign-on (SSO) for Windows 365 by using Microsoft Entra authentication. When you enable SSO, users can use passwordless authentication and third-party Identity Providers that federate with Microsoft Entra ID to sign in to their Cloud PC. When enabled, this feature provides an SSO experience both when authenticating to the Cloud PC and inside the session when accessing Microsoft Entra ID-based apps and websites.

To enable SSO using Microsoft Entra ID authentication, there are four tasks you must complete:

1. Enable Microsoft Entra authentication for Direct Stream (DS).
2. Configure the target device groups.
3. Review your Conditional Access policies.
4. Turn on SSO for all Cloud PCs in your account.

## Before enabling SSO

Before you enable SSO, review the following information for using it in your environment.

### Disconnection when the session is locked

For more information, see [Session lock behavior](/en-us/azure/virtual-desktop/configure-single-sign-on#session-lock-behavior).

## Prerequisites

Before you can enable SSO, you must meet the following prerequisites:

- To configure your Microsoft Entra tenant, you must be assigned one of the following [Microsoft Entra built-in roles](/en-us/entra/identity/role-based-access-control/manage-roles-portal):

    - [Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#application-administrator)
    - [Cloud Application Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#cloud-application-administrator)
- The Cloud PCs must be running one of the following operating systems with the relevant cumulative update installed:

    - Windows 11 Enterprise with the [2022-10 Cumulative Updates for Windows 11 (KB5018418)](https://support.microsoft.com/kb/KB5018418) or later installed.
    - Windows 10 Enterprise with the [2022-10 Cumulative Updates for Windows 10 (KB5018410)](https://support.microsoft.com/kb/KB5018410) or later installed.
- [Install the Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/installation) version 2.9.0 or later on your local device or in [Azure Cloud Shell](/en-us/azure/cloud-shell/overview).

## Enable Microsoft Entra authentication for DS

You must first allow Microsoft Entra authentication for Windows in your Microsoft Entra tenant, which enables issuing DS access tokens allowing users to sign in to their Cloud PCs. This change must be done on the service principals for the following Microsoft Entra applications:

- **Windows Cloud Login**: 70efc09-cd0d-444b-a71f-39af4910ec45

To allow Entra authentication, you can use the [Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/overview) to create a new [remoteDesktopSecurityConfiguration object](/en-us/graph/api/serviceprincipal-post-remotedesktopsecurityconfiguration) on the service principal and set the property `isRemoteDesktopProtocolEnabled` to `true`. You can also use the [Microsoft Graph API](/en-us/graph/use-the-api) with a tool such as [Graph Explorer](/en-us/graph/use-the-api#graph-explorer).

Follow the steps below to make the changes using PowerShell:

1. Launch the Azure Cloud Shell in the Azure portal with the PowerShell terminal type, or run PowerShell on your local device.

    1. If you're using Cloud Shell, make sure your Azure context is set to the subscription you want to use.
    2. If you're using PowerShell locally, first Sign in with Azure PowerShell, then make sure your Azure context is set to the subscription you want to use.
2. Make sure you installed the [Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/installation) from the prerequisites. Then, import the *Authentication* and *Applications* Microsoft Graph modules and connect to Microsoft Graph with the `Application.Read.All` and `Application-RemoteDesktopConfig.ReadWrite.All` scopes by running the following commands:

    ```powershell
    Import-Module Microsoft.Graph.Authentication
    Import-Module Microsoft.Graph.Applications

    Connect-MgGraph -Scopes "Application.Read.All","Application-RemoteDesktopConfig.ReadWrite.All"
    ```
3. Get the object ID for each service principal and store them in variables by running the following commands:

    ```powershell
    $MSRDspId = (Get-MgServicePrincipal -Filter "AppId eq 'a4a365df-50f1-4397-bc59-1a1564b8bb9c'").Id
    $WCLspId = (Get-MgServicePrincipal -Filter "AppId eq '270efc09-cd0d-444b-a71f-39af4910ec45'").Id
    ```
4. Set the property `isRemoteDesktopProtocolEnabled` to `true` by running the following commands. There's no output from these commands.

    ```powershell
    $params = @{
        "@odata.type" = "#microsoft.graph.remoteDesktopSecurityConfiguration"
        isRemoteDesktopProtocolEnabled = $true
    }

    If ((Get-MgServicePrincipalRemoteDesktopSecurityConfiguration -ServicePrincipalId $MSRDspId) -ne $true) {
        Update-MgServicePrincipalRemoteDesktopSecurityConfiguration -ServicePrincipalId $MSRDspId -IsRemoteDesktopProtocolEnabled -BodyParameter $params
    }

    If ((Get-MgServicePrincipalRemoteDesktopSecurityConfiguration -ServicePrincipalId $WCLspId) -ne $true) {
        Update-MgServicePrincipalRemoteDesktopSecurityConfiguration -ServicePrincipalId $WCLspId -IsRemoteDesktopProtocolEnabled -BodyParameter $params
    }
    ```
5. Confirm the property `isRemoteDesktopProtocolEnabled` is set to `true` by running the following commands:

    ```powershell
    Get-MgServicePrincipalRemoteDesktopSecurityConfiguration -ServicePrincipalId $MSRDspId
    Get-MgServicePrincipalRemoteDesktopSecurityConfiguration -ServicePrincipalId $WCLspId
    ```

    The output should be:

    ```output
    Id IsRemoteDesktopProtocolEnabled
    -- ------------------------------
    id True
    ```

## Configure the target device groups

After you enable Microsoft Entra authentication for DS, you must configure the target device groups. By default when enabling SSO, users are prompted to authenticate to Microsoft Entra ID and allow the Remote Desktop connection when launching a connection to a new Cloud PC. Microsoft Entra remembers up to 15 hosts for 30 days before prompting again. If a user sees a dialogue to allow the Remote Desktop connection, they should select **Yes** to connect.

To hide this dialog you need to create one or more groups in Microsoft Entra ID that contains your Cloud PCs, then set a property on the service principal for the *Windows Cloud Login* application, as used in the previous section, for the group.

Tip

We recommend you use a dynamic group and configure the dynamic membership rules to includes all your Cloud PCs. You can use the device names in this group, but for a more secure option, you can set and use [device extension attributes](/en-us/graph/extensibility-overview) using [Microsoft Graph API](/en-us/graph/api/resources/device). While dynamic groups normally update within 5-10 minutes, large tenants can take up to 24 hours.

Dynamic groups requires the Microsoft Entra ID P1 license or Intune for Education license. For more information, see [Dynamic membership rules for groups](/en-us/entra/identity/users/groups-dynamic-membership).

To configure the service principal, use the [Microsoft Graph PowerShell SDK](/en-us/powershell/microsoftgraph/overview) to create a new [targetDeviceGroup object](/en-us/graph/api/remotedesktopsecurityconfiguration-post-targetdevicegroups) on the service principal with the dynamic group's object ID and display name. You can also use the [Microsoft Graph API](/en-us/graph/use-the-api) with a tool such as [Graph Explorer](/en-us/graph/use-the-api#graph-explorer).

1. [Create a dynamic group](/en-us/entra/identity/users/groups-create-rule) in Microsoft Entra ID containing the Cloud PCs for which you want to hide the dialog. Make a note of the object ID of the group for the next step.
2. In the same PowerShell session, create a `targetDeviceGroup` object by running the following commands, replacing the `<placeholders>` with your own values:

    ```powershell
    $tdg = New-Object -TypeName Microsoft.Graph.PowerShell.Models.MicrosoftGraphTargetDeviceGroup
    $tdg.Id = "<Group object ID>"
    $tdg.DisplayName = "<Group display name>"
    ```
3. Add the group to the `targetDeviceGroup` object by running the following commands:

    ```powershell
    New-MgServicePrincipalRemoteDesktopSecurityConfigurationTargetDeviceGroup -ServicePrincipalId $MSRDspId -BodyParameter $tdg
    New-MgServicePrincipalRemoteDesktopSecurityConfigurationTargetDeviceGroup -ServicePrincipalId $WCLspId -BodyParameter $tdg
    ```

    The output should be similar:

    ```output
    Id                                   DisplayName
    --                                   -----------
    12345678-abcd-1234-abcd-1234567890ab Contoso-Cloud-PC
    ```

    Repeat steps 2 and 3 for each group you want to add to the `targetDeviceGroup` object, up to a maximum of 10 groups.
4. If you later need to remove a device group from the `targetDeviceGroup` object, run the following commands, replacing the `<placeholders>` with your own values:

    ```powershell
    Remove-MgServicePrincipalRemoteDesktopSecurityConfigurationTargetDeviceGroup -ServicePrincipalId $MSRDspId -TargetDeviceGroupId "<Group object ID>"
    Remove-MgServicePrincipalRemoteDesktopSecurityConfigurationTargetDeviceGroup -ServicePrincipalId $WCLspId -TargetDeviceGroupId "<Group object ID>"
    ```

## Review your Conditional Access policies

When SSO is turned on, a new Microsoft Entra ID app is introduced to authenticate users to the Cloud PC. If you have Conditional Access policies that apply when accessing Windows 365, review the recommendations to [set Conditional Access policies](set-conditional-access-policies) for Windows 365 to make sure users have the desired experience and to secure your environment.

## Turn on SSO for all Cloud PCs in your account

1. Sign in to https://windows365.microsoft.com with an account that has the Windows 365 Administrator role.
2. Select **Your organization’s Cloud PCs**, and then select **Update organization settings**.
3. Select the **Single sign-on** option under **Cloud PC settings**.
