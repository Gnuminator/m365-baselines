---
source: https://learn.microsoft.com/windows/configuration/wcd/wcd-storaged3inmodernstandby
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "F7woj9xt1yHheLf3n4Or2IwJ4dc="
last_modified: Sat, 05 Dec 2026 08:59:52 GMT
learn_updated_at: 2024-02-05T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/configuration/wcd/wcd-storaged3inmodernstandby
sha256: f0239ce50048d1d34994bdb60bd3ae45e31679218df7b909561d93b9353f58f5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# StorageD3InModernStandby

Use **StorageD3InModernStandby** to enable or disable low-power state (D3) during standby. When set to **Enable Storage Device D3**, SATA and NVMe devices can enter the D3 state when:

- The system transits to modern standby state.
- If they're using a Microsoft inbox driver such as StorAHCI, StorNVMe

[Learn more about device power states.](/en-us/windows-hardware/drivers/kernel/device-power-states)

## Applies to

| Setting | Windows client | Surface Hub | HoloLens | IoT Core |
| --- | --- | --- | --- | --- |
| All settings | ✅ | ✅ |  | ✅ |
