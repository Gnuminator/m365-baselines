---
source: https://learn.microsoft.com/windows-365/link/change-screen-time-out
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "WoDG5ChQ84hnN9hUuN2wjbTQfhA="
last_modified: Sat, 05 Dec 2026 08:16:31 GMT
learn_updated_at: 2026-09-28T20:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/change-screen-time-out
sha256: 3fc1b55562ca011b313adf486d0cd07be261e67852cd1179fff8377164bd97cd
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Change screen time-out for Windows 365 Link devices

By default, Windows 365 Link has a default screen time-out that turns off the display after about five minutes of inactivity. This time-out acts like a [local Lock event](sign-in), and when the user wakes the device, it opens on the sign-in screen. You can change this time-out by using Intune's **Turn off the display (plugged in)** setting.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Configuration** (under **Manage devices**) &gt; **Create** &gt; **New Policy**.
2. Under **Create a profile**, select the following options:
    - **Platform**: **Windows 10 and later**
    - **Profile Type**: **Settings catalog**
3. Select **Create**.
4. Enter a **Name** for the policy, like "Windows 365 Link Screen Timeout" and a useful **Description**.
5. Select **Next**.
6. On the **Configuration settings** page, select **Add settings**.
7. Search for **Video and Display** and select that category.
8. Select **Turn off the display (plugged in)** and close the **Settings picker**.
9. Expand **Administrative Templates** and set **Turn off the display (plugged in)** to **Enabled**.
10. Set **When plugged in, turn display off after (seconds)** to your preferred value.
11. Select **Next**.
12. On the **Scope tags** page, select any desired scope tags to apply, then select **Next**.
13. On the **Assignments** page, target Windows 365 Link devices per your preferred method. For example, you can use **Add all devices** with an **Include** filter using a Windows 365 Link device filter. This filter targets the policy at all Windows 365 Link devices.
14. Select **Next**.
15. On the **Review + create** page, review the settings.
16. Select **Create** to deploy the profile.
