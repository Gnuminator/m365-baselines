---
source: https://learn.microsoft.com/azure/defender-for-cloud/implement-security-recommendations
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "JeoGT/a2NJijZWze5EnwzvIy/O8="
last_modified: Fri, 04 Dec 2026 08:20:31 GMT
learn_updated_at: 2026-09-22T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/azure/defender-for-cloud/implement-security-recommendations
sha256: a0e856bc5fd066655b157b142f2733bb016463a5fb10554984ad973c1172fde8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remediate Security Recommendations in Defender for Cloud - Microsoft Defender for Cloud

When you use Defender for Cloud to help protect your resources and workloads, it assesses them against built-in and custom security standards that you enable in your Azure subscriptions, Amazon Web Services (AWS) accounts, and Google Cloud Platform (GCP) projects. Based on these security assessments, security recommendations provide practical steps to remediate security issues and improve your security posture.

You can remediate security recommendations in your Defender for Cloud deployment.

Before you attempt to remediate a recommendation, review it in detail. See [review security recommendations](review-security-recommendations).

## Remediate a recommendation

By default, recommendations are prioritized based on the risk level of the security issue.

In addition to risk level, prioritize the security controls in the default [Microsoft cloud security benchmark](concept-regulatory-compliance) standard in Defender for Cloud. The security controls in this standard affect your [Microsoft Secure Score](secure-score-security-controls).

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Go to **Microsoft Defender for Cloud** &gt; **Recommendations**.

    [![Screenshot of the recommendations page that shows all the affected resources by their risk level.](media/implement-security-recommendations/recommendations-page.png)](media/implement-security-recommendations/recommendations-page.png#lightbox)
3. Select a recommendation.
4. Select **Take action**.
5. Locate the **Remediate** section and follow the remediation instructions.

    [![Screenshot that shows manual remediation steps for a recommendation.](media/implement-security-recommendations/remediate-recommendation.png)](media/implement-security-recommendations/remediate-recommendation.png#lightbox)

## Use the Fix option

To simplify the remediation process, a button labeled **Fix** might appear in a recommendation. The **Fix** button helps you quickly remediate a recommendation on multiple resources. If there isn't a **Fix** button in the selected recommendation, then you can't apply a quick fix. Follow the presented remediation steps to address the selected recommendation.

1. Sign in to the [Azure portal](https://portal.azure.com).
2. Go to **Microsoft Defender for Cloud** &gt; **Recommendations**.
3. Select a recommendation to remediate.
4. Select **Take action** &gt; **Fix**.

    [![Screenshot that shows recommendations with the Fix action.](media/implement-security-recommendations/microsoft-defender-for-cloud-recommendations-fix-action.png)](media/implement-security-recommendations/microsoft-defender-for-cloud-recommendations-fix-action.png#lightbox)
5. Follow the rest of the remediation steps.

After remediation finishes, it can take several minutes for the recommendation status to update.

## Use automated remediation scripts

Security admins can also fix issues at scale with automatic script generation in AWS and GCP CLI script language. When you select **Take action** &gt; **Fix** on a recommendation where an automated script is available, an automated remediation script window opens.

[![Screenshot that shows recommendations with the automated remediation script.](media/implement-security-recommendations/automated-remediation-scripts.png)](media/implement-security-recommendations/automated-remediation-scripts.png#lightbox)

To remediate the selected recommendation, copy and run the script.
