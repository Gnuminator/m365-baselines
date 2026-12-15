---
source: https://learn.microsoft.com/windows/security/security-foundations/onefuzz
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "oyBuxAp3EBy0xrl5qEp0P2bsdUQ="
last_modified: Fri, 04 Dec 2026 22:59:19 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/security-foundations/onefuzz
sha256: 204f504005bbf67c0e1ac08578db6d6b4704a50470d3bee0d59a01906de3922b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# OneFuzz service

## OneFuzz service at a glance

OneFuzz is a Fuzzing-as-a-Service (FaaS) platform developed by Microsoft to automate and scale fuzz testing—a technique that feeds invalid, unexpected, or random data to software to uncover security vulnerabilities, crashes, and logic flaws. It was introduced as part of Microsoft’s security engineering strategy to make fuzzing:

- Accessible: Developers can onboard fuzz targets themselves without relying on specialized security teams.
- Scalable: Supports fuzzing jobs across Windows and Linux, leveraging Azure for performance.
- Integrated: Designed to fit into existing CI/CD pipelines, enabling continuous fuzzing whenever code changes occur.

### Learn more

- [Microsoft's introduction to the OneFuzz framework](https://www.microsoft.com/security/blog/2020/09/15/microsoft-onefuzz-framework-open-source-developer-tool-fix-bugs/)
- [Security Development Lifecycle](security-development-lifecycle)
