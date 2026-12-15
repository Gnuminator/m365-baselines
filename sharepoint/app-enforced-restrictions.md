---
source: https://learn.microsoft.com/sharepoint/app-enforced-restrictions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y7K0E+PWTIuDJrarGuAXvnNuqu0="
last_modified: Fri, 04 Dec 2026 19:27:03 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/app-enforced-restrictions
sha256: 9455e00ffb20433a656f73bcc07410bc9e15288cdfd6db5167358f354956df3f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use app-enforced restrictions - SharePoint in Microsoft 365

These steps in the Microsoft Entra admin center tell Azure to use the SharePoint site-level access settings you specify.

1. On the [Conditional Access | Policies page](https://aad.portal.azure.com/#blade/Microsoft_AAD_IAM/ConditionalAccessBlade/Policies) of the Microsoft Entra admin center, select **New policy**.

    ![Conditional access policies in the Microsoft Entra admin center](sharepointonline/media/azure-ca-new-policy.png)
2. In the **Name** box, type a name for the policy.
3. Select **Users and groups**, and then select whether you want the policy to apply to all users or only select users or groups.
4. Select **Cloud apps or actions**, select **Select apps**, search for **SharePoint**, select **Office 365 SharePoint Online**, and then select **Select**.

    ![Selecting the SharePoint app](sharepointonline/media/azure-ca-policy-cloud-app.png)
5. Select **Conditions**, select **Client apps**, switch **Configure** to **Yes**, keep all the clients selected, and then select **Done**.
6. Select **Session**, select **Use app enforced restrictions**, and then select **Select**.

    ![Selecting to control access using app enforced restrictions](sharepointonline/media/azure-ca-policy-session.png)
7. Enable the policy and select **Create**.
