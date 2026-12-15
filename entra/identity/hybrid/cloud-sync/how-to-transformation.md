---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-transformation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "g0N47LCP3H4eqiej18pqL+egCEE="
last_modified: Sat, 05 Dec 2026 09:53:58 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-transformation
sha256: 870250d1fd4bd661794f6fc98fe407b4978202bf2e29c69385d8bc59ab07cb62
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Cloud Sync transformations - Microsoft Entra ID

With a transformation, you can change the default behavior of how an attribute is synchronized with Microsoft Entra ID by using cloud sync.

To do this task, you need to edit the schema and then resubmit it via a web request.

For more information on cloud sync attributes, see [Understanding the Microsoft Entra schema](concept-attributes).

## Retrieve the schema

To retrieve the schema, follow the steps in [View the synchronization schema](concept-attributes#view-the-synchronization-schema).

## Custom attribute mapping

To add a custom attribute mapping, follow these steps.

1. Copy the schema into a text or code editor such as [Visual Studio Code](https://code.visualstudio.com/).
2. Locate the object that you want to update in the schema.

    ![Screenshot of object in the schema.](media/how-to-transformation/transform-1.png)
3. Locate the code for `ExtensionAttribute3` under the user object.

    ```
                            {
                                "defaultValue": null,
                                "exportMissingReferences": false,
                                "flowBehavior": "FlowWhenChanged",
                                "flowType": "Always",
                                "matchingPriority": 0,
                                "targetAttributeName": "ExtensionAttribute3",
                                "source": {
                                    "expression": "Trim([extensionAttribute3])",
                                    "name": "Trim",
                                    "type": "Function",
                                    "parameters": [
                                        {
                                            "key": "source",
                                            "value": {
                                                "expression": "[extensionAttribute3]",
                                                "name": "extensionAttribute3",
                                                "type": "Attribute",
                                                "parameters": []
                                            }
                                        }
                                    ]
                                }
                            },
    ```
4. Edit the code so that the company attribute is mapped to `ExtensionAttribute3`.

    ```
                                     {
                                         "defaultValue": null,
                                         "exportMissingReferences": false,
                                         "flowBehavior": "FlowWhenChanged",
                                         "flowType": "Always",
                                         "matchingPriority": 0,
                                         "targetAttributeName": "ExtensionAttribute3",
                                         "source": {
                                             "expression": "Trim([company])",
                                             "name": "Trim",
                                             "type": "Function",
                                             "parameters": [
                                                 {
                                                     "key": "source",
                                                     "value": {
                                                         "expression": "[company]",
                                                         "name": "company",
                                                         "type": "Attribute",
                                                         "parameters": []
                                                     }
                                                 }
                                             ]
                                         }
                                     },
    ```
5. Copy the schema back into Graph Explorer, change the **Request Type** to **PUT**, and select **Run Query**.

    ![Run Query](media/how-to-transformation/transform-2.png)
6. Now, in the portal, go to the cloud sync configuration and select **Restart provisioning**.
7. After a little while, verify the attributes are being populated by running the following query in Graph Explorer: `https://graph.microsoft.com/beta/users/{Azure AD user UPN}`.
8. You should now see the value.

    ![The value appears](media/how-to-transformation/transform-4.png)

## Custom attribute mapping with function

For more advanced mapping, you can use functions that allow you to manipulate the data and create values for attributes to suit your organization's needs.

To do this task, follow the previous steps and then edit the function that's used to construct the final value.

For information on the syntax and examples of expressions, see [Writing expressions for attribute mappings in Microsoft Entra ID](reference-expressions).
