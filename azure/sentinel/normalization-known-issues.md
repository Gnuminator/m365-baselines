---
source: https://learn.microsoft.com/azure/sentinel/normalization-known-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ntuv4D/mXzjDpwGdNtwsEvl0MZU="
last_modified: Sat, 05 Dec 2026 09:20:25 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/sentinel/normalization-known-issues
sha256: ec87dd702b386245edef040f06c427c5981b56caf33f0ea4ffe77d4f2a59170b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Advanced Security Information Model (ASIM) known issues

The following are the Advanced Security Information Model (ASIM) known issues and limitations:

## Sentinel data lake

ASIM query time parsers are not supported for lake explorer and KQL jobs.

## Performance challenges

ASIM based queries over a long time range, and which don't use filtering parameters, may be slow. Parsing is a resource-intensive operation, and when applied to a large, unfiltered, dataset, it's expected to be slow.

If you encounter performance issues:

- When using an interactive query, make sure to set the time picker to time range needed.
- Use parser filters. Most importantly use the `starttime` and the `endtime` filter parameters.

## The ingest\_time() function isn't supported

The `ingest_time()` function reports the time at which a record was ingested into Microsoft Sentinel, which may be different from `TimeGenerated`. This information is commonly used in queries that take into account ingestion delays. The `ingest_time()` has to be used in the context of a specific table and doesn't work with ASIM functions, which unify many different tables.

## Misleading informational message

In some cases when using ASIM parser functions, usually when there are no results to the query, the following information message is displayed.

![Screenshot of ASIM-related misleading informational message.](media/normalization/asim-error-message.png)

While the message is alarming, it's informational only, and the system behaved as expected. ASIM functions combine data from many sources, regardless of whether they're available in your environment or not. The message suggests that some of the sources aren't available in your environment.
