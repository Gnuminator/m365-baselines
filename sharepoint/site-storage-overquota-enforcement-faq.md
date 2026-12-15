---
source: https://learn.microsoft.com/sharepoint/site-storage-overquota-enforcement-faq
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WhGK6XLwNkpUx4UxRDFo3Ccx2to="
last_modified: Fri, 04 Dec 2026 09:10:47 GMT
learn_updated_at: 2026-07-20T12:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/site-storage-overquota-enforcement-faq
sha256: 3494dfbe9c3e284e0bf611740cd2b32ce7be4bf300ac1f2ceabb49019c92c075
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OneDrive for Business Storage Quota Bug Fixes FAQ - SharePoint in Microsoft 365

This article answers common questions about recent changes to how OneDrive for Business enforces per-user storage quotas, ensuring they align with each user's license entitlement. These updates address previous inconsistencies and improve quota enforcement reliability.

Note

**This change correctly applies the OneDrive for Business storage your licenses provide.** Every user’s maximum OneDrive limit has always been defined by their license. The only users affected are those configured above their licensed entitlement - so no storage that was purchased is removed. This change isn't a change in service or terms.

## General

### Will the storage quota enforcement changes impact my organization?

Most tenants aren't affected. Only users whose OneDrive storage is set above what their license entitles - typically due to a user-specific limit set higher than the entitlement - are impacted.

To check if your users are affected, run the PnP PowerShell report: [Identify OneDrive Users Over License-Based Storage Quota](https://pnp.github.io/script-samples/onedrive-overquota-report/README.html).

If all users are within their licensed quotas, no action is required.

### What happens if a user's OneDrive for Business storage allocation is exceeded?

When a user's OneDrive usage exceeds their licensed quota, their OneDrive enters a read-only state. In this state, users can't edit existing files or add new files in their OneDrive, but they can download or delete existing content.

### Are extended storage allocations still allowed?

Users keep extended storage only if they continue to hold a license that grants the higher (extended) allocation. Extended storage is tied to qualified Enterprise Plan 2 licenses. If the Enterprise Plan 2 license is present, the extended allocation remains. If a user with extended allocation no longer has a qualifying license, their maximum storage is adjusted to match their current license entitlement.

### How can I restore a user's OneDrive for Business from read-only state?

A user's OneDrive becomes read-only when their usage exceeds their licensed quota. To fix this problem, you can:

1. **Upgrade the user's license** to one with a higher entitlement.
2. **Reduce the user's storage usage** to within the licensed limit. Remember that version history, recycle bins, and Preservation Hold libraries are included in storage usage calculations.
3. **Buy extra per-user capacity** by using OneDrive Extra Storage capacity packs, which are available in 100 GB, 500 GB, and 1 TB–6 TB sizes. Each pack is assigned per user and can't be split across users. A single user's total storage can't exceed 25 TB. [Add storage space](/en-us/microsoft-365/commerce/add-storage-space)

**Note:** The pay-as-you-go option, M365 OneDrive Storage, will be available in public preview in July 2026. It's not currently available to education and government customers. Education and Government tenants should use license upgrades, usage reduction, or OneDrive Extra Storage capacity packs.

### I'm an Education tenant—are my users impacted?

Generally, only users with a user-specific limit set above their license entitlement are affected.

- **A1:** Entitled to 100 GB per user.
- **A3 / A5:** Licenses that include the “SharePoint (Plan 2) for Education” service plan entitle the user to a 5 TB OneDrive limit. If you use a less common A3 or A5 SKU, confirm it includes SharePoint (Plan 2) for Education. Admins can set a lower quota, which is honored.
- **Other licenses:** Storage limits of those licenses are enforced. For example, if a user is entitled to 10 GB and is using more, their limit is set to 10 GB and their OneDrive goes read-only.

**Student Use Benefit (SUB) licenses:** SUB licenses provide a per-user OneDrive entitlement but don't contribute to the tenant’s shared storage pool. These entitlements are separate.

### I'm a government tenant—are my users impacted?

**Not at this time.** Government environments are currently out of scope. Microsoft will communicate separately when this change becomes applicable to those clouds.

### Why is Microsoft making this change?

- **To enforce license-based storage:** Each user's OneDrive storage limit is now consistently enforced according to their license. Only users configured above their licensed entitlement are affected.
- **To fix a bug:** Previously, user-specific limits could be incorrectly updated during quota refreshes, causing inaccurate enforcement. This problem included cases where admin-set limits in Education tenants were reset to default. This fix ensures predictable storage behavior.
- **For consistency and reliability:** Admins managing storage at scale can now rely on license storage limits being enforced uniformly.

### What is the difference between tenant storage and individual OneDrive storage?

These two types of storage are separate "accounts." This change affects only individual OneDrive storage:

- **Individual OneDrive (per-user) entitlement:** The maximum amount a single user's OneDrive can hold, set by their license. This change enforces this limit.
- **Shared tenant storage pool:** The organization-wide SharePoint pool. This change doesn't affect the pool contribution.

**Key point:** Storage packs that add to the shared pool don't allow an individual user to exceed their per-user OneDrive entitlement. To increase a specific user's limit, use a OneDrive Extra Storage capacity pack or a higher-tier license. All storage in a user's OneDrive still counts toward the tenant-wide pool.

### When will my tenant be impacted?

- **General Availability:** Rollout begins July 1, 2026, and is expected to complete by mid-July 2026. Timing varies by tenant.
- Admins receive advance notice via Message Center post MC1310684.
- **Government clouds:** Not scheduled at this time.
