---
source: https://learn.microsoft.com/windows/client-management/manage-notepad
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kfkKT32RxqRB8B+w2PnfK7C9Udk="
last_modified: Fri, 04 Dec 2026 19:12:56 GMT
learn_updated_at: 2026-04-13T22:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/manage-notepad
sha256: bcbb8b0a5e813ea2c21273668ea2663f3fac45ee6250cd642661a2597358247d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage AI features in Notepad

>
> **Looking for consumer information?** See [Enhance Your Writing with AI in Notepad](https://support.microsoft.com/topic/4088b954-c97b-46dc-813f-959be01746d5).

Notepad in Windows includes AI features powered by Copilot that help refine and shorten text with the assistance of GPT. By default, these AI features are enabled on managed devices. IT admins can choose if they want to allow these features to be used in their organizations.

This article provides information about managing AI features for Notepad in a commercial environment.

## Download the Notepad administrative template (ADMX)

The [Notepad Administrative Template (ADMX)](https://download.microsoft.com/download/72ea16a9-4cc9-4032-945d-3a56a483d034/WindowsNotepadAdminTemplates.cab) can be downloaded from the Microsoft Download Center. The group policy settings contained in the ADMX file are machine-wide for all users.

## Policy settings

### DisableAIFeaturesInNotepad

This policy setting allows you to control whether AI features are disabled in the Windows Notepad app.

- If this policy is enabled, users can't access AI features in the Notepad app.
- If this policy is disabled or not configured, users can access AI features in the Notepad app.

**Supported versions**

- Windows 11, version 22H2 or later.
- Notepad version 11.2503.16.0 or later.

## Configure policies

To configure Notepad policies, you can use:

- Microsoft Intune
- Group policy
- Registry

The following instructions provide details how to configure your devices. Select the option that best suits your needs.

# [Intune](#tab/intune)
To configure devices using Microsoft Intune, [import the Notepad administrative template (ADMX) files](/en-us/intune/intune-service/configuration/administrative-templates-import-custom#add-the-admx-and-adml-files) and then [create a custom **Configuration profile**](/en-us/intune/intune-service/configuration/administrative-templates-import-custom#create-a-profile-using-your-imported-files) based on the imported ADMX files.

Note

The Notepad administrative template (ADMX) depends on the Windows administrative template (`C:\Windows\PolicyDefinitions\Windows.admx`) file, so make sure you import it as well.

# [GPO](#tab/gpo)
For machines within a corporate network, you can use Group Policy with Active Directory (AD) to deploy Notepad policies. Steps:

1. Download the latest Notepad administrative template (ADMX).
2. On your domain controllers, copy and paste the following files to the relevant location, depending if you store Group Policy templates in the local `PolicyDefinitions` folder or the [Group Policy Central Store](/en-us/troubleshoot/windows-client/group-policy/create-and-manage-central-store). Replace `contoso.com` with your domain name, and `en-US` if you're using a different language.

    - **Filename**: `WindowsNotepad.admx`

        - **Local location**: `C:\Windows\PolicyDefinitions\`
        - **Central Store**: `\\contoso.com\SYSVOL\contoso.com\Policies\PolicyDefinitions`
    - **Filename**: `en-US\WindowsNotepad.adml`

        - **Local location**: `C:\Windows\PolicyDefinitions\en-US\`
        - **Central Store**: `\\contoso.com\SYSVOL\contoso.com\Policies\PolicyDefinitions\en-US`
3. On a device you use to manage Group Policy, open the **Group Policy Management Console (GPMC)** and create or edit a policy that targets your devices.
4. To verify that the Notepad administrative template is available, browse to **Computer Configuration** &gt; **Policies** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Notepad** . You should see policy settings for Notepad available for you to configure.

# [Registry](#tab/reg)
To disable AI features in Notepad, set the `DisableAIFeatures` registry value to `1` under `HKLM:\SOFTWARE\Policies\WindowsNotepad`.

---
