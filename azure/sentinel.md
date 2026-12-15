---
source: https://learn.microsoft.com/azure/sentinel
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "woB1yvSCp9xJhD9mO0b9Upj1hHg="
last_modified: Sat, 05 Dec 2026 09:19:48 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/
sha256: e271f762c2d8170e73fd29bf682606e391cafada07b9fc715873dce6c50717b4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Sentinel documentation

Microsoft Sentinel provides attack detection, threat visibility, proactive hunting, and threat response to help you stop threats before they cause harm.

## About Microsoft Sentinel

### Overview

- [What is Microsoft Sentinel?](overview)
- [Best practices](best-practices)

### What's new

- [What's new in Microsoft Sentinel?](whats-new)

## Get started

### Quickstart

- [Onboard Microsoft Sentinel](quickstart-onboard)

### Deploy

- [Deployment guide](deploy-overview)
- [Prerequisites](prerequisites)
- [Plan costs](billing)
- [Find solutions](sentinel-solutions-catalog)

### How-To Guide

- [Install solutions and content](sentinel-solutions-deploy)

## Microsoft Sentinel data lake

### Overview

- [What is Microsoft Sentinel data lake](datalake/sentinel-lake-overview)

### Deploy

- [Onboarding to Microsoft Sentinel data lake](datalake/sentinel-lake-onboarding)
- [Set up connectors for the Microsoft Sentinel data lake](datalake/sentinel-lake-connectors)

### Concept

- [KQL and Microsoft Sentinel data lake](datalake/kql-overview)
- [Notebooks and Microsoft Sentinel data lake](datalake/notebooks-overview)

### How-To Guide

- [Run KQL queries](datalake/kql-queries)
- [Running notebooks](datalake/notebooks)

## Unified security operations

### Overview

- [What are unified security operations?](/en-us/defender-xdr/isoc-overview)
- [Microsoft Defender portal overview](/en-us/defender-xdr/microsoft-365-defender-portal)
- [Microsoft Sentinel in the Microsoft Defender portal](microsoft-sentinel-defender-portal)

### Deploy

- [Plan for unified security operations](/en-us/defender-xdr/isoc-overview)
- [Deploy unified security operations](/en-us/defender-xdr/onboard-isoc-workspace)

### How-To Guide

- [Connect Microsoft Sentinel to the Microsoft Defender portal](/en-us/azure/sentinel/microsoft-sentinel-onboard)

## Collect data

### Concept

- [Microsoft Sentinel data connectors](connect-data-sources)
- [Data collection best practices](best-practices-data)
- [Normalizing and parsing data](normalization)

### Tutorial

- [Forward Syslog data to Log Analytics workspace](forward-syslog-monitor-agent)

### How-To Guide

- [Create a custom connector](create-custom-connector)
- [Monitor connector health](monitor-data-connector-health)

### Reference

- [Find data connectors](data-connectors-reference)

## Detect threats

### Concept

- [Understand threat intelligence](understand-threat-intelligence)
- [MITRE ATT&CK® framework](mitre-coverage)
- [User and entity behavior analytics (UEBA)](identify-threats-with-entity-behavior-analytics)
- [Customizable anomalies](soc-ml-anomalies)

### Tutorial

- [Detect threats by using analytics rules](tutorial-log4j-detection)

### How-To Guide

- [Detect threats by using built-in analytics](detect-threats-built-in)
- [Create custom detection rules](detect-threats-custom)

## Investigate and respond

### Concept

- [Incident investigation and case management](incident-investigation)
- [Threat hunting](hunting)
- [Kusto Query Language overview](/en-us/kusto/query/?toc=/azure/sentinel/TOC.json&amp;bc=/azure/sentinel/breadcrumb/toc.json)
- [Automation rules](automate-incident-handling-with-automation-rules)
- [Playbooks](automate-responses-with-playbooks)

### Tutorial

- [Investigate with UEBA](investigate-with-ueba)
- [Respond automatically to threats](tutorial-respond-threats-playbook)

### How-To Guide

- [Investigate incidents](investigate-incidents)
- [Manage incident workflow with tasks](work-with-tasks)
- [Monitor your data](monitor-your-data)
- [Conduct end-to-end threat hunting](hunts)
