---
source: https://learn.microsoft.com/entra/architecture/multilateral-federation-introduction
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "aA0SMee8I1TY/RAUk1nj3CzOKt8="
last_modified: Sat, 05 Dec 2026 09:49:53 GMT
learn_updated_at: 2026-02-26T06:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/architecture/multilateral-federation-introduction
sha256: 59996e0a0cdd293218a471924ad2a0669761d1362ac6d516ce0ab5edadeef03e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# University multilateral federation solution design - Microsoft Entra

Research universities need to collaborate with one another. To accomplish collaboration, they require multilateral federation to enable authentication and access between universities globally.

## Challenges with multilateral federation solutions

Universities face many challenges. For example, a university might use one identity management system and a set of protocols. Other universities might use a different set of technologies, depending on their requirements. In general, universities can:

- Use different identity management systems.
- Use different protocols.
- Use customized solutions.
- Need support for a long history of legacy functionality.
- Need support for solutions that are built in different IT generations.

Many universities are also adopting the Microsoft 365 suite of productivity and collaboration tools. These tools rely on Microsoft Entra ID for identity management, which enables universities to configure:

- Single sign-on across multiple applications.
- Modern security controls, including passwordless authentication, multifactor authentication, and risk-based Conditional Access policies.
- Enhanced reporting and monitoring.

Because Microsoft Entra ID doesn't natively support multilateral federation, this content describes three solutions for federating authentication and access between universities with a typical research university architecture. These scenarios mention non-Microsoft products for illustrative purposes only and to represent the broader class of products. For example, this content uses Shibboleth as an example of a federation provider.
