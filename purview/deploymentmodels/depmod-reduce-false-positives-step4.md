---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-reduce-false-positives-step4
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "teZq1k21GPI1PpJlLIZvn5lnlP0="
last_modified: Wed, 09 Dec 2026 01:20:29 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-reduce-false-positives-step4
sha256: 5054d35d080f792a58fa0e57aa42635e6005ed744e54a775a4eaca75e97adc99
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 4: Apply document fingerprinting for templates - Reduce false positives

This guide is divided into four steps:

- [Introduction](depmod-reduce-false-positives)
- [Step 1: Configure pattern-based sensitive data detection](depmod-reduce-false-positives-step1)
- [Step 2: Implement Exact Data Match for precise matching](depmod-reduce-false-positives-step2)
- [Step 3: Use trainable classifiers for complex content](depmod-reduce-false-positives-step3)
- Step 4: Apply document fingerprinting for templates (this article)

![Screenshot of Reduce false positives by using SITs and advanced classifiers - Blueprint.](../media/blueprint-false-positives.png)

Use the document fingerprinting technique to detect specific document templates or fixed-format documents that have a consistent structure. Document fingerprinting is most useful when your organization has standardized templates for contracts, invoices, RFPs, or other business forms containing sensitive data.

To learn more, see [About document fingerprinting](../sit-document-fingerprinting).

## Choose a small number of high-value assets

To choose what to fingerprint, identify the high-value or highly sensitive documents that are well-known within your organization. Fingerprint these documents at either "full match" or "high match" rates so you can detect either identical copies of these documents or closely matching variations as they move within or outside the organization.

## Use partial matching to detect modified or partial versions

Tune your fingerprint sensitive information type (SIT) to detect content that has a partial match with the fingerprint. This tuning covers cases where there are slight modifications to the standard template on which the fingerprint is defined. For instance, if you want Microsoft Purview to flag items that are at least a 50% match to the fingerprint, define confidence levels as:

- **Low**: 50% match and above
- **Medium**: 70% match and above
- **High**: 90% match and above

## Adjust confidence level based on real-world results

If you see many false positives, increase the minimum match threshold and adjust the confidence levels. If you see many false negatives, lower the match threshold. Make this adjustment regularly by carefully analyzing the matched items. For more information about how confidence levels affect [DLP policy](../dlp-create-deploy-policy) rule matching, see [Data Loss Prevention policy reference](../dlp-policy-reference).

## Set high confidence level value to exact for exact matching

Choose an exact match in document fingerprinting when you're dealing with highly structured, critical documents that require precise identification without room for variation. Otherwise, define a high rate rather than use full rate, since some forms of document conversion (for example, transcription as PDF, addition of a header or footer, or upgrade to a newer file format) can introduce minor modifications that prevent matching at 100%.

## Summary

At the end of this step, your organization has:

- High-value document templates identified and fingerprinted.
- Partial matching configured to detect modified or partial versions of templates.
- Confidence levels tuned based on real-world results to balance false positives and false negatives.
- Exact matching configured for critical documents requiring precise identification.

By following this blueprint, you can strategically apply Microsoft Purview's classification technologies - sensitive information types (SITs), Exact Data Match (EDM), trainable classifiers, and document fingerprinting - across different scenarios to maximize detection accuracy while reducing friction.
