---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/ai-mapping-data-privacy-security
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XCPfMSu9WjX3UFsWsOrQ6hGQLVg="
last_modified: Sat, 05 Dec 2026 21:19:22 GMT
learn_updated_at: 2026-10-24T02:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/ai-mapping-data-privacy-security
sha256: 424102fba1efb726d641f615e9dec0763beaf2cf63696e3fc5fcd2572b3d4cf7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Data, privacy, and security for AI mapping suggestions - Microsoft 365 Apps

AI mapping suggestions is a feature of the Microsoft 365 Organizational Data Service. When an administrator imports organizational data into Microsoft 365 through a .csv upload, the API-based import connector, or the Azure Blob Storage connector, each source column must be mapped to either a reserved attribute (for example, Microsoft\_PersonEmail or Microsoft\_ManagerEmail) or a custom attribute. This feature uses AI to analyze the source column names in the uploaded data or header file, mappings from previous uploads, and the closest match to reserved attribute names, and then suggests one to three candidate mappings per attribute, each with a confidence level (High, Medium, Low). [Learn more about potential mapping suggestions](import/orgdata-attributes).

AI suggestions aim to reduce onboarding time and manual effort, while the administrator remains in control: every suggestion can be accepted, changed, or removed before data is ingested, and suggestions can be downloaded in a mapping file for review with other teams.

The feature is intended for enterprise customers, specifically Organizational Data Source administrators and Global administrators, with input from HRIS source system admins and app-specific admins (for example, Viva Glint or Viva Insights admins). Suggested mappings power downstream Microsoft 365 experiences that consume organizational data, such as Viva Insights, Copilot Dashboard, Viva Glint, Skills, and Microsoft 365 profile.

## Key terms

The following list provides a glossary of key terms related to AI mapping suggestions:

- **Custom attribute**: An organization-defined attribute that doesn't correspond to a reserved attribute. Source columns that aren't mapped to a reserved attribute are imported as custom attributes.
- **Mapping**: The link between a column in the customer's source data and corresponding attribute in Microsoft 365 Organizational Data Service. Mappings determine how data is interpreted and which downstream apps can use it.
- **Reserved attribute**: A well-defined attribute with a fixed name, meaning, and data type (for example, Microsoft\_PersonEmail) that downstream apps rely on. Some reserved attributes are required by specific apps.

## Key features or capabilities

The key features and capabilities outlined here describe what AI mapping suggestions is designed to do and how it performs across supported tasks.

- **AI-suggested mappings**: For each source column, the feature suggests one to three attributes it most likely corresponds to, based on the column name, previous upload mappings, and similarity to reserved attribute names. Exact matches to reserved names continue to map automatically. Suggestions pre-populate the mapping page so admins start from a draft rather than a blank form.
- **Confidence levels**: Each suggestion shows a High, Medium, or Low confidence label. Admins can sort and filter by confidence to focus review on Medium and Low suggestions first.
- **Admin accept or override**: Suggestions are never applied without the administrator's review and confirmation. Admins can accept a suggestion, choose an alternative suggestion, pick any other attribute from the dropdown, or leave the column as a custom attribute.
- **Reuse of previous mappings**: Mappings saved from earlier uploads are reused as defaults, so admins don't have to remap the same columns. Admins can skip the mapping step if defaults are acceptable.

This feature is not autonomous agentic AI: it does not plan, act, or ingest data on its own; it only proposes mappings for human review.

## Intended uses

AI mapping suggestions can be used in multiple scenarios across a variety of industries. Some examples of use cases include:

- **First-time .csv onboarding for Viva Insights**: A retail company's HR analyst exports an employee file from their HR system with columns like "Work Email", "Mgr Email", and "Dept." Instead of mapping every column by hand, the admin sees high-confidence suggestions such as Microsoft\_PersonEmail and Microsoft\_ManagerEmail pre-filled. They review the few Medium and Low suggestions, confirm, and complete setup in a fraction of the time.
- **Moving from .csv upload to the Azure blob storage connector**: A financial services organization that previously uploaded .csv files moves to a scheduled Azure blob storage connector. The feature reuses mappings from earlier .csv uploads (for example, PersonID previously mapped to Microsoft\_PersonEmail) so the admin doesn't repeat work, and only new or renamed columns need attention.
- **API-based import by an engineering team**: A manufacturing company's integration team sends data through the API connector using internal field names. AI suggestions help the Org data source admin quickly interpret those names against reserved attributes, reducing back-and-forth between engineering and HR.

## Models and training data

AI mapping suggestions leverages a variety of AI models to power the experience that users see. Some examples include gpt-5.6. To learn more about the data used to train the foundation models behind Substrate LLM Infrastructure, refer to the linked model cards to find the relevant data cards.

## Performance

The feature is expected to perform reliably when source column names are descriptive and resemble common HR terminology (for example, "Email," "Manager Email," "Hire Date," "Department"), and when the tenant has prior upload history. Reliability is highest for reserved attributes with well-known equivalents and for columns previously mapped by the same tenant.

The success target is to generate high-confidence suggestions for 80% of the attributes a customer intends to map.

Inputs: column headers from a .csv data/header file; previous saved mappings for the tenant; and attribute metadata (names, descriptions, data types).

Outputs: one to three ranked attribute suggestions per source column, each with a High, Medium, or Low confidence label, shown on the mapping page.

The feature was evaluated primarily for English column names.

## Limitations

Understanding AI mapping suggestion's limitations is crucial to determine if it's used within safe and effective boundaries. While we encourage customers to leverage AI mapping suggestions in their innovative solutions or applications, it's important to note that AI mapping suggestions wasn't designed for every possible scenario. We encourage users to refer to either the [Microsoft Enterprise AI Services Code of Conduct](/en-us/legal/ai-code-of-conduct) (for organizations) or the [Code Conduct section in the Microsoft Services Agreement](https://www.microsoft.com/servicesagreement#3_codeOfConduct) (for individuals) as well as the following considerations when choosing a use case:

- Ambiguous or abbreviated column names: Short, coded, or ambiguous headers (for example, "Fld\_07," "Loc2") provide little signal, so suggestions may be Low confidence or incorrect. Admins should review these carefully or rename columns at the source.
- Column names only, not data meaning: Suggestions are based mainly on column names and history, not a full understanding of what the data represents. A column named "Manager" could contain names rather than email addresses, which would not match Microsoft\_ManagerEmail. Admins should confirm before accepting.
- Language coverage: The feature was tested primarily with English column names. Non-English or mixed-language headers may produce lower-quality suggestions.

## Evaluations

Performance and safety evaluations assess whether AI applications are operating reliably and securely by examining factors like groundedness, relevance, and coherence while identifying the risks of generating harmful content. The following evaluations were conducted with safety components already in place, which are also described below.

### Custom evaluations

Custom test coverage focuses on **text inputs and structured text outputs**: source-column or custom-attribute names are supplied as input, and the application returns ranked mapping suggestions with confidence labels. The automated tests check response validity, coverage of requested attributes, whether suggested source columns belong to the supplied input, ordering by confidence, and enforcement of the three-candidate limit.

The automated methodology uses predefined model responses containing both valid suggestions and deliberately invalid cases, such as missing attributes, invented columns, malformed responses, and unsupported confidence labels. It checks that the application preserves valid suggestions and rejects or safely handles invalid entries. Separate manual tests connect to the live language model using examples that include abbreviations, mixed capitalization, punctuation, and organization-related attribute names.

An ideal result provides relevant, correctly ranked mappings drawn from the permitted source columns or supported connector paths, with no more than three candidates per attribute. When no suitable mapping exists, an empty suggestion list is preferable to an invented mapping. Suboptimal results include incorrect or misleading mappings, invalid paths, missing useful candidates, or unjustifiably high confidence.

## Safety components and mitigations

- **Human-in-the-loop confirmation**: Suggestions are never applied automatically; the admin must review and confirm mappings before ingestion. This keeps admins accountable for the final mapping and reduces the risk of incorrect data reaching downstream apps.
- **Confidence labels and sorting**: Each suggestion shows High, Medium, or Low confidence. This draws attention to uncertain suggestions.
- **Clear AI disclosure**: The mapping page labels suggestions as AI-generated and reminds admins to review them.
- **Access control**: Only Org data source admins and Global admins can view or apply suggestions.

## Best practices for deploying and adopting AI mapping suggestions

Responsible AI is a shared commitment between Microsoft and its customers. While Microsoft builds AI applications and platform services with safety, fairness, and transparency at the core, customers play a critical role in deploying and using these technologies responsibly within their own contexts. To support this partnership, we offer the following best practices for deployers and end users to help customers implement responsible AI effectively.

Deployers and end-users should:

- **Exercise caution and evaluate outcomes when using** AI mapping suggestions **for consequential decisions or in sensitive domains**: Consequential decisions are those that may have a legal or significant impact on a person's access to education, employment, financial platforms, government benefits, healthcare, housing, insurance, legal platforms, or that could result in physical, psychological, or financial harm. Sensitive domains—such as financial platforms, healthcare, and housing—require particular care due to the potential for disproportionate impact on different groups of people. When using AI for decisions in these areas, make sure that impacted stakeholders can understand how decisions are made, appeal decisions, and update any relevant input data.
- **Evaluate legal and regulatory considerations**: Customers need to evaluate potential specific legal and regulatory obligations when using any AI platforms and solutions, which may not be appropriate for use in every industry or scenario. Additionally, AI platforms or solutions are not designed for and may not be used in ways prohibited in applicable terms of service and relevant codes of conduct.

End-users should:

- **Exercise human oversight when appropriate**: Human oversight is an important safeguard when interacting with AI applications. While we continuously improve our AI applications, AI might still make mistakes. The outputs generated may be inaccurate, incomplete, biased, misaligned, or irrelevant to your intended goals. This could happen due to various reasons, such as ambiguity in the inputs or limitations of the underlying models. As such, users should review the responses generated by AI mapping suggestions and verify that they match their expectations and requirements.
- **Be aware of the risk of overreliance**: Overreliance on AI happens when users accept incorrect or incomplete AI outputs, mainly because mistakes in AI outputs may be hard to detect. For the end-user, overreliance could result in decreased productivity, loss of trust, application abandonment, financial loss, psychological harm, physical harm, among others. (e.g. a doctor accepts an incorrect AI output).
- **Exercise caution when designing agentic AI in sensitive domains**: Users should exercise caution when designing and/or deploying agentic AI applications in sensitive domains where agent actions are irreversible or highly consequential. Additional precautions should also be taken when creating autonomous agentic AI as described further in either the [Microsoft Enterprise AI Services Code of Conduct](/en-us/legal/ai-code-of-conduct) (for organizations) or the [Code Conduct section in the Microsoft Services Agreement](https://www.microsoft.com/servicesagreement#3_codeOfConduct) (for individuals).
- Review every suggestion.
- Use descriptive source column names: Clear headers such as "Manager Email" instead of "Mgr" produce better suggestions.

Deployers should:

- Validate on a small dataset first: For a new connector or source, ingest a small test file and verify results in downstream apps.
- Monitor and re-review periodically: Review mappings when switching connectors, adding new attributes, or after HR system changes.

## Learn more about AI mapping suggestions

For additional guidance or to learn more about the responsible use of AI mapping suggestions, we recommend reviewing the following documentation:

- [Microsoft 365 Organizational Data Service - Attribute reference](import/orgdata-attributes)
- [Understand how organizational data is used and retained in Microsoft 365](manage/orgdata-data-usage)

### Learn more about responsible AI

- [Microsoft AI principles](https://www.microsoft.com/ai/responsible-ai)
- [Microsoft responsible AI resources](https://www.microsoft.com/ai/tools-practices)
- [Microsoft Azure Learning courses on responsible AI](/en-us/training/browse)
