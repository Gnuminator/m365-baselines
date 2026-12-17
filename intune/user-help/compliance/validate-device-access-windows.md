---
source: https://learn.microsoft.com/intune/user-help/compliance/validate-device-access-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "lbBVK4+jCntyA4LGQVnzoFvqA3o="
last_modified: Fri, 04 Dec 2026 08:30:16 GMT
learn_updated_at: 2026-11-13T23:39:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/compliance/validate-device-access-windows
sha256: d2d5761d1953c6097eff68ae3fb68a60cf6ba0c964f67e15ed79c95cfa83718c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Check Device Access in Company Portal for Windows - Microsoft Intune

Verify that your device has access to work or school resources. The *check access* action in Company Portal evaluates your device's settings and its access status.

Organizations enforce requirements, such as encryption and password limits, to ensure only secure, trusted devices access their internal resources. Your device must meet and maintain these requirements to gain access. Complete the steps in this article to check access from the Company Portal app for Windows.

Note

If you don't have the Company Portal app installed, you can still [use the Company Portal website to check access](validate-status-company-portal-website).

## Check access

1. Open the Company Portal app for Windows and go to **Devices**.

    ![Screenshot of the Company Portal app for Windows highlighting the Devices option.](media/validate-device-access-windows/company-portal-windows-devices.png)
2. Select a device.
3. Under **Device status**, select **Check access**.

    ![Image of the Company Portal app Devices page highlighting the Check access button. ](media/validate-device-access-windows/company-portal-windows-check-access.png)

    The app syncs your device with your organization's current requirements and checks to make sure your device matches them. This check can take a few minutes.
4. Look at the status update.

    - **Can access company resources**: No other action needed.
    - **Cannot access company resources**: Take the required remediation actions to regain access to company resources. After you update flagged settings, select **Check access** to recheck access.
    - **Can access company resources, but action required**: Take the required remediation actions by the specified date or lose access to company resources. After you update flagged settings, select **Check access** to recheck access.
5. When applicable, the status message shows Microsoft Learn help links and remediation actions. To start troubleshooting right away, select one or more of the options. The *resolve*, *check access*, and *contact* actions in the following list are only visible when you're using Company Portal on the affected device.

    - **How to resolve this** opens a relevant help article, if available.
    - **Resolve** redirects you to the setting on your device.
    - **Check access** evaluates your device again to make sure it matches your organization's requirements.
    - **Contact IT** redirects you to your IT team's contact information.

Need more help? Find your company support's contact information on the [Company Portal website](https://go.microsoft.com/fwlink/?linkid=2010980).
