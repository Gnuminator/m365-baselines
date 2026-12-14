---
source: https://learn.microsoft.com/azure/defender-for-cloud/plan-defender-for-servers
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "6v3eOJdo9SW+wWHnvvGHHg5Hj6A="
last_modified: Sat, 05 Dec 2026 09:19:07 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/plan-defender-for-servers
sha256: 43de32670e7c2a4ce327bedb5641ef7e0a3b93afbd0d695e595b73a0204d0522
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Plan a Defender for Servers deployment - Microsoft Defender for Cloud

The Defender for Servers plan in Microsoft Defender for Cloud reduces security risk by providing actionable recommendations to improve and remediate machine security posture. Defender for Servers also helps protect machines against real-time security threats and attacks.

This guide helps you design and plan an effective Defender for Servers deployment.

## About this guide

The intended audience of this guide includes cloud solution and infrastructure architects, security architects and analysts, and anyone involved in protecting cloud and hybrid servers and workloads.

The guide answers these questions:

- What does Defender for Servers do and how is it deployed?
- Where is my data stored and when do I need a Log Analytics workspace?
- How do I control access to Defender for Servers resources?
- Which Defender for Servers plan should I choose, and where should I deploy the plan?
- What agents and extensions are needed in my deployment?
- How do I scale a deployment?

## Before you begin

Before you begin deployment planning:

- Learn more about [Defender for Cloud](defender-for-cloud-introduction) capabilities, and [review pricing details](https://azure.microsoft.com/pricing/details/defender-for-cloud/).
- [Get an overview](defender-for-servers-overview) of Defender for Servers.
- If you're deploying for AWS machines or GCP projects, review the [multicloud planning guide](plan-multicloud-security-get-started).
- Onboarding AWS/GCP and on-premises machines as Azure Arc VMs ensures that you can use all features in Defender for Servers. Before you begin planning, learn more about [Azure Arc](/en-us/azure/azure-arc/overview).

## Deployment steps

The following table summarizes Defender for Servers deployment steps.

| **Step** | **Details** | **Outcome** |
| --- | --- | --- |
| **Connect AWS/GCP machines** | To protect AWS and GCP machines with Defender for Servers, [connect AWS accounts](quickstart-onboard-aws) and [GCP projects](quickstart-onboard-gcp) to Defender for Cloud. You can enable Defender for Cloud plans, including Defender for Servers, as part of the connection process. To take full advantage of Defender for Servers features, we recommend onboarding AWS and GCP machines as Azure Arc VMs. Installation of the Azure Arc agent is available as part of the connection process. | AWS and GCP machines are successfully onboarded to Defender for Cloud. |
| **Connect on-premises machines** | To protect on-premises machines, we recommend [onboarding on-premises machines as Azure Arc VMs](quickstart-onboard-machines). You can [directly onboard on-premises machines to Defender for Cloud](onboard-machines-with-defender-for-endpoint). However, with direct onboarding you won't have full access to Defender for Servers Plan 2 features. | On-premises machines are successfully onboarded to Defender for Cloud |
| **Enable Defender for Servers** | [Deploy a Defender for Servers plan](tutorial-enable-servers-plan). | Defender for Cloud starts protecting supported machines within the deployment scope. |
| **Take advantage of free data ingestion** | To take advantage of 500 MB of free daily ingestion per node for eligible security data, enable Defender for Servers Plan 2 on the Log Analytics workspace to which the machines report. Data must be collected through a supported method, such as Azure Monitor Agent (AMA). Creating a data collection rule alone doesn't enable the benefit. For more information, see [Defender for Servers data ingestion benefit](data-ingestion-benefit). | Free daily ingestion is configured for supported data types. |
| **Prepare for OS assessment** | For Defender for Servers Plan 2 to [assess operation system configuration settings](operating-system-misconfiguration) against compute security baselines in Microsoft Cloud Security Benchmark, machines must be running the Azure Policy machine configuration extension. [Learn more](security-baseline-guest-configuration) about setting up the extension. | Defender for Servers Plan 2 collects OS configuration information for assessment. |
| **Set up file integrity monitoring** | After enabling Defender for Servers Plan 2, you [set up file integrity monitoring after enabling the plan](file-integrity-monitoring-overview). You need a Log Analytics workspace for file integrity monitoring. You can use an existing workspace, or create a new workspace when you configure the feature. | Defender for Servers monitors critical file changes. |
