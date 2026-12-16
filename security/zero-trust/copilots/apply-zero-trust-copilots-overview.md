---
source: https://learn.microsoft.com/security/zero-trust/copilots/apply-zero-trust-copilots-overview
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bvVpQNlnfbuJlCDxejRZOvrZShc="
last_modified: Fri, 04 Dec 2026 08:56:12 GMT
learn_updated_at: 2026-09-11T07:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/zero-trust/copilots/apply-zero-trust-copilots-overview
sha256: 7c99511ebf02a5b609510b3404f3d4f84b76d05792fd0b095819be4ed42a15cc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview - Use Zero Trust security to prepare for AI companions, including Microsoft Copilots

Security, especially data protection, is a top concern when introducing AI tools into an organization. Security recommendations for AI are anchored in Zero Trust. As a leader in security, Microsoft provides a practical roadmap and clear guidance for Zero Trust. By implementing recommended protections as you introduce AI tools and companions, you're building a foundation of Zero Trust security.

This series of articles helps you apply the [principles of Zero Trust](../zero-trust-overview) to Microsoft’s Copilots and similar AI companions. Zero Trust is a security strategy. It isn't a product or a service, but an approach in designing and implementing the following set of security principles:

- Verify explicitly
- Use least privileged access
- Assume breach

Implementing the Zero Trust "never trust, always verify" mindset requires changes to cloud infrastructure, deployment strategy, and implementation.

## Layer in protections for AI companions

Microsoft helps you prepare for AI tools and companions and build a Zero Trust foundation at the same time. Take a staged approach starting with protections for web-grounded prompts and maturing to protections for Microsoft 365 graph-grounded prompts. Protections for prompts grounded with data provided by your security tools (Security Copilot) focus on tuning up least privilege practices and honing threat protection.

[![Mapping of Copilots to web-grounded prompts, Microsoft 365-grounded prompts, and prompts grounded with security tools.](../media/copilot/microsoft-copilot-grounding.svg)](../media/copilot/microsoft-copilot-grounding.svg#lightbox)

In the illustration:

- Web-grounded prompts are issued by Copilot Chat. Microsoft Copilot includes the features of Copilot Chat (for example, when the work/web toggle is set to web).
- Microsoft 365 graph-grounded prompts are issued by Microsoft Copilot (for example, when the work/web toggle is set to work).
- Prompts grounded with your security tools are issued by Microsoft Security Copilot.

## Get started with Zero Trust by preparing your environment for AI companions

You can build a Zero Trust foundation by preparing your environment for AI companions.

[![Mapping of Zero Trust work to preparing for AI companions.](../media/copilot/use-zero-trust-to-prepare-for-ai.svg)](../media/copilot/use-zero-trust-to-prepare-for-ai.svg#lightbox)

The following table summarizes the illustration and links to articles for implementing the recommended protections.

| Prepare for | Protections | See these Zero Trust articles |
| --- | --- | --- |
| Web-grounded prompts | User accounts, devices, and some app data. | [Copilot Chat](zero-trust-microsoft-copilot) |
| Microsoft 365 graph-grounded prompts | Includes the previous protections plus more robust protection for app data and cloud apps. It also includes adding in threat protection. | [Microsoft Copilot](zero-trust-microsoft-365-copilot) |
| Prompts grounded with security tools | Focuses on tuning up least privilege access, a key principle of Zero Trust. | [Microsoft Security Copilot](zero-trust-microsoft-copilot-for-security) |

For more information on implementing Zero Trust, see the [Zero Trust Guidance Center](/en-us/security/zero-trust/).

## References

- [Microsoft Copilot Chat](/en-us/copilot/)
- [Microsoft Copilot](/en-us/microsoft-365-copilot/)
- [Data, Privacy, and Security for Microsoft Copilot](/en-us/microsoft-365-copilot/microsoft-365-copilot-privacy)
