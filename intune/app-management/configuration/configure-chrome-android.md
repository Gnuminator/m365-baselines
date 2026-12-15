---
source: https://learn.microsoft.com/intune/app-management/configuration/configure-chrome-android
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "z4cJi3sxtAluFcPvPdEf7LGfYDw="
last_modified: Fri, 04 Dec 2026 08:43:44 GMT
learn_updated_at: 2026-11-17T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/configuration/configure-chrome-android
sha256: 27132c4f5dfddd7d483474d585a6533f6feba2813087cf4a115e10f122d5c6cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Google Chrome for Android Devices Using Intune - Microsoft Intune

You can use an Intune app configuration policy to configure Google Chrome for Android devices. The settings for the app can be automatically applied. For example, you can specifically set the bookmarks and the URLs that you would like to block or allow.

## Prerequisites

- The user's Android Enterprise device must be enrolled in Intune. For more information, see [Set up enrollment of Android Enterprise personally-owned work profile devices](../../device-enrollment/android/setup-personal-work-profile).
- Google Chrome is added as a Managed Google Play app. For more information about Managed Google Play, see [Connect your Intune account to your Managed Google Play account](../../device-enrollment/android/connect-managed-google-play).

## Add the Google Chrome app to Intune

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **All Apps** &gt; **Create**. In the **Select app type** pane, select **Android** for **Platform**, **Store app** for **Category**, and **Managed Google Play app** for **App type**, then select **Select**.
3. Go to Managed Google Play, search with **Google Chrome** and approve.

    ![Search and approve Google Chrome](media/configure-chrome-android/search.png)
4. Assign Google Chrome to a group as a required app type. Google Chrome is deployed automatically when the device is enrolled into Intune.

For more information about adding a Managed Google Play app to Intune, see [Managed Google Play store apps](../deployment/add-managed-google-play#managed-google-play-store-apps).

## Add app configuration for managed AE devices

1. From the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Apps** &gt; **Configuration** &gt; **Create** &gt; **Managed devices**.
2. Set the following details:

    - **Name** - The name of the profile that appears in the portal.
    - **Description** - The description of the profile that appears in the portal.
    - **Device enrollment type** - This setting is set to **Managed devices**.
    - **Platform** - Select **Android**.

    ![Add Google Chrome Configuration policy](media/configure-chrome-android/add-policy.png)
3. Select **Associated app** to display the **Associated app** pane. Find and select **Google Chrome**. This list contains [Managed Google Play apps that you've approved and synchronized with Intune](../deployment/add-managed-google-play).

    ![Select Google Chrome under Associated app](media/configure-chrome-android/associated-app.png)
4. Select **Configuration settings**, select **Use configuration designer**, and then select **Add** to select the configuration keys.

    ![Add Use configuration designer](media/configure-chrome-android/configuration.png)

    Below is the example of the common settings:

    - **Block access to a list of URLs**: `["*"]`
    - **Allow access to a list of URLs**: `["baidu.com", "youtube.com", "chromium.org", "chrome://*"]`
    - **Managed Bookmarks**: `[{"toplevel_name": "My managed bookmarks folder"  },  {"url": "baidu.com",   "name": "Baidu"},  {"url": "youtube.com", "name": "Youtube"},  {"name": "Chrome links",  "children": [{"url": "chromium.org", "name": "Chromium"},    {"url": "dev.chromium.org", "name": "Chromium Developers"}]}]`
    - **Incognito mode availability**: `Incognito mode disabled`

    Once the configuration settings are added using the configuration designer, they'll be listed in a table.

    ![Common settings](media/configure-chrome-android/common-settings.png)

    The above settings create bookmarks and block access to all URLs except `baidu.com`, `youtube.com`, `chromium.org`, and `chrome://`.
5. Select **OK** and **Add** to add your configuration policy to Intune.
6. Assign this configuration policy to a user group. For more information, see [Assign apps to groups with Microsoft Intune](../deployment/assign-groups).

## Verify the device settings

Once the Android device is enrolled with Android Enterprise, the managed Google Chrome app with the portfolio icon will be deployed automatically.
![Managed Google Chrome with the portfolio icon](media/configure-chrome-android/chrome-icon.png)
Launch Google Chrome and you'll find the settings applied.

Bookmarks:![View bookmarks](media/configure-chrome-android/bookmarks.png)

Blocked URL:![Blocked URL](media/configure-chrome-android/blocked-url.png)

Allow URL:![Allow URL](media/configure-chrome-android/allowed-url.png)

Incognito tab:![Incognito tab](media/configure-chrome-android/incognito-tab.png)

## Troubleshooting

1. Check Intune to monitor the policy deployment status.

    ![Monitor the policy deployment status](media/configure-chrome-android/monitor-status.png)
2. Launch Google Chrome and visit **chrome://policy**. We can confirm if the settings are applied successfully.

    ![Confirm settings are applied successfully](media/configure-chrome-android/confirm.png)

## Additional information

- [Add app configuration policies for managed Android Enterprise devices](configure-managed-android)
- [Chrome Enterprise policy list](https://cloud.google.com/docs/chrome-enterprise/policies/)
