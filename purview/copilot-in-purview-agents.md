---
source: https://learn.microsoft.com/purview/copilot-in-purview-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "qt3ozJJPaSByww3nD7jw87oI3ME="
last_modified: Tue, 08 Dec 2026 23:59:38 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/copilot-in-purview-agents
sha256: 095d27fb9448650e4b52d1bdaece3e05103f346ed2c5a14ecf2b5a8af6bcccec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Security Copilot agents in Microsoft Purview (preview)

In preview, [Microsoft Security Copilot agents](copilot-in-purview-agents-overview) are available in Microsoft Purview to help triage [Microsoft Purview Data Loss Prevention (DLP)](/en-us/purview/dlp-learn-about-dlp) and [Microsoft Purview Insider Risk Management](insider-risk-management) alerts. These Microsoft Purview agents are AI-powered assistants that can help you triage alerts by working seamlessly with Microsoft security products.

## Available agents

### Triage Agent in Insider Risk Management

The Triage Agent in Insider Risk Management helps security teams by evaluating alerts based on user risk, file risk, and activity risk. The agent then sorts the triaged alerts into [four categories](copilot-in-purview-agents-overview#triaged-alerts). These categories are presented in the insider risk management solution on the **Alerts** tab.

| Attribute | Description |
| --- | --- |
| Identity | Runs as the administrator who turned on the agent. Agent authentication expires after 90 days and must be renewed. |
| License | Both the standard per seat licensing model and the pay-as-you-go billing model [Microsoft Purview Insider Risk Management with Microsoft 365 E3/E5/A5/F5/G5](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/modern-work-plan-comparison-enterprise.pdf). For information on Security Copilot licensing in E5 see, [Learn about Security Copilot in Microsoft 365 E5](/en-us/copilot/security/security-copilot-inclusion). |
| Permissions | Access policy configurations and settings in Insider Risk Management Read activities and events in Microsoft Purview Read file content and metadata involved in Insider Risk Management alerts Store user feedback and apply feedback when evaluating Insider Risk Management alerts |
| Plugins | [Microsoft Purview](copilot-in-purview-agents-overview) |
| Products | [Security Copilot](/en-us/copilot/security/get-started-security-copilot) [Insider Risk Management](insider-risk-management-solution-overview) |
| Role-based access | **View activity**: Insider Risk Management Analysts, Insider Risk Management Investigators, or Insider Risk Management role group **Manage**: All roles needed to view activity, plus the Purview Content Analyst role in the Purview Agent Management role group |
| Trigger | Runs on a selected schedule or on one alert at a time |

### Alert Triage Agent in Data Loss Prevention (preview)

The Alert Triage Agent in Data Loss Prevention (DLP) helps security teams by evaluating alerts based on the sensitivity risk, exfiltration risk, and policy risk. The agent then sorts the triaged alerts into [four categories](copilot-in-purview-agents-overview#triaged-alerts). These categories are presented in the DLP solution on the **Alerts** page.

For devices, you must [set up evidence collection for file activities on devices](dlp-copy-matched-items-learn#learn-about-evidence-collection-for-file-activities-on-devices) and enable evidence collection in the DLP policy rule configuration.

| Attribute | Description |
| --- | --- |
| Identity | Runs as the administrator who turned on the agent. Agent authentication expires after 90 days and must be renewed. |
| License | Both the standard per seat licensing model and the pay-as-you-go billing model [Microsoft Purview Data Loss Prevention with Microsoft 365 E3/E5/A5/F5/G5](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/final/en-us/microsoft-brand/documents/modern-work-plan-comparison-enterprise.pdf) |
| Permissions | Access policy configurations and settings in DLP Read activities and events in Microsoft Purview Read file content and metadata involved in DLP alerts Store user feedback and apply feedback when evaluating DLP alerts Read file content and metadata involved in DLP alerts Store user feedback and apply feedback when evaluating DLP alerts |
| Plugins | [Microsoft Purview](copilot-in-purview-agents-overview) |
| Products | [Security Copilot](/en-us/copilot/security/get-started-security-copilot) [Data Loss Prevention](dlp-learn-about-dlp) |
| Role-based access | **View activity**: Insider Risk Management Analysts, Insider Risk Management Investigators, or Insider Risk Management role group **Manage**: All roles needed to view activity, plus must be assigned the Purview Content Analyst role in the Purview Agent Management role group |
| Trigger | Runs on a selected schedule or on one alert at a time |
