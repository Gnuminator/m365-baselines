---
source: https://learn.microsoft.com/copilot/implement/connect-to-ai-subprocessor
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "LFAdbI2KLcJkCV/LKlsr21kZP90="
last_modified: Sat, 12 Dec 2026 00:48:36 GMT
learn_updated_at: 2026-12-12T00:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/connect-to-ai-subprocessor
sha256: c01b8fecfef149ceec8fc40df2924508fb55f78cd5e0208d061b2a37086384d0
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Claude models from Anthropic in Microsoft Online Services

Note

As of December 9, 2026, eligible [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary.

Microsoft offers Claude models from Anthropic as part of Microsoft Online Services, delivering enterprise-grade commitments and safeguards to ensure secure and responsible use of Claude models within your organization.

To enable this, Anthropic has onboarded as a Microsoft subprocessor. This simplifies the experience and strengthens compliance and security under Microsoft's enterprise framework. The Microsoft Customer Copyright Commitment (CCC) applies to Claude models used within products covered by the CCC, including Microsoft Copilot and Copilot Studio.

As a subprocessor, Anthropic operates with Microsoft oversight through contractual safeguards and appropriate technical and organizational measures. Unless models are labeled "Anthropic models with Data Retention," the [Microsoft Product Terms](https://www.microsoft.com/licensing/terms) and [Microsoft Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA) apply to the use of Claude models from Anthropic through Microsoft's enterprise Online Services. Such use is also covered under our [Enterprise Data Protection](../plan/enterprise-data-protection). Claude models have built-in safeguards, instantiated and operated by Anthropic, to detect illegal content. Anthropic strictly prohibits Child Sexual Abuse Material (CSAM) on its services. For more information about these safeguards, see Anthropic's [CSAM Detection and Reporting](https://support.claude.com/articles/9020328-csam-detection-and-reporting).

For more information about subprocessor data access, see [Microsoft Data Access Management](https://www.microsoft.com/trust-center/privacy/data-access). To see a list of Microsoft subprocessors, see [Service Trust Portal](https://aka.ms/subprocessor).

Microsoft enables Claude models on by default for most customers in commercial cloud. This gives users in your organization the ability to use multiple AI models in their Microsoft offerings, such as in Microsoft Copilot, Researcher, Copilot Studio, Power Platform, and Copilot in Microsoft 365 apps. This affirms Microsoft's commitment to offering choice between leading AI models while maintaining enterprise-grade security and compliance.

Note

From time to time, some newly available and advanced models from Anthropic may still be made available with separate controls that allow Microsoft tenant admins to opt in to use certain models under Anthropic's separate [commercial terms](https://www.anthropic.com/legal/commercial-terms) and [data processing agreement](https://www.anthropic.com/legal/data-processing-addendum). For example, different terms apply to Anthropic models with Data Retention, and these models must always be separately enabled even where other Claude models are on by default.

## Manage Claude model settings in the Microsoft 365 admin center

We recommend that all tenant admins check their tenant's Anthropic subprocessor setting to make sure it aligns with their organization's requirements.

In Microsoft Copilot (web, desktop, and mobile), UI indicators show when Claude models are in use. In Copilot Studio, creators must select the model during agent creation. In capabilities such as Edit with Copilot in Microsoft 365 apps or Researcher, users can select **Claude**.

## Exclusions

As of December 9, 2026, eligible [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) customers can use Claude Opus 5.5 and Claude Sonnet 5.5 models from Anthropic with processing within the EU Data Boundary. Other Claude models aren't yet covered by the EU Data Boundary processing commitment. For processing within the EU Data Boundary, select **Models hosted within the EU** as described in the Choose which Claude models are available (for eligible EU Data Boundary customers) section later in this article.

Claude models deployed in Microsoft offerings are excluded from in-country processing commitments when applicable.

As of July 22, 2026, a setting is available in the Microsoft 365 admin center that allows non-federal customers in Government Community Cloud (GCC) to use Claude models. For more information, see [Anthropic operated models for non-federal customers in GCC](anthropic-non-federal-gcc).

Claude models aren't available for federal customers in GCC or for any customers in GCC High and Department of Defense (DoD) environments. They're also not available in other sovereign clouds. The option to use Claude models doesn't appear in the Microsoft 365 admin center for these government and sovereign cloud customers.

Certifications for Anthropic's models in Microsoft Online Services are maintained and managed by Anthropic. You should refer to [Anthropic's own certification landing page](https://trust.anthropic.com/) to understand the availability of their certifications and audit reports.

## Enable the use Claude models

You can choose to enable Claude models in the Microsoft 365 admin center so that they're available for your organization. You must be a member of the [AI Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role to perform this task. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

1. Go to the Microsoft 365 admin center and select **Copilot** &gt; **Settings** &gt; **View all**.
2. Select **AI providers operating as Microsoft subprocessors**.
3. On the **AI providers operating as Microsoft subprocessors** page, under **Available subprocessors for your organization**, select **Anthropic**.
4. Under **Choose which users can access Anthropic models**, select **All users**, or specify users and groups, and then select **Save**.

![Screenshot of the choice in the Microsoft 365 admin center UI to use Anthropic models](media/ai-models/anthropic-choose-users-ui.png)

Note

You can restrict user access to AI provider subprocessors by assigning permissions to specific users or Microsoft Entra ID security groups in the Microsoft 365 admin center. These assignments are applied at the provider level and enforced across Microsoft Copilot and Copilot Studio experiences. When access is limited by user or group membership, only the assigned users can use Copilot features or agents that rely on that AI provider. Review existing user or group assignments and update policies or configurations as needed. For more information on user and security group access, see [Assign AI provider access to users and groups](copilot-ai-provider-user-sec-group-access). For more information on creating security groups, see [Create a security group](/en-us/microsoft-365/admin/email/create-edit-or-delete-a-security-group).

Some features are only available when Claude models are enabled. If you turn off Anthropic as a subprocessor, certain features may no longer be accessible.

### Choose which Claude models are available (for eligible EU Data Boundary customers)

Note

The setting covered in this section is only available to eligible [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) customers as of December 9, 2026.

If you enable the use of Claude models in your organization, you can also choose which Claude models are available to users in the EU.

![Screenshot of the choice in the Microsoft 365 admin center UI to select which Anthropic models are available to users in the EU](media/ai-models/anthropic-models-hosted-ui.png)

If you select **Models hosted within the EU**, only Claude models that are included in the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) will be available to your users. Currently, that's only Claude Opus 5.5 and Sonnet 5.5 models.

Note

- If you select **Models hosted within the EU**, LLM inferencing may occur outside the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn) during times of peak demand if [flex routing](/en-us/copilot/manage/copilot-flex-routing) is enabled.
- If you want all processing to occur in the [EU Data Boundary](/en-us/privacy/eudb/eu-data-boundary-learn), select **Models hosted within the EU** and disable [flex routing](/en-us/copilot/manage/copilot-flex-routing).

If you select **Models hosted within and outside the EU**, all available Claude models will be available to your users, and processing may occur outside of the EU Data Boundary. Processing locations are disclosed in the [Microsoft Online Services Subprocessors List](https://aka.ms/subprocessor).

If you enabled access to Claude models prior to December 9, 2026, **Models hosted within and outside the EU** is selected. You can change your selection at any time in the Microsoft 365 admin center.

## Claude Fable-class models

Certain Claude models, such as Fable 5.0 and Fable 5.1, may be made available to your organization with different or additional terms ("Fable-class models").

Depending on your organization's eligibility, some Fable-class models may be available to your organization with Anthropic acting as a subprocessor. For example, for certain organizations, Fable 5.1 is available with Anthropic acting as a subprocessor and Microsoft's Product Terms and Data Protection Addendum (DPA) apply. For these organizations, no additional terms apply, and Anthropic doesn't retain customer content (including prompts and responses). As long as your organization has enabled Claude models under the **AI providers operating as Microsoft subprocessors** setting in the Microsoft 365 admin center, no other opt-in is required. Contact your account team if you have questions about your organization's eligibility.

Other Fable-class models may be provided as "Anthropic models with Data Retention" and require your organization to agree to Anthropic's terms as described in the next section.

## Opt-in to allow use of Anthropic models with Data Retention

Anthropic models with Data Retention are advanced models (such as [Claude Fable 5 and Claude Mythos 5](https://support.claude.com/articles/15425996-data-retention-practices-for-mythos-class-models)) that require data retention by Anthropic. This means data is stored by Anthropic and not subject to your Microsoft Customer Agreement including commitments in the Product Terms and DPA. Anthropic models with Data Retention (such as Fable 5.0) have additional controls in the Microsoft 365 admin center and are off by default for all scenarios, including in regions when different Claude models are on by default in commercial cloud and for which Anthropic is a Microsoft subprocessor. No users will have access to these models until the tenant admin explicitly opts in to enable use of Anthropic models with Data Retention. In this scenario, Anthropic acts as an independent processor and use of Anthropic models with Data Retention is subject to acceptance of Anthropic's [Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms) and Anthropic's [Data Protection Addendum](https://www.anthropic.com/legal/data-processing-addendum). The tenant admin must also choose which users (all or specific users or groups) can access and use these models.

When users within your organization are granted access to Anthropic models with Data Retention, users will also be able to identify in the product experience that these models require data retention by Anthropic.

When you enable use of Anthropic models with Data Retention, Anthropic retains data as explained in Anthropic's commercial data retention policy: [Data retention for Mythos-class models](https://support.claude.com/en/articles/15425996-data-retention-practices-for-mythos-class-models) This means that Anthropic (not Microsoft) stores most inputs and outputs for up to 30 days before deleting them. If Anthropic's trust and safety classifiers identify potential violations of Anthropic's Usage Policy, Anthropic may retain content (inputs and outputs) for up to two years and trust and safety classification scores for up to seven years. Anthropic doesn't use retained data for model training without your express permission. For more information, see [API and data retention - Claude API Docs](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention).

## Additional controls for Copilot Studio and Power Platform in the Power Platform Admin Center

Once enabled in the Microsoft 365 admin center, additional admin controls are available in the Microsoft Power Platform admin center (PPAC) to allow Anthropic to be used in Copilot Studio and Power Platform. For more information, see [Allow external large language models (LLMs) for generative responses](/en-us/power-platform/admin/allow-llm-generative-responses).

## Disable the use of Claude models

You can choose to disable the use of Claude models in the Microsoft 365 admin center. You must be a member of the [AI Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#ai-administrator) or [Global Administrator](/en-us/entra/identity/role-based-access-control/permissions-reference#global-administrator) role to perform this task. For more information, see [About administrator roles in the Microsoft 365 admin center](/en-us/microsoft-365/admin/add-users/about-admin-roles).

1. Go to the Microsoft 365 admin center and select **Copilot** &gt; **Settings** &gt; **View all**.
2. Select **AI providers operating as Microsoft subprocessors**.
3. On the **AI providers operating as Microsoft subprocessors** page, under **Available subprocessors for your organization**, select **Anthropic**.
4. Under **Choose which users can access Anthropic models**, select **No users**, and then select **Save**.

Once you disable Anthropic as an AI subprocessor, users won't have the option to use Claude models. You can choose to enable Claude models at a later date if desired.

## Allow the use of Preview models

Preview models are the latest models that may, from time to time, be available for exploration and testing but aren't recommended for production use. [Review the limitations of preview models.](manage-preview-ai-models)
