---
source: https://learn.microsoft.com/microsoft-365-apps/mac/set-preference-macro-security-office-for-mac
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "QsRQhwowvpXEAIfbsc+SFQunbtQ="
last_modified: Sat, 05 Dec 2026 03:27:23 GMT
learn_updated_at: 2025-08-20T18:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/mac/set-preference-macro-security-office-for-mac
sha256: 99231f949596a7eabc8b56e45bc56be33cfd5e78a6ab4896887bf96775b47e07
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set preferences for macro security in Office for Mac - Microsoft 365 Apps

***Applies to:*** *Microsoft 365 for Mac, Office Long Term Service Channel (LTSC) for Mac 2024, LTSC for Mac 2021*

As an IT admin, you can provide Mac users with a standard set of Office preferences in these ways:

- Set a default setting, which users can change.
- Force a particular setting, which users can't change.

The following preferences can be used to improve security posture and help protect company data.

These keys are CFPreferences-compatible, which means that they can be set by using enterprise management software for Mac, such as Jamf Pro.

## Visual Basic macro notifications

Controls whether macros are allowed to run, and what the user experience is when opening a file that contains a macro.

![Screenshot of the Security &amp; Privacy settings window for Office for Mac, showing Macro Security and Privacy options.](media/set-preference-macro-security-office-for-mac/security-and-privacy-settings.png)

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | VisualBasicMacroExecutionState |
| **Data Type** | String |
| **Possible values** | DisabledWithWarnings *(default)* DisabledWithoutWarnings  EnabledWithoutWarnings *(not recommended)* |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 15.33 |
| **Comments** | The user interface is disabled if this preference is set via a Configuration Profile. |

## VBA object model

Set the ability for macros to modify Visual Basic projects.

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | VBAObjectModelIsTrusted |
| **Data Type** | Boolean |
| **Possible values** | false *(default)* true |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 16.21 |
| **Comments** | To improve security, forcibly set this value to false via a Configuration Profile. |

## Visual Basic system bindings

Set the ability for Visual Basic macros to use DECLARE via the system() API.

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | AllowVisualBasicToBindToSystem |
| **Data Type** | Boolean |
| **Possible values** | false *(default)* true |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 15.31 |
| **Comments** | To improve security, forcibly set this value to false via a Configuration Profile. |

## Visual Basic external library bindings

Set the ability for Visual Basic macros to utilize non-Microsoft dynamic libraries.

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | DisableVisualBasicExternalDylibs |
| **Data Type** | Boolean |
| **Possible values** | false *(default)* true |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 15.31 |
| **Comments** | Unless non-Microsoft extensions are being used, set this value to true via a Configuration Profile to improve security. |

## Visual Basic pipe bindings

Set the ability for Visual Basic macros to communicate with other processes through pipes.

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | DisableVisualBasicToBindToPopen |
| **Data Type** | Boolean |
| **Possible values** | false *(default)* true |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 16.16 |
| **Comments** | Unless non-Microsoft extensions are being used, set this value to true via a Configuration Profile to improve security. |

## Visual Basic and AppleScript

Set the ability for Visual Basic macros to invoke AppleScript.

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | DisableVisualBasicMacScript |
| **Data Type** | Boolean |
| **Possible values** | false *(default)* true |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 16.16 |
| **Comments** | To improve security, set this value to false via a Configuration Profile. |

## Disable Visual Basic

Prevent all Visual Basic code from running - even from trusted locations like the default template.

| Category | Details |
| --- | --- |
| **Domain** | com.microsoft.office |
| **Key** | VisualBasicEntirelyDisabled |
| **Data Type** | Boolean |
| **Possible values** | false *(default)* true |
| **Apps** | Word, Excel, PowerPoint |
| **Availability** | 16.32 |
| **Comments** | Unless non-Microsoft extensions are being used, set this value to true via a Configuration Profile to improve security. |
