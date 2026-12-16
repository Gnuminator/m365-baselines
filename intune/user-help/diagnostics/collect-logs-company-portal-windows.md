---
source: https://learn.microsoft.com/intune/user-help/diagnostics/collect-logs-company-portal-windows
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "c74Bhn36xBbpV11rQhScjBeyWz4="
last_modified: Fri, 04 Dec 2026 21:46:14 GMT
learn_updated_at: 2026-11-12T23:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/user-help/diagnostics/collect-logs-company-portal-windows
sha256: 3dc527eab221f4559c3a5329187f229f22a1b8fb3eebcfb45d0d6ebd675f8a18
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Report problems in Company Portal app for Windows - Microsoft Intune

**Applies to Intune Company Portal for Windows**

Report a problem or error that occurs in the Intune Company Portal app for Windows. This article describes how to share app diagnostic logs with your support person.

Note

App logs are also shared with Microsoft Support in case the problem requires additional help. Your support person will reach out to Microsoft Support with your incident ID to work with them.

## Report problem to support person

Complete the following steps to upload Company Portal app logs.

1. Open the **Company Portal** app.
2. Go to **Help & support**.
3. Select **Upload logs**.

    Note

    After you select **Upload logs**, the Company Portal sends your logs to Microsoft's support team. This step is a proactive one that makes it easier to troubleshoot and resolve problems that are escalated to Microsoft support.
4. When prompted to choose a program, select the Mail app or another preferred email app.
5. The email app opens an email template for you to fill in. Describe the problem and the steps you took leading up to the problem. Then send the email to your IT support person so that they can follow up on the issue.
6. Follow up with your support person as needed.

### Collect logs manually

Or, you can use the following steps to download the Company Portal app logs manually.

1. Go to the following folder:

    `%localappdata%\Packages\Microsoft.CompanyPortal_8wekyb3d8bbwe\LocalState`

    The `%localappdata%` variable resolves to your local application data folder. By default, this corresponds to `C:\Users\<UserName>\AppData\Local`, where `UserName` is the signed-in user account name.
2. The application logs are stored in files following the `Log_<n>.log` pattern. Attach these logs to the support ticket.

## Report problem to Microsoft

Complete the following steps to report a problem directly to Microsoft in the Feedback Hub app. Microsoft doesn't respond to this type of report but uses it to improve upon the products. You can include screenshots and diagnostic details, but the report should remain anonymous, so don't include information like name, email address, or phone number.

1. Open the **Company Portal** app.
2. Go to **Help & support**.
3. Select **Report problem to Microsoft**.
4. Select **Report problem**. Alternatively, you can send a suggestion or leave a review of the app.

## What is a diagnostic log?

Events and errors that occur in the Company Portal app are saved on your device in a special document called a *diagnostic log*. Logs can reveal:

- When the problem happened.
- The steps leading up to the problem.
- The state of the app when the problem appeared.
