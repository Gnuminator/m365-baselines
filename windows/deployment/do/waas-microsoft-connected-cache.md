---
source: https://learn.microsoft.com/windows/deployment/do/waas-microsoft-connected-cache
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "yzcbwilSYfhRFBORIp0v8OXmVao="
last_modified: Fri, 04 Dec 2026 08:11:16 GMT
learn_updated_at: 2025-10-01T02:59:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/do/waas-microsoft-connected-cache
sha256: efa30fb041259ee92d6678b311811a97762ecf24c407c892b06465722bdb8cea
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Connected Cache overview

Microsoft Connected Cache is a software-only caching solution that delivers Microsoft content. Microsoft Connected Cache has two main offerings:

- Microsoft Connected Cache for Internet Service Providers (preview)
- Microsoft Connected Cache for Enterprise and Education

Both products are created and managed in the Azure portal.

## Microsoft Connected Cache for Internet Service Providers (preview)

Note

Microsoft Connected Cache for Internet Service Providers is now in public preview. For more information, see [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/). To onboard, follow the instructions in the [Operator sign up and service onboarding](mcc-isp-signup) article.

Microsoft Connected Cache for Internet Service Providers is currently in preview. Connected Cache can be deployed to as many bare-metal servers or VMs as needed and is managed from the Azure portal. When deployed, Connected Cache can help to reduce your network bandwidth usage for Microsoft software content and updates. Cache nodes are created in the Azure portal and are configured to deliver traffic to customers by manual CIDR or BGP routing. Learn more at [Microsoft Connected Cache for ISPs Overview](mcc-isp-overview).

## Microsoft Connected Cache for Enterprise and Education

Note

Microsoft Connected Cache for Enterprise and Education is now Generally Available. To get started, follow the instructions in the [Create Microsoft Connected Cache Azure resource and cache nodes](mcc-ent-create-resource-and-cache) article.

Microsoft Connected Cache for Enterprise and Education is a software-only caching solution that delivers Microsoft content within Enterprise and Education networks. Connected Cache can be deployed to as many Windows servers, bare-metal servers, or VMs as needed, and is managed from the Azure portal. Cache nodes are created in the Azure portal and are configured by applying the client policy using management tools such as Intune. Learn more at [Microsoft Connected Cache for Enterprise and Education Overview](mcc-ent-edu-overview).

Microsoft Connected Cache for Enterprise and Education is a standalone cache for customers moving towards modern management and away from Configuration Manager distribution points. For Microsoft Connected Cache in Configuration Manager (generally available starting Configuration Manager version 2111), see [Microsoft Connected Cache in Configuration Manager](/en-us/mem/configmgr/core/plan-design/hierarchy/microsoft-connected-cache)
