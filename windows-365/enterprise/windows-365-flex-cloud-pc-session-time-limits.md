---
source: https://learn.microsoft.com/windows-365/enterprise/windows-365-flex-cloud-pc-session-time-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "l72s6yhUoJ4kwaoDYO91dmRt77U="
last_modified: Fri, 04 Dec 2026 03:06:55 GMT
learn_updated_at: 2026-05-07T22:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows-365/enterprise/windows-365-flex-cloud-pc-session-time-limits
sha256: d8f44d232cfdb42113ff171b016d993b54dda51d7ff0b01fa10bea8262464f5e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set session time limits for Windows 365 Flex Cloud PCs

Session time limits define how long users are inactive in your organization before they're signed out of their Windows 365 Flex Cloud PC session. There are two kinds of time limits:

- Time limits for active but idle Remote Desktop Services session.
- Time limits for disconnected sessions.

Time limits help protect sensitive company data and add another layer of security for end users who work on shared devices.

## Windows 365 Flex Cloud PCs in Dedicated mode

Windows 365 Flex Cloud PCs in Dedicated mode keep the user session active until:

- The Cloud PC is idle for 30 minutes (default value). Two minutes before the idle time limit, the user is notified with a dialog box.
- The user signs off from the Cloud PC through the start menu.
- The browser or Windows App is closed (causing the Cloud PC to disconnect).

Windows 365 Flex Cloud PCs in Dedicated mode remain powered on for two hours after the user session becomes inactive. Disconnected sessions do not count towards your Cloud PC concurrency.

## Windows 365 Flex Cloud PCs in Shared mode

Windows 365 Flex Cloud PCs in Shared mode keep the user session active until:

- The Cloud PC is idle for 15 minutes (default value).
- The user signs off from the Cloud PC through the start menu.
- The user session remains disconnected for over 30 minutes (default value).

These default values also apply to [Cloud Apps](cloud-apps), which run on Windows 365 Flex Cloud PCs in Shared mode.

If a user forgets to disconnect or sign out, it might block others from connecting to Windows 365 Flex Cloud PCs or Cloud Apps because the max active session limit has been reached. To avoid this problem, you can create a configuration profile to enforce idle session time limits and disconnect time limits on all your Windows 365 Flex Cloud PCs.

## Change idle session time limits

Idle session time limits define how long until a user is automatically disconnected from a Windows 365 Flex Cloud PC.

1. Sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Configuration** (under **Manage devices**) &gt; **Create** &gt; **New policy**.
2. Under **Create a profile**, select the following options:

    - **Platform**: Windows 10 and later
    - **Profile type**: Settings catalog
3. Select **Create**.
4. On the **Basics** page, provide a name and optional description &gt; **Next**.
5. On the **Configuration settings** page, select **Add settings**.
6. Under **Settings picker**, search for "session time limits".
7. Under **Browse by category**, select **Administrative Templates\Windows Components\Remote Desktop Services\Remote Desktop Session Host\Session Time Limits**.

1. Select the box for **Set time limit for active but idle Remote Desktop Services session**.
2. Under **Create profile**, expand **Administrative Templates** &gt; enable **Set time limit for active but idle Remote Desktop Services sessions**.
3. For **Idle session limit: (Device)**, select a time limit that meets your company's compliance requirements. When a Windows 365 Flex Cloud PC is idle for this period of time, the Cloud PC is automatically disconnected.

1. Select **Next**.
2. On the **Scope tags** page, select the scope tags that you want &gt; **Next**.
3. On the **Assignments** page, add the groups that you want to provide Windows 365 Flex Cloud PCs &gt; **Next**.
4. On the **Review + create** page, select **Create**.

## Change disconnect session time limits

Disconnect session time limits are the time until the user is automatically signed-out from the Windows 365 Flex Cloud PC.

1. Sign in to [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431), select **Devices** &gt; **Configuration** (under **Manage devices**) &gt; **Create** &gt; **New policy**.
2. Under **Create a profile**, select the following options:

    - **Platform**: Windows 10 and later
    - **Profile type**: Settings catalog
3. Select **Create**.
4. On the **Basics** page, provide a name and optional description &gt; **Next**.
5. On the **Configuration settings** page, select **Add settings**.
6. Under **Settings picker**, search for "session time limits".
7. Under **Browse by category**, select **Administrative Templates\Windows Components\Remote Desktop Services\Remote Desktop Session Host\Session Time Limits**.

1. Select the box for **Set time limit for disconnected sessions**.
2. Under **Create profile**, expand **Administrative Templates** &gt; enable **Set time limit for disconnected sessions**.
3. For **End a disconnected session (Device)**, select a time limit that meets your company's compliance requirements. When a Windows 365 Flex Cloud PC is disconnected for this period of time, the user is automatically signed out from the Cloud PC.

1. Select **Next**.
2. On the **Scope tags** page, select the scope tags that you want &gt; **Next**.
3. On the **Assignments** page, add the groups that you want to provide Windows 365 Flex Cloud PCs &gt; **Next**.
4. On the **Review + create** page, select **Create**.
