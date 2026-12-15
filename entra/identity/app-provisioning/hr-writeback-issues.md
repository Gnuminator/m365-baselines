---
source: https://learn.microsoft.com/entra/identity/app-provisioning/hr-writeback-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Qv5nK7gUXolT/7yZUL4hm9ncyGI="
last_modified: Sat, 05 Dec 2026 09:52:32 GMT
learn_updated_at: 2026-02-05T23:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/hr-writeback-issues
sha256: ab2460df813aaadd74d1d33e2938cf2890906e7abd6908a3f58e848acb145dad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot writeback issues with HR provisioning - Microsoft Entra ID

## Null and empty values not processed as expected

**Applies to:**

- Workday Writeback
- SAP SuccessFactors Writeback

| Troubleshooting | Details |
| --- | --- |
| **Issue** | You successfully configured the Writeback app. You're getting null or empty value from Microsoft Entra ID. You expect the provisioning service to clear the corresponding email or phone number value in the HR app. But the operation fails. |
| **Cause** | The provisioning service doesn't have a default logic for null value processing. When the provisioning service gets an empty string from the source app, it tries to flow the value "as-is" to the target app. If Workday or SuccessFactors can't process empty values, then an error is returned. |
| **Resolution** | Update the attribute mapping to use expression mappings as recommended. |

**Recommended resolutions**

Let's say the attribute `telephoneNumber` mapped to SAP SuccessFactors attribute `businessPhoneNumber` may be null or empty in Microsoft Entra ID.

- Option 1: Define an expression to check for empty or null values using functions like [IIF,](functions-for-customizing-application-data#iif) [IsNullOrEmpty,](functions-for-customizing-application-data#isnullorempty) [Coalesce,](functions-for-customizing-application-data#coalesce) or [IsPresent](functions-for-customizing-application-data#ispresent) and pass a nonblank literal value (example: 000-000-0000 in this case).

    `IIF(IsNullOrEmpty([telephoneNumber]),"000-000-0000",[telephoneNumber])`
- Option 2: Use the function [IgnoreFlowIfNullOrEmpty](functions-for-customizing-application-data#ignoreflowifnullorempty) to drop empty or null attributes in the payload sent to SuccessFactors.

    `IgnoreFlowIfNullOrEmpty([telephoneNumber])`
