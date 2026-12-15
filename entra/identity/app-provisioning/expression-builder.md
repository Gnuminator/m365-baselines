---
source: https://learn.microsoft.com/entra/identity/app-provisioning/expression-builder
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gvwd/AZKRqu52pZniA7SZNgX0kY="
last_modified: Sat, 05 Dec 2026 09:52:31 GMT
learn_updated_at: 2026-08-06T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/expression-builder
sha256: 6a6d5e3445b15979ef39bb8aeb5d70a2384323406feff38226dc41a2affc7cf5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand how expression builder works with Application Provisioning in Microsoft Entra ID - Microsoft Entra ID

You can use [expressions](functions-for-customizing-application-data) to [map attributes](customize-application-attributes). Previously, you had to create these expressions manually and enter them into the expression box. Expression builder is a tool you can use to help you create expressions.

[![The default expression builder page before selecting a function.](media/expression-builder/expression-builder.png)](media/expression-builder/expression-builder.png#lightbox)

For reference on building expressions, see [Reference for writing expressions for attribute mappings](functions-for-customizing-application-data).

## Finding the expression builder

In application provisioning, you use expressions for attribute mappings. You access Expression Builder on the attribute mapping page by selecting the **Expression builder** from the left navigation menu.

## Using expression builder

To use expression builder, select a function and attribute and then enter a suffix if needed. Then select **Add expression** to add the expression to the code box. To learn more about the functions available and how to use them, see [Reference for writing expressions for attribute mappings](functions-for-customizing-application-data).

Test the expression by providing values and selecting **Test expression**. For example, from the dropdown list, select the **mail** attribute. Fill in the value with the email domain that starts with the @ sign; for example, `@fabrikam.com`. Then select **Test expression** and the output of the expression test appears in the **View expression output** box.

When you're satisfied with the expression, move it to an attribute mapping. Copy and paste it into the expression box for the attribute mapping you're working on.

## Known limitations

- Extension attributes aren't available for selection in the expression builder. However, extension attributes can be used in the attribute mapping expression.
- The maximum supported length for a single attribute mapping expression is **10,000 characters**.
