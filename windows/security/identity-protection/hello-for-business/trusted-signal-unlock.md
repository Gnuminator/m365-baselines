---
source: https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/trusted-signal-unlock
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Iy3cxkJuR+3O+TUs1qL12r14OHA="
last_modified: Fri, 04 Dec 2026 02:34:22 GMT
learn_updated_at: 2026-11-25T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/trusted-signal-unlock
sha256: 6bdb3a8f4cf9863ee6a0feb86644dbdc1d8807a3fbafcbe6800c1c3d8cf9ed53
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure trusted signal unlock

## Trusted signal unlock at a glance

Windows Hello for Business can be configured with trusted signal unlock, by extending Windows Hello with trusted signals. Administrators can configure devices to require an additional trust signal “factor” that complements traditional Windows Hello authentication by layering on an additional signal, such as a connection to a familiar additional device or network.

Trusted signal unlock is ideal for organizations that:

Have expressed that a Windows Hello device-bound credential authorized by a PIN alone doesn’t meet their security needs Want to mitigate the impact of information workers that share credentials Want to retain the familiar Windows sign-in user experience instead of deploying a custom solution

### Learn more

- [Trusted signal unlock](/en-us/windows/security/identity-protection/hello-for-business/trusted-signal-unlock)

## Trusted signal unlock in depth

Windows Hello for Business supports multifactor authentication by combining a device-bound credential (possession factor) with either a PIN (knowledge factor) or a biometric gesture, such as facial recognition or fingerprint scan (inherence factor). In environments where device possession alone may not provide sufficient assurance, for example, if a user’s PIN can be observed by a nearby attacker, requiring an additional trust signal alongside the PIN or biometric gesture can help strengthen the Windows Hello for Business sign-in experience and reduce the risk of unauthorized access.

Windows Hello for Business can be configured with trusted signal unlock, by extending Windows Hello with trusted signals. Administrators can configure devices to require an additional trust signal “factor” that complements traditional Windows Hello authentication by layering on an additional signal, such as a connection to a familiar additional device or network.

Trusted signal unlock is ideal for organizations that:

- Have expressed that a Windows Hello device-bound credential authorized by a PIN alone doesn’t meet their security needs
- Want to mitigate the impact of information workers that share credentials
- Want to retain the familiar Windows sign-in user experience instead of deploying a custom solution

## How it works

**First unlock factor credential providers** and **Second unlock credential providers** are responsible for the bulk of the configuration. Each of these components contains a globally unique identifier (GUID) that represents a different Windows credential provider. With the policy setting enabled, users unlock the device using at least one credential provider from each category before Windows allows the user to proceed to their desktop.

The policy setting has three components:

- First unlock factor credential providers
- Second unlock factor credential providers
- Signal rules for device unlock

## Configure unlock factors

Caution

When the [DontDisplayLastUserName](../../threat-protection/security-policy-settings/interactive-logon-do-not-display-last-user-name) security policy is enabled, it is known to interfere with the ability to use trusted signal unlock.

Supported credential providers include:

| First unlock factor credential providers | GUID |
| --- | --- |
| PIN | `{D6886603-9D2F-4EB2-B667-1971041FA96B}` |
| Fingerprint scan | `{BEC09223-B018-416D-A0AC-523971B639F5}` |
| Facial Recognition | `{8AF662BF-65A0-4D0A-A540-A338A999D36F}` |

| Second unlock factor credential providers | GUID |
| --- | --- |
| Trusted Signal (Bluetooth, IP Configuration, Wi-Fi) | `{27FBDB57-B613-4AF2-9D7E-4FA7A66C21AD}` |

Note

Trusted signal unlock only supports the credential providers listed in the table above. Any other credential provider configured as the first or second unlock factors are not supported and could have unexpected results.

The default credential providers for the **First unlock factor credential providers** include:

- PIN (Required)
- Fingerprint scan
- Facial recognition

The default credential providers for the **Second unlock factor credential providers** include:

- Trusted Signal (Required)

Configure a comma separated list of credential provider GUIDs you want to use as first unlock factors. Listed credential providers don't need to be in any specific order.

Note

If biometric authentication fails, the user is prompted to sign in with their Windows Hello PIN. The PIN enables a user to sign in when they can't use their biometric because of an injury or because the sensor is unavailable or not working properly. For more information see [Why do you need a PIN to use biometrics?](/en-us/windows/security/identity-protection/hello-for-business/faq#why-do-you-need-a-pin-to-use-biometrics).

Important

- Trusted signal is required as the second unlock factor and isn't supported as the first unlock factor.
- Ensure that users have configured a trusted factor. If a trusted factor is not configured, users may experience sign-in failures and be locked out of the device.
- Although trusted signal unlock allows configuration of alternative providers for first and second unlock factors, those providers are not supported and could have unexpected results. Use only PIN (required), fingerprint scan and facial recognition for the first unlock factor and a trusted signal as the second unlock factor.
- If the trusted signal factor is lost, stolen, or replaced, the user may be unable to sign into their device until a new trusted signal factor is configured.

## Configure Signal Rules for the Trusted Signal Credential Provider

The **Signal rules for device unlock** setting contains the rules the Trusted Signal credential provider uses to satisfy unlocking the device.

### Rule element

You represent signal rules in XML. Each signal rule has a starting and ending `rule` element that contains the `schemaVersion` attribute and value. The current supported schema version is `1.0`.

#### Example

```xml
<rule schemaVersion="1.0">
</rule>
```

### Signal element

Each rule element has a `signal` element. All signal elements have a `type` element and `value`. The values supported are:

- bluetooth
- IP Configuration
- Wi-Fi

Important

The type value is case-sensitive.

#### Bluetooth

You define the Bluetooth signal with more attributes in the signal element. The Bluetooth configuration doesn't use any other elements. You can end the signal element with short ending tag `/>`. The `classofDevice` is configurable but Phone is the only currently supported configuration. The attribute defaults to Phone.

| Attribute | Value | Required |
| --- | --- | --- |
| type | `bluetooth` | yes |
| scenario | `Authentication` | yes |
| classOfDevice | "*number*" | no |
| rssiMin | "*number*" | no |
| rssiMaxDelta | "*number*" | no |

For example:

```xml
<rule schemaVersion="1.0">
    <signal type="bluetooth" scenario="Authentication" classOfDevice="512" rssiMin="-10" rssiMaxDelta="-10"/>
</rule>
```

The **rssiMin** attribute value signal indicates the strength needed for the device to be considered "in-range". The default value of **-10** enables a user to move about an average size office or cubicle without triggering Windows to lock the device. The **rssiMaxDelta** has a default value of **-10**, which instruct Windows to lock the device once the signal strength weakens by more than measurement of 10.

RSSI measurements are relative, and lower as the Bluetooth signals between the two paired devices reduces. A measurement of 0 is stronger than -10. A measurement of -10 is stronger than -60, and indicates that the devices are moving further apart from each other.

Important

Microsoft recommends using the default values for this policy setting. Measurements are relative, based on the varying conditions of each environment. Therefore, the same values may produce different results. Test policy settings in each environment prior to broadly deploying the setting. Use the rssiMIN and rssiMaxDelta values from the XML file created by the Group Policy Management Editor or remove both attributes to use the default values.

#### IP Configuration

You define IP configuration signals using one or more ipConfiguration elements. Each element has a string value. IpConfiguration elements don't have attributes or nested elements.

##### IPv4Prefix

The IPv4 network prefix represented in Internet standard dotted-decimal notation. A network prefix that uses the Classless Inter-Domain Routing (CIDR) notation is required as part of the network string. A network port must not be present in the network string. A **signal** element may only contain one **ipv4Prefix** element. For example:

```xml
<ipv4Prefix>192.168.100.0/24</ipv4Prefix>
```

The assigned IPv4 addresses in the range of 192.168.100.1 to 192.168.100.254 match this signal configuration.

##### IPv4Gateway

The IPv4 network gateway represented in Internet standard dotted-decimal notation. A network port or prefix must not be present in the network string. A **signal** element may only contain one **ipv4Gateway** element. For example:

```xml
<ipv4Gateway>192.168.100.10</ipv4Gateway>
```

##### IPv4DhcpServer

The IPv4 DHCP server represented in Internet standard dotted-decimal notation. A network port or prefix must not be present in the network string. A **signal** element may only contain one **ipv4DhcpServer** element. For example:

```xml
<ipv4DhcpServer>192.168.100.10</ipv4DhcpServer>
```

##### IPv4DnsServer

The IPv4 DNS server represented in Internet standard dotted-decimal notation. A network port or prefix must not be present in the network string. The **signal** element may contain one or more **ipv4DnsServer** elements.

**Example:**

```xml
<ipv4DnsServer>192.168.100.10</ipv4DnsServer>
```

##### IPv6Prefix

The IPv6 network prefix represented in IPv6 network using Internet standard hexadecimal encoding. A network prefix in CIDR notation is required as part of the network string. A network port or scope ID must not be present in the network string. A **signal** element may only contain one **ipv6Prefix** element. For example:

```xml
<ipv6Prefix>21DA:D3::/48</ipv6Prefix>
```

##### IPv6Gateway

The IPv6 network gateway represented in Internet standard hexadecimal encoding. An IPv6 scope ID may be present in the network string. A network port or prefix must not be present in the network string. A **signal** element may only contain one **ipv6Gateway** element. For example:

```xml
<ipv6Gateway>21DA:00D3:0000:2F3B:02AA:00FF:FE28:9C5A%2</ipv6Gateway>
```

##### IPv6DhcpServer

The IPv6 DNS server represented in Internet standard hexadecimal encoding. An IPv6 scope ID may be present in the network string. A network port or prefix must not be present in the network string. A **signal** element may only contain one **ipv6DhcpServer** element. For example:

```xml
<ipv6DhcpServer>21DA:00D3:0000:2F3B:02AA:00FF:FE28:9C5A%2</ipv6DhcpServer
```

##### IPv6DnsServer

The IPv6 DNS server represented in Internet standard hexadecimal encoding. An IPv6 scope ID may be present in the network string. A network port or prefix must not be present in the network string. The **signal** element may contain one or more **ipv6DnsServer** elements. For example:

```xml
<ipv6DnsServer>21DA:00D3:0000:2F3B:02AA:00FF:FE28:9C5A%2</ipv6DnsServer>
```

##### dnsSuffix

The fully qualified domain name of your organization's internal DNS suffix where any part of the fully qualified domain name in this setting exists in the computer's primary DNS suffix. The **signal** element may contain one or more **dnsSuffix** elements. For example:

```xml
<dnsSuffix>corp.contoso.com</dnsSuffix>
```

#### Wi-Fi

You define Wi-Fi signals using one or more wifi elements. Each element has a string value. Wifi elements don't have attributes or nested elements.

##### SSID

Contains the service set identifier (SSID) of a wireless network. The SSID is the name of the wireless network. The SSID element is required. For example:

```xml
<ssid>corpnetwifi</ssid>
```

##### BSSID

Contains the basic service set identifier (BSSID) of a wireless access point. the BSSID is the mac address of the wireless access point. The BSSID element is optional. For example:

```xml
<bssid>12-ab-34-ff-e5-46</bssid>
```

##### Security

Contains the type of security the client uses when connecting to the wireless network. The security element is required and must contain one of the following values:

| Value | Description |
| --- | --- |
| Open | The wireless network is an open network that doesn't require any authentication or encryption. |
| WEP | The wireless network is protected using Wired Equivalent Privacy. |
| WPA-Personal | The wireless network is protected using Wi-Fi Protected Access. |
| WPA-Enterprise | The wireless network is protected using Wi-Fi Protected Access-Enterprise. |
| WPA2-Personal | The wireless network is protected using Wi-Fi Protected Access 2, which typically uses a pre-shared key. |
| WPA2-Enterprise | The wireless network is protected using Wi-Fi Protected Access 2-Enterprise. |
| WPA3-Personal | The wireless network is protected using Wi-Fi Protected Access 3, which typically uses a pre-shared key. |
| WPA3-Enterprise | The wireless network is protected using Wi-Fi Protected Access 3-Enterprise. |
| WPA3-Enterprise-192 | The wireless network is protected using Wi-Fi Protected Access 3-Enterprise 192 bit. |

For example:

```xml
<security>WPA2-Enterprise</security>
```

#### TrustedRootCA

Contains the thumbprint of the trusted root certificate of the wireless network. You can use any valid trusted root certificate. The value is represented as hexadecimal string, where each byte in the string is separated by a single space. The element is optional. For example:

```xml
<trustedRootCA>a2 91 34 aa 22 3a a2 3a 4a 78 a2 aa 75 a2 34 2a 3a 11 4a aa</trustedRootCA>
```

#### Sig\_quality

Contains numeric value ranging from 0 to 100 to represent the wireless network's signal strength needed to be considered a trusted signal.

For example:

```xml
<sig_quality>80</sig_quality>
```

### Sample Trusted Signal Configurations

Important

These examples are wrapped for readability. Once properly formatted, the entire XML contents must be a single line.

#### Example 1

The following example configures an **IPConfig** signal type using **Ipv4Prefix**, **Ipv4DnsServer**, and **DnsSuffix** elements.

```xml
<rule schemaVersion="1.0">
    <signal type="ipConfig">
        <ipv4Prefix>10.10.10.0/24</ipv4Prefix>
        <ipv4DnsServer>10.10.0.1</ipv4DnsServer>
        <ipv4DnsServer>10.10.0.2</ipv4DnsServer>
        <dnsSuffix>corp.contoso.com</dnsSuffix>
    </signal>
</rule>
```

#### Example 2

The following example configures an **IpConfig** signal type using a **dnsSuffix** element and a **Bluetooth** signal for phones. The example implies that either the IpConfig **or** the Bluetooth rule must evaluate to true, for the resulting signal evaluation to be true.

Note

Separate each rule element using a comma.

```xml
<rule schemaVersion="1.0">
    <signal type="ipConfig">
        <dnsSuffix>corp.contoso.com</dnsSuffix>
    </signal>
</rule>,
<rule schemaVersion="1.0">
    <signal type="Bluetooth" scenario="Authentication" classOfDevice="512" rssiMin="-10" rssiMaxDelta="-10"/>
</rule>
```

#### Example 3

The following example configures the same as example 2 using compounding `and` elements. The example implies that the IpConfig **and** the Bluetooth rule must evaluate to true, for the resulting signal evaluation to be true.

```xml
<rule schemaVersion="1.0">
<and>
  <signal type="ipConfig">
   <dnsSuffix>corp.microsoft.com</dnsSuffix>
  </signal>
  <signal type="Bluetooth" scenario="Authentication" classOfDevice="512" rssiMin="-10" rssiMaxDelta="-10"/>
</and>
</rule>
```

#### Example 4

The following example configures **Wi-Fi** as a trusted signal.

```xml
<rule schemaVersion="1.0">
  <signal type="wifi">
    <ssid>contoso</ssid>
    <bssid>12-ab-34-ff-e5-46</bssid>
    <security>WPA2-Enterprise</security>
    <trustedRootCA>a2 91 34 aa 22 3a a2 3a 4a 78 a2 aa 75 a2 34 2a 3a 11 4a aa</trustedRootCA>
    <sig_quality>80</sig_quality>
  </signal>
</rule>
```

## Configure trusted signal unlock

To configure trusted signal unlock you can use:

- Microsoft Intune/CSP
- Group policy

The following instructions provide details about how to configure your devices. Select the option that best suits your needs.

# [Intune/CSP](#tab/intune)
To configure devices with Microsoft Intune, [create a Settings catalog policy](/en-us/mem/intune/configuration/settings-catalog) and use the following settings:

| Category | Setting name |
| --- | --- |
| **Administrative Templates** &gt; **Windows Hello for Business** | Device Unlock Plugins |

1. Configure first and second unlock factors using the information in Configure Unlock Factors.
2. If using trusted signals, configure the trusted signals used by the unlock factor using the information in Configure Signal Rules for the Trusted Signal Credential Provider.

Assign the policy to a group that contains as members the devices or users that you want to configure.

Alternatively, you can configure devices using a [custom policy](/en-us/mem/intune/configuration/settings-catalog) with the [PassportForWork CSP](/en-us/windows/client-management/mdm/passportforwork-csp).

| Setting |
| --- |
| ./Device/Vendor/MSFT/PassportForWork/[DeviceUnlock](/en-us/windows/client-management/mdm/passportforwork-csp#devicedeviceunlock) |

# [GPO](#tab/gpo)
To configure a device with group policy, use the [Local Group Policy Editor](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc731745%28v=ws.10%29). To configure multiple devices joined to Active Directory, [create or edit](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754740%28v=ws.11%29) a group policy object (GPO) and use the following settings:

| Group policy path | Group policy setting | Value |
| --- | --- | --- |
| **Computer Configuration** &gt; **Administrative Templates** &gt; **Windows Components** &gt; **Windows Hello for Business** | Configure device unlock factors | Enabled |

1. Configure first and second unlock factors using the information in Configure Unlock Factors.
2. If using trusted signals, configure the trusted signals used by the unlock factor using the information in Configure Signal Rules for the Trusted Signal Credential Provider.

Group policies can be [linked](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc732979%28v=ws.10%29) to domains or organizational units, [filtered using security groups](/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc752992%28v=ws.10%29), or [filtered using WMI filters](/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717288%28v=ws.11%29).

---

Important

You should disable all non-Microsoft credential providers to ensure users cannot unlock their devices if they do not have the required factors. The fall back options are to use passwords or smart cards (both of which could be disabled as needed).

## Troubleshoot

Trusted signal unlock writes events to event log under **Application and Services Logs\Microsoft\Windows\HelloForBusiness** with the category name **Device Unlock**.

### Events

| Event ID | Details |
| --- | --- |
| 3520 | Unlock attempt initiated |
| 5520 | Unlock policy not configured |
| 6520 | Warning event |
| 7520 | Error event |
| 8520 | Success event |
