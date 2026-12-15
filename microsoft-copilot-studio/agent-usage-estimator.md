---
source: https://learn.microsoft.com/microsoft-copilot-studio/agent-usage-estimator
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "k+m2O1K7ooYAyh1rYRPh4AyDvbE="
last_modified: Fri, 04 Dec 2026 02:36:19 GMT
learn_updated_at: 2026-09-14T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-usage-estimator
sha256: 0f229ef79062fa3f671434a6a6cd60daad6df5f6119e960c9a61636b2caf70b8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Agent usage estimator - Microsoft Copilot Studio

Note

This article describes features used in agents or agent flows powered by the [standard harness](harnesses-overview#standard-harness).

## Overview

The [Microsoft agent usage estimator](https://microsoft.github.io/copilot-studio-estimator/) is a transparent, client-facing tool that helps organizations forecast their monthly Copilot credit consumption across multiple AI agents in Microsoft Dynamics 365 and Copilot Studio.

### What is the agent usage estimator?

The estimator provides real-time credit consumption calculations based on your specific usage patterns, agent configurations, and feature selections. It supports multiple agent types across:

- **Copilot Studio**: Custom employee-facing (B2E) and customer-facing (B2C) agents
- **Dynamics 365 Sales**: Sales Qualification Agent
- **Dynamics 365 Service**: Case Management, Customer Intent, and Quality Evaluation Agents
- **Dynamics 365 Finance**: Account Reconciliation Agent
- **Dynamics 365 Supply Chain Management**: Supplier Communications Agent

### What should I use this tool for?

✅ **Appropriate for the following use cases:**

- Forecasting monthly Copilot credit consumption for budget planning.
- Comparing costs across different agent configurations and complexity scenarios.
- Understanding how feature usage impacts credit consumption.
- Testing low, medium, and high volume scenarios before purchase.
- Generating PDF reports for procurement approval and stakeholder review.
- Aggregating costs for multiple agents across departments or business units.

❌ **Not appropriate for the following use cases:**

- Create definite pricing quotes or contractual commitments.
- Guarantee cost forecasts (actual consumption might vary).
- Replace official Microsoft pricing calculators.
- Track historical usage (this tool only provides forward-looking estimates).

### Important disclaimers

- **This estimator provides informational estimates only and makes no guarantees of final costs.**
- Actual credit consumption depends on real-world usage patterns, which might differ from estimates.
- Monthly volumes can fluctuate based on seasonality, business growth, and operational changes.
- Feature adoption rates and user behavior can affect consumption.
- Don't use this tool as a pricing calculator for definite forecasts of monthly expenses.
- To account for variance, always add a 10-20% buffer above estimates.

### How to monitor actual consumption

After purchase, customers can monitor real credit consumption in the [Power Platform admin center](https://admin.powerplatform.microsoft.com/) under Licensing. This feature helps you to:

- Track actual versus estimated consumption
- Set up alerts for consumption thresholds
- Adjust configurations based on real data
- Purchase extra credits as needed

## Get started

### Select agent categories

Choose one or more categories to filter available agent types:

- Copilot Studio Custom
- Dynamics 365 Sales
- Dynamics 365 Service
- Dynamics 365 Finance
- Dynamics 365 Supply Chain Management
- Microsoft 365

### Add agents

Select the **+** button on agent cards to add them to your estimate. You can add multiple instances of the same agent type with different configurations.

### Configure each agent

Expand agent configuration cards and enter your specific parameters. The agent-specific sections explain all inputs in detail.

### Review results

The right panel displays:

- **Total monthly credits** across all agents
- **Breakdown by activity type** (knowledge, actions, flows, and more)
- **Per-agent details** (expand to see individual contributions)

### Export results

Use the **"Download Results"** button to generate a PDF report containing all configurations and estimates for stakeholder review.

## Multi-agent estimation

### Add multiple agents

The estimator supports configuring multiple agents simultaneously. This feature is useful when:

- Different departments use different agent types (Sales uses SQA, Service uses CMA)
- You want to compare costs across scenarios (high volume vs low volume)
- You need aggregate budget forecasts across the organization

### Add an Agent

1. Select agent categories.
2. Select the **"+"** button on an agent card.
3. The agent configuration appears as an expanded card.
4. Configure the agent parameters.
5. The results update automatically in the right panel.

### Manage multiple agents

- **Duplicate:** Create a copy with the same configuration. This option is useful for scenario comparison.
- **Remove:** Delete an agent from your estimation.
- **Expand/Collapse:** Show or hide configuration details.
- **Rename:** Select the agent name to customize it (for example, "Sales Team - High Volume").

### Aggregate results

The results panel shows:

- **Total credits and cost:** Sum across all configured agents.
- **Breakdown by type:** Credits grouped by activity category, such as knowledge, actions, and flows.
- **Per-agent details:** Expand to see individual agent contributions.

Note

The Sales Qualification Agent (SQA), Case Management Agent (CMA), Customer Intent Agent (CIA), Quality Evaluation Agent (QEA), Supplier Communications Agent (SCA), and Account Reconciliation Agent (ARA) use specialized calculation structures. They contribute only to total credits, not to detailed category breakdowns.

## Export results

### PDF export

Select the **Download Results** button to generate a PDF that contains:

- Summary of all configured agents.
- Input parameters for each agent.
- Credit breakdown by activity type.
- Total monthly credits and cost estimate.
- Timestamp and disclaimer.

### Use exported PDFs

Use PDFs for the following purposes:

- **Procurement approval:** Submit with purchase requisitions.
- **Stakeholder review:** Share with finance, IT, and business unit leaders.
- **Scenario comparison:** Export multiple configurations (low, medium, and high volume).
- **Budget planning:** Attach to annual budget proposals.

## Best practices

### Estimation accuracy

✅ **Do:**

- Inform volume estimates by using historical data from the past three to six months.
- Test low, medium, and high volume scenarios to bracket costs.
- Add a 10-20% buffer for unexpected variance.
- Update estimates quarterly as business conditions change.
- Involve actual users, such as sales reps and service agents, in the configuration process.

❌ **Don't:**

- Use aspirational volumes without validation.
- Assume 100% feature adoption on day one.
- Ignore seasonal fluctuations, such as holiday support volumes and end-of-quarter sales surges.
- Treat estimates as guaranteed pricing quotes.

### Configuration tips

1. **Start conservative:** Begin with lower percentages for feature usage and increase as adoption grows.
2. **Validate assumptions:** Ask "How many leads, cases, or conversations did we handle last month?" rather than guessing.
3. **Consider phased rollout:** Start with one team or region, measure actual consumption, then expand.
4. **Monitor and adjust:** Compare estimated versus actual consumption each month in the Microsoft 365 admin center.

## Frequently asked questions

### Is this estimate guaranteed?

No. This estimate is for informational purposes only. Actual consumption depends on real-world usage patterns, which might differ from the estimate.

### Where can I track actual credit consumption?

In the Microsoft 365 admin center, under [billing and usage reports](requirements-messages-management#view-copilot-credit-consumption). You can set up consumption alerts and monitor trends.

### What happens if I run out of credits?

Agents stop processing until you purchase more credits. Buy 10-20% more than the estimate as a buffer.

### Can I mix different agent types?

Yes! The estimator supports multiple agents. For example, add both SQA (sales) and CMA (service) agents to see combined organizational costs.

### How do I purchase Copilot Credits?

Select **Buy Copilot Credits** in the estimator. It links to the Microsoft 365 purchasing page (SKU: CFQ7TTC0LH1F).

### Do credits roll over month to month?

Check your specific licensing agreement. Some credit purchases roll over, while others are use-it-or-lose-it monthly allocations.

Important

This estimator provides informational estimates only and makes no guarantees of final costs. Actual credit consumption depends on real-world usage patterns. Always monitor actual consumption in the Microsoft 365 admin center and adjust budgets accordingly. Don't use this tool as a pricing calculator or for creating definite forecasts of monthly expenses.
