---
source: https://learn.microsoft.com/intune/app-management/deployment/add-defender-macos
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "1GoEVyJKeu126WxdiSd0n/NnQgc="
last_modified: Fri, 04 Dec 2026 04:10:22 GMT
learn_updated_at: 2026-06-22T22:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/deployment/add-defender-macos
sha256: 91d5ef7eccd9a62681ec80ed7f5d44bd0a9bf2b32240a9af505c4376943d1d57
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add Microsoft Defender for Endpoint to macOS Devices Using Microsoft Intune - Microsoft Intune

Before you can deploy, configure, monitor, or protect apps, you must add them to Intune. One of the available [app types](./#app-types-in-microsoft-intune) is Microsoft Defender for Endpoint. By selecting this app type in Intune, you can assign and install Microsoft Defender for Endpoint to devices you manage that run macOS. This app type makes it easy for you to assign Microsoft Defender for Endpoint to macOS devices without requiring you to use the macOS app wrapping tool. To help keep the apps more secure and up to date, the app comes with Microsoft AutoUpdate (MAU).

## Prerequisites

- The macOS device must be running macOS 13 or later.
- The macOS device must have at least 1 GB of disk space.

## Add Microsoft Defender for Endpoint to Intune

You can add Microsoft Defender for Endpoint to Intune using the following steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **All Apps** &gt; **Create**.
3. In the **App type** list under the **Microsoft Defender for Endpoint**, select **macOS**.

Note

Currently, Apple does not provide a way for Intune to uninstall Microsoft Defender for Endpoint on macOS devices.

## Configure app information

In this step, you provide information about this app deployment. This information helps you identify the app in Intune, and it helps users find the app in the company portal.

1. Click **App information** to display the **App information** pane.
2. In the **App information** pane, you provide information about this app deployment. This information helps you identify the app in Intune, and it helps users find the app in the company portal.
    - **Name**: Enter the name of the app as it will be displayed in the company portal. Make sure that all names are unique. If the same app name exists twice, only one of the apps is displayed to users in the company portal.
    - **Description**: Enter a description for the app. For example, you could list the targeted users in the description.
    - **Publisher**: Microsoft appears as the publisher.
    - **Category**: Optionally, select one or more of the built-in app categories or a category that you created. This setting makes it easier for users to find the app when they browse the company portal.
    - **Display this as a featured app in the Company Portal**: Select this option to display the app prominently on the main page of the company portal when users browse for apps.
    - **Information URL**: Optionally, enter the URL of a website that contains information about this app. The URL is displayed to users in the company portal.
    - **Privacy URL**: Optionally, enter the URL of a website that contains privacy information for this app. The URL is displayed to users in the company portal.
    - **Developer**: Microsoft appears as the developer.
    - **Owner**: Microsoft appears as the owner.
    - **Notes**: Optionally, enter any notes that you want to associate with this app.
3. Select **OK**.

## Select scope tags (optional)

You can use scope tags to determine who can see client app information in Intune. For full details about scope tags, see Use role-based access control and scope tags for distributed IT.

1. Select **Scope (Tags)** &gt; **Add**.
2. Use the **Select** box to search for scope tags.
3. Select the check box next to the scope tags you want to assign to this app.
4. Click **Select** &gt; **OK**.

## Add the app

When you've completed configuring, select **Add** from the **App app** pane.

The app you've created is displayed in the apps list, where you can assign it to the groups that you select.
