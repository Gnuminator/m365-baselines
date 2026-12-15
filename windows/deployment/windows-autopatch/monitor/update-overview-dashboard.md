---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/update-overview-dashboard
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "rvbndLhcPKQgPUGjkxMzpsvgt7k="
last_modified: Sat, 05 Dec 2026 09:00:40 GMT
learn_updated_at: 2026-11-11T00:48:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/update-overview-dashboard
sha256: 2d356a2f074e65b1cd7a5f843433bb5fbb576e2474a5663f83f7195994484635
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows Autopatch Overview dashboard

The Overview dashboard shows how quickly your organization applies Windows updates and whether your devices follow Microsoft's recommended update timelines. It shows which Windows feature and quality updates are installed across your device estate. It classifies each device as Current, Exposed, or Critical based on how quickly it receives the latest security update and whether its Windows version is still supported.

The report also evaluates your existing update policies against the following recommendations. It highlights changes that can help you patch faster and achieve a more secure configuration.

## Feature update risk assessments

**Current:** Devices running a version of Windows with at least three months of support remaining

**Exposed:** Devices running a version of Windows that reaches end of support within three months

**Critical:** Devices running a version of Windows that is out of support and not enrolled in Extended Security Updates (ESU)

## Quality update risk assessments

**Current:** Devices on the latest security update within three days of update release

**Exposed:** Devices not on the latest security update within three to seven days of release

**Critical:** Devices not on the latest security update within seven days of release

## Access detailed views

This report provides several access points to investigate these statuses further and move devices and update rollouts to a safer state. Select the diagrams to access specific device lists for a certain quality or feature update risk assessment or view all devices. Access the Feature update policies at risk report, Quality update policies at risk report, or Update policies requiring attention report to investigate the expected state based on configured policies that might be increasing risk exposure or providing a poor user experience. Also, view the detailed breakdown of update versions running across devices that can help you investigate what is currently running on your devices and impacting the state for those devices.
