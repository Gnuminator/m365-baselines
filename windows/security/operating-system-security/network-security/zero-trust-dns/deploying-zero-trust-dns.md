---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/zero-trust-dns/deploying-zero-trust-dns
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "5fVBX+cZfCYOvcFRqpL6n7vH1Y4="
last_modified: Fri, 04 Dec 2026 17:52:01 GMT
learn_updated_at: 2026-10-08T11:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/zero-trust-dns/deploying-zero-trust-dns
sha256: ea3b4dd0bebe0befd71b67b1fbf62c0ea5cd701ab5e76602a9ed172c0f61e091
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploying Zero Trust DNS

This article provides comprehensive guidance for deploying Zero Trust DNS (ZTDNS) in Windows 11 Enterprise environments, including mandatory steps, configuration options, and deployment considerations.

## Prerequisites

Before deploying ZTDNS, ensure your environment meets the following requirements:

### System requirements

- **Windows 11 Build**: Device must run the latest build of Windows 11 Enterprise or Windows 11 Education.
- **Administrator privileges**: All ZTDNS configuration commands require administrator-level access.
- **Reachable encrypted DNS server**: Encrypted DNS server must be reachable from the device.

### Protective DNS server requirements

For DNS servers to be compatible with ZTDNS, they must meet these requirements:

- **Encrypted DNS support**: Must support either DNS over HTTPS (DoH) or DNS over TLS (DoT) protocols.
- **Policy enforcement**: Should only resolve allowed domain names based on organizational policies.
- **Client authentication using mTLS (Optional)**: Should support mutual TLS (mTLS) for per-client resolution policies using client certificates.

### Manual exceptions

Certain applications and services that don't use DNS to discover endpoints require manual allow exceptions for necessary IP address ranges to continue functioning after ZTDNS is enabled. Microsoft 365 applications like Exchange, SharePoint, Teams, and Office require manual exceptions for IP address ranges listed [here](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide&amp;preserve-view=true).

## Deployment modes

ZTDNS supports two operational modes:

- **Audit mode**: Logs all expected ZTDNS behavior without actually blocking outbound traffic. This mode helps administrators understand traffic patterns before full enforcement. **Strongly recommended** for initial testing and validation, it provides visibility into potential blocking scenarios without disrupting network connectivity.
- **Enforcement mode**: Actively blocks untrusted traffic while maintaining comprehensive logging. Only enable enforcement mode after thoroughly testing audit mode and confirming all required exceptions are configured.

## Deploying ZTDNS using netsh

Follow these steps to deploy ZTDNS:

### Step 1: Configure application DNS settings

Ensure all applications use the Windows DNS client instead of custom DNS implementations:

- **Microsoft Edge**: Configure the [BuiltInDnsClientEnabled](/en-us/deployedge/microsoft-edge-policies#use-built-in-dns-client) policy to disable custom DNS client
- **Google Chrome**: Configure the [BuiltInDnsClientEnabled](https://chromeenterprise.google/policies/#BuiltInDnsClientEnabled) policy to disable custom DNS client
- **Other applications**: Review and configure similar settings for other browsers and applications using their custom DNS clients

### Step 2: Add manual allow exceptions

Before enabling ZTDNS, configure exceptions for applications that require direct IP connections:

#### Microsoft 365 services

Add exceptions for [Microsoft 365 services](/en-us/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide&amp;preserve-view=true) that require manual allow exceptions to maintain connectivity.

`netsh ztdns add exception name=M365Services description="Microsoft 365 IP ranges" subnets=192.0.2.128/25,198.51.100.0/24,3fff::/48,3fff:123::/38`

#### Teleconferencing applications

Teleconferencing applications like Teams use WebRTC, which negotiates IP addresses for peers within a TLS tunnel and has no DNS visibility. These IP subnets are also publicly documented and need manual allow exceptions for the application to work with ZTDNS.

`netsh ztdns add exception name=TeamsWebRTC description="Teams WebRTC IP ranges" subnets=3fff::/48,3fff:123::/38`

#### Custom application exceptions

Custom applications and services essential for employee productivity that don't discover endpoints through DNS or use hardcoded IP addresses require manual allow exceptions to function properly after ZTDNS is enabled.

`netsh ztdns add exception name=AppName description="Description of AppName" subnets=192.0.2.128/25,198.51.100.0/24,3fff::/48,3fff:123::/38`

### Optional Step: Client authentication with mTLS

If your trusted DNS server supports client authentication by using mutual TLS (mTLS):

#### Configure trusted certificate authorities

Set trusted CA certificate hashes for validating the DNS server's certificate:

`netsh ztdns set trustedca certhashes=00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff,11112233445566778899aabbccddeeff00112233445566778899aabbccddeeff`

#### Configure client certificates

Set client certificate hashes and Extended Key Usage (EKU) OIDs:

`netsh ztdns set clientcert certhashes=00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff,00112233445566778899aabbccddeeff00112233 ekus=1.3.6.1.4.1.311.64.256,1.3.6.1.4.1.311.64.255`

### Step 3: Configure trusted DNS server

Add one or more Protective DNS servers that support DoH or DoT:

#### DNS over HTTPS (DoH) server

`netsh ztdns add server type=doh address=203.0.113.0 template=https://doh.resolver.example/dns-query priority=0`

#### DNS over TLS (DoT) server

`netsh ztdns add server type=dot address=2001:db8::1 hostname=dot.resolver.example priority=1`

### Step 4: Enable ZTDNS in audit mode

**Important**: Always start with audit mode to validate configuration before enabling enforcement:

`netsh ztdns set state enable=yes audit=yes`

This command enables ZTDNS logging without blocking traffic, allowing you to:

- Identify applications that might need exceptions
- Validate DNS server configuration
- Monitor traffic patterns before enforcement

### Step 5: Monitor and validate

After enabling audit mode:

1. Monitor ZTDNS logs for blocked traffic patterns
2. Add exceptions as needed
3. Verify all critical applications function correctly
4. Review and adjust name resolution policies on trusted DNS server

### Step 6: Enable enforcement mode

After thorough testing in audit mode, enable enforcement:

`netsh ztdns set state enable=yes audit=no`

### Step 7: Reboot (Recommended)

Although a reboot isn't necessary for enabling ZTDNS functionality, we recommend rebooting the device after enabling ZTDNS to ensure that applications don't continue using cached IP addresses that ZTDNS isn't aware of or to terminate existing connections that weren't approved by policy.

## Deploying ZTDNS using JSON

To streamline management of ZTDNS configuration, consider deploying ZTDNS by using a JSON file with all the necessary configurations.

### Display current settings in JSON format

`netsh ztdns show settings`

### Save configuration to JSON file (run through PowerShell)

`netsh ztdns show settings | Out-File ztdns_config.json`

### Configure using JSON file

`netsh ztdns set settings json=ztdns_config.json`

### Change state of ZTDNS service using JSON

`netsh ztdns set state json=state_config.json`

### Sample JSON configuration

The following example shows a complete sample JSON configuration file:

```json
{
  "config": {
    "flags": 511,
    "enableZtdns": "whenready",
    "auditMode": false,
    "blockLocalIps": false,
    "allowHostsFile": false,
    "enableForwarder": false,
    "maxRecordAge": 86400,
    "allowICSDHCPserver": false,
    "serviceNameRefreshTimeout": 1800
  },
  "rules": {
    "app_name": {
      "description": "Exception for app_name",
      "flags": 0,
      "subnets": ["192.0.2.1", "2001:db8::/64"]
    },
    "app_name2": {
      "description": "Exception for app_name2",
      "flags": 0,
      "subnets": ["192.0.2.1", "2001:db8::/64"]
    }
  },
  "clientCerts": {
    "flags": 0,
    "hashes": ["00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff", "00112233445566778899aabbccddeeff00112233"],
    "ekus": ["1.3.6.1.4.1.311.64.256", "1.3.6.1.4.1.311.64.255"]
  },
  "trustedCas": {
    "flags": 0,
    "hashes": ["00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff", "11112233445566778899aabbccddeeff00112233445566778899aabbccddeeff"]
  },
  "servers": {
    "1.1.1.1": {
      "flags": 0,
      "priority": 0,
      "dot": {
        "hostname": null,
        "port": 853
      }
    },
    "8.8.8.8": {
      "flags": 0,
      "priority": 0,
      "doh": {
        "template": "https://test.com/dns-query",
        "port": 443
      }
    }
  },
  "message": "The operation completed successfully.",
  "status": 0
}
```

### JSON configuration parameters

- **enableZtdns**: Set to `yes`, `no`, or `whenready` (enables when prerequisites are met)
- **auditMode**: Boolean value for audit mode (true = audit, false = enforcement)
- **blockLocalIps**: Controls traffic to local machine addresses
- **allowHostsFile**: Allows traffic to entries in the Windows hosts file
- **enableForwarder**: Enables localhost to receive DNS queries made by application DNS clients and forward them to the trusted DNS server through ZTDNS
- **maxRecordAge**: Maximum time (in seconds) an IP address stays in the allowed list after DNS resolution
- **serviceNameRefreshTimeout**: Time between service name retrieval refreshes

### Reboot (Recommended)

Although a reboot isn't necessary for enabling ZTDNS functionality, we recommend rebooting the device after enabling ZTDNS to ensure that applications don't continue using cached IP addresses that ZTDNS isn't aware of or to terminate existing connections that weren't approved by policy.

## Disabling ZTDNS

If you experience unexpected connectivity issues while deploying ZTDNS:

`netsh ztdns set state enable=no audit=no`

This command immediately disables ZTDNS enforcement and restores normal network connectivity.
