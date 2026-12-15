---
source: https://learn.microsoft.com/windows-365/enterprise/monitor-cloud-pcs-configuration-monitoring
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LrBx2uYr6UKW2TvOCq9rtn/TyY4="
last_modified: Sat, 05 Dec 2026 08:15:59 GMT
learn_updated_at: 2026-11-17T18:25:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/monitor-cloud-pcs-configuration-monitoring
sha256: 7a72a8fc935ed10fb414b255de1464a999f73aec8f09d9c8bd572e052a220608
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configuration monitoring in Monitor Cloud PCs

The Configuration monitoring page shows how Cloud PC connections are distributed across client, device, provisioning policy, operating system, and application dimensions. Use this page to understand your environment, identify outdated configurations, and compare connection activity across configuration groups. The charts measure Cloud PC connections initiated. They don't represent unique users or unique Cloud PCs. The data retention for this page is 180 days.

Data freshness depends on the selected time range. Data for 2-hour and 4-hour ranges can be available with a latency of as little as 3 minutes. Longer time ranges will have higher data latency.

## Understand the charts

Each configuration dimension includes:

1. A trend chart that shows connections over time. Each line represents a value within the selected dimension.
2. An aggregated chart that summarizes total connections during the selected time range.

### Client configuration

#### Client version

| Chart | Description |
| --- | --- |
| Client version trends | Shows Cloud PC connections over time by client version. Each line represents a client version. |
| Client version totals | Shows total Cloud PC connections for the selected time range by client version. Each bar represents a client version. |

Use these metrics to:

- Identify commonly used or outdated Remote Desktop client app versions.

#### Client operating system

| Chart | Description |
| --- | --- |
| Client OS trends | Shows Cloud PC connections over time by the operating system of the connecting device. Each line represents a client OS. |
| Client OS totals | Shows total Cloud PC connections during the selected time range by the operating system of the connecting device. Each bar represents a client OS. |

Use these metrics to:

- Understand which platforms users connect from.

#### Client type

| Chart | Description |
| --- | --- |
| Client type trends | Shows Cloud PC connections over time by client type. Each line represents a desktop, web, or mobile client. |
| Client type totals | Shows total Cloud PC connections for the selected time range by client type. Each bar represents a desktop, web, or mobile client. |

### Cloud PC deployment and configuration

#### Cloud PC status

| Chart | Description |
| --- | --- |
| Cloud PC status trends | Shows Cloud PC connections over time by Cloud PC status. Each line represents a status value. |
| Cloud PC status totals | Shows total Cloud PC connections for the selected time range by Cloud PC status. Each bar represents a status value. |

Use these metrics to:

- Understand connection activity associated with each Cloud PC status.

#### Azure region

| Chart | Description |
| --- | --- |
| Azure region trends | Shows Cloud PC connections over time by Azure region. Each line represents a hosting region. |
| Azure region totals | Shows total Cloud PC connections for the selected time range by Azure region. Node size is proportional to the total connections for that region. |

Use these metrics to:

- Compare connection activity across hosting regions. Differences can reflect deployment size, user distribution, or connection frequency.

#### Provisioning policy

| Chart | Description |
| --- | --- |
| Provisioning policy trends | Shows Cloud PC connections over time by provisioning policy. Each line represents a provisioning policy. |
| Provisioning policy totals | Shows total Cloud PC connections for the selected time range by provisioning policy. Each bar represents a provisioning policy. |

Use these metrics to:

- Compare populations created from different provisioning policies and narrow configuration investigations to a specific policy.

#### User settings policy

| Chart | Description |
| --- | --- |
| User settings policy trends | Shows Cloud PC connections over time by user settings policy. Each line represents a user settings policy. |
| User settings policy totals | Shows total Cloud PC connections for the selected time range by user settings policy. Each bar represents a user settings policy. |

#### Cloud PC image

| Chart | Description |
| --- | --- |
| Cloud PC image trends | Shows Cloud PC connections over time by Cloud PC image. Each line represents a Cloud PC image. |
| Cloud PC image totals | Shows total Cloud PC connections during the selected time range by Cloud PC image. Each bar represents a Cloud PC image. |

Use these metrics to:

- Identify images associated with the greatest connection activity and compare adoption across images.

#### Cloud PC SKU

| Chart | Description |
| --- | --- |
| Cloud PC SKU trends | Shows Cloud PC connections over time by Cloud PC SKU. Each line represents a SKU. |
| Cloud PC SKU totals | Shows total Cloud PC connections for the selected time range by Cloud PC SKU. Each bar represents a SKU. |

#### License type

| Chart | Description |
| --- | --- |
| License type trends | Shows Cloud PC connections over time by Cloud PC license type. Each line represents a license type. |
| License type totals | Shows total Cloud PC connections for the selected time range by Cloud PC license type. Each bar represents a license type. |

Use these metrics to:

- Understand connection activity across license types. It doesn't represent the number of licenses purchased, assigned or available.

### Operating system configuration

#### Cloud PC OS version

| Chart | Description |
| --- | --- |
| Cloud PC OS version trends | Shows Cloud PC connections over time by the operating system version running on the Cloud PC. Each line represents a Cloud PC OS version. |
| Cloud PC OS version totals | Shows total Cloud PC connections during the selected time range by the operating system version running on the Cloud PC. Each bar represents a Cloud PC OS version. |

Use these metrics to:

- Monitor adoption.
- Identify Cloud PCs that connect while running older Windows versions.

#### Cloud PC OS build

Cloud PC OS build provides a more specific configuration breakdown that OS version.

| Chart | Description |
| --- | --- |
| Cloud PC OS build trends | Shows Cloud PC connections over time by the operating system build running on the Cloud PC. Each line represents a Cloud PC OS build. |
| Cloud PC OS build totals | Shows total Cloud PC connections during the selected time range by the operating system build running on the Cloud PC. Each bar represents a Cloud PC OS build. |

Use these metrics to:

- Investigate version fragmentation.
- Confirm the adoption of a particular Windows update.

### Application and component versions

#### Multimedia redirection version

| Chart | Description |
| --- | --- |
| Multimedia redirection version trends | Shows Cloud PC connections over time by multimedia redirection (MMR) version. Each line represents an MMR version. |
| Multimedia redirection version totals | Shows total Cloud PC connections for the selected time range by multimedia redirection (MMR) version. Each bar represents an MMR version. |

Use these metrics to:

- Identify MMR version adoption and Cloud PC connections associated with older component versions.

#### Teams app version

| Chart | Description |
| --- | --- |
| Teams app version trends | Shows Cloud PC connections over time by Teams app version. Each line represents a Teams version. |
| Teams app version totals | Shows total Cloud PC connections for the selected time range by Teams app version. Each bar represents a Teams version. |

Use these metrics to:

- Monitor Teams version adoption.
- Identify connections from Cloud PCs running older versions.

## Investigate configuration data

1. Select the time range and Cloud PC population that you want to investigate.
2. Review the aggregated charts to identify the most commonly used configurations.
3. Use the trend charts to determine when adoption or connection activity changed.
4. Check **client version**, **client OS**, and **client type** to understand how users connect.
5. Review **provisioning policy**, **image**, **SKU**, **license type**, and **region** to understand the Cloud PC deployment.
6. Check **OS version**, **OS build**, **MMR version**, and **Teams version** for configuration fragmentation.
7. Apply filters to narrow the population associated with an unexpected or outdated value.
8. Use **connection health** and **device performance** data to determine whether the configuration pattern coincides with a user experience issue.

Note

Configuration monitoring shows connection activity associated with configuration values. It doesn't independently indicate compliance, configuration correctness, or the root cause of a connection issue.

## Analyze configurations with Windows 365 Admin Assistant (preview)

You can use [Windows 365 Admin Assistant](https://go.microsoft.com/fwlink/?LinkId=2382618) in the Microsoft Intune admin center to investigate differences in connection configurations. The Assistant can compare available configuration data with connection performance and failure data to help identify traits shared by affected connections.

For example, you can ask:

- Which client versions are associated with higher connection failure rates during the last 24 hours?
- Do connections with high round trip time share a network type or connection protocol?
- How do configurations for [user UPN] failed connections differ from their successful connections?

Specify the time range and users, Cloud PCs, or groups of connections you want to compare. Use the filters and underlying data in Configuration monitoring to verify the findings. A shared configuration trait doesn't establish that it caused the issue.
