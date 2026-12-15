---
source: https://learn.microsoft.com/copilot/implement/copilot-ai-provider-user-sec-group-access
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "NaWL3c8CHzKMusUnMuruxRcNSlM="
last_modified: Tue, 08 Dec 2026 23:00:54 GMT
learn_updated_at: 2026-12-08T21:30:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/implement/copilot-ai-provider-user-sec-group-access
sha256: f3946295d18e9c51b03349004e970203cffe8c23f0b7b98d30388dbd4e2d1222
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign AI provider access to users and groups

Organizations that use third-party AI providers with Microsoft Copilot or Copilot Studio can restrict access to those AI providers by assigning permissions to specific users or Microsoft Entra ID security groups.

## AI provider user and group access

You can assign AI providers to selected users or groups in the Microsoft 365 admin center. For more information, see:

- [Claude models from Anthropic in Microsoft Online Services](connect-to-ai-subprocessor)
- [Connect to SpaceXSI models](connect-to-ai-models)

This allows your organization to control which users can access specific AI providers that are enabled for use with Microsoft Copilot experiences, agents, or Copilot Studio.

Administrators can assign access to:

- Individual users
- Microsoft Entra ID security groups
- Nested security groups

Up to **999 combined user and group assignments** are supported per AI provider.

When access is restricted by user or group assignment, only the specified users or group members can use Copilot features that rely on that AI provider.

AI provider assignments are:

- Applied at the AI provider level, not the AI model level
- Enforced across:
    - Microsoft 365 admin center
    - Power Platform admin center (PPAC)
    - Copilot Studio

User and security group access will apply to AI subprocessors and AI independent processors for all current and future third-party model providers.

## Enforcement across Copilot experiences

Provider-level assignments are enforced across Microsoft Copilot and Copilot Studio experiences. If a user isn't assigned access to an AI provider, they might:

- Be unable to access Copilot features or capabilities that depend on that provider
- Experience agent behavior changes where access to a model provider is required

This enforcement applies across:

- Microsoft Copilot apps
- Custom agents built in Copilot Studio
- Experiences managed through Power Platform admin center
