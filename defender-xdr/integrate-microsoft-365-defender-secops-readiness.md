---
source: https://learn.microsoft.com/defender-xdr/integrate-microsoft-365-defender-secops-readiness
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7k7rm4ypHa6A8pPpQa9l55v+ims="
last_modified: Sat, 05 Dec 2026 09:23:52 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/integrate-microsoft-365-defender-secops-readiness
sha256: 306e78b9c07d8733ec8daa60af0ae2c159cf2f727aebe2025aadc78ab6bb9ed5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 2. Perform a SOC integration readiness assessment using the Zero Trust Framework - Microsoft Defender XDR

**Applies to:**

- Microsoft Defender XDR

To prepare for Microsoft Defender XDR adoption, organizations should assess readiness using a [Zero Trust approach](/en-us/security/zero-trust/). Adoption can help you determine the requirements needed for deploying Microsoft Defender XDR using modern industry-leading practices, while evaluating Microsoft Defender XDR's capabilities against your environment.

The Zero Trust approach is based on a strong foundation of protections and includes key areas such as identity, endpoints (devices), data, apps, infrastructure, and networking. The Readiness Assessment team determines the areas where a foundational requirement for enabling Microsoft Defender XDR hasn't yet been met and what needs remediation.

The following list provides some examples of things that must be remediated in order for the SOC to fully optimize processes in the SOC:

- **Identity:** Legacy on-premises Active Directory Domain Services (AD DS) domains, no MFA plan, no inventory of privileged accounts, and others.
- **Endpoints (devices):** Large number of legacy operating systems, limited device inventory, and others.
- **Data and apps:** Lack of data governance standards, or no inventory of custom apps that won't integrate.
- **Infrastructure:** Large number of unsanctioned SaaS licenses, no container security, and others.
- **Networking:** Performance issues due to low bandwidth, flat network, wireless security issues, and others.

Use the guidance in [turning on Microsoft Defender XDR](m365d-enable) to capture the baseline set of configuration requirements. Capturing the baseline configuration requirements helps determine remediation activities the SOC teams have to carry out to effectively develop use cases.

For next steps, see [Plan for Microsoft Defender XDR integration with your SOC catalog of services](integrate-microsoft-365-defender-secops-services) and [Use Microsoft Defender XDR incident response in your SOC](integrate-microsoft-365-defender-secops-use-cases).
