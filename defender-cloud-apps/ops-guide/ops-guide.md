---
source: https://learn.microsoft.com/defender-cloud-apps/ops-guide/ops-guide
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nEiz77pwF0L2VgY55N4Oaah8fzo="
last_modified: Mon, 14 Dec 2026 13:38:02 GMT
learn_updated_at: 2026-06-14T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/ops-guide/ops-guide
sha256: c44d514173b7122ea47f27e5fb8df17dc61a1c2dcaa4b6e48143fb5919cf6ccc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Operational guide - Microsoft Defender for Cloud Apps

This section of the Microsoft Defender for Cloud Apps documentation helps security operations (SOC) teams and security administrators to plan and run regular security activities with Microsoft Defender for Cloud Apps.

## Prerequisites

The activities in this article assume that you deployed Defender for Cloud Apps. For more information, see [Basic setup for Defender for Cloud Apps](../general-setup) and the [Defender for Cloud Apps Ninja training](https://aka.ms/MDCANinjaTraining).

## Activity reference

The following table lists activities that we recommend you perform regularly with Defender for Cloud Apps:

| Frequency | Activities |
| --- | --- |
| **Daily** | - [Review alerts and incidents](ops-guide-daily#review-alerts-and-incidents) - [Review threat detection data](ops-guide-daily#review-threat-detection-data) - [Review application governance](ops-guide-daily#review-application-governance) - [Review Conditional Access app control](ops-guide-daily#review-conditional-access-app-control) - [Review shadow IT - cloud discovery](ops-guide-daily#review-shadow-it---cloud-discovery) - [Review the cloud discovery dashboard](ops-guide-daily#review-the-cloud-discovery-dashboard) - [Review information protection](ops-guide-daily#review-information-protection) |
| **Weekly** | - [Review SaaS security posture management](ops-guide-weekly#review-saas-security-posture-management) - [Check app connectors, log collectors, and SIEM agent health](ops-guide-weekly#check-app-connectors-log-collectors-and-siem-agent-health) - [Track new changes in Microsoft Defender XDR](ops-guide-weekly#track-new-changes-in-microsoft-defender-xdr) - [Review the governance log](ops-guide-weekly#review-the-governance-log) |
| **Monthly** | - [Review policy assessments](ops-guide-monthly#review-policy-assessments) - [Review activity logs](ops-guide-monthly#review-activity-logs) |
| **Ad-hoc** | - [Review Microsoft service health](ops-guide-ad-hoc#review-microsoft-service-health) - [Run advanced hunting queries](ops-guide-ad-hoc#run-advanced-hunting-queries) - [Review file quarantines](ops-guide-ad-hoc#review-file-quarantines) - [Review app risk scores](ops-guide-ad-hoc#review-app-risk-scores) - [Delete cloud discovery data](ops-guide-ad-hoc#delete-cloud-discovery-data) - [Generate a cloud discovery executive report](ops-guide-ad-hoc#generate-a-cloud-discovery-executive-report) - [Generate a cloud discovery snapshot report](ops-guide-ad-hoc#generate-a-cloud-discovery-snapshot-report) |
