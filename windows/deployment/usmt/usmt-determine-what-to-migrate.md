---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-determine-what-to-migrate
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1iYDbNUWsT45EwvL64NRcp/cqwM="
last_modified: Fri, 04 Dec 2026 18:07:38 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-determine-what-to-migrate
sha256: 7dbe1859b555b8cf49cf5ecc577f748dfb5200d0fc2e2a4f33c51f262cc1c3e9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Determine What to Migrate

By default, User State Migration Tool (USMT) migrates the items listed in [What does USMT migrate?](usmt-what-does-usmt-migrate), depending on the migration **.xml** files that are specified. These default settings are often enough for a basic migration.

However, when considering what settings to migrate, also consider:

- What settings the user can configure, if any.
- What settings should be standardized.

Many organizations use their migration as an opportunity to create and begin enforcing a better-managed environment. Some of the settings that users can configure on unmanaged computers prior to the migration can be locked on the new, managed computers. For example, standard wallpaper and desktop configuration are some of the items that can be standardized.

To reduce complexity and increase standardization, the organization should consider creating a *standard operating environment (SOE)*. An SOE is a combination of hardware and software that is distributed to all users. Creating an SOE means selecting:

- A baseline for all computers, including standard hardware drivers.
- Core operating system features.
- Core productivity applications, especially if they are under volume licensing.
- Core utilities.
- A standard set of security features, as outlined in the organization's corporate policy.

Using an SOE can vastly simplify the migration and reduce overall deployment challenges.
