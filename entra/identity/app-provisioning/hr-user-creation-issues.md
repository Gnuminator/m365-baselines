---
source: https://learn.microsoft.com/entra/identity/app-provisioning/hr-user-creation-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "enFvxYegWB5XSI4fds1L/29eYGg="
last_modified: Sat, 05 Dec 2026 09:52:32 GMT
learn_updated_at: 2026-09-15T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/hr-user-creation-issues
sha256: 3ae30e2d3bc1e3c31b2cd9b1cb76f85f8e8d67fccff82891a5bbc8e3db9edfff
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot user creation issues with HR provisioning - Microsoft Entra ID

## Null and empty values during user creation

**Applies to:**

- Workday to on-premises Active Directory user provisioning
- Workday to Microsoft Entra user provisioning
- SAP SuccessFactors to on-premises Active Directory user provisioning
- SAP SuccessFactors to Microsoft Entra user provisioning

| Troubleshooting | Details |
| --- | --- |
| **Issue** | The HR app returns a null or empty value during user creation, and the resulting target value doesn't match the intended behavior. For provisioning to on-premises Active Directory, the create operation might fail with the error message: `InvalidAttributeSyntax-LdapErr: The syntax is invalid. The parameter is incorrect. Error in attribute conversion operation, data 0, v3839`. |
| **Cause** | Attribute value clearing is disabled by default. If null value flow isn't enabled for both the source attribute and target mapping, the provisioning service might ignore the source value or pass an empty string to the target. The on-premises Active Directory connector can't set an empty string and returns the LDAP error. |
| **Resolution** | Check the provisioning logs and identify the source and target attributes associated with the null or empty value. Then configure the mapping based on whether the target attribute should remain empty, receive a fallback value, or ignore the source value. |

**Recommended resolutions**

Let's say the Workday attribute `BusinessTitle`, which maps to the Active Directory attribute `jobTitle`, can be null or empty.

- To leave the optional target attribute empty during creation and clear it during future updates, [enable attribute value clearing](clear-attribute-values) for both the source attribute and target mapping. If you configure **Default value if null**, the provisioning service uses that value during creation only.
- To populate a required target attribute with a nonblank fallback value, use the [Switch](functions-for-customizing-application-data#switch) function. For example, `Switch([BusinessTitle],[BusinessTitle],"","N/A")`.
- To ignore the null or empty source value instead of clearing the target attribute, use the [IgnoreFlowIfNullOrEmpty](functions-for-customizing-application-data#ignoreflowifnullorempty) function. For example, `IgnoreFlowIfNullOrEmpty([BusinessTitle])`.
