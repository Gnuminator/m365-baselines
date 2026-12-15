---
source: https://learn.microsoft.com/windows-365/enterprise/install-windows-365-app-intune
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hH+eAOcojGJMkM2fjVmpA6u1zf0="
last_modified: Sat, 05 Dec 2026 08:16:10 GMT
learn_updated_at: 2026-02-10T18:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/install-windows-365-app-intune
sha256: 72bd9152664b76548594e68af13919050279216ec34d25123f169a7179ef358d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Using Intune, install the Windows app on devices

Some of your users might have physical devices that don't have access to the Microsoft Store to install the Windows app. In these cases, you can install the Windows app to their devices by using Intune app assignment process. By assigning the app to device groups, you can automatically install Windows App on their devices.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Apps** &gt; **All apps** &gt; **Add**. ![Screenshot of add an app](media/install-windows-365-app-intune/add-app.png)
2. On the **Select app type** pane, in the **App type** box, select **Microsoft Store app (new)** &gt; **Select**.
3. On the **Add App** page, select **Search the Microsoft Store app (new)**, search for **Windows app** and select it &gt; choose **Select**.
4. On the **App information** page, you can leave all the settings as is or change them &gt; **Next**. For more information about these settings, see [Add Microsoft Store apps to Microsoft Intune](/en-us/mem/intune/apps/store-apps-microsoft).
5. (Optional) On the **Scope tags** page, you can use scope tags to ensure that the right admins have the correct access and visibility to Intune objects. For more information about scope tags, see [Use role-based access control (RBAC) and scope tags for distributed IT](/en-us/mem/intune/fundamentals/scope-tags). Select **Next**.
6. On the **Assignments** page, add device and/or user groups containing the Cloud PCs on which you want Windows App to be automatically installed. If you target a user group, the users must first sign in to their Cloud PC before the app is installed. If you target a device group, the app is installed before the user signs in.
    1. Under **Required**, select **Add group** and add the groups containing the physical devices on which you want Windows App automatically installed.
    2. Under **Available for enrolled devices**, select **Add group** and add the user groups. Windows App is displayed in the Company Portal app and website for users to optionally install.
    3. After you've selected all the groups, select **Next**
7. On the **Review + create** page, select **Create**.

## Block access to the Microsoft Store

If you want to prevent users from accessing the Microsoft Store, you should create a settings catalog configuration profile policy. In the **Settings picker**, search for **Microsoft App Store**, and select **Require Private Store Only**.

For more help using the settings catalog to create a configuration profile policy, see [Use the settings catalog to configure settings on Windows and macOS devices](/en-us/mem/intune/configuration/settings-catalog).
