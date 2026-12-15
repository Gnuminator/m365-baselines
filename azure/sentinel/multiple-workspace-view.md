---
source: https://learn.microsoft.com/azure/sentinel/multiple-workspace-view
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "nO+oYGabGKeWSvk48Fg0JR+ASMA="
last_modified: Sat, 05 Dec 2026 09:20:23 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/multiple-workspace-view
sha256: 4ccf0aedc1f52fb7c4a890bed9ab606dc5e873ffc6b06d3d3594c81c83276210
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Work with Microsoft Sentinel incidents in many workspaces at once

To take full advantage of Microsoft Sentinel’s capabilities, Microsoft recommends using a single-workspace environment. However, there are some use cases that require having several workspaces, in some cases – for example, that of a [Managed Security Service Provider (MSSP)](multiple-tenants-service-providers) and its customers – across multiple tenants. **Multiple workspace view** lets you see and work with security incidents across several workspaces at the same time, even across tenants, allowing you to maintain full visibility and control of your organization’s security responsiveness.

Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](/en-us/azure/security/fundamentals/feature-availability).

If you onboard Microsoft Sentinel to the Microsoft Defender portal, see:

- [Multiple Microsoft Sentinel workspaces in the Defender portal](/en-us/azure/sentinel/workspaces-defender-portal)
- [Microsoft Defender multitenant management](/en-us/defender-xdr/mto-overview)

## Enter multiple-workspace view

When you open Microsoft Sentinel, you're presented with a list of all the workspaces to which you have access rights, across all selected tenants and subscriptions. Selecting the name of a single workspace brings you into that workspace. To choose multiple workspaces, select all the corresponding checkboxes, and then select the **View incidents** button at the top of the page.

Important

Multiple Workspace View now supports a maximum of 100 concurrently displayed workspaces.

In the list of workspaces, you can see the directory, subscription, location, and resource group associated with each workspace. The directory corresponds to the tenant.

![Screenshot of selecting multiple workspaces.](media/multiple-workspace-view/workspaces.png)

## Work with incidents across workspaces

Multiple workspace view is currently available only for incidents. The multiple workspace view incidents page looks and functions in most ways like the regular [Incidents](investigate-cases) page, with the following important differences:

[![Screenshot of viewing incidents across multiple workspaces.](media/multiple-workspace-view/incidents.png)](media/multiple-workspace-view/incidents.png#lightbox)

- The counters at the top of the page - *Open incidents*, *New incidents*, *Active incidents*, etc. - show the numbers for all of the selected workspaces collectively.
- You see incidents from all of the selected workspaces and directories (tenants) in a single unified list. You can filter the list by workspace and directory, in addition to the filters from the regular **Incidents** screen.
- You need to have read and write permissions on all the workspaces from which you've selected incidents. If you have only read permissions on some workspaces, you see warning messages if you select incidents in those workspaces. You aren't able to modify those incidents or any others you've selected together with those (even if you do have permissions for the others).
- If you choose a single incident and select **View full details** or **Actions** &gt; **Investigate**, you'll from then on be in the data context of the selected incident's workspace and no others.
