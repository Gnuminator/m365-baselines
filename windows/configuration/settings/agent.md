---
source: https://learn.microsoft.com/windows/configuration/settings/agent
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "VKk9fKW51/wJPtzj9ueIZQtctHw="
last_modified: Fri, 04 Dec 2026 11:02:02 GMT
learn_updated_at: 2026-02-27T04:15:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/settings/agent
sha256: 12f0ab7e648b5b27b53cdabaa790cf8a00d39489a5c8a48fbf61c0de904076e8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure the agent in Windows Settings

Starting in Windows 11, version 24H2 with [KB5062660](https://support.microsoft.com/topic/9c5bc200-52b6-4c1a-be70-80df6bbfe9c3), the agent in Windows Settings is a feature that uses on-device AI to help you find and change settings on your PC. It can also help you troubleshoot issues by providing recommendations and automating tasks based on your input.

The agent guides users through finding and changing settings, offering relevant information and recommendations. With user permission, it can automate the process of changing settings. This feature enhances search within Windows Settings by enabling natural language queries and utilizing an AI model for intelligent search suggestions.

## Requirements

The agent in Settings is currently available only on Windows 11 devices that meet the following criteria:

### System requirements

- Windows 11, version 24H2 with [KB5062660](https://support.microsoft.com/topic/9c5bc200-52b6-4c1a-be70-80df6bbfe9c3) and later
- A [Copilot+ PC](https://aka.ms/copilotpluspcs)
- The device must have enabled the [temporary enterprise feature control](/en-us/windows/whats-new/temporary-enterprise-feature-control) policy setting

### Language and geography requirements

- Language: English, French, German, Hindi, Italian, Japanese, Korean, Portuguese, Spanish and Chinese (Simplified).
- Geography: All countries, except China.

## How it works

The agent in Settings uses a lightweight language model called *Settings Mu*, which is fine-tuned using Settings data to help users quickly find and adjust system settings.

- The model runs locally on the device, analyzing a user's query to match with relevant settings already available in Settings.
- If the model can't confidently classify a query to a specific setting, standard search results are displayed instead.
- The agent only suggests settings; it doesn't make any changes automatically. The user must explicitly request the agent to make a change.
- If needed, the user can easily *undo* the change.

The Settings Mu model has undergone fairness evaluations, and comprehensive Responsible AI, security, and privacy assessments. These steps ensure the technology is effective, equitable, and aligned with [Microsoft's Responsible AI principles](https://www.microsoft.com/ai/responsible-ai).

## Configuration

As an administrator, you can enable or disable the agent in Settings using a policy setting:

- When the policy setting is enabled, the agent experience isn't available, and search results are limited to statically indexed searches and semantic searches.
- When the policy setting is disabled (default), the agent search experience is available. The agent can provide recommendations and automate tasks based on user input.

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name |
| --- | --- |
| **Windows AI** | Disable Settings Agent |

Assign the policy to a group that contains as members the devices or users that you want to configure.

# [CSP](#tab/csp)
You can configure devices using the [Policy CSP](/en-us/windows/client-management/mdm/policy-csp-windowsai).

| Setting |
| --- |
| - **OMA-URI:** `./Vendor/MSFT/Policy/Config/WindowsAI/`[DisableSettingsAgent](/en-us/windows/client-management/mdm/policy-csp-windowsai) - **Data type:** Integer - **Value:** - `0` (default): the agent search experience in Settings is enabled  - `1`: the agent search experience in Settings is disabled |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting |
| --- | --- |
| **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Windows AI** | Disable Settings Agent |

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

## User experience

If the agent is enabled, users can access it by opening Settings and typing their question in the search box. The agent provides relevant information and recommendations based on the user's input.

![Screenshot of Settings showing the search agent with an example search.](images/settings-agent.png)

## Microsoft's commitment to responsible AI and Privacy

Microsoft has been working to advance AI responsibly since 2017, when we first defined our AI principles and later operationalized our approach through our Responsible AI Standard. Privacy and security are core principles as we develop and deploy AI systems. We work to help our customers use our AI products responsibly, sharing our learnings, and building trust-based partnerships. For more information about our responsible AI efforts, the principles that guide us, and the tools and capabilities developed to ensure responsible AI technology, see [Responsible AI](https://www.microsoft.com/ai/responsible-ai).
