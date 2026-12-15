---
source: https://learn.microsoft.com/windows-365/enterprise/settings-overview
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oM2a3Pbh/dcyW35HkixHVlUGM1U="
last_modified: Wed, 09 Dec 2026 02:07:34 GMT
learn_updated_at: 2026-12-09T00:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/settings-overview
sha256: 41ab0eac87bfbd0506f04a56e08124741f11513cab0070d04a875a51a00ab659
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Settings overview

Cloud PC Settings is a central place for IT administrators to configure and manage settings for Cloud PCs. These settings are dynamic and can be updated throughout the Cloud PC lifecycle.

Windows 365 supports four types of settings objects:

- [Cloud PC configurations](/en-us/windows-365/enterprise/cloud-pc-configurations)
- [Windows App settings](/en-us/windows-365/enterprise/windows-app-settings)
- [Remote connection experience](/en-us/windows-365/enterprise/remote-connection-experience)
- [User settings (legacy)](/en-us/windows-365/enterprise/assign-users-as-local-admin)

Note

User settings (legacy) can no longer be created or edited. Existing policies continue to apply. To make changes, recreate the policies in [Cloud PC configurations](/en-us/windows-365/enterprise/cloud-pc-configurations) and [Windows App settings](/en-us/windows-365/enterprise/windows-app-settings), as applicable.

Each settings object serves a specific purpose and includes one or more settings features. For most settings, you can choose from these options:

- **Not configured (default)**: No value is set, and the setting isn’t explicitly enabled or disabled.
- **Enabled**: Turns the setting on.
- **Disabled**: Turns the setting off.

## Rank

Each settings policy is assigned a unique global rank, where **1** is the highest priority. By default, a new policy is assigned as the lowest rank.

If two settings policies include conflicting settings values, the policy with the higher rank takes precedence over the lower-rank policy. Conflict resolution applies independently to each setting and considers only settings that are configured. **Not configured** means the policy doesn't manage that setting; it doesn't assign a default value or participate in conflict resolution.

Administrators can rerank settings policies to determine which policy takes precedence when conflicting settings are configured. Policies can be reranked by clicking on the **Rerank policies button** and:

1. changing their rank,
2. using drag-and-drop controls, or
3. moving policies up and down the list.

Note

For AI-enabled features, the most secure policy will always take precedence regardless of the priority number.
