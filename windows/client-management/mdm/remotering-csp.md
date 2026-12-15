---
source: https://learn.microsoft.com/windows/client-management/mdm/remotering-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jM6YVOuy/KQaCydlrapyTUr3czw="
last_modified: Sat, 05 Dec 2026 08:58:59 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/remotering-csp
sha256: 99d41f128e1e15b0b0072265a5448b1d535f1df4a5b1bfbd893bb981efb8bf99
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# RemoteRing CSP

You can use the RemoteRing configuration service provider to remotely trigger a device to produce an audible ringing sound, regardless of the volume that is set on the device.

The following DDF format shows the RemoteRing configuration service provider in tree format.

```
./User/Vendor/MSFT
RemoteRing
----Ring

./Device/Vendor/MSFT
Root

./User/Vendor/MSFT
./Device/Vendor/MSFT
RemoteRing
----Ring
```

## Ring

Required. The node accepts requests to ring the device. The supported operation is Exec.

## Examples

The following sample shows how to initiate a remote ring on the device.

```xml
<Exec>
  <CmdID>5</CmdID>
    <Item>
    <Target>
      <LocURI>./Vendor/MSFT/RemoteRing/Ring </LocURI>
    </Target>
    </Item>
</Exec>
```
