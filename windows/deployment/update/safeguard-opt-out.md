---
source: https://learn.microsoft.com/windows/deployment/update/safeguard-opt-out
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Wc052JmJ8n5gbax+b4twNHg1eyE="
last_modified: Fri, 04 Dec 2026 17:52:55 GMT
learn_updated_at: 2026-01-17T03:49:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/update/safeguard-opt-out
sha256: 3039c98920c6ef85b9427a3c1bd3a7c112b84c859d789cfe84f52f9b254d396a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Opt out of safeguard holds

Safeguard holds prevent a device with a known compatibility issue from being offered a new Windows client feature update by using Windows Update. We use safeguard holds to protect the device and user from a failed or poor update experience. We renew the offering once a fix is issued and is verified on an affected device. For more information about safeguard holds, see [Safeguard holds](safeguard-holds).

## How can I opt out of safeguard holds?

IT admins can, if necessary, opt devices out of safeguard protections by using the disable safeguards policy. In a Mobile Device Management (MDM) tool, use the **Update/DisableWUfBSafeguards** CSP. In Group Policy, use the **Disable safeguards for Feature Updates** Group Policy. This policy is available to Windows Update client policies devices running the following operating systems:

- Windows 11
- Windows 10, version 1809, or later, with the October 2020 security update.

Caution

Opting out of a safeguard hold can put devices at risk from known performance issues.

We recommend opting out only in an IT environment and for validation purposes. You can also validate an upcoming Windows client feature update version without the safeguards being applied by using the Release Preview channel of the Windows Insider Program for Business.

Disabling safeguards doesn't guarantee your device will be able to successfully update. The update might still fail and will likely result in a bad experience since you're bypassing the protection against known issues.
