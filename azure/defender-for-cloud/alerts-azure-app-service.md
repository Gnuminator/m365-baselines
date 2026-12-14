---
source: https://learn.microsoft.com/azure/defender-for-cloud/alerts-azure-app-service
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "tcDS67ihFOULzXktchA8NRjduPc="
last_modified: Fri, 04 Dec 2026 08:19:51 GMT
learn_updated_at: 2026-06-16T18:23:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/alerts-azure-app-service
sha256: 2657276dc58e457b748c9eba92d2fb84453bb56dc032b68fc4f835a84744072b
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Alerts for Azure App Service - Microsoft Defender for Cloud

This article lists the security alerts you might get for Azure App Service from Microsoft Defender for Cloud and any Microsoft Defender plans you enabled. The alerts shown in your environment depend on the resources and services you're protecting, and your customized configuration.

Note

Some of the recently added alerts powered by Microsoft Defender Threat Intelligence and Microsoft Defender for Endpoint might be undocumented.

[Learn how to respond to these alerts](manage-respond-alerts).

[Learn how to export alerts](continuous-export).

## Azure App Service alerts

[Further details and notes](defender-for-app-service-introduction)

## Cloud native detection

App Services operate at the application layer, enabling web apps to process user interactions and manage request flows. Defender for App Services analyzes patterns in these requests to identify behaviors that may indicate security threats. Critical events in web request logs are captured that indicate potential security threats, such as attempts to execute unauthorized code or manipulate application logic.

Examples of suspicious operations captured by Defender for App Services include:

- **Remote code execution** can allow an adversary to run arbitrary commands, potentially gaining control over the application environment.
- **Injection attempts** can manipulate application logic or access sensitive data, leading to data breaches or unauthorized actions.
- **Compromise indicators** can indicate the application is already compromised and may be leveraged to launch attacks against other systems or services.

## Workload runtime detection

Defender for App Services monitors the workload runtime activity to detect suspicious operations, including process creation events.

Examples of suspicious workload runtime activity include:

- **Web shell activity** - Defender for App Services monitors the activity on the running containers to identify behaviors that resemble web shell invocations.
- **Crypto mining activity** - Defender for App Services uses several heuristics to identify crypto mining activity on the running containers, including suspicious download activity, CPU optimization, suspicious process execution, and more.
- **Reconnaissance tools** – Defender for App Services identifies usage of reconnaissance tools that have been used for malicious activities.

Note

For alerts that are in preview: The [Azure Preview Supplemental Terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) include additional legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.
