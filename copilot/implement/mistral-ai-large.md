---
source: https://learn.microsoft.com/copilot/implement/mistral-ai-large
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "XMno00AnI7KAmrMXwAhqqScR4wk="
last_modified: Tue, 15 Dec 2026 05:05:51 GMT
learn_updated_at: 2026-12-15T03:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/mistral-ai-large
sha256: 199fae62771d257210455a1bb1436db47f9dc89bdff6c544341a62c9c580981c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use the Mistral AI Large model in Microsoft Online Services (Copilot Cowork)

Starting on December 14, 2026, the Mistral AI Large model is available through [Copilot Cowork](/en-us/copilot/cowork/) to organizations that are enrolled in the [Microsoft Frontier Program](/en-us/microsoft-365/admin/manage/get-started-frontier). This gives organizations access to additional model options and new AI innovations. The model is disabled by default. To use Mistral AI models through [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), see [Connect to Mistral AI models](connect-mistral-ai-models).

Before new or updated models are introduced, they undergo extensive testing and safety validation and are reviewed against Microsoft's Responsible AI requirements.

When your organization chooses to use the Mistral AI Large model, your organization is choosing to share your data with Mistral to power Copilot Cowork features. This data is processed outside all Microsoft managed environments and audit controls, therefore Microsoft's customer agreements, including the [Product Terms](https://www.microsoft.com/licensing/terms) and [Microsoft Products and Services Data Processing Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA) don't apply. In addition, Microsoft's data residency commitments, audit and compliance requirements, service level agreements, and Customer Copyright Commitment don't apply to your use of Mistral's services. Instead, use of Mistral's services is governed by [Mistral Terms of Use for Microsoft and Data Processing Addendum](https://legal.mistral.ai/terms/terms-of-service-dpa-microsoft).

To make the Mistral AI Large model available to your organization, you need to do the following in the Microsoft 365 admin center:

- Enable Mistral AI as an independent processor
- Enable access to the Mistral AI Large model

You need to enable Mistral as an independent processor before you can enable access to the Mistral AI Large model.

In addition, you need to configure user-based billing. For more information, see these articles:

- [Understand usage-based billing and cost management for Copilot Credits](/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)
- [Set up usage-based billing for Copilot Credits](/en-us/copilot/implement/usage-based-billing-copilot-credits-setup)

## Enable Mistral AI as an independent processor

For your users to be able to use the Mistral AI Large model, first you need to enable Mistral AI as an independent processor in the Microsoft 365 admin center.

You must be a member of the [AI Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role to perform this task. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

To enable Mistral AI as an independent processor:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/) and select **Copilot** &gt; **Settings** &gt; **View all**.
2. Select **AI providers operating as independent processors**.
3. Under **Available model providers for your organization**, choose **Mistral AI**.
4. Review the **Legal terms**, and if they're acceptable, then select the **I have read and agree to the Terms and Conditions** checkbox.
5. Under **Choose who can use Mistral AI Large**, select **All users**, or specificy users and groups, and then select **Save**.

## Enable access to the Mistral AI Large model

After you enable Mistral AI as an independent processor, you need to enable the use of the Microsoft AI Large model in the Microsoft 365 admin center.

You must be a member of the [AI Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role to perform this task. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

To enable the use of Mistral AI Large model:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/) and select **Copilot** &gt; **Settings** &gt; **View all**.
2. Select **Additional AI model choices (Frontier)**.
3. Under **Additional AI model choices (Frontier)**, choose **Mistral AI Large**.
4. Under **Choose who can use Mistral AI Large**, select **All users**, or specificy users and groups, and then select **Save**.

To disable the use of the Mistral AI Large model, select **No users** in Step 4.

## Exclusions

The Mistral AI Large model isn't available for federal customers in Government Community Cloud (GCC) or for any customers in GCC High and Department of Defense (DoD) environments. They're also not available in other sovereign clouds. The option to use the Mistral AI Large model doesn't appear in the Microsoft 365 admin center for these government and sovereign cloud customers.
