---
source: https://learn.microsoft.com/intune/solutions/education/tutorial-school-deployment/enroll-entra-join
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "dEthePUWxuTEqw91zDVASz5gYWA="
last_modified: Fri, 04 Dec 2026 08:40:15 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/solutions/education/tutorial-school-deployment/enroll-entra-join
sha256: 36446fed3d2685732aa060ff35c33427f10675c6b078ccc95de7897379f6b7b7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Education device erollment with standard out-of-box experience (OOBE) and Intune - Microsoft Intune

If you're setting up a Windows device individually, you can use the out-of-box experience to join it to your school's Microsoft Entra tenant, and automatically enroll it in Intune. With this process, no advance preparation is needed:

1. Follow the on-screen prompts for region selection, keyboard selection, and network connection.
2. Wait for updates. If any updates are available, they are installed at this time. ![Windows 11 OOBE - updates page](media/enroll-entra-join/win11-oobe-updates.png)
3. When prompted, select **Set up for work or school** and authenticate using your school's Microsoft Entra account. ![Windows 11 OOBE - authentication page](media/enroll-entra-join/win11-oobe-auth.png)
4. The device joins Microsoft Entra ID and automatically enroll in Intune. All settings defined in Intune are applied to the device.

Important

If you configured enrollment restrictions in Intune blocking personal Windows devices, this process will not complete. You will need to use a different enrollment method, or ensure that the devices are registered in Windows Autopilot.

![Windows 11 login screen](media/shared/win11-login-screen.png)
