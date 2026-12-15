---
source: https://learn.microsoft.com/windows/security/identity-protection/lsa-protection
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TKmucISodI28si2K/BBwrpHN3Pw="
last_modified: Fri, 04 Dec 2026 09:31:05 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/identity-protection/lsa-protection
sha256: fb5d55ec02d500a6fcf6d4508bfa6ea8dd63fd13dffb2e4cbf727d34b15fb191
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Local Security Authority (LSA) protection

## Local Security Authority (LSA) protection at a glance

Windows has several critical processes to verify a user's identity. Verification processes include Local Security Authority (LSA), which is responsible for authenticating users, and verifying Windows sign-ins. LSA handles tokens and credentials that are used for single sign-on to a Microsoft account and Entra ID account.

By loading only trusted, signed code, LSA provides significant protection against credential theft.

LSA protection is enabled by default on all devices to help safeguard credentials. For new installations, it activates immediately. For upgrades, it becomes active after a five-day evaluation period followed by a system reboot.

To ensure a smooth transition and stronger security across the organization, enterprise policy settings for LSA protection override the default upgrade behavior.

### Learn more

- [Credential Guard](credential-guard/)
- [Configuring additional LSA protection](/en-us/windows-server/security/credentials-protection-and-management/configuring-additional-lsa-protection)
- [Core isolation in the Windows Security App](https://support.microsoft.com/windows/afa11526-de57-b1c5-599f-3a4c6a61c5e2#bkmk_coreisolation)
