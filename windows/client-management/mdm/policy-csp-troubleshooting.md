---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-troubleshooting
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9Cdqf+yeqxEQofP8IOv6h70JOjc="
last_modified: Fri, 04 Dec 2026 05:48:58 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-troubleshooting
sha256: 85c75eaeef68148b272e8e500865c2c1a80cd236b2b0991a7f00230c4667cf9c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting Policy CSP

## AllowRecommendations

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1903 [10.0.18362] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Troubleshooting/AllowRecommendations
```

This policy setting configures how troubleshooting for known problems can be applied on the device and lets administrators configure how it's applied to their domains/IT environments.

Not configuring this policy setting will allow the user to configure how troubleshooting is applied.

Enabling this policy allows you to configure how troubleshooting is applied on the user's device. You can select from one of the following values:

0 = Don't allow users, system features, or Microsoft to apply troubleshooting.

1 = Only automatically apply troubleshooting for critical problems by system features and Microsoft.

2 = Automatically apply troubleshooting for critical problems by system features and Microsoft. Notify users when troubleshooting for other problems is available and allow users to choose to apply or ignore.

3 = Automatically apply troubleshooting for critical and other problems by system features and Microsoft. Notify users when troubleshooting has solved a problem.

4 = Automatically apply troubleshooting for critical and other problems by system features and Microsoft. Don't notify users when troubleshooting has solved a problem.

5 = Allow the user to choose their own troubleshooting settings.

After setting this policy, you can use the following instructions to check devices in your domain for available troubleshooting from Microsoft:

1. Create a bat script with the following contents:

rem The following batch script triggers Recommended Troubleshooting schtasks /run /TN "\Microsoft\Windows\Diagnosis\RecommendedTroubleshootingScanner".

1. To create a new immediate task, navigate to the Group Policy Management Editor &gt; Computer Configuration &gt; Preferences and select Control Panel Settings.
2. Under Control Panel settings, right-click on Scheduled Tasks and select New. Select Immediate Task (At least Windows 7).
3. Provide name and description as appropriate, then under Security Options set the user account to System and select the Run with highest privileges checkbox.
4. In the Actions tab, create a new action, select Start a Program as its type, then enter the file created in step 1.
5. Configure the task to deploy to your domain.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Off - Don't allow users, system features, or Microsoft to apply troubleshooting. |
| 1 (Default) | Critical - Automatically apply troubleshooting for critical problems detected by system features and Microsoft. Don't notify users when troubleshooting has solved a problem. |
| 2 | Prompt - Automatically apply troubleshooting for critical problems detected by system features and Microsoft. Prompt users when troubleshooting for other problems is available and allow the user to choose to apply or ignore. |
| 3 | Notify - Automatically apply troubleshooting for critical and other problems detected by system features and Microsoft. Notify users when troubleshooting has solved a problem. |
| 4 | Silent - Automatically apply troubleshooting for critical and other problems detected by system features and Microsoft. Don't notify users when troubleshooting has solved a problem. |
| 5 | Configurable - Allow the user to choose their own troubleshooting settings. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | TroubleshootingAllowRecommendations |
| Friendly Name | Troubleshooting: Allow users to access recommended troubleshooting for known problems |
| Location | Computer Configuration |
| Path | System &gt; Troubleshooting and Diagnostics &gt; Microsoft Support Diagnostic Tool |
| Registry Key Name | Software\Policies\Microsoft\Windows\Troubleshooting\AllowRecommendations |
| Registry Value Name | TroubleshootingAllowRecommendations |
| ADMX File Name | MSDT.admx |
