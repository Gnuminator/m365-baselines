---
source: https://learn.microsoft.com/purview/edisc-settings-general
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "/G9Ywj7gLUW1tb7yWrbzdHXgvdg="
last_modified: Wed, 09 Dec 2026 06:49:37 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/edisc-settings-general
sha256: e5f524358894a3b95a518d475de3a7320f6ba13024275bc02b558a110d2477d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure general settings in eDiscovery

General settings in eDiscovery let you set the default license level for all cases you create in eDiscovery.

Only users assigned to the eDiscovery *Administrators* role can access this setting. When enabled, the Microsoft 365 Enterprise E5 subscription is the default level for all new eDiscovery cases. You can override this setting on a per-case basis after creating a new case in the settings for a case. This setting isn't available for organizations with Microsoft 365 Enterprise E3 subscription.

## Enable or disable premium eDiscovery features

Note

Enabling premium eDiscovery features only affects new cases and doesn't affect the license state of any existing cases.

To enable or disable premium features for your organization:

1. Go to the [Microsoft Purview portal](https://purview.microsoft.com) and sign in with the credentials for a user account assigned eDiscovery *Administrator* permissions.
2. Select the **eDiscovery** solution card, then go to **Settings** &gt; **eDiscovery** &gt; **General**.
3. Select or clear the toggle for **eDiscovery (Premium)**.
