---
source: https://learn.microsoft.com/windows-365/link/create-intune-filter
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "B8x0RSViuyiQINwIWGR7LRq2nVA="
last_modified: Sat, 05 Dec 2026 08:16:31 GMT
learn_updated_at: 2026-10-19T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/create-intune-filter
sha256: cdf6595136ecf97ebfa51f9b54b8dc41e84db7659e628e8bca43f8418f7310f3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create an Intune filter for Windows 365 Link devices

To help with [setting up your organization's environment to support Windows 365 Link](deployment-overview), you can use filters when assigning Intune configuration policies and enrollment restrictions.

To create a filter exclusively including Windows 365 Link devices:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt;**Tenant administration** &gt; **Filters** &gt; **Create** &gt; **Managed devices**.
2. Provide a **Filter name**, like *Windows 365 Link devices*, and an optional **Description**.
3. For **Platform**, select **Windows 10 and later** &gt; **Next**.
4. Select the following values:
    - **Property**: **operatingSystemSKU (Operating System SKU)**.
    - **Operator**: **Equals**.
    - **Value**: **WCPC (Windows CPC (210))**.
5. Select **Next**.
6. On the **Review + create** page, select **Create**.

This new filter can now be used on various policy assignments to include or exclude Windows 365 Link devices for [supported Windows workloads](/en-us/mem/intune/fundamentals/filters-supported-workloads#windows-1011).

For more information, see [Use filters when assigning your apps, policies, and profiles in Microsoft Intune](/en-us/mem/intune/fundamentals/filters).
