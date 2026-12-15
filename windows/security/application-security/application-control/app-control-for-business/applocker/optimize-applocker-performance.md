---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/optimize-applocker-performance
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Nl2J8Fe2IA1V3pBw88+HvF93sSQ="
last_modified: Fri, 04 Dec 2026 03:27:37 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/optimize-applocker-performance
sha256: 6d1294b1e67f77696c18ed39d656a335a8ff0b7e4a63b8637223bb52b6edb6fa
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Optimize AppLocker performance

This article for IT professionals describes how to optimize AppLocker policy enforcement.

## Optimization of Group Policy

You can implement AppLocker policies by organization unit (OU) using Group Policy. When adding policies to Group Policy Objects (GPO), including AppLocker policies, you should retest and optimize for performance if needed.

For more info, see the [Optimizing Group Policy Performance](/en-us/previous-versions/technet-magazine/cc137720%28v=msdn.10%29) article in TechNet Magazine.

### AppLocker rule limitations

The more rules per GPO, the longer AppLocker requires for evaluation. Although there's no set limitation on the number of AppLocker rules per GPO, the size of your GPOs can vary based on the types of rules you create. For example, a policy consisting mainly of file hash rules requires many more rules than ones that use signature-based rules where possible.

### Using the DLL rule collection

When the DLL rule collection is enabled, AppLocker must check each DLL that an application loads. The more DLLs, the longer AppLocker requires to complete the evaluation.
