---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-expression-builder
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "7vUw7HHuiAcvtrEwjz1mO2aVsNM="
last_modified: Tue, 08 Dec 2026 14:56:15 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-expression-builder
sha256: f1d669b875b507d4f2fb352a78debba61a1f12962f127a5a3a1c432f36df8387
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the expression builder with Microsoft Entra Cloud Sync - Microsoft Entra ID

The expression builder is a new function in Azure located under cloud sync. It helps you build complex expressions. You can use it to test these expressions before you apply them to your cloud sync environment.

## Use the expression builder

To access the expression builder:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.

    [![Screenshot that shows the Microsoft Entra Connect Cloud Sync home page.](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png)](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png#lightbox)

1. Under **Configuration**, select your configuration.
2. Under **Manage attributes**, select **Click to edit mappings**.
3. On the **Edit attribute mappings** pane, select **Add attribute mapping**.
4. Under **Mapping type**, select **Expression**.
5. Select \*\*Try the expression builder \*\*.

    ![Screenshot that shows using expression builder.](media/how-to-expression-builder/expression-1.png)

## Build an expression

In this section, you use the dropdown list to select from supported functions. Then you fill in more boxes, depending on the function selected. After you select **Apply expression**, the syntax appears in the **Expression input** box.

For example, by selecting **Replace** from the dropdown list, more boxes are provided. The syntax for the function is displayed in the light blue box. The boxes that are displayed correspond to the syntax of the function you selected. Replace works differently depending on the parameters provided.

For this example, when **oldValue** and **replacementValue** are provided, all occurrences of **oldValue** are replaced in the source with **replacementValue**.

For more information, see [Replace](reference-expressions#replace).

The first thing you need to do is select the attribute that's the source for the replace function. In this example, the **mail** attribute is selected.

Next, find the box for **oldValue** and enter **@fabrikam.com**. Finally, in the box for **replacementValue**, fill in the value **@contoso.com**.

The expression basically says, replace the mail attribute on user objects that have a value of @fabrikam.com with the @contoso.com value. When you select **Add expression**, you can see the syntax in the **Expression input** box.

Note

Be sure to place the values in the boxes that would correspond with **oldValue** and **replacementValue** based on the syntax that occurs when you've selected **Replace**.

For more information on supported expressions, see [Writing expressions for attribute mappings in Microsoft Entra ID](reference-expressions).

### Information on expression builder input boxes

Depending on which function you selected, the boxes provided by the expression builder accepts multiple values. For example, the JOIN function accepts strings or the value that's associated with a given attribute. For example, we can use the value contained in the attribute value of **[givenName]** and join it with a string value of **@contoso.com** to create an email address.

![Screenshot that shows input box values.](media/how-to-expression-builder/expression-8.png)

For more information on acceptable values and how to write expressions, see [Writing expressions for attribute mappings in Microsoft Entra ID](reference-expressions).

## Test an expression

In this section, you can test your expressions. From the dropdown list, select the **mail** attribute. Fill in the value with **@fabrikam.com**, and select **Test expression**.

The value **@contoso.com** appears in the **View expression output** box.

![Screenshot that shows testing your expression.](media/how-to-expression-builder/expression-4.png)

## Deploy the expression

After you're satisfied with the expression, select **Apply expression**.

![Screenshot that shows adding your expression.](media/how-to-expression-builder/expression-5.png)

This action adds the expression to the agent configuration.

![Screenshot that shows agent configuration.](media/how-to-expression-builder/expression-6.png)

## Set a NULL value on an expression

To set an attribute's value to NULL, use an expression with the value of `""`. This expression flows the NULL value to the target attribute.

![Screenshot that shows a NULL value.](media/how-to-expression-builder/expression-7.png)
