---
source: https://learn.microsoft.com/windows/client-management/mdm/nap-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fiOg58eEK1B4uPiIyTAU+uV2AxI="
last_modified: Fri, 04 Dec 2026 05:46:47 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/nap-csp
sha256: d25f67c5aeb342ca5a7ae4d400c7528af06c48ce1e4907d31b2d3eeac52794bc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# NAP CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | Yes | Yes |
| Windows SE | No | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The NAP (Network Access Point) Configuration Service Provider is used to manage and query GPRS and CDMA connections.

Note

This configuration service provider requires the `ID_CAP_CSP_FOUNDATION` and `ID_CAP_NETWORKING_ADMIN` capabilities to be accessed from a network configuration application.

For the NAP CSP, you can't use the Replace command unless the node already exists.

The following example shows the NAP configuration service provider management object in tree format as used by OMA DM. The OMA Client Provisioning protocol isn't supported by this configuration service provider.

```console
./Vendor/MSFT
NAP
----*
--------NapId
--------Name
--------Addr
--------AddrType
--------IPv4
------------AutoConfig
------------LocalAddr
------------NetMask
------------Gateway
------------DNS
----------------*
--------------------DNSAddr
--------IPv6
------------AutoConfig
------------LocalAddr
--------Linger
--------AuthInfo
------------AuthType
------------AuthName
------------AuthSecret
------------AuthEntities
----------------*
--------------------AuthEntity
------------SPI
--------Bearer
------------BearerType
--------Ext
------------Microsoft
----------------Guid
----------------AlwaysOn
----------------Secure
----------------SecureLevel
```

**./Vendor/MSFT/NAP** Root node.

***NAPX*** Required. Defines the name of the network access point.

It is recommended that this element name is specified as a numbered node beginning at zero. For example, to provision two network access points, use "NAP0" and "NAP1" as the element names. Any unique name can be used if desired (such as "GPRS-NAP"), however, no spaces may appear in the name (use %20 instead).

***NAPX*/NAPID** Required. Specifies the identifier of the destination network.

The NAPID value must not include a "@" character. If the NAPDEF configuration service provider defines it as “connectionID@WAP”, this value should be set to “connectionID”.

***NAPX*/NAME** Optional. Specifies the user-friendly name of the connection.

***NAPX*/ADDR** Required. Specifies the address of the destination network.

The ADDR may be the URL of an access point, the APN name for a GPRS access point, the telephone number of an answering modem, or any other string used to uniquely identify the address of the destination network.

***NAPX*/ADDRTYPE** Required. Specifies the type of address used to identify the destination network.

The following table shows some commonly used ADDRTYPE values and the types of connection that corresponds with each value.

| ADDRTYPE Value | Connection Type |
| --- | --- |
| E164 | RAS connections |
| APN | GPRS connections |
| ALPHA | Wi-Fi-based connections |

***NAPX*/AuthInfo** Optional node. Specifies the authentication information, including the protocol, user name, and password.

***NAPX*/AuthInfo/AuthType** Optional. Specifies the method of authentication. Some supported protocols are PAP, CHAP, HTTP-BASIC, HTTP-DIGEST, WTLS-SS, and MD5.

***NAPX*/AuthInfo/AuthName** Optional. Specifies the user name and domain to be used during authentication. This field is in the form *Domain*\*UserName*.

***NAPX*/AuthInfo/AuthSecret** Optional. Specifies the password used during authentication.

Queries of this field will return a string composed of 16 asterisks (\*).

***NAPX*/Bearer** Node.

***NAPX*/Bearer/BearerType**

Required. Specifies the network type of the destination network. This can be set to GPRS, CDMA2000, WCDMA, TDMA, CSD, DTPT, and Wi-Fi.
