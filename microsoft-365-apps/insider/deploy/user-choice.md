---
source: https://learn.microsoft.com/microsoft-365-apps/insider/deploy/user-choice
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ZQpcGtscDSNqoSyRwA/iweCNbrQ="
last_modified: Sat, 05 Dec 2026 21:19:00 GMT
learn_updated_at: 2025-08-22T20:26:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/insider/deploy/user-choice
sha256: d7488ea559ed8ff4fb6f40eb5afc04bc3200ffcdba0d48f068df80c2b6348909
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Let users choose which Microsoft 365 Insider channel to install on Windows devices - Microsoft 365 Insider

Instead of installing Microsoft 365 Insider for your users, you can give them the option to select which Microsoft 365 Insider channel they want to use on their Windows device.

With this method, the user can choose their Microsoft 365 Insider channel by going to **File** &gt; **Account** in an app, such as Excel. There they see a choice for **Update Channel**.

![A screenshot of the Update Channel option for selecting the Microsoft 365 apps update channel to apply to a device.](media/user-choice/update-channel-button.png)

After they select the **Update Channel** option, users need to select the **I will manage my Microsoft 365 apps update channel** checkbox to see the list of channels to choose from. After they make their selection, their existing Microsoft 365 Apps installation will switch to that channel. Along with Microsoft 365 Insider channels, you can also include other channels for them to select, such as Current Channel or Monthly Enterprise Channel.

Important

Users must have local administrator permissions on their Windows device to choose their channel.

## Use Group Policy to show the Update Channel option to users

If you’re already using Group Policy to manage Microsoft 365 Apps in your organization, you can set the *Show the Update Channel option to allow users to select an update channel* policy to Enabled. Then, under **Options**, select the checkboxes for the channels you want users to be able to select from.

There are two versions of this policy; one for devices, another for users. In the Group Policy Management Console, the policies are found in the following locations:

- Computer Configuration\Policies\Administrative Templates\Microsoft Office 2016 (Machine)\Miscellaneous
- User Configuration\Policies\Administrative Templates\Microsoft Office 2016\Miscellaneous

You can set either policy to Enabled, or both policies to Enabled, depending on whether you want to target devices or users, or both. If you set both policies to Enabled, then the user sees all the channels you've selected across both policies (if the policy is also applied to the device).

After you enable this policy, notify your users so that they know this option is available to them. You should include the steps for getting to the option (along with a screenshot) and guidance about which Microsoft 365 Insider channel they should choose, based on their role in the organization.

Note

- You can also use Cloud Policy to set the User Configuration version of the policy to Enabled. For more information, see [Overview of Cloud Policy service for Microsoft 365](../../admin-center/overview-cloud-policy).
- If you're using this policy, don't enable and configure the *Update Channel* policy. That policy will take precedence. The **Update Channel** option will still appear under **File** &gt; **Account**, but it'll be disabled and the user won’t be able to select an update channel.

## Use a command to update the registry to show the Microsoft 365 Insider choice to users

If you don't use Group Policy or Cloud Policy in your organization, there's an alternative that does the same thing as the *Show the Update Channel option to allow users to select an update channel*. This alternative also works if you have Microsoft 365 Apps for business, which doesn't support Group Policy or Cloud Policy.

You can run the following commands from an elevated command prompt on the Windows device, hitting ENTER after each line. Running these commands shows users the following channels to select from: Beta Channel, Current Channel (Preview), Current Channel, and Monthly Enterprise Channel.

To make the channel selections available to all users on the device, use these commands:

```console
reg add HKLM\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v insiderfast /t REG_DWORD /d 1
reg add HKLM\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v firstreleasecurrent /t REG_DWORD /d 1
reg add HKLM\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v current /t REG_DWORD /d 1
reg add HKLM\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v monthlyenterprise /t REG_DWORD /d 1
```

To make the channel selections available only for the current user on the device, use these commands:

```console
reg add HKCU\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v insiderfast /t REG_DWORD /d 1
reg add HKCU\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v firstreleasecurrent /t REG_DWORD /d 1
reg add HKCU\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v current /t REG_DWORD /d 1
reg add HKCU\Software\Policies\Microsoft\office\16.0\common\officechannelexposure /v monthlyenterprise /t REG_DWORD /d 1
```

Note

insiderfast refers to Beta Channel and firstreleasecurrent refers to Current Channel (Preview).

## Frequently asked questions

### How do I change to a different channel?

A local administrator on the device can go to **File** &gt; **Account** &gt; **Update Channel** to change to a different channel.

### I see a policy named "Show the option for Microsoft 365 Insider". How is that policy different?

Yes, there's another policy, named *Show the option for Microsoft 365 Insider*, that's found under User Configuration\Policies\Administrative Templates\Microsoft Office 2016\Miscellaneous. If you set that policy to Enabled, users see an **Microsoft 365 Insider** option under **File** &gt; **Account**.

There are the two basic differences with that policy:

- You can't show the user other channels, such as Current Channel or Monthly Enterprise Channel, to select from.
- The policy can only be applied to users, not to devices.

Note

- This policy was previously named *Show the option for Office Insider*.
- Only the name of the policy changed. How the policy works hasn't changed.
- If you're using Version 2302 or older of Microsoft 365 Apps, the option under **File** &gt; **Account** still says **Office Insider**.
