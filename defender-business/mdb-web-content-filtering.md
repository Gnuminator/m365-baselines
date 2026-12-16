---
source: https://learn.microsoft.com/defender-business/mdb-web-content-filtering
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "IUb9ADM9Kor3T4EAAHtBF/BktKE="
last_modified: Sat, 05 Dec 2026 09:20:50 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-web-content-filtering
sha256: 32082527b1eb37d99e9c4f0c6bf4b8e620135a14abb515e7331ca7c3e3834c4a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Web Content Filtering in Microsoft Defender for Business - Microsoft Defender for Business

Web content filtering enables your security team to track and regulate access to websites based on content categories. When you set up your web content filtering policy, you enable web protection for your organization.

Web content filtering is available on the major web browsers, with blocks performed by Microsoft Defender SmartScreen for Microsoft Edge and Network Protection for Chrome, Firefox, Brave, and Opera. For more information, see [Prerequisites for web content filtering](/en-us/defender-endpoint/web-content-filtering#prerequisites).

In Defender for Business, you can have one web content filtering policy applied to all users.

## Set up web content filtering

Before you begin, make sure your environment meets the [prerequisites for web content filtering](/en-us/defender-endpoint/web-content-filtering#prerequisites).

Use the following steps to create a web content filtering policy:

1. In the [Microsoft Defender portal](https://security.microsoft.com), go to **Settings** &gt; **Endpoints** &gt; **Rules** &gt; **Web content filtering**, and then select **+ Add policy**.
2. Specify a name and description for your policy.
3. Select the web content filtering categories to block, such as **Adult content**, **High bandwidth**, **Legal liability**, or **Leisure**. Don't select **Uncategorized**. Use the expand icon to fully expand each parent category, and then select specific web content categories.

    To set up an audit-only policy that doesn't block any websites, don't select any categories.
4. Apply the policy to all users. Scoping to specific devices isn't available in Defender for Business.
5. Review the summary and save the policy. The policy refresh might take up to two hours to apply to your organization's devices.

To learn more about web content filtering, see [Web content filtering](/en-us/defender-endpoint/web-content-filtering).

## Categories for web content filtering

Not all websites in the following categories are malicious. These websites might cause problems for your company due to compliance regulations, bandwidth usage, or other concerns.

Start with an audit-only policy to better understand whether your security team should block any website categories. You can edit your policy later.

The following table describes web content categories you can choose for your web content filtering policy:

| Category | Description |
| --- | --- |
| **Adult content** | Sites that are related to cults, gambling, nudity, pornography, sexually explicit material, or violence |
| **High bandwidth** | Download sites, image sharing sites, or peer-to-peer hosts |
| **Legal liability** | Sites that include child abuse images, promote illegal activities, foster plagiarism or school cheating, or that promote harmful activities |
| **Leisure** | Sites that provide web-based chat rooms, online gaming, web-based email, or social networking |
| **Uncategorized** | Sites that have no content or that are newly registered.  As a best practice, don't select **Uncategorized**. |
