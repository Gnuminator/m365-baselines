---
source: https://learn.microsoft.com/windows-365/enterprise/use-provisioning-policy-default-display-language
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "t2hlX3BwTc1yosvkV18Po12rkLw="
last_modified: Sat, 05 Dec 2026 08:16:23 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/use-provisioning-policy-default-display-language
sha256: c6ef7c96b9b0af5dcb3d4279740c9d7ff074f3c1a7497c2d25dcc5702c233aa6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use a provisioning policy to set up a default display language on Cloud PCs

To make sure that the correct language packs are available on the Cloud PC at first sign-in, you can configure a provisioning policy:

- [Create a provisioning policy](create-provisioning-policy) and choose a **Language & Region** under **Configuration**. There are over 30 Windows language packs available for Windows 365. Windows 365 will automatically use the default remote keyboard layout for the language pack.

All Cloud PCs provisioned with this policy will have the chosen language pack at the first sign-in experience.

You can also [edit provisioning policies](edit-provisioning-policy) to change the Language & Region configuration. After you save the policy and [reprovision](reprovision-cloud-pc) the associated Cloud PCs, the chosen language pack will be on the Cloud PCs.
