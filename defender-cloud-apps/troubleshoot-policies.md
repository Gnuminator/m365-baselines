---
source: https://learn.microsoft.com/defender-cloud-apps/troubleshoot-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "POBHcKLNmt6eOxktVF8OEDKHqRY="
last_modified: Mon, 14 Dec 2026 11:15:24 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/troubleshoot-policies
sha256: 3414093c08cc93d2832c52d8fc4569263111a6dcd48b4e140c174aaafff701df
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting policies - Microsoft Defender for Cloud Apps

This article describes the process for troubleshooting policy creation in Defender for Cloud Apps.

## Troubleshooting

The following chart has the description and resolution for errors you might see for policies.

| Error | Description | Resolution |
| --- | --- | --- |
| **The policy &lt;*name*&gt; was automatically disabled due to a configuration error** | If you get this error in Microsoft Defender for Cloud Apps, it means that you need to fix the configuration of the indicated policy. When you create a Microsoft Defender for Cloud Apps policy, you often make use of other objects created within Defender for Cloud Apps or the Security and Compliance Center such as IP tags or custom sensitive types. If the IP tag or custom sensitive type you used in the policy is deleted, the policy will automatically be disabled, and you'll receive this error. This message might also indicate a more general configuration error such as a filter that is too complex. | To restore the policy, edit the policy and fix every configuration error mentioned. This error usually means you need to remove any deleted objects from the policy filters and save the policy. |
