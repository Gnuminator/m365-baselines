---
source: https://learn.microsoft.com/purview/developer/how-to-test-an-ai-application-integrated-with-purview-sdk
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "FCzs/wgqCeBJn55BMv0z9Z7ZgEc="
last_modified: Fri, 04 Dec 2026 19:12:32 GMT
learn_updated_at: 2026-05-05T17:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/developer/how-to-test-an-ai-application-integrated-with-purview-sdk
sha256: 8bb1927521b339e56acb004caa301b69a8ca1431a08c0651685bed9de8c1341c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to test an AI application that uses the Microsoft Purview APIs in Microsoft Graph - purview-sdk

Once you have integrated Microsoft Purview APIs in Microsoft Graph into your application, you can follow the steps in this article to test the integration.

## Scenario

Data for AI interactions shows up in Purview across Posture Management, Compliance, and Governance solutions.

Important

To set up a new DLP policy in Microsoft Purview to test DLP integration, run the `New-DlpComplianceRule` cmdlet. For more information, see [New-DlpComplianceRule](/en-us/powershell/module/exchangepowershell/new-dlpcompliancerule?#example-4).

### Setup test

1. **DSPM for AI** - Enable the following 1-click policies within DSPM for AI. This enables Purview to collect AI interactions from your GenAI applications and enable risk analytics and all the other Purview solutions for this data.

    - Enable Purview Audit in DSPM for AI Overview page.
    - Turn on the following policies within Recommendations:
        - DSPM for AI - Capture interactions for enterprise AI apps (DSPM for AI).
        - DSPM for AI - Unethical behavior in AI apps (Communication Compliance).
        - DSPM for AI - Risky AI usage (IRM).
2. **Application:** Initiate a few interactions in the AI application (for example, generate prompts and responses), some of which can include sensitive information types (SITs predefined in Microsoft Purview or custom SITs).
3. Allow a few minutes for the data to land in Purview and for Purview solutions to showcase the data classifications and data in the respective solutions.

### Run test

1. In DSPM for AI, look for:

    - **Reports:** Filtered by **Enterprise AI apps**.
    - **Activity explorer:** AI interaction & Sensitive info types for the test interaction.
2. **Purview Audit:** Create Audit logs using the following filters to verify AI interaction data is sent to audit and create audit logs:

    - ConnectedAIApp in Workloads.
    - (OR) connectedAIAppInteraction in “Activities – operation names”.
3. **Insider Risk Management:**

    - Create a “Risky AI Usage (preview)” policy to trigger alerts for “Generative AI app -&gt; Enterprise AI apps” in indicators.
    - Interact with your application (prompts and responses) that would trigger this policy and look for alerts generated against the policy within IRM.
4. **Communication Compliance:**

    - Create a policy to trigger alerts for **Enterprise AI apps**.
    - Interact with your application (prompts and responses) that would trigger this policy and look for alerts generated against the policy within the Communication Compliance solution.
5. **eDiscovery:**

    - Create an eDiscovery case with the following KQL query in the search filter `ItemClass=IPM.SkypeTeams.Message.ConnectedAIApp.Entra.*YourEntraAppID*`.
    - To view the prompts and responses – select **add to review set** and create a review set. Check the review set for the actual data for validation.
    - In the review set, filter again as needed. Look for your app’s prompts and responses as returned search results in the eDiscovery case.
6. **Data Lifecycle Management (DLM):** Create a data retention policy via DLM with location = “Enterprise AI app” where you can custom define what data to retain and how long to retain it for.
