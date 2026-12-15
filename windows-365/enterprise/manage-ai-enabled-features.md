---
source: https://learn.microsoft.com/windows-365/enterprise/manage-ai-enabled-features
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "wbeONE4HauVrlIWpTYSHxztSS/o="
last_modified: Sat, 05 Dec 2026 08:16:11 GMT
learn_updated_at: 2026-11-04T21:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/manage-ai-enabled-features
sha256: 095f2b1c24d4903d72784a61069516078c6113faf8e040a37d696b47ffa2ddc8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage AI-enabled features (Frontier Preview)

## Introduction

This article explains how to set up, validate, and manage AI-enabled features on your Cloud PC. To learn more about AI-enabled Cloud PCs, including minimum requirements that must be met before following instructions in this article, see [AI-enabled Cloud PC (Frontier Preview) | Microsoft Learn](ai-enabled-cloud-pcs).

## Assign AI-enablement to Cloud PCs in Intune

Once your Cloud PCs meet the minimum AI-enabled Cloud PC requirements, you can assign AI-enablement to Cloud PCs in Intune to get related features.

To assign AI-enablement to your Cloud PCs:

1. In Intune, navigate to the **Devices** tab.
2. Under **Manage Windows 365 Cloud PCs,** navigate to the **Cloud PC Settings.**
3. Select the **Create** button.
4. Select the **Cloud PC configurations** option from the dropdown.
5. Add a **Name** and **Description** (optional).
6. On the **Configuration settings** tab, select **Enable** for the **AI-enabled features** setting.
7. Follow on screen prompts until you reach the **Assignments** tab.
8. Selects user groups to target. (Remember that their devices must meet all [Cloud PC specifications](ai-enabled-cloud-pcs#cloud-pc-specifications).)
9. Proceed to the **Review + create** tab and select **Create**.
10. Wait up to 48 hours for AI-enablement processes to finish on targeted Cloud PCs.
11. On the Cloud PC, select **Check for updates**, install pending updates that appear, and restart your Cloud PC. Repeat this step (keep checking for and installing updates and performing a reboot if necessary) until there are no pending updates. You may need to repeat this process 3-5 times.

## Validate AI-enabled Cloud PC status in Intune

After Cloud PCs are assigned the AI-enabled entitlement, it can take up to 48 hours for related features to become usable since background processes must complete setup before features are available. After 48 hours, **check for any additional Windows Updates and** **restart your Cloud PC (and repeat this until there are no pending updates).** You'll likely need to repeat the checking for and applying updates process 3-5 times.

Afterwards, IT admins can check whether a Cloud PC is AI-enabled or not from the Essentials tab of the Intune Device page or see the overall tenant status from the Reports page.

### Validate AI-enabled Cloud PC status on Intune Device page

There's an “AI-enabled” field on the Essentials tab of a device’s Overview page.

![Screenshot of device overview page showing the AI-enabled value.](media/manage-ai-enabled-features/device-overview-ai-enabled.png)

### Validate AI-enabled Cloud PC status on Intune Reports page

The Windows 365 Cloud PC overview page under Reports now shows how many AI-enabled Cloud PCs are Initiated, Ready to use, or Failed.

- **Initiated:** AI-enabled Cloud PC set up started for these devices.
- **Ready to use:** AI-enabled Cloud PC set up completed and these features are ready to use.
- **Failed:** AI-enabled Cloud PC set up for these devices couldn't be completed.

![Screenshot of the cloud pc overview page in reports shows how many AI-enabled cloud pcs are initiated, ready to use, or failed.](media/manage-ai-enabled-features/reports-ai-enabled-cloud-pc.png)

## End user validation options

See [AI-enabled Cloud PC (Frontier Preview) | Microsoft Learn](ai-enabled-cloud-pcs) for ways end users can validate that their Cloud PCs are AI-enabled.

## Manage individual AI features in Intune

If you want to keep Cloud PC AI-enablement and only want to configure specific features, follow feature specific guidance:

- For Click to Do, follow instructions detailed on [Manage Click to Do for Windows clients | Microsoft Learn](/en-us/windows/client-management/manage-click-to-do).
- For improved Windows search (Semantic file search and federated search), see Windows Search policies listed on [Search Policy CSP | Microsoft Learn](/en-us/windows/client-management/mdm/policy-csp-search).

## Remove AI-enablement from Cloud PCs

There are two ways to disable Cloud PC AI-enablement in Intune.

1. Unassign user from Enable policy
2. Assign user to Disable policy

Either way will work by itself (without needing to perform the other option). However, the Disable policy takes precedence over the Enable policy during conflict resolution.

### Steps to assign user to Disable policy

1. In Intune, navigate to the **Devices** tab.
2. Under **Manage Windows 365 Cloud PCs,** navigate to the Cloud PC Settings page.
3. Select the **Create** button.
4. Select the **Cloud PC configurations** option.
5. Add a **Name** and **Description** (optional).
6. On the **Configuration settings** tab, select **Disable** for the **AI-enabled features** setting.
7. Follow on screen prompts until you reach the **Assignments** tab.
8. Selects user groups to target.
9. Proceed to the **Review + create** tab and select **Create**.
10. Wait up to 48 hours for AI-enablement to get disabled on targeted Cloud PCs.
