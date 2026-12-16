---
source: https://learn.microsoft.com/defender-cloud-apps/ems-cloud-app-security-govt-service-byok-troubleshoot
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y1NmpV2rEMdvCi9G8jwwzcdy5GU="
last_modified: Mon, 14 Dec 2026 11:16:19 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/ems-cloud-app-security-govt-service-byok-troubleshoot
sha256: 72829c552ef97ba4fd9476392fd330833b91424b23e7c85180971d98a89538ec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting data encryption with your own key - Microsoft Defender for Cloud Apps

This article provides a list of problems that can prevent Defender for Cloud Apps from accessing your Azure Key Vault key used to encrypt collected data at rest.

Important

If there's a problem accessing your Azure Key Vault key, Defender for Cloud Apps will fail to encrypt your data, and your tenant will be locked down within an hour. When your tenant is locked down, all access to it will be blocked until the cause has been resolved. Once your key is accessible again, full access to your tenant will be restored

## Troubleshooting

The following table lists the possible scenarios that can cause data encryption to fail and the actions you can take to resolve them:

| Scenario | Actions |
| --- | --- |
| **Missing Key Vault or key permissions** | In the selected Key Vault, under access policy, make sure that the following key permissions are selected: Under **Key management operations** - List Under **Cryptographic operations** - Wrap key- Unwrap key For the selected key, make sure you're using an RSA encryption and that the following operations are permitted: - Wrap key- Unwrap key |
| **Azure Key Vault firewall blocking access to key** | In the selected Key Vault, make sure that the firewall is configured with the following IP addresses: - 13.66.200.132 - 23.100.71.251 - 40.78.82.214 - 51.105.4.145 - 52.166.166.111 |
| **Encryption key is not enabled** | In the selected key's settings, make sure that the key is enabled.![Screenshot showing key enable option.](media/cloud-app-security-byok/byok-kv-key-enabled.png) |
| **Encryption key is not active** | In the selected key's settings, make sure that the activation date and time is before the current date and time.![Screenshot showing key activation date.](media/cloud-app-security-byok/byok-kv-key-activation-date.png) |
| **Encryption key has expired** | In the selected key's settings, make sure that the expiration date and time hasn't passed.![Screenshot showing key expiration date.](media/cloud-app-security-byok/byok-kv-key-expiration-date.png) |
| **Encryption key not found or deleted** | Verify that the selected key exists in your Key Vault. If key was deleted, recover and enable it again. If the key was moved to another Key Vault, move it back to the selected Key Vault. |

If you run into any problems, we're here to help. To get assistance or support for your product issue, please [open a support ticket](/en-us/defender-xdr/contact-defender-support).
