---
source: https://learn.microsoft.com/defender-xdr/mto-dashboard
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ikd2XJRQvH9TbyYZqtO4zk21gMY="
last_modified: Sat, 05 Dec 2026 09:23:59 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/mto-dashboard
sha256: d39014f3640c81eafd23819f0659df8da2d4ab04c0a15c73ca6ea8009641ab24
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Vulnerability management in multitenant management - Microsoft Defender XDR

**Applies to:**

- [Microsoft Defender XDR](/en-us/defender-xdr/microsoft-365-defender)

## Microsoft Defender Vulnerability Management dashboard

You can use the Defender Vulnerability Management dashboard in multi-tenant management to view aggregated and summarized information across all tenants, such as:

- Your exposure score and exposure level for devices across all tenants.
- Your most exposed tenants along with details of the number of weaknesses, exposed devices, and available recommendations for each tenant.

    [![Screenshot of the defender vulnerability management dashboard in multi-tenant management in Microsoft Defender XDR](media/mto-dashboard/mto-mdvm-dashboard.png)](media/mto-dashboard/mto-mdvm-dashboard.png#lightbox)

The Defender Vulnerability Management dashboard in multi-tenant management provides the following information across all the tenants you have access to:

| Area | Description |
| --- | --- |
| **Organization Exposure score** | See the current state of your organization's device exposure to threats and vulnerabilities across all tenants. |
| **Most exposed tenants** | Real time visibility into the tenants with the highest current exposure level. |
| **Tenants with the largest increase in exposure** | Identify tenants with the largest increase in exposure over the last 30 days. |
| **Device exposure distribution** | See how many devices are exposed based on their exposure level, across all tenants. Select a section in the doughnut chart to see the number of exposed devices at each level. |
| **Tenant exposure distribution** | View a summary of exposed tenants aggregated by exposure level. |

## Tenant vulnerability details

The **Tenants page** under **Vulnerability management** includes vulnerability information for all tenants, and at a tenant-specific level, such as exposed devices, security recommendations, weaknesses, and critical CVEs.

[![Screenshot of multi-tenant vulnerability management in Microsoft Defender XDR](media/mto-dashboard/mto-multi-tenant-view.png)](media/mto-dashboard/mto-multi-tenant-view.png#lightbox)

At the top of the page, you can view the number of tenants and the aggregate number of:

- Exposed devices
- Critical CVEs
- High severity CVEs
- Security recommendations

Select a tenant name to navigate to the Defender Vulnerability Management dashboard for that tenant in the [Microsoft Defender XDR](https://security.microsoft.com/machines) portal.

For more information, see [Microsoft Defender Vulnerability Management dashboard](/en-us/defender-vulnerability-management/tvm-dashboard-insights).
