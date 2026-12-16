---
source: https://learn.microsoft.com/copilot/implement/connect-to-ai-models
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "fAkOFF7LfpymZEaLIEvQQYh9FHk="
last_modified: Tue, 15 Dec 2026 16:41:41 GMT
learn_updated_at: 2026-12-15T16:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-models
sha256: c2cc8b3fbcb9947b530f8aad2e578e683137b5aaa8c6417619b7a348a071d35b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connect to SpaceXSI models (as an independent processor)

SpaceXSI models are available from SpaceXSI as an independent processor to be used through [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio) and [Copilot Cowork](/en-us/copilot/cowork/).

Note

Starting on December 15, 2026, SpaceXSI operated models are available from SpaceXSI as a subprocessor to be used with Copilot Studio and Copilot Cowork. For more information, see [SpaceXSI as a subprocessor in Microsoft Online Services](spacexsi-subprocessor).

SpaceXSI models can help people in your organization with some of the following:

- Summarize complex information
- Answer questions using source material
- Synthesize across multiple sources
- Idea generation, drafting and editing

When your organization chooses to use a SpaceXSI model, your organization is choosing to share your data with SpaceXSI to power Copilot Studio and Copilot Cowork features. This data is processed outside all Microsoft managed environments and audit controls, therefore Microsoft's customer agreements, including the [Product Terms](https://www.microsoft.com/licensing/terms?msockid=344e0e6ad66c6b3e19441848d7416abd) and [Data Processing Addendum](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA?lang=18&amp;msockid=344e0e6ad66c6b3e19441848d7416abd) don't apply. In addition, Microsoft's data residency commitments, audit and compliance requirements, service level agreements, and Customer Copyright Commitment don't apply to your use of SpaceXSI services. Instead, use of SpaceXSI services is governed by the [SpaceXSI Terms of Service - Enterprise](https://x.ai/legal/terms-of-service-enterprise) and the [SpaceX Super Intelligence Data Processing Addendum](https://x.ai/legal/data-processing-addendum#xai-data-processing-addendum).

## Before you begin

Before users in your organization can use SpaceXSI, they need to be assigned a [Microsoft Copilot license](/en-us/microsoft-365/admin/manage/assign-licenses-to-users).

## Connect to SpaceXSI in the Microsoft 365 admin center

Before your organization can connect to SpaceXSI models, you must allow access in the Microsoft 365 admin center.

You have to be a member of the Global administrator role to perform this task. For more information, see [About admin roles](/en-us/microsoft-365/admin/add-users/about-admin-roles).

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/) and select **Copilot** &gt; **Settings**.
2. On the **Copilot settings** page, select **View all**.
3. Select **AI providers operating as independent processors**.
4. Under **Available model providers for your organization**, choose **SpaceXSI**.
5. Review the **Legal terms**, and if they're acceptable, then select the **I have read and agree to the Terms and Conditions** checkbox.
6. Under **Choose which users can access SpaceXSI models**, select the users or groups that you want to have access, and then choose **Save**.

Note

If enabled, you can restrict user access to AI independent providers by assigning permissions to specific users or Microsoft Entra ID security groups in the Microsoft 365 admin center. These assignments are applied at the provider level and enforced across Microsoft Copilot and Copilot Studio experiences. When access is limited by user or group membership, only the assigned users can use Copilot features or agents that rely on that AI provider. Review existing user or group assignments and update policies or configurations as needed. For more information on user and security group access, see [Assign AI provider access to users and groups](copilot-ai-provider-user-sec-group-access). For more information on creating security groups, see [Create a security group](/en-us/microsoft-365/admin/email/create-edit-or-delete-a-security-group).

After you connect, it may take a few hours for the connection to complete.

## Controls for Copilot Studio in the Microsoft Power Platform Admin Center

Once enabled in the Microsoft 365 admin center, additional administrator controls are available in the Microsoft Power Platform admin center to allow SpaceXSI to be used in Copilot Studio. For more information, see [Allow external large language models (LLMs) for generative responses](/en-us/power-platform/admin/allow-llm-generative-responses).

## Disable connection to SpaceXSI

Your organization may decide that it no longer wants users to be able to connect to SpaceXSI models. You can disable connection to SpaceXSI models by doing the following steps:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/) and select **Copilot** &gt; **Settings**.
2. On the **Settings** page, select **View all**.
3. Select **AI providers operating as independent processors**.
4. Under **Available model providers for your organization**, choose **SpaceXSI**.
5. Under **Choose which users can access SpaceXSI models**, select **No users**, and then choose **Save**.

Once you disconnect SpaceXSI, users can't use SpaceXSI models. After completing the steps to disable SpaceXSI in Microsoft 365, it may take several hours for the service to be fully disabled for your users.
