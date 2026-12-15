---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/resource-policy-known-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "cx8N7DogCmzqfFHIN9N0xVWG9Ak="
last_modified: Sat, 05 Dec 2026 09:51:32 GMT
learn_updated_at: 2026-11-12T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/resource-policy-known-issues
sha256: 813b97df4bb244c59b7405641929e8f67b2aec82bb02e7972d46bb6501917622
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra resource policy known issues (preview) - Microsoft Entra ID Governance

Use this article with [Test and troubleshoot a resource policy](resource-policy-test-troubleshoot) when policy management or request-time behavior differs from your expectations.

## Assignment changes aren't immediately reflected in requests

Assignment changes can take up to 10 minutes to affect incoming requests. Use `evaluateAssignedPolicies` to test saved settings without that delay, then wait for [assignment propagation](resource-policy-evaluation#assignment-propagation) before testing real requests again.

## Report an unexpected result

Collect the operation, approximate time, request correlation information, assignment reference, policy version, enforcement mode, and available evaluation error details. Remove secrets and unnecessary personal data before sharing diagnostic information.
