---
source: https://learn.microsoft.com/copilot/security/developer/manifest-best-practices
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "9SfxFY14320L+KphFe4dy7IlwyY="
last_modified: Sat, 05 Dec 2026 11:14:26 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/manifest-best-practices
sha256: dffc7ebe1f73cbca052e194d50546786df098cac1880b99e4f688c551ffe967b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Security Copilot Agent Manifest Best Practices

This article lists best practices for configuring your manifest YAML. For partners publishing to Security Store, see [Publish to Store](build-agent-api-sample#step-4-publish-package-to-security-store-optional).

1. There can only be one `AgentDefinition` in the Agent manifest yaml.
2. `FetchSkill` and `ProcessSkill` must be namespaced by skillset. They must follow the format `Skillset name.Skill name`. See, [FetchSkill and ProcessSkill](agent-components#fetchskill-and-processskill).
3. A few pointers on `ChildSkills`:

- If a skill is defined in the same manifest YAML, it must be referenced under `ChildSkills`. From the following example, `SkillA` is a `GPT` skill defined in the manifest and added to the child skill.
- `ChildSkills` can be defined in an OpenAPI specification manifest. For example, `SkillB` should have been defined in the OpenAPI spec manifest. For more information, see [API tool sample](build-agent-api-sample).
- It can be part of an existing plugin that is in `Requiredskillsets` in the `Agentdefinition`. For example, if `SkillC` is defined in another manifest YAML, it must be referenced under `Requiredskillsets`.

    ```yml

    SkillGroups:

     - Format: Agent
        - Name:
          Settings:
          ChildSkills:
           - SkillA # part of the current manifest (plugin) yaml
           - SkillB # this should be part of the API OpenAPI skill group
           - SkillC # if it is in another manifest, the manifest must be included in the RequiredSkillSets of the AgentDefinition
      - Format: GPT
        - Name: SkillA
          template:
      - Format: API
        Settings:
          openApispecUrl: https://raw.githubusercontent.com/microsoftgraph/msgraph-metadata/main/v1.0/swagger.json
     AgentDefinitions:
      - Name: AgentDefinitionSample
       Description: This skill provides access to Microsoft Graph API functionalities.
       RequiredSkillSets:
        - MicrosoftGraphAPI # has SkillC

    ```

1. The skillset name, which is the `Descriptor.name` should match the `RequiredSkillsets` value For example, from the manifest [YAML sample](agent-manifest#agent-yaml) `Descriptor.name`=`Contoso.SecurityOperations.Samples-090925`, which should be added to `RequiredSkillsets`.
2. The Agent manifest supports only one authentication scheme per Agent. For more information, see [Authentication](agent-manifest#authentication).
