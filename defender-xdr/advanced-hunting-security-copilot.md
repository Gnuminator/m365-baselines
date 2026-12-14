---
source: https://learn.microsoft.com/defender-xdr/advanced-hunting-security-copilot
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "boo0MkzgcK7osQXQkgLSINyygv0="
last_modified: Mon, 14 Dec 2026 09:14:25 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-security-copilot
sha256: d76d684edfab06e7d563f6815f075a633c8a0d69be5a7a14b4e87ed02bc30d71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Security Copilot in advanced hunting - Microsoft Defender XDR

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

[Microsoft Security Copilot in Microsoft Defender](security-copilot-in-microsoft-365-defender) provides the Threat Hunting Assistant in advanced hunting to enhance threat hunting and security analysis. The Threat Hunting Assistant runs in one of two modes, depending on how much help you want.

The following table describes each capability, where to use it, and the expected output:

| Mode | Description | Output | Experience |
| --- | --- | --- | --- |
| **Rich insights** [Threat Hunting Assistant](advanced-hunting-security-copilot-threat-hunting-assistant) | AI-powered conversational threat hunting experience that's best used for complete investigations, multistep hunting, exploratory analysis, and getting direct answers | Conversational answers, Kusto query language (KQL) queries, results, insights, and recommendations | Investigation-focused |
| **Query only** [Query assistant](advanced-hunting-security-copilot-query-assistant) | Natural language to KQL query generation that's best used for generating queries | KQL query with explanation | Query-focused |

The Threat Hunting Assistant and Query assistant empower you to hunt threats faster, more accurately, and with greater confidence without needing to write KQL queries.

## Get access to Security Copilot in advanced hunting

Users with access to Security Copilot can use these capabilities in advanced hunting.

You can use one mode at a time. **Rich insights** is the default mode. The active mode appears as a badge next to **Threat hunting assistant** at the top of the Security Copilot side pane.

To change modes, select the three-dot menu (**More actions**) in the Security Copilot side pane, point to **Threat hunting assistant mode**, then select **Rich insights** or **Query only**.

![Screenshot of the Threat hunting assistant mode submenu in the Security Copilot side pane, showing Rich insights selected and Query only available.](media/advanced-hunting-security-copilot/advanced-hunting-security-copilot-access.png)

To use the Security Analyst Agent instead, select **Switch to Security Analyst Agent** from the same menu.

Note

- Mode selection isn't available on non-primary workspaces.
- Switching modes starts a new chat and clears your current conversation. You're asked to confirm before the switch happens.

## Scope of Security Copilot in advanced hunting

### Use case support

The Threat Hunting Assistant handles questions ranging from simple filters and aggregations to queries that span several tables. When a question needs data from more than one table, the assistant selects the relevant tables and joins them.

As with any AI-generated content, review the generated query and its results before you act on them. Help us improve by [providing feedback on Security Copilot in Microsoft Defender](security-copilot-in-microsoft-365-defender#provide-feedback) with incorrect queries or response examples.

### Best practices

Use the following best practices when prompting the Threat Hunting Assistant or Query assistant:

- **Be unambiguous.** Ask questions with a clear subject. For example, "logins" could mean device logins or cloud logins.
- **Ask one question at a time.** Ask for a single task or type of information at a time. Don't expect the AI model to perform several unrelated tasks at once. You can always ask follow-up questions instead of combining unrelated asks into a single prompt.
- **Be specific.** If you know anything about the data you're looking for, provide that information in your question.

### How the assistant finds your data

The Threat Hunting Assistant discovers the data available in your environment as it works, instead of using a fixed list of tables. For each question, it:

1. Lists the tables you have access to.
2. Inspects the schema of the tables that look relevant.
3. Selects the tables needed to answer the question, and joins them when more than one is required.

This includes custom tables in your Microsoft Sentinel workspace.

Discovery follows your own permissions, so the assistant only reaches data that you can already query in advanced hunting. It runs read-only queries and can't run commands that change data or configuration.
