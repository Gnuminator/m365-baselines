---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/zero-trust-dns/zero-trust-dns-commands
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ThabIecrREaOIcE3JdLqyjwgoVo="
last_modified: Sat, 05 Dec 2026 09:41:43 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/zero-trust-dns/zero-trust-dns-commands
sha256: aeec6ca21d847be56a7db92aabdadd7767cfdd120982bfebf8b811d1fdd637f5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Zero Trust DNS commands

This article lists all the commands available for Zero Trust DNS (ZTDNS) configuration and management.

## netsh ztdns add exception

Adds an IP address or range exception for ZTDNS.

**Syntax:**

```syntax
netsh ztdns add exception [name=]<string> [[description=]<string>] [subnets=]<subnets> [[json=]<filename>]
```

**Description:** Adds the given IP address or range to the ZTDNS allowlist. This action allows all outbound IP-based packets to be sent to this IP address or range when ZTDNS is enabled. When you use JSON, the "status" JSON key outputs the Win32 error code instead of returning it.

**Example:** `C:\> netsh ztdns add exception name=app_exception description="Exception for app_name" subnets=192.0.2.1,2001:DB8::/64`

**Parameters:**

- **name** - The name of the IP address or range exception group.
- **description** - Optional description for the IP address or range exception group.
- **subnets** - The IP addresses and/or subnets to exempt from ZTDNS enforcement.
- **json** - Path to a JSON file containing a set of exceptions to add. When present, this parameter must be the only parameter.

## netsh ztdns add server

Adds a trusted DNS server for ZTDNS.

**Syntax:**

```syntax
netsh ztdns add server [type=](doh|dot) [address=]<address> [[port=]<string>] [[template=]<string>] [[hostname=]<string>] [[priority=]<priority>] [[json=]<filename>]
```

**Description:** Adds a trusted DNS server for ZTDNS. This DNS server must be capable of receiving and responding to encrypted DNS queries from the given Windows 11 device by using DNS-over-HTTPS or DNS-over-TLS. Ideally, this DNS server is a Protective DNS server with allowlist and blocklist of domain names and is able to apply those policies when it receives an incoming DNS query from client devices. When you use JSON, the "status" JSON key outputs the Win32 error code instead of returning it.

**Example:** Example 1: Set DoH server as the trusted DNS server for ZTDNS `C:\> netsh ztdns add server type=doh address=203.0.113.0 port=123 template=https://doh.resolver.example/dns-query priority=0`

Example 2: Set DoT server as the backup trusted DNS server for ZTDNS in case the primary isn't reachable or doesn't respond `C:\> netsh ztdns add server type=dot address=2001:db8::1 port=1234 hostname=dot.resolver.example priority=1`

**Parameters:**

- **type** – Specify the encrypted DNS protocol to use for communicating with the trusted DNS server. Accepted values are "doh" or "dot".
- **address** - IP address of the trusted DNS server.
- **port** - Port to use for the trusted DNS server. Optional, uses default port of the specified encrypted DNS protocol if not defined.
- **template** – DoH template of the trusted DNS server, used only for DoH.
- **hostname** - Hostname of the trusted DNS server, used only for DoT.
- **priority** - Priority of the trusted DNS server. Higher priority servers are queried first.
- **json** - Path to a JSON file containing a set of servers to add. When present this must be the only parameter.

## netsh ztdns delete clientcert

Deletes ZTDNS client certificate configuration

**Syntax:**

```syntax
netsh ztdns delete clientcert
```

**Description:** Deletes the client certificate configured for ZTDNS client to authenticate with the trusted DNS server.

**Example:**

`C:\> netsh ztdns delete clientcert`

**Parameters:** N/A

## netsh ztdns delete exception

Deletes an IP address or range exception for ZTDNS

**Syntax:**

```syntax
netsh ztdns delete exception [[name=]<string>] [[json=]<filename>]
```

**Description:** Removes the IP address or subnet exception from the ZTDNS allowlist immediately. When you use JSON, the "status" JSON key outputs the Win32 error code instead of returning it.

**Example:**

`C:\> netsh ztdns delete exception name=app_exception`

**Parameters:**

- **name** - The name of the IP address or range exception group.
- **json** - Path to a JSON file containing a set of exceptions to delete, from a prior call to "show exception". The command deletes exceptions with matching names. When present, this parameter must be the only parameter.

## netsh ztdns delete server

Deletes all trusted DNS servers for ZTDNS

**Syntax:**

```syntax
netsh ztdns delete server
```

**Description:** Deletes all trusted DNS servers configured for ZTDNS. If you enable ZTDNS on the device, be cautious when running this command. The device can't send DNS queries to any DNS servers after this command until you disable ZTDNS.

**Example:**

`C:\> netsh ztdns delete server`

**Parameters:** N/A

## netsh ztdns delete trustedca

Deletes all trusted certificate authorities for ZTDNS

**Syntax:**

```syntax
netsh ztdns delete trustedca
```

**Description:** Removes all certificate hashes for trusted certificate authorities configured for ZTDNS.

**Example:**

`C:\> netsh ztdns delete trustedca`

**Parameters:** N/A

## netsh ztdns set clientcert

Configures client certificate for ZTDNS

**Syntax:**

```syntax
netsh ztdns set clientcert [certhashes=]<A list of comma-separated hashes> [ekus=]<A list of comma-separated EKU OIDs> [[json=]<filename>]
```

**Description:** Configures the client certificate for ZTDNS client to authenticate with the trusted DNS server.

**Example:**

`C:\> netsh ztdns set clientcert certhashes=00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff,00112233445566778899aabbccddeeff00112233 ekus=1.3.6.1.4.1.311.64.256,1.3.6.1.4.1.311.64.255`

**Parameters:**

- **certhashes** - A comma-separated list of certificate issuer hashes (SHA1 or SHA256) in lowercase hexadecimal format.
- **ekus** - A comma-separated list of EKU OIDs.
- **json** - Path to a JSON file containing a set of client certificates to add. When present, this parameter must be the only parameter.

## netsh ztdns set settings

Configures ZTDNS through a JSON

**Syntax:**

```syntax
netsh ztdns set settings [[json=]<filename>]
```

**Description:** Completes the configuration of ZTDNS, including adding a trusted DNS server, adding IP address or range exceptions, setting client certificates, setting trusted CAs, and enabling ZTDNS through a JSON file as long as the JSON file has all the necessary key value pairs.

**Example:**

`C:\> netsh ztdns set settings json=ztdns_config.json`

**Parameters:**

- **json** - Path to a JSON file containing all of the configuration information.

## netsh ztdns set state

Configures the state of the ZTDNS service.

**Syntax:**

```syntax
netsh ztdns set state [[enable=](yes|no|whenready)] [[audit=](yes|no)] [[localips=](allow|block)] [[hostsfile=](allow|block)] [[forwarder=](yes|no)] [[maxrecordage=]<integer>] [[svcnamerefreshtimeout=]<integer>] [[json=]<filename>]
```

**Description:** Configures the state of the ZTDNS service on the device.

**Example:**

`C:\> netsh ztdns set state enable=yes audit=no`

**Parameters:**

- **enable** - Enables outbound traffic filtering through ZTDNS. If you set this parameter to `whenready`, ZTDNS is enabled once all prerequisites are met, such as the successful installation of configured certificates.
- **audit** – Enables audit mode in ZTDNS, which logs filtered outbound traffic without blocking it. The default value is `no`.
- **localips** – Allows traffic to local machine addresses. The default value is `block`.
- **hostsfile** - Honors entries configured in the hosts file and allows outbound traffic to those destinations. The default value is `block`.
- **forwarder** - **NOTE:** This is a test parameter and functionality isn't ready for use yet. Don't use it. When ready, it enables localhost to receive DNS queries made by application DNS clients and forward them to the trusted DNS server through ZTDNS. The default value is `no`.
- **maxrecordage** - Maximum time in seconds that an IP address stays in the allowed list after a successful resolution from a trusted DNS server. The default value is `86400`.
- **svcnamerefreshtimeout** - Time in seconds between each refresh of the service name retrieval.
- **json** - Path to a JSON file containing the configuration. When present, this parameter must be the only parameter.

## netsh ztdns set trustedca

Configures trusted certificate authority for ZTDNS

**Syntax:**

```syntax
netsh ztdns set trustedca [certhashes=]<A list of comma-separated hex strings> [[json=]<filename>]
```

**Description:** Configures trusted certificate authorities for ZTDNS through their certificate hashes.

**Example:**

`C:\> netsh ztdns set trustedca certhashes=00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff,11112233445566778899aabbccddeeff00112233445566778899aabbccddeeff`

**Parameters:**

- **certhashes** - A comma-separated list of certificate issuer hashes (SHA1 or SHA256) in lowercase hexadecimal format.
- **json** - Path to a JSON file containing a list of certificate hashes for trusted CAs. When present this parameter must be the only parameter.

## netsh ztdns show clientcert

Displays client certificate configuration for ZTDNS

**Syntax:**

```syntax
netsh ztdns show clientcert
```

**Description:** Displays client certificate used by the ZTDNS client to authenticate with the trusted DNS server.

**Example:**

`C:\> netsh ztdns show clientcert`

**Parameters:** N/A

## netsh ztdns show exception

Displays the IP address or range exception configured for ZTDNS.

**Syntax:**

```syntax
netsh ztdns show exception [[name=]<string>]
```

**Description:** Displays the IP address or range exceptions added to the ZTDNS allowlist. ZTDNS allows outbound IP-based packets to this IP address or range, even if the trusted DNS server doesn't resolve them.

**Example:** Example 1: Displays the configuration for a given IP address or range exception

`C:\> netsh ztdns show exception name=app_exception`

Example 2: Displays the configuration for all IP address or range exceptions

`C:\> netsh ztdns show exception`

**Parameters:**

- **name** - The name of the IP address or range exception group.

## netsh ztdns show server

Displays all trusted DNS servers configured for ZTDNS.

**Syntax:**

```syntax
netsh ztdns show server [[address=]<address>]
```

**Description:** Displays all trusted DNS servers configured for ZTDNS along with their configuration information, such as the encrypted DNS protocol being used, port number, DoH template or hostname, and priority.

**Example:** Example 1: Displays configuration for a given trusted DNS server

`C:\> netsh ztdns show server address=192.0.2.1`

Example 2: Displays configuration for all trusted DNS servers

`C:\> netsh ztdns show server`

**Parameters:**

- **address** – Optional, IP address of a specific trusted DNS server to see its configuration.

## netsh ztdns show settings

Displays all ZTDNS configuration in JSON format.

**Syntax:**

```syntax
netsh ztdns show settings
```

**Description:** Displays all configuration for ZTDNS, including ZTDNS service state, client certificates, trusted CAs, IP address or range exceptions, and trusted DNS servers in JSON format.

**Example:**

`C:\> netsh ztdns show settings`

**Parameters:** N/A

## netsh ztdns show state

Displays the state of the ZTDNS service.

**Syntax:**

```syntax
netsh ztdns show state
```

**Description:** Displays the state of the ZTDNS service on the device.

**Example:**

`C:\> netsh ztdns show state`

**Parameters:** N/A

## netsh ztdns show trustedca

Displays the trusted certificate authority configured for ZTDNS.

**Syntax:**

```syntax
netsh ztdns show trustedca
```

**Description:** Displays SHA1 and SHA256 certificate hashes for trusted certificate authorities configured for ZTDNS.

**Example:**

`C:\> netsh ztdns show trustedca`

**Parameters:** N/A

## netsh ztdns help

Provides help documentation for ZTDNS commands.

**Syntax:**

```syntax
netsh ztdns <command> help
netsh ztdns <command> ?
```

**Description:** To get information on syntax, parameters, or examples for a specific netsh ZTDNS command, type the command in Command Prompt followed by `help` or `?`.

**Example:** Example 1: Help on netsh ztdns set state command

`C:\> netsh ztdns set state help`

Example 2: Help on various netsh ztdns show commands

`C:\> netsh ztdns show ?`

**Parameters:** N/A
