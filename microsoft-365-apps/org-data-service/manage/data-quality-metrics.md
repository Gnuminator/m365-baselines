---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/manage/data-quality-metrics
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "daUZPPepuw+zuizDre6Vl7djsio="
last_modified: Sat, 05 Dec 2026 21:19:32 GMT
learn_updated_at: 2026-10-07T02:52:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/manage/data-quality-metrics
sha256: 33ecec2d8edc139de55f18df8ac94cc4db549dd09baefbbd30d3a89e996eff71
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to understand and improve data quality metrics - Microsoft 365 Apps

Your organizational data describes the people at your organization, what they do, where they sit, and who they report to. Microsoft 365 apps use that data to answer questions about people and teams.

Microsoft 365 Organizational Data Service measures the quality of two kinds of data:

1. The health of the **manager hierarchy**
2. The health of each **user attribute**

## Manager hierarchy

The manager hierarchy is the shape of your organization. Starting from each person's relationship to their manager, it builds a tree: everyone's team, reports, peers, and management chain, from the highest level of the organization to the lowest.

Apps rely heavily on the hierarchy. When someone asks Microsoft 365 Copilot about "my team" or "my organization," the agent uses the manager hierarchy to determine who to include. When a leader opens a reporting-group view in Insights, it uses the manager hierarchy to collect their direct and indirect reports. When Org Explorer shows where a person sits in their reporting structure, it's drawing the manager hierarchy.

### What gets measured

#### Hierarchy completeness

**Hierarchy completeness** is the percentage of employees with a complete, resolved manager chain, or people who can be traced all the way up through valid manager relationships.

Three kinds of problems break that chain:

| Issue | What it means |
| --- | --- |
| Missing manager | The person has no manager value at all. |
| Unresolved manager | A manager value exists, but it doesn't resolve to a person in Microsoft Entra ID. |
| Reporting loop | Two or more people report to each other in a cycle, so the chain never reaches the top. |

The count of people with one of these three problems is often different than the count of people who are missing a fully resolved chain. An issue with one person's manager ID can affect the hierarchy completeness not only for themselves, but for everyone who reports to them.

The missing, unresolved, and looping counts can overlap. One person can be caught by more than one, so these categories aren't a breakdown of the affected total. Treat them as separate issue categories that each need attention.

#### Hierarchy structure

A healthy organization resolves into one connected tree. Every additional tree is a fragment cut off from the main hierarchy.

Two structural figures tell you whether that's the case:

- **Tree count** — the number of separate hierarchy trees. Most healthy organizations have one tree, although complex organizations might have more.
- **Share of employees in the largest tree** — what fraction of your people the main hierarchy contains.

Most organizations have one dominant tree covering most of the population. Many small trees of similar size, or a largest tree covering only 50 to 70 percent of your people, isn't common and is worth reviewing.

Unlike a missing manager value, an unusual structure isn't automatically an error, especially if you've resolved the list of manager issues. Subsidiaries that genuinely report separately, or contractor populations on different chains, produce the same signal. You're the best judge of whether the observed structure matches your real organization.

### Why to prioritize resolving hierarchy gaps

For most organizations, a healthy manager hierarchy is the single most important thing to get right, because almost every app that uses people data relies on it to represent relationships, and because people trust the data more when it reflects their knowledge of their organization.

Fixing just a few issues can improve the experience for many users. When a senior leader's manager link is broken, everyone who reports up through that leader falls out of the org-wide tree. A single bad value can create a missing branch representing hundreds or thousands of people. Fixing that value resolves the hierarchy for everyone impacted.

[![Screenshot that shows the manager hierarchy health scores.](media/data-quality-metrics/manager-hierarchy-health.png)](media/data-quality-metrics/manager-hierarchy-health.png#lightbox)

## User attribute

### Attribute coverage

Coverage is the percentage of people for whom an attribute has a value. A job title attribute with 89 percent coverage means 89 out of every 100 people in the measured population have a job title.

#### How low coverage impacts users

Low coverage produces incomplete filtering, grouping, and profile results. If someone asks for a breakdown of a population by office location and only half the people have a location, the answer covers half the population.

### Unique values

Unique values, sometimes called "cardinality," is the number of distinct values an attribute holds. The number of unique values can impact how useful the data is for answering questions that require aggregation.

Coverage alone isn't health. A field can be complete and still be useless.

#### Undifferentiated attributes

When an attribute has only one distinct value, it's not useful for segmentation, because every person has the same value.

#### Fragmented attributes

When an attribute has so many distinct values that the typical value describes very few people, it also becomes difficult to use for segmentation. It results in too many segments to list, each containing few users. Often this happens for free text fields, and fragmented fields often have similar or overlapping values that should be consolidated.

Fragmentation can usually be fixed by transforming data you already have rather than importing something new. Mapping free-form job titles onto a smaller set of job families gives you a broad lens alongside the narrow one, so people can zoom out from a specific role to a function.

Some attributes are supposed to have a distinct value per person. An employee identifier with one value for every employee is working as intended. Cardinality flags describe attributes meant for grouping, not identifiers.

[![Screenshot that shows attribute health metrics.](media/data-quality-metrics/attribute-health.png)](media/data-quality-metrics/attribute-health.png#lightbox)

## How to improve data quality

Organizational data reaches Microsoft 365 from several possible sources, including Microsoft Entra ID, Copilot connectors for people data, the Microsoft 365 Organizational Data Service, and SharePoint User Profile. The way each source is configured determines how each source supplies attributes.

A quality report tells you what's wrong, not where to correct it. A data quality report doesn't identify which source supplied any particular value. Corrections generally belong in the authoritative source that supplies the attribute. The first step, therefore, is to talk to the team that owns your people-data pipeline rather than making an edit yourself.

In other words:

- Use the issue categories to scope the conversation. "1,000 unresolved manager references" is a far more actionable request than "our hierarchy is broken."
- Expect to verify rather than predict. Confirming how many people a specific fix reconnects, or that a health label has changed, takes a refreshed assessment after the corrected data flows through the source.
