---
source: https://learn.microsoft.com/copilot/manage/manage-use-case-classification-privacy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BOQ4ZTPa2DfSwsHpkDn2EKLBZ3g="
last_modified: Fri, 04 Dec 2026 04:21:49 GMT
learn_updated_at: 2026-11-19T17:27:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/manage-use-case-classification-privacy
sha256: 42c0911fa7207c54e5238c152952e9085900002fad31d7c0dfd3570f21fd4aec
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage use case classification privacy

Use case classification provides privacy controls for both administrators and users. Use them to align with your organization's requirements, including any local data protection obligations or Works Council guidelines. Use case classification is on by default for all eligible users unless a policy turns it off or a user opts out.

## User controls

Users can turn use case classification on or off using the **Data and privacy** tab in the Microsoft profile editor. When a user turns off use case classification, AI won't classify that user's work activity.

## Admin controls

Admins can use Feature access management (FAM) to control use case classification for the entire organization, specific groups, or individual users. Use case classification is on by default for all eligible users unless a policy turns it off. For more information, see [Feature Access Management](/en-us/viva/feature-access-management).

You can use admin controls to:

- Turn off use case classification completely for your organization or for specific users or groups.
- Turn off use case classification by default for your organization or for specific users or groups while still allowing users to opt in from their profile.

Note

This control restricts use case classification for Microsoft AI experiences like Microsoft 365, Copilot, Cowork and Microsoft Agents. This does not apply to classification for user activity in custom agents or third-party Agents.

## Turn off use case classification for users or groups

1. Sign in to the **Microsoft 365 admin center** as the **Global Administrator** or **AI Administrator**.
2. In the left navigation, select **Settings**.
3. Select **Viva**.
4. Select **Viva settings**.
5. Select **Feature access management**. Alternatively, you can search for **Feature access management** from the search bar.
6. Select the **Use case classification** tab and select **Add a policy**.
7. Set up the policy as per your needs. Choose the **Use case classification** app and the **Use case classification** feature. Select the scope of the policy (specific groups, or individual users), choose the access setting, and then save the policy.

![Screenshot of the use case classification policy setup form with scope and access settings.](media/use-case-classification/use-case-classification-policy-setup.png)

Note

To turn off use case classification for all users in your tenant, you can create a security group with all users and add that group to your policy.

Once a user is opted out, we will stop classifying use cases for that user and sharing their use case data with all Microsoft experiences within 24 hours.

## Responsible AI

Use case classification aligns with Microsoft's commitment to responsible AI. For answers to frequently asked questions about the data this capability uses, its intended uses, limitations, evaluation, and operational controls, see the [Responsible AI for use case classification FAQ](use-case-classification-responsible-ai-faq)
