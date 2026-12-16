---
source: https://learn.microsoft.com/defender-endpoint/linux-updates
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "1GflR7zdILm6uQ2ql0YAff/vw0w="
last_modified: Mon, 14 Dec 2026 11:22:08 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/linux-updates
sha256: ce2fd83d5d37b07c147b028b6321b6167942bc164b3bff754af5cfd2869d9418
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deploy updates for Microsoft Defender for Endpoint on Linux - Microsoft Defender for Endpoint

Microsoft regularly publishes software updates to improve performance, security, and to deliver new features.

Warning

Each version of Defender for Endpoint on Linux is set to expire automatically after 9 months. While expired versions continue to receive security intelligence updates, install the latest version to get all available fixes and enhancements. To check the expiration date, run the following command:

```bash
mdatp health --field product_expiration
```

Expired clients report a health issue and warning message when you run the following command:

```bash
mdatp health
```

Indicators of an expired client include the message, "**ATTENTION: No license found. Contact your administrator for help**." with the following attributes:

```bash
ATTENTION: No license found. Contact your administrator for help.
healthy                                     : false
health_issues                               : ["missing license"]
licensed                                    : false
```

Defender for Endpoint capabilities that are generally available are equivalent, regardless of which update channel is used for deployment (Beta (Insider), Preview (External), Current (Production)).

To update Defender for Endpoint on Linux manually, run one of the following commands:

## RHEL and variants (CentOS and Oracle Linux)

```bash
sudo yum update mdatp
```

## SLES and variants

```bash
sudo zypper update mdatp
```

## Ubuntu and Debian systems

```bash
sudo apt-get install --only-upgrade mdatp
```

Important

When Defender for Cloud is provisioning the Microsoft Defender for Endpoint agent to Linux servers, it keeps the client updated automatically.

To schedule an update of Microsoft Defender for Endpoint on Linux, see [Schedule an update for Microsoft Defender for Endpoint on Linux](linux-update-mde-linux).
