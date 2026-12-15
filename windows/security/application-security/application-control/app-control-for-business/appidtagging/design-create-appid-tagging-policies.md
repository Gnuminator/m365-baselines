---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/appidtagging/design-create-appid-tagging-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "V1NHbMvlnOnLc0W4k36ac2u1Sf8="
last_modified: Sat, 05 Dec 2026 06:50:25 GMT
learn_updated_at: 2026-10-01T20:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/appidtagging/design-create-appid-tagging-policies
sha256: 895bf5bdbd518970c75e55511fe5df3eee1434755d7f3f1ec8169afd2765cf54
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create your App Control for Business AppId Tagging Policies

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

## Create the policy using the App Control Wizard

You can use the App Control for Business Wizard to create an AppId Tagging policy. The App Control Wizard is available for download at the [App Control Wizard Installer site](https://aka.ms/wdacwizard).

1. Start the **Policy Creator** workflow. On the **Select a Policy Type** page, select **AppIdTagging Policy**, enter a policy name and file location, and then select **Next**.

    As of version 2.6, the App Control Wizard supports creating AppId Tagging policies directly. You don't need to select **Multiple Policy Format** or convert the completed policy to an AppId Tagging policy.

    [![Screenshot of selecting AppIdTagging Policy on the Select a Policy Type page.](../images/appid-appcontrol-wizard-1.png)](../images/appid-appcontrol-wizard-1.png#lightbox)
2. Set the following policy rule options, and then select **Next**.

    ![Screenshot of configuring the policy rule options.](../images/appid-appcontrol-wizard-2.png)
3. Create custom rules. These are the criteria for which processes App Control will tag.

    Selecting the `+ Custom Rules` button opens the Custom Rules panel. The Wizard supports five types of file rules:

    - Publisher rules: Create a rule based off the signing certificate hierarchy. Additionally, the original filename and version can be combined with the signing certificate for added security.
    - Path rules: Create a rule based off the path to a file or a parent folder path. Path rules support wildcards.
    - File attribute rules: Create a rule based off a file's immutable properties like the original filename, file description, product name or internal name.
    - Package app name rules: Create a rule based off the package family name of an appx/msix.
    - Hash rules: Create a rule based off the PE Authenticode hash of a file.

    For more information on creating new policy file rules, see the guidelines provided in the [creating policy file rules section](../design/appcontrol-wizard-create-base-policy#creating-custom-file-rules).

    Note

    Keep the **Allow \*DLL** rule in the policy. AppId tags apply only to executable files, so keeping this rule avoids unnecessary DLL evaluation and can dramatically improve performance. The security impact is benign because DLL files aren't in scope for AppId tagging. For more information, see [AppId Tagging policy evaluates DLL files that aren't in scope for tagging](../operations/known-issues#appid-tagging-policy-evaluates-dll-files-that-arent-in-scope-for-tagging).
4. Add the AppId Tagging key-value pair. Select **AppID Tags** for **Rule Type**, enter the desired values in the **AppID Tag Key** and **AppID Tag Value** fields, and then select **Create Rule**. These key-value pair fields will be applied to the process tag by App Control.

    [![Screenshot of adding an AppID Tag key-value pair in the Custom Rules panel.](../images/appid-appcontrol-wizard-3.png)](../images/appid-appcontrol-wizard-3.png#lightbox)
5. Complete the remaining Wizard pages to create the policy.

## Create the policy using PowerShell

Using this method, you create an AppId Tagging policy directly using the App Control PowerShell commands. These PowerShell commands are only available on the supported platforms listed in [AppId Tagging Guide](appcontrol-appid-tagging-guide). In an elevate PowerShell instance:

1. Create an AppId rule for the policy based on a combination of the signing certificate chain and version of the application. In the example below, the level has been set to SignedVersion. Any of the [App Control File Rule Levels](../design/select-types-of-rules-to-create#table-2-app-control-for-business-policy---file-rule-levels) can be used in AppId rules:

    ```powershell
    $rule = New-CiPolicyRule -Level SignedVersion -DriverFilePath <path_to_application>
    ```
2. Create the AppId Tagging Policy. Replace the AppIdTagging Key-Value pair for your scenario:

    ```powershell
    New-CIPolicy -rules $rule -FilePath .\AppIdPolicy.xml -AppIdTaggingPolicy -AppIdTaggingKey "MyKey" -AppIdTaggingValue "MyValue"
    ```
3. Set the rule-options for the policy:

    ```powershell
    Set-RuleOption -Option 0 .\AppIdPolicy.xml  # Usermode Code Integrity (UMCI)
    Set-RuleOption -Option 16 .\AppIdPolicy.xml # Refresh Policy no Reboot
    Set-RuleOption -Option 18 .\AppIdPolicy.xml # (Optional) Disable FilePath Rule Protection
    ```

    If you're using filepath rules, you may want to set option 18. Otherwise, there's no need.
4. Set the name and ID on the policy, which is helpful for future debugging:

    ```powershell
    Set-CIPolicyIdInfo -ResetPolicyId -PolicyName "MyPolicyName" -PolicyId "MyPolicyId" -AppIdTaggingPolicy -FilePath ".\AppIdPolicy.xml"
    ```

    The policyID GUID is returned by the PowerShell command if successful.

## Deploy for Local Testing

After creating your AppId Tagging policy in the above steps, you can deploy the policy to your local machine for testing before broadly deploying the policy to your endpoints:

1. Depending on your deployment method, convert the xml to binary:

    ```powershell
    Convertfrom-CIPolicy .\policy.xml ".\{PolicyIDGUID}.cip"
    ```
2. Optionally, deploy it for local testing:

    ```powershell
    copy ".\{Policy ID}.cip" c:\windows\system32\codeintegrity\CiPolicies\Active\
    ./RefreshPolicy.exe
    ```

    RefreshPolicy.exe is available for download from the [Microsoft Download Center](https://www.microsoft.com/download/details.aspx?id=102925).
