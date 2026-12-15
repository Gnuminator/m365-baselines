---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-reserve-license
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2ucDsCFJx9nWbgm5+X606L6AGO0="
last_modified: Sat, 05 Dec 2026 03:50:41 GMT
learn_updated_at: 2025-11-18T16:00:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-reserve-license
sha256: 6a6f1469c2d620fc94b178364635f2b45c5b068b7527ba6cb2f10fd7ea477ef3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Windows 365 Reserve licensing

Windows 365 Reserve licenses provide short-term Cloud PC access for business continuity and other short-term needs. Each license includes **up to 10 days of Cloud PC access per user per year**.

## How to purchase and assign Windows 365 Reserve licenses

- **Purchase**: To buy licenses, contact Microsoft Sales. Confirm quantities in the Microsoft Admin Center under **Billing &gt; Your products**.
- **Tenant-level application**: In the admin center, licenses show assigned to zero users because Windows 365 Reserve licenses are applied at the tenant level.
- **Assign licenses**: Assign licenses to Microsoft Entra user groups when you create a provisioning policy in Intune.
- **Monitor usage**: View assignments and usage in the **Windows 365 Reserve licensing** report.

Note

Windows 365 Reserve is a separate product and doesn't follow Microsoft 365 F1/F3 license eligibility rules.

## Prerequisites

To use Windows 365 Reserve, each user must be licensed for:

- Windows 11 Enterprise or Windows 10 Enterprise
- Microsoft Intune
- Microsoft Entra ID P1

These licenses are included in:

- Microsoft 365 E3, E5
- Microsoft 365 F3
- Microsoft 365 A3, A5
- Microsoft 365 Business Premium
- Microsoft 365 Education Student Use Benefit subscriptions

## Licensing model

Windows 365 Reserve is an annual license managed through Microsoft Intune. Licenses aren’t assigned in the Microsoft 365 admin center- they’re applied when you create provisioning policies in Intune and assign them to Entra groups.

Tip

To simplify management and ensure quick response during disruptions, plan for one Windows 365 Reserve license for every user you want to cover. Licensing rules prevent sharing or pooling Reserve licenses across users.

## Rules and restrictions

### Usage

- Each Reserve license includes up to 10 days of Cloud PC access for one user during the license term.
- The 10-day access can't be shared between users.
- The 10-day access starts metering when the Cloud PC is provisioned and pauses when the Cloud PC is deprovisioned.
- A day is measured in 24-hour increments from the time the Cloud PC was provisioned and is consistent across time zones; any time spent provisioned in a day counts towards that day.
- The 10-day access can be used consecutively or spread across the license term by managing provisioning and deprovisioning.

### Assignment

- Admins create a provisioning policy in Microsoft Intune to assign licenses to Microsoft Entra groups.
- Each user in the group receives a license as long as there are enough available licenses in the tenant.
- Each user can have one Windows 365 Reserve license at a time. Once their Cloud PC is provisioned, their license can't be removed or reassigned until the license term expires.

### Activation delay

- A user’s Windows 365 Reserve Cloud PC becomes eligible for provisioning seven days after their license is assigned.
- The seven-day delay only applies the first time a license is assigned to a user or after a lapse in license coverage.
- Admins can monitor the seven-day delay after assignment under users' provisioning policies in Microsoft Intune.

Important

Set up and assign your Reserve provisioning policies early to avoid provisioning delays when users need access.

### Reassignment

There's no explicit admin action to reassign licenses. Admins can manage license assignments by modifying Entra group membership or Entra group assignments to Windows 365 Reserve provisioning policies.

- Unused licenses (where the Cloud PC was never provisioned): when the user is removed from a provisioning policy assignment, their license returns to the pool of available licenses in a tenant and can be distributed to new users.
- Used licenses (where the Cloud PC was provisioned): when the user is removed from a provisioning policy assignment, their license remains assigned to them for the remainder of the license term and can't return to the pool of available licenses to be distributed to new users.

### Expiration

Unused days expire when the license term ends.

### Stacking or extensions

Not supported at general availability.
