---
source: https://learn.microsoft.com/windows-365/link/auto-detect-time-zone
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "jReXqwOzo9SsQNGEw8SI7lEWPmY="
last_modified: Sat, 05 Dec 2026 08:16:30 GMT
learn_updated_at: 2026-10-19T17:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/link/auto-detect-time-zone
sha256: 49df179ba28646a8de8b5ac7ab0ef690199d11b74e33f4793570a797671ec89d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set Windows 365 Link devices to auto detect current time zone

You can enforce the local time zone on Windows 365 Link devices by following these steps:

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) &gt; **Devices** &gt; **Configuration** (under **Manage devices**) &gt; **Create** &gt; **New Policy**.
2. Under **Create a profile**, select the following options:
    - **Platform**: **Windows 10 and later**
    - **Profile Type**: **Settings catalog**
3. Select **Create**.
4. Enter a **Name** for the policy, like "Windows 365 Link Time Zone Detection" and a useful **Description**.
5. Select **Next**.
6. On the **Configuration settings** page, select **Add settings**.
7. Search for **Access location** and select the **Privacy** category.
8. Select **Let Apps Access Location** and close the **Settings picker**.
9. For **Let Apps Access Location**, select **Force allow** &gt; **Next**.
10. On the **Scope tags** page, select any desired scope tags to apply, then select **Next**.
11. On the **Assignments** page, target Windows 365 Link devices per your preferred method. For example, you can use **Add all devices** with an **Include** filter using a Windows 365 Link device filter. This filter targets the policy at all Windows 365 Link devices.
12. Select **Next**.
13. On the **Review + create** page, review the settings.
14. Select **Create** to deploy the profile.
