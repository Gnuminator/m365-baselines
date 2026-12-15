---
source: https://learn.microsoft.com/windows-365/enterprise/concurrency-buffer
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zMcnzMaMmC0auHuCa3dVQP+NbU4="
last_modified: Sat, 05 Dec 2026 08:16:00 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/concurrency-buffer
sha256: cf48e7e09aca719a59f9fa0fd43741a32739b29d1c1ba5a7ae33de63da49de72
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Concurrency buffer for Windows 365 Flex Cloud PCs in Dedicated mode

Windows 365 Flex in Dedicated mode includes a concurrency buffer to let a tenant temporarily exceed the maximum concurrency limit for Windows 365 Flex Cloud PCs.

For example, when workers overlap during a shift change, a previous worker might need to finish up something before signing off. Or, an incoming worker might need to start a few minutes early. The concurrency buffer is intended to allow for such rare and brief over usage to make sure workers aren’t impacted by unforeseen lockouts.

The concurrency buffer can be used up to four times per day with maximum of one hour in each instance. This hour starts from the moment the tenant exceeded the max concurrency limit.

### Temporary blocks

Excessive use of the concurrency buffer temporarily blocks its further use for the next 48 hours. A temporary block is imposed when:

- On four or more occasions within a 24-hour period, the concurrency buffer is used for more than one hour.

While temporarily blocked, you can still use your Windows 365 Flex Cloud PCs in Dedicated mode up to the maximum concurrency limit.

### Permanent blocks

If the tenant is temporarily blocked more than two times in a seven day period, the tenant is permanently blocked from using the concurrency buffer.

While permanently blocked, you can still use your Windows 365 Flex Cloud PCs up to the maximum concurrency limit.

To unblock your tenant, open a ticket with support from the Intune portal.

### Monitor the concurrency buffer

You can monitor the use of concurrency buffer with the Windows 365 Flex connection hourly report. You can use the Windows 365 Flex concurrency alert to receive alerts each time the concurrency buffer is activated. The concurrency buffer doesn't apply to GPU-enabled Cloud PCs and Windows 365 Flex Cloud PCs in Shared mode.
