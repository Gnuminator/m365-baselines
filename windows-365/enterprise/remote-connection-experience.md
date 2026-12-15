---
source: https://learn.microsoft.com/windows-365/enterprise/remote-connection-experience
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hgT8cUq7wcK9IA6dddgTsFen87w="
last_modified: Fri, 11 Dec 2026 01:05:23 GMT
learn_updated_at: 2026-12-11T00:54:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/remote-connection-experience
sha256: ab8cb4d1c33b660c4b01891b728a0586b1b6ae34b0015d2014e5e80b64374f3c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Remote connection experience

The **Remote Connection Experience** settings apply just in time as a user connects to a targeted Cloud PC. Remote Connection Experience supports targeting to device groups or all devices.

IT administrators can manage the following connection settings and related protection capabilities for Cloud PCs:

- **Context-based redirection:** By using authentication context, admins can define when specific client capabilities should be allowed or restricted based on factors such as user role, device compliance, or network location. [Learn more about context-based redirection](/en-us/windows-365/enterprise/context-based-redirections)
- **Plugin Configuration (preview):** Enable VDI optimized experiences for Zoom and Cisco Webex on Windows 365 Link Devices. [Learn more about Plugin Configuration](../link/plugin-configuration).
- **Input protection (preview):** Helps protect keyboard input from keylogger malware on supported Windows endpoints. [Learn more about Input Protection](input-protection).
- **Display Protection:** Helps protect Cloud PC session video from screen capture malware on supported Windows endpoints. Configure it separately under **IO Protection** in Microsoft Intune. [Learn more about Display Protection](display-protection).
- **Default display settings:** IT admins can configure default display settings (single display or all displays) for Windows 365 Cloud PCs. Users can override admin defaults with their own display preferences via the Windows App client (for Windows and MacOS only).

## Add a new setting

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Cloud PC Settings** (under **Manage Windows 365 Cloud PCs**).
2. Select **Create** and select **Remote Connection Experience** from the dropdown.
3. Enter a **Name** for the setting and include a **Description** (optional).
4. On the **Configuration settings** tab, select **Enable** or **Disable** for any of the settings you would like to configure. For any settings you do not want to configure, you can leave them as their default state of **Not configured**.
5. Add any **Scope tags** you would like to configure. To learn more about scope tags, see [Use role-based access control (RBAC) and scope tags for distributed IT](/en-us/intune/intune-service/fundamentals/scope-tags).
6. Under **Assignments**, choose **Add groups** or **Add all devices**.
7. Under **Select groups to include**, choose a group of devices to get the settings &gt; **Select**.
8. Select **Next**.
9. On the **Review + save** page, select **Create**.

![Screenshot that shows Remote connection experience in Intune.](media/remote-connection-experience/remote-connection-experience.png)

## Edit a setting

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Cloud PC Settings** (under **Manage Windows 365 Cloud PCs**).
2. Select the **Remote Connection Experience** policy that you want to edit.
3. To change the name of the policy or to turn settings on or off, select **Edit** next to **Settings**.
4. Make any changes you want.
5. On the **Review + Save** page, select **Update**.
6. To edit assignments, select **Edit** next to **Assignments** &gt; **Add** **groups** to add another device group, or select **Add all devices** to assign the configuration to all devices. To remove existing groups, select the ellipses (**…**) &gt; **Remove**.
7. Select **Next**.
8. On the **Review + Save** page, select **Update**.

## Delete a setting

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Cloud PC Settings** (under **Manage Windows 365 Cloud PCs**).
2. On the **Settings** page, you can view the created settings.
3. Select the ellipses (**…**) in the row of the setting you want to delete &gt; **Delete**.
4. Select **Yes** on the confirmation pop up to delete the setting permanently.
