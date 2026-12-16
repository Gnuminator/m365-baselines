---
source: https://learn.microsoft.com/copilot/implement/spacexsi-subprocessor
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "rFmuuUcQS5R9gmdBYzAYAhcWuFY="
last_modified: Tue, 15 Dec 2026 22:57:34 GMT
learn_updated_at: 2026-12-15T21:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/spacexsi-subprocessor
sha256: ca1904c174df5aadf974fb692f5eea145e36ba7a87143e619ceba63dbdc47a56
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SpaceXSI as a subprocessor in Microsoft Online Services

Note

- Starting on December 15, 2026, Microsoft is expanding the availability of Grok models from SpaceXSI as a subprocessor in Microsoft Copilot beyond just organizations enrolled in the [Microsoft Frontier program](/en-us/microsoft-365/admin/manage/get-started-frontier).
- Currently SpaceXSI as a subprocessor is disabled for all customers. You can choose to enable SpaceXSI as a subprocessor in the Microsoft 365 admin center at any time based on your organization's preference.
- Starting on January 21, 2027, SpaceXSI as a subprocessor will be enabled (set to **All users**) for any eligible customers who haven't made a selection before that date. Eligible [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) customers will continue to be disabled by default.

Microsoft is expanding model choice across Microsoft Online Services by making SpaceXSI operated models available in supported Microsoft Copilot experiences through SpaceXSI as a subprocessor.^[1]^ This gives organizations access to additional model options and new AI innovations. Grok models provided by SpaceXSI as a subprocessor are supported in [Copilot Studio](/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio), [Copilot Cowork](/en-us/copilot/cowork/), Copilot Chat, and Microsoft Copilot in Excel, PowerPoint, and Word.

As a subprocessor, SpaceXSI operates with Microsoft oversight through contractual safeguards and appropriate technical and organizational measures. The [Microsoft Product Terms](https://www.microsoft.com/licensing/terms) and [Microsoft Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA) apply to use of SpaceXSI models through Microsoft's enterprise Online Services, except as otherwise disclosed in the Exclusions section at the end of this article. Such use is also covered under our [Enterprise Data Protection](../plan/enterprise-data-protection). Microsoft's [Customer Copyright Commitment](https://blogs.microsoft.com/on-the-issues/2023/09/07/copilot-copyright-commitment-ai-legal-concerns/) applies to SpaceXSI models used within products covered by that commitment.

Before new or updated models are introduced, they undergo extensive testing and safety validation, and are reviewed against Microsoft's Responsible AI requirements.

For more information about subprocessor data access, see [Microsoft Data Access](https://www.microsoft.com/trust-center/privacy/data-access). To see a list of Microsoft subprocessors, see the [Service Trust Portal](https://aka.ms/subprocessor).

## Manage SpaceXSI as a subprocessor in the Microsoft 365 admin center

Currently SpaceXSI operated models are disabled for all customers. You can choose to enable these models in the Microsoft 365 admin center at any time based on your organization's preference.

Note

- This subprocessor setting in the Microsoft 365 admin center is different than the SpaceXSI setting under **AI providers operating as independent processors**. For more information on that setting, see [Connect to SpaceXSI models (as an independent processor)](connect-to-ai-models).
- If you previously used the SpaceXSI setting under **AI providers operating as independent processors** to provide your users with access to SpaceXSI models, and you now want to use SpaceXSI as a subprocessor, you need to enable the new subprocessor setting and assign the appropriate users or groups. Your previous settings aren't automatically carried over to the new subprocessor setting.

## Enable the use of SpaceXSI operated models

You can choose to enable SpaceXSI operated models so that they're available for your organization.

You must be a member of the [AI Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role to perform this task. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

To enable the use of SpaceXSI operated models:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/) and select **Copilot** &gt; **Settings** &gt; **View all**.
2. Select **AI providers operating as Microsoft subprocessors**.
3. On the **AI providers operating as Microsoft subprocessors** page, under **Available subprocessors for your organization**, select **SpaceXSI**.
4. Under **Choose which users can access SpaceXSI operated models**, select **All users**, or specify users and groups, and then select **Save**.

If enabled, you can restrict user access to AI provider subprocessors by assigning permissions to specific users or Microsoft Entra ID security groups in the Microsoft 365 admin center. These assignments are applied at the provider level and enforced across Microsoft Copilot experiences. When access is limited by user or group membership, only the assigned users can use Copilot features or agents that rely on that AI provider. Review existing user or group assignments and update policies or configurations as needed. For more information on user and security group access, see [Assign AI provider access to users and groups](copilot-ai-provider-user-sec-group-access). For more information on creating security groups, see [Create, edit, or delete a security group in the Microsoft 365 admin center](/en-us/microsoft-365/admin/email/create-edit-or-delete-a-security-group).

Some features or models are only available when SpaceXSI operated models are enabled. If you disable SpaceXSI as a subprocessor, certain features or models may no longer be accessible.

Important

- To make Grok models available to your users in available Copilot experiences, such as Copilot Cowork, you need to configure user-based billing (UBB).
- For more information, see the following articles:
    - [Understand usage-based billing and cost management for Copilot Credits](/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)
    - [Set up usage-based billing for Copilot Credits](/en-us/copilot/implement/usage-based-billing-copilot-credits-setup)
- If you've already configured user-based billing for a Copilot experience, such as Copilot Cowork, Grok models will be available to your users in that experience without any additional configuration.

## Disable the use of SpaceXSI operated models

You can disable the use of SpaceXSI operated models in the Microsoft 365 admin center.

You must be a member of the [AI Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role to perform this task. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

To disable the use of SpaceXSI operated models:

1. Go to the [Microsoft 365 admin center](https://admin.microsoft.com/) and select **Copilot** &gt; **Settings** &gt; **View all**.
2. Select **AI providers operating as Microsoft subprocessors**.
3. On the **AI providers operating as Microsoft subprocessors** page, under **Available subprocessors for your organization**, select **SpaceXSI**.
4. Under **Choose which users can access SpaceXSI operated models**, select **No users**, and then select **Save**.

After you disable SpaceXSI as a subprocessor, users won't have the option to use SpaceXSI operated models. You can choose to enable SpaceXSI operated models at a later date if desired.

## Exclusions

The following exclusions apply:

- Certifications for SpaceXSI operated models in Microsoft Online Services are maintained and managed by SpaceXSI. You should refer to [SpaceXSI's own certification landing page](https://trust.x.ai/) to understand the availability of their certifications, additional exclusions, and audit reports.
- SpaceXSI as a subprocessor isn't available to federal customers in Government Community Cloud (GCC) or for any customers in GCC High and Department of Defense (DoD) environments. It's also not available in other sovereign clouds. The option to use SpaceXSI as a subprocessor doesn't appear in the Microsoft 365 admin center for these government and sovereign cloud customers.
- SpaceXSI operated models available through Microsoft aren't FedRAMP High authorized. If your organization requires FedRAMP High prior to use, consult with your authorization official to determine whether use of SpaceXSI operated models is permitted within your environment.
- SpaceXSI operated models in Copilot experiences are currently excluded from the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) and in-country processing commitments when applicable.
