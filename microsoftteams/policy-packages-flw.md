---
source: https://learn.microsoft.com/microsoftteams/policy-packages-flw
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ixW1AsbPUEAhEEtNB3QdiuCkbiI="
last_modified: Wed, 09 Dec 2026 18:56:31 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/policy-packages-flw
sha256: 6b2f6e2b4f9ef5008459b1eacf41fc3a685b9e3f0089b534a7a654dec7d4958d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Teams policy packages for frontline workers - Microsoft Teams

## Overview

A policy package in Microsoft Teams is a collection of predefined policies and policy settings that you can assign to users who have similar roles in your organization. Policy packages simplify, streamline, and help provide consistency when managing policies. To learn more, see [Managing policy packages in Teams](manage-policy-packages).

You can customize the settings of the policies in a package to suit the needs of your users. When you change the settings of policies in a policy package, all users who are assigned to that package get the updated settings. You can manage policy packages by using the Microsoft Teams admin center or PowerShell.

This article gives you an overview of the **Frontline manager** and **Frontline worker** policy packages included in Teams.

| Package name in the Teams admin center | Description |
| --- | --- |
| **Frontline manager** | Creates a set of policies and applies those settings to frontline managers in your organization. |
| **Frontline worker** | Creates a set of policies and applies those settings to frontline workers in your organization. |

[![Screenshot of frontline policy packages.](media/policy-packages-flw.png)](media/policy-packages-flw.png#lightbox)

Each individual policy is given the name of the policy package so you can easily identify the policies that are linked to a policy package. For example, when you assign the Frontline manager policy package to store managers in your organization, a policy named Frontline\_Manager is created for each policy in the package.

![Screenshot of policies in the Frontline manager policy package.](media/policy-packages-flw-frontline-manager.png)

## Use policy packages

### View

View the settings of each policy in a policy package before you assign a package. In the left navigation of the Teams admin center, go to **Policy packages**, select the package name, and then select the policy name.

Decide whether the predefined values are appropriate for your organization or whether you need to customize them to be more restrictive or lenient based on your organization's needs.

### Customize

Customize the settings of policies in the policy package, as needed, to fit the needs of your organization. Any changes you make to policy settings are automatically applied to users who are assigned the package.

To edit the settings of a policy in a policy package, in the left navigation of the Teams admin center, go to **Policy packages**, select the policy package, select name of the policy you want to edit, and then select **Edit**.

Note

You can also change the settings of policies in a package after you assign the policy package.

### Assign

You can assign a policy package to an individual user, multiple users, a group of users such as a security group or distribution list, or a large set (batch) of users. To learn more, see [Assign policy packages to users and groups](assign-policy-packages).
