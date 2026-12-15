---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/design/appcontrol-wizard
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "O3upLyWLL08mhwlNL+PjI35dyh4="
last_modified: Fri, 04 Dec 2026 03:22:10 GMT
learn_updated_at: 2026-05-29T06:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/design/appcontrol-wizard
sha256: 5428a138bfb1923739050cd4f5e035444ba82fc246a7fa50903cfe2c85796dd3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# App Control for Business Wizard

Note

Some capabilities of App Control for Business are only available on specific Windows versions. Learn more about [App Control feature availability](../feature-availability).

The App Control for Business policy wizard is an open-source Windows desktop application written in C# and bundled as an MSIX package. It was built to provide security architects with security, and system administrators with a more user-friendly means to create, edit, and merge App Control policies. This tool uses the [ConfigCI PowerShell cmdlets](/en-us/powershell/module/configci) in the backend so the output policy of the tool and PowerShell cmdlets is identical.

## Downloading the application

Download the tool from the official [App Control for Business Policy Wizard website](https://webapp-wdac-wizard.azurewebsites.net/) as an MSIX packaged application. The tool's source code is available as part of Microsoft's Open Source Software offerings on GitHub at the [App Control for Business Policy Wizard repository](https://github.com/MicrosoftDocs/WDAC-Toolkit).

### Supported clients

As the tool uses the cmdlets in the background, it's functional on clients only where the cmdlets are supported. For more information, see [App Control feature availability](../feature-availability). Specifically, the tool verifies that the client meets one of the following requirements:

- Windows 10, version 1909 or later
- For pre-1909 builds, the Enterprise SKU of Windows is installed

If neither requirement is satisfied, it throws an error as the cmdlets aren't available.

## Resources to learn more

| Article | Description |
| --- | --- |
| [Creating a new base policy](appcontrol-wizard-create-base-policy) | This article describes how to create a new base policy using one of the supplied policy templates. |
| [Creating a new supplemental policy](appcontrol-wizard-create-supplemental-policy) | This article describes the steps necessary to create a supplemental policy, from one of the supplied templates, for an existing base policy. |
| [Editing a base or supplemental policy](appcontrol-wizard-editing-policy) | This article demonstrates how to modify an existing policy and the tool's editing capabilities. |
| [Merging policies](appcontrol-wizard-merging-policies) | This article describes how to merge policies into a single App Control policy. |
