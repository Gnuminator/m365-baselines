---
source: https://learn.microsoft.com/windows/client-management/mdm/tpmpolicy-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "36jmeOQvKiFUqhhU9aHqKUn7KEE="
last_modified: Fri, 04 Dec 2026 05:49:15 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/tpmpolicy-csp
sha256: 75808e405bcc601ec7b75f78ac20fa81d304fc67b95ee8a0b653d00ec5579bc1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# TPMPolicy CSP

The table below shows the applicability of Windows:

The TPMPolicy Configuration Service Provider (CSP) provides a mechanism to enable zero exhaust configuration on a Windows device for TPM software components. Zero exhaust is defined as no network traffic (diagnostic data or otherwise, such as downloading background images, Windows Updates, and so on.) from Windows and inbox applications to public IP addresses unless directly intended by the user. This allows the enterprise admin to configure devices where no network communication is initiated by the system without explicit approval.

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | Yes | Yes |
| Windows SE | No | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The TPMPolicy CSP was added in Windows 10, version 1703, and later.

The following example shows the TPMPolicy configuration service provider in tree format.

```
./Vendor/MSFT
TPMPolicy
----IsActiveZeroExhaust
```

**./Device/Vendor/MSFT/TPMPolicy**

Defines the root node.

**IsActiveZeroExhaust**

Boolean value that indicates that network traffic from the device to public IP addresses is not allowed unless directly intended by the user (zero exhaust). The default value is false. Examples of zero-exhaust configuration and the conditions it requires are described below:

- There should be no traffic when machine is on idle. When the user is not interacting with the system/device, no traffic is expected.
- There should be no traffic during installation of Windows and first sign in when local ID is used.
- Launching and using a local app (Notepad, Paint, and so on) should not send any traffic. Similarly, performing common tasks (clicking on start menu, browsing folders, and so on.) should not send any traffic.
- Launching and using Internet enabled apps should not send any unexpected traffic (for maintenance, diagnostic data, and so on) to Microsoft.

Here is an example:

```xml
<Replace>
    <CmdID>101</CmdID>
    <Item>
        <Target>
            <LocURI>
                ./Vendor/MSFT/TpmPolicy/IsActiveZeroExhaust
            </LocURI>
        </Target>
        <Meta>
            <Format>bool</Format>
            <Type>text/plain</Type>
        </Meta>
        <Data>true</Data>
    </Item>
</Replace>
```
