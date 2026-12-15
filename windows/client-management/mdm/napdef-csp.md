---
source: https://learn.microsoft.com/windows/client-management/mdm/napdef-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CtlB+7MKIl6QCPAOxdq60c6tmEw="
last_modified: Fri, 04 Dec 2026 05:46:49 GMT
learn_updated_at: 2024-01-18T23:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/napdef-csp
sha256: 0457bfe2d1eb14457316ab41bd860b27def372ed8d5c575dc482e92203cb3845
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# NAPDEF CSP

The table below shows the applicability of Windows:

| Edition | Windows 10 | Windows 11 |
| --- | --- | --- |
| Home | No | No |
| Pro | Yes | Yes |
| Windows SE | No | Yes |
| Business | Yes | Yes |
| Enterprise | Yes | Yes |
| Education | Yes | Yes |

The NAPDEF configuration service provider is used to add, modify, or delete WAP Network Access Points (NAPs). For complete information about these settings, see the standard WAP specification WAP-183-ProvCont-20010724-a.

Note

You cannot use NAPDEF CSP on the desktop to update the Push Proxy Gateway (PPG) list.

This configuration service provider requires the `ID_CAP_CSP_FOUNDATION` and `ID_CAP_NETWORKING_ADMIN` capabilities to be accessed from a network configuration application.

The following shows the NAPDEF configuration service provider management object in tree format as used by OMA Client Provisioning for **initial bootstrapping of the phone**. The OMA DM protocol isn't supported by this configuration service provider.

```console
NAPDEF
----NAPAUTHINFO
------AUTHNAME
------AUTHSECRET
------AUTHTYPE
----BEARER
----INTERNET
----LOCAL-ADDR
----LOCAL-ADDRTYPE
----NAME
----NAP-ADDRESS
----NAP-ADDRTYPE
----NAPID
```

The following shows the NAPDEF configuration service provider management object in tree format as used by OMA Client Provisioning for **updating the bootstrapping of the phone**. The OMA DM protocol isn't supported by this configuration service provider.

```console
NAPDEF
--NAPID
----NAPAUTHINFO
------AUTHNAME
------AUTHSECRET
------AUTHTYPE
----BEARER
----INTERNET
----LOCAL-ADDR
----LOCAL-ADDRTYPE
----NAME
----NAP-ADDRESS
----NAP-ADDRTYPE
```

**NAPAUTHINFO** Defines a group of authentication settings.

**AUTHNAME** Specifies the name used to authenticate the user.

**AUTHSECRET** Specifies the password used to authenticate the user.

A query of this parameter returns asterisks (\*) in the results.

**AUTHTYPE** Specifies the protocol used to authenticate the user.

The only permitted values for this element are "POP" (Password Authentication Protocol) and "CHAP" (Challenge Handshake Authentication Protocol) authentication protocols.

Note

**AuthName** and **AuthSecret** are not created if **AuthType** isn't included in the initial device configuration. **AuthName** and **AuthSecret** cannot be changed if **AuthType** isn't included in the provisioning XML used to make the change.

**BEARER** Specifies the type of bearer.

Only Global System for Mobile Communication (GSM) and GSM-General Packet Radio Services (GPRS) are supported.

**INTERNET** Optional. Specifies whether this connection is an AlwaysOn connection.

If **INTERNET** exists, the connection is an AlwaysOn connection and doesn't require a connection manager policy.

If **INTERNET** doesn't exist, the connection isn't an AlwaysOn connection and the connection requires a connection manager connection policy to be set.

**LOCAL-ADDR** Required for GPRS. Specifies the local address of the WAP client for GPRS access points.

**LOCAL-ADDRTYPE** Required for GPRS. Specifies the address format of the **LOCAL-ADDR** element.

The value of LOCAL-ADDRTYPE can be "IPv4".

**NAME** Specifies the logical, user-readable identity of the NAP.

**NAP-ADDRESS** Specifies the address of the NAP.

**NAP-ADDRTYPE** Specifies the format and protocol of the **NAP-ADDRESS** element.

Only Access Point Name (APN) and E164 are supported.

**NAPID** Required for initial bootstrapping. Specifies the name of the NAP.

The maximum length of the **NAPID** value is 16 characters.

***NAPID*** Required for bootstrapping updating. Defines the name of the NAP.

The name of the *NAPID* element is the same as the value passed during initial bootstrapping. In addition, the Microsoft format for NAPDEF contains the provisioning XML attribute mwid. This custom attribute is optional when adding a NAP or a proxy. It's required for *NAPID* when updating and deleting existing NAPs and proxies and must have its value set to 1.

## Microsoft Custom Elements

The following table shows the Microsoft custom elements that this configuration service provider supports for OMA Client Provisioning.

| Elements | Available |
| --- | --- |
| Parm-query | Yes Some GPRS parameters won't necessarily contain the exact same value as was set. |
| Noparm | Yes |
| Nocharacteristic | Yes |
| Characteristic-query | Yes |
