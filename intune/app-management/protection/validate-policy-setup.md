---
source: https://learn.microsoft.com/intune/app-management/protection/validate-policy-setup
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "dChfOAvwm8+t0OuNQGsKGDLJbzA="
last_modified: Fri, 04 Dec 2026 08:23:31 GMT
learn_updated_at: 2026-07-01T22:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/protection/validate-policy-setup
sha256: eb3e171f73acf50920414aea54e104ebb28c5346496c734f75e61ee66ebf5735
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Validate Your App Protection Policy Setup - Microsoft Intune

Validate that your app protection policy is correctly set up and working. This guidance applies to app protection policies in the portal.

## Checking for symptoms

Users are unlikely to report issues since app protection is a data protection tool. If there's a problem with the app protection configuration, the user will have unrestricted access, as they would have without app protection, and they wouldn't know there's an issue. For this reason, we recommend you validate your app protection configuration by piloting your app protection policies with a small group of users who can deliberately test the app protection restrictions.

## What to check

If testing shows that your app protection policy behavior isn't functioning as expected, check these items:

- Are the users licensed for app protection?
- Are the users licensed for Microsoft 365?
- Is the status of each of the users' app protection apps as expected. The possible statuses for the apps are **Checked in** and **Not checked in**.

### User app protection status

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **Monitor** &gt; **App protection status**, and then select the **Assigned users** tile.
3. On the **App reporting** page, select **Select user** to bring up a list of users and groups.
4. Search for and select a user from the list, then choose **Select user**. At the top of the **App reporting** pane, you can see whether the user is licensed for app protection. You can also see whether the user has a license for Microsoft 365 and the app status for all of the user's devices.

## What to do

Here are the actions to take based on the user status:

- If the user isn't licensed for app protection, assign an [Intune license](../../fundamentals/licensing) to the user.
- If the user isn't licensed for Microsoft 365, get a [license](../../fundamentals/licensing) for the user.
- If a user's app is listed as **Not checked in**, check if you've correctly configured an [app protection policy](validate-policy-setup) for that app.
- Ensure that these conditions apply across all users to which you want [app protection policies](monitor-policies) to apply.
