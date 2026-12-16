---
source: https://learn.microsoft.com/microsoft-365-apps/insider/deploy/group-policy
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "I8zOqlh3/EFC+OjTDewuohb5Bxc="
last_modified: Sat, 05 Dec 2026 21:18:57 GMT
learn_updated_at: 2025-08-22T20:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/insider/deploy/group-policy
sha256: 1ec75b144c2c3e4c6ac89cbabb224bebc13062db296c113130bec2a6788b341e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Group Policy to install Microsoft 365 Insider on Windows devices - Microsoft 365 Insider

If you’re using Group Policy to manage Microsoft 365 Apps in your organization, you can use it to configure Windows devices to get Microsoft 365 Insider.

Tip

- You can also use Group Policy to let your users choose which Microsoft 365 Insider channel they want to use. For more information, see [Let users choose which Microsoft 365 Insider channel to install on Windows devices](user-choice).
- If you can't use Group Policy, see [Use a registry command to install Microsoft 365 Insider on Windows devices](registry).

## Change an existing Microsoft 365 Apps installation to Microsoft 365 Insider by enabling the Update Channel policy

For existing Microsoft 365 Apps installations on Windows devices, you can change to Microsoft 365 Insider by setting the *Update Channel* policy to Enabled. In the Group Policy Management Console, you can find the *Update Channel* policy in the following location:

 Computer Configuration\Policies\Administrative Templates\Microsoft Office 2016 (Machine)\Updates

When you set the policy to Enabled, select either **Current Channel (Preview)** or **Beta Channel** from the **Options** drop-down list. The policy applies to devices, not to users. So if multiple users are using Microsoft 365 Apps on that device, each user gets that Microsoft 365 Insider channel.

Note

- Keep in mind that Beta Channel isn't supported.
- You can download the most current [Administrative Template files (ADMX/ADML) for Group Policy](https://www.microsoft.com/download/details.aspx?id=49030) from the Microsoft Download Center.

## Frequently asked questions

### The Microsoft 365 Insider channel that was chosen hasn't installed yet. What do I do?

After you configure the policy, it might take at least 90 minutes before the policy is applied to the device. Then, the Microsoft 365 Insider channel should be installed the next time Microsoft 365 Apps checks for updates. You can force Microsoft 365 Apps to check for updates by going to **File** &gt; **Account** &gt; **Update Options** &gt; **Update Now** in an app, such as Word.

### How do I change to a different channel at a later time?

To change to a different channel, you can go back to the Group Policy Management Console and select a different channel. Remember, changing this setting updates the channel for every device affected by the policy.
