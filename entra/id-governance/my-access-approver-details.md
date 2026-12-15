---
source: https://learn.microsoft.com/entra/id-governance/my-access-approver-details
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "urLvVhk8i0lLVUdeufiO8uN7/o4="
last_modified: Sat, 05 Dec 2026 09:51:17 GMT
learn_updated_at: 2026-06-23T17:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/my-access-approver-details
sha256: 73b72883e9ba02ccf8beab40e4cfc19041992678fa1fe476f470b05d5cf9eb3b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Requestor Visibility of Approver Details - Microsoft Entra ID Governance

Note

This feature will be widely available beginning in September 2025.

Admins can control whether requestors see approver details for pending access package requests in the [My Access](https://myaccess.microsoft.com) portal. You can set this option at the access package level, or at the tenant level (default for all packages). The access package setting overrides the tenant setting when explicitly set to Yes or No.

## Tenant-level setting (applies to all access packages by default)

Use this setting to define the default behavior for all access packages in your tenant. This setting applies to **members only** and can be overridden by the access package-level setting.

1. In the Microsoft Entra admin center, go to **Identity Governance** &gt; **Entitlement management** &gt; **Control configurations**.
2. Under **My Access settings for end users**, find **Show approver details to members on pending access package requests.**
3. Choose the desired behavior:

    - **Checked** – All members (excluding guests) will see their approver’s name and email address on pending access package requests in My Access.
    - **Unchecked** – Members won’t see approver details by default.
4. Select **Save**.

Note

- The tenant setting applies to all access packages by default but can be overridden on a per-package basis via Advanced request settings.
- To show approver details to guests and connected organization users, set the access package-level setting to Yes.
