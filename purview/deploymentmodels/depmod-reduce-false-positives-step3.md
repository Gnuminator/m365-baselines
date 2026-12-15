---
source: https://learn.microsoft.com/purview/deploymentmodels/depmod-reduce-false-positives-step3
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8KpN5crvz7UB/T5oizXsDOV3sAA="
last_modified: Wed, 09 Dec 2026 06:49:16 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-reduce-false-positives-step3
sha256: 62b6fbaeea2231542d510d79c5bbdea3be2ee998160161853315df85898b6b16
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Step 3: Use trainable classifiers for complex content - Reduce false positives

This guide is divided into four steps:

- [Introduction](depmod-reduce-false-positives)
- [Step 1: Configure pattern-based sensitive data detection](depmod-reduce-false-positives-step1)
- [Step 2: Implement Exact Data Match for precise matching](depmod-reduce-false-positives-step2)
- Step 3: Use trainable classifiers for complex content (this article)
- [Step 4: Apply document fingerprinting for templates](depmod-reduce-false-positives-step4)

![Screenshot of Reduce false positives by using SITs and advanced classifiers - Blueprint.](../media/blueprint-false-positives.png)

Use trainable classifiers when you need to identify organization-specific or proprietary content that built-in sensitive information types (SITs) or Microsoft-pretrained classifiers can't reliably detect. Trainable classifiers use machine learning to identify document patterns, providing a customizable and intelligent approach to complex data types.

## Choose from built-in pretrained classifiers

Use the pretrained ready-to-use trainable classifiers provided by Microsoft. Identify which trainable classifier suits your use case, test it with your sample data to validate that it meets your requirement, and start using it in your policies with no extra effort of manual setup and fine-tuning.

If the built-in trainable classifiers don't meet your needs, create your own custom classifiers based on relevant documents from your organization.

To learn more, see [Learn about trainable classifiers](../trainable-classifiers-learn-about).

## Seed custom classifiers with a large, diverse set of samples

Train your custom classifier with an adequate number of positive and negative samples of the type of content you want it to detect. If some of the trainable classifiers that Microsoft provides in Microsoft Purview are relevant to your needs but don't provide the necessary accuracy in your environment, use them to detect a large set of documents that are correct matches. Collect them in one location (removing the false positives and adding manually identified relevant documents). Use unrelated documents and documents that were incorrectly matched by the original classifier as negative examples.

This approach ensures that the training set accounts for your specific jargon, names, and other relevant aspects of your information.

To learn more, see [Get started with trainable classifiers](../trainable-classifiers-get-started-with).

## Provide match and nonmatch feedback for identified items

Like the case of SITs, provide regular feedback for each item matched to a trainable classifier to improve the classifier accuracy. If the classifier detects many false positives, remove the custom classifier and create it afresh with a larger and more precise sample data set.

## Combine trainable classifiers with SITs for more accuracy

Use the hybrid approach of blending machine learning (with trainable classifier) and rule-based pattern matching (with [SIT](../sit-sensitive-information-type-learn-about)) to attain higher accuracy. For example, to identify sensitive business contracts exceeding $100K value, pair the pretrained `Business Context` trainable classifier with a custom SIT that detects contract sums over $100K. You can use these classifiers in [DLP policies](../dlp-create-deploy-policy) for comprehensive data protection.

## Summary

At the end of this step, your organization has:

- Built-in pretrained classifiers evaluated and deployed where applicable.
- Custom trainable classifiers created with a diverse set of positive and negative samples.
- Feedback loop established to continuously improve classifier accuracy.
- Hybrid approach combining trainable classifiers with SITs for higher accuracy.
