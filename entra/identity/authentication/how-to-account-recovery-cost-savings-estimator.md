---
source: https://learn.microsoft.com/entra/identity/authentication/how-to-account-recovery-cost-savings-estimator
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "uBhYHs3jtdTeMwHSbR7OGRtsn44="
last_modified: Tue, 08 Dec 2026 03:16:02 GMT
learn_updated_at: 2026-12-07T18:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-account-recovery-cost-savings-estimator
sha256: 278add7f96ca9ae9fcbd3f3db6aa88d2add064c27c57a22f1dae4cc8cbd3df7b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Estimate Cost Savings for Account Recovery in Microsoft Entra ID - Microsoft Entra ID

The cost savings estimator helps organizations understand the potential financial and productivity benefits of enabling account recovery in Microsoft Entra ID. This tool compares the cost and time impact of traditional help desk recovery versus self-service recovery, providing an estimate of:

- Monthly cost savings
- Time gained per month

Important

Savings shown are estimates based on industry averages and **aren't guaranteed amounts**. Actual savings might vary depending on your subscription, licensing, and internal cost structures.

## How the cost savings estimator works

The estimator calculates:

- Monthly cost savings: The difference between help desk and self-service recovery costs.
- Time gained per month: The reduction in productivity time that's lost when users recover accounts.

### Inputs

You provide the values from the following table.

| Field | Description |
| --- | --- |
| Total users in your organization | Number of active users who may require account recovery. (Defaults to total number of enabled users in the tenant) |
| Percentage of monthly recoveries | Estimated percentage of users needing account recovery each month. |
| Average cost for Mid-tier help desk | Typical cost per recovery handled by help desk (industry average: $60). |
| Productivity time lost (minutes) | Average time a user is unable to work during recovery. *Help desk scenario*: longer (for example, 60 minutes) *Self-service scenario*: shorter (for example, 5 minutes) |

### Outputs

The tool displays two comparison panels:

- Traditional Help Desk: shows total monthly cost and time lost based on your inputs.
- Self-Service Account Recovery (SSAR): shows reduced cost and time lost when using self-service recovery.

At the bottom, you’ll see:

- Monthly cost savings: estimated dollar savings.
- Time gained per month: productivity hours regained.

## Use the estimator

1. Enter your organization’s user count and recovery percentage.
2. Adjust cost and time values to reflect your environment.
3. Compare totals for help desk compared to self-service recovery.
4. Use the savings estimate to:
    - Build a business case for self-service account recovery adoption.
    - Communicate ROI to stakeholders.
    - Plan operational improvements.

## Best practices

- Use realistic values based on your internal help desk costs and recovery times.
- Revisit estimates periodically as user counts and recovery patterns change.
- Combine data with licensing and subscription details for accurate ROI calculations.

## Example of cost savings estimate

For an organization with:

- 112 users
- 3% monthly recoveries
- Help desk cost: $60 per recovery, 60 minutes lost
- Self-service cost: $2 per recovery, 5 minutes lost

Estimated savings:

- $195 per month
- 3.1 hours regained per month
