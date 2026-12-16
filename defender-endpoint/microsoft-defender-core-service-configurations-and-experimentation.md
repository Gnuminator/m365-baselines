---
source: https://learn.microsoft.com/defender-endpoint/microsoft-defender-core-service-configurations-and-experimentation
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fL6lH+Edu5nfiuVZ7ZRxEwlo5nA="
last_modified: Sat, 05 Dec 2026 09:22:18 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-core-service-configurations-and-experimentation
sha256: 794ce9716f67f24c03d076ffbdd2323cd85014ca97d3f881a367fac26160dd32
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Defender Core service configurations and experimentation - Microsoft Defender for Endpoint

This article describes the interaction between Microsoft Defender Core Service and the Experimentation and Configuration Service (ECS). Microsoft Defender Core Service is a part of Microsoft Defender Antivirus and communicates with ECS to request and receive different kinds of payloads. These payloads include configurations, feature rollouts, and experiments.

Caution

If you disable communications with the service, this will affect Microsoft's ability to respond to a severe bug in a timely manner.

Important

Make sure clients can access the following URLs so payloads can be received:

Enterprise customers should allow the following URLs:

- `*.events.data.microsoft.com`
- `*.endpoint.security.microsoft.com`
- `*.ecs.office.com`

Enterprise U.S. Government customers should allow the following URLs:

- `*.events.data.microsoft.com`
- `*.endpoint.security.microsoft.us (GCC-H & DoD)`
- `*.gccmod.ecs.office.com (GCC-M)`
- `*.config.ecs.gov.teams.microsoft.us (GCC-H)`
- `*.config.ecs.dod.teams.microsoft.us (DoD)`

Note

The information in this article applies to Microsoft Defender Antivirus platform update version [4.18.24030](microsoft-defender-antivirus-updates) or later.

## Configurations

Configurations are the payload meant to ensure product health, security, and privacy compliance, and are intended to have the same value for all the users (based on platforms and channels.) This could be to enable a feature flag for a domain action, and can also be used to disable a feature flag in the event of a bug.

## Controlled feature rollout

Controlled feature rollout (CFR) is a procedure for slowly increasing the size of the user group that receives a feature. By distributing a new feature to a randomly selected subset of the user population, it's possible to compare user feedback to an equally sized control group without the feature to measure the impact of the feature.

## Experiments

Currently, Microsoft Defender Core service doesn't do any experimental testing. Development is carried out via the [Gradual Rollout process](manage-gradual-rollout#microsoft-gradual-rollout-model). If this changes, an announcement will be posted in the [Message Center](/en-us/microsoft-365/admin/manage/message-center).
