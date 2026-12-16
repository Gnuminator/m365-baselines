---
source: https://learn.microsoft.com/microsoft-365/copilot/connectors/amazon-s3-troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vVYYTEYR12NUJQiW/93lm84Dyog="
last_modified: Sat, 05 Dec 2026 08:29:10 GMT
learn_updated_at: 2026-09-25T16:04:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/amazon-s3-troubleshooting
sha256: a92e112fd25f744183f97a948cece1cc66d7e0238c634e016e2fdb9438187ae1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Amazon S3 connector troubleshooting - Microsoft 365 Copilot connectors

This article provides troubleshooting guidance for common errors you might encounter when deploying or managing the Amazon S3 Microsoft 365 Copilot connector. The connector indexes content from Amazon S3 buckets into Microsoft 365, enabling Copilot, Copilot Search, and Microsoft Search to surface relevant files directly within apps like Microsoft Teams, Outlook, and SharePoint.

## Amazon S3 connector troubleshooting

The following table lists common errors and recommended troubleshooting steps.

| Error message or issue | Description | Recommended action |
| --- | --- | --- |
| **Authorization failed** | The connector can't validate the AWS credentials. | Verify that the Access Key ID and Secret Access Key are correct. Ensure the IAM user has the **AmazonS3ReadOnlyAccess** policy attached. |
| **Bucket not found** | The specified bucket name doesn't exist or is inaccessible. | Confirm the bucket name is spelled correctly and that the IAM user has permission to access it. |
| **No content indexed** | The connector completes setup but no content appears in Microsoft 365. | Check that the bucket contains supported file types. Use the **Preview results** feature to verify content visibility. |
| **Owner field missing** | The **Owner** field is no longer returned in the schema. | Amazon S3 no longer returns the **DisplayName** of the **Owner** field. Remove or ignore this field in schema mappings. |
| **Sync failures** | The connector fails during scheduled sync. | The Amazon S3 connector supports only full crawl. Ensure the sync interval is configured correctly and that the bucket is accessible during sync. |
| **Access denied to objects** | Some objects in the bucket aren't indexed. | Ensure all objects are publicly accessible or have permissions that allow the IAM user to read them. |
| **Preview results empty** | No data appears during preview. | Confirm that the bucket contains files and that the IAM user has read access. Try a different bucket or file path. |
