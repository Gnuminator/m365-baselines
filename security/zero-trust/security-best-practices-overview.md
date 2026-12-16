---
source: https://learn.microsoft.com/security/zero-trust/security-best-practices-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "/ADWIGWrSEeU9MlZxAxQFR1YRfE="
last_modified: Fri, 04 Dec 2026 08:56:26 GMT
learn_updated_at: 2026-11-15T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/security-best-practices-overview
sha256: d0f5a59eb2cc32aa8ef27a597cc70695776177c65cd08e3a4bff5301cd094a94
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft security best practices

**Security best practices apply at many levels.** They help organizations make informed decisions about managing security risk and improving resilience. Best practices can address people, processes, and technology across strategy, governance, architecture, implementation, and operations.

**Microsoft security guidance includes many forms of best practices.** These range from strategic principles and organizational practices to security standards and frameworks, secure configuration baselines and benchmarks, architecture, assessments, technology guidance, and implementation practices. These forms of guidance provide different perspectives and levels of detail and are designed to work together rather than as a single checklist or prescribed approach.

**Standards and frameworks provide established security practices.** They organize security objectives, practices, controls, or requirements into structures that organizations can use to guide security programs, assess progress, and communicate alignment. Microsoft guidance helps organizations connect these frameworks to practical security work and technology implementation.

**Best practices must be adapted to organizational context.** Business priorities, risk, regulatory and policy requirements, threat environment, technology estate, existing capabilities, resources, and organizational structure can affect which practices are most important and how they should be implemented.

Use the following resources based on what you are trying to accomplish.

## Establish a security foundation with Zero Trust

Use [Zero Trust](zero-trust-overview) as a security foundation for designing, implementing, and operating security controls across your organization.

Zero Trust applies three principles across business, security, and technology decisions: verify explicitly, use least privilege access, and assume breach.

## Organize and improve your security program with SAF

Use the [Microsoft Security Adoption Framework (SAF)](security-adoption-model) to connect business priorities and risk to coordinated security work and technology implementation.

SAF helps business, technology, and security roles collaborate across business scenarios, security disciplines, technologies, and technical solutions.

## Use established security baselines and benchmarks

**Security baselines provide tested starting points.** They help organizations apply established security recommendations consistently rather than developing every security configuration from the beginning.

Microsoft provides security baselines and benchmarks for different technologies and environments, including:

- **Microsoft Cloud Security Benchmark (MCSB):** Provides security recommendations for improving the security of cloud workloads, data, and services. See [Overview of the Microsoft cloud security benchmark](/en-us/security/benchmark/azure/overview).
- **Windows and Windows Server security baselines:** Provide Microsoft-recommended configuration settings for securing Windows devices and servers. See [Windows security baselines](/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines) and [configure security baselines for Windows Server 2025](/en-us/windows-server/security/osconfig/osconfig-how-to-configure-security-baselines).
- **Microsoft 365 Apps for enterprise security baseline:** Provides recommended configuration settings for Microsoft 365 Apps and guidance for balancing security with productivity requirements. See [Security baseline for Microsoft 365 Apps for enterprise](/en-us/microsoft-365-apps/security/security-baseline).
- **Microsoft Edge security baseline:** Provides recommended security configuration settings for Microsoft Edge. See [Microsoft Edge security baseline settings reference for Microsoft Intune](/en-us/intune/device-security/security-baselines/ref-v2-edge-settings).
- **Microsoft Intune security baselines:** Provide deployable groups of recommended security settings for Windows devices and supported security technologies managed with Intune. See [Use security baselines to help secure Windows devices you manage with Microsoft Intune](/en-us/intune/device-security/security-baselines/overview).

**A security baseline is a starting point, not a universal configuration.** Evaluate and adapt baselines based on organizational risk, regulatory and policy requirements, technology dependencies, operational needs, and productivity requirements.

## Assess your Zero Trust implementation

Use the [Zero Trust assessment](assessment/overview) to evaluate your current implementation, identify security gaps, and prioritize improvements across Zero Trust technology controls.

Assessment results can provide a practical starting point for prioritizing improvements and measuring progress over time.

## Secure specific technologies

Use [technology security guidance](deploy/overview) when you need to secure a particular part of your technology environment.

The guidance applies Zero Trust principles across identities, endpoints, applications, data, infrastructure, networks, and AI and connects to more detailed implementation guidance.

## Apply security standards and frameworks

Use [Security standards and frameworks](security-standards-and-frameworks) when your organization uses an established security standard or framework to structure security objectives, practices, controls, or requirements.

Standards and frameworks capture and organize security practices from different authorities, communities, and areas of expertise. Organizations can use them to structure security programs, establish common expectations, assess progress, and communicate alignment.

Microsoft mappings connect framework objectives to SAF guidance, security capabilities, technology implementation, and relevant Microsoft product guidance. Organizations can use these mappings to help align security work with framework objectives and requirements without treating framework alignment or compliance as the complete measure of security success.

## Learn from Microsoft's security engineering practices

Use the [Microsoft Secure Future Initiative (SFI)](sfi/secure-future-initiative-overview) to learn from security engineering practices, patterns, and lessons from Microsoft's efforts to strengthen the security of its products and services.

SFI complements SAF and other Microsoft security guidance with engineering practices and lessons that organizations can consider as they improve their own security programs.
