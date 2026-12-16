---
source: https://learn.microsoft.com/defender-business/mdb-configure-security-settings
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "kO13hfuisPHp4Vp5lDwQMV8AUCY="
last_modified: Sat, 05 Dec 2026 08:59:58 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-configure-security-settings
sha256: b3371afba5ee89217e7e27a0ef7f7f4d689ea6f3b44ef44394633dd397bccf66
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Security Policies and Settings in Microsoft Defender for Business - Microsoft Defender for Business

This article shows you how to review, create, or edit your security policies, and how to navigate advanced settings in [Microsoft Defender for Business](mdb-overview).

![Diagram that depicts step 6 - Review and edit security policies in Defender for Business.](media/mdb-setup-step6.png)

When you set up or maintain Defender for Business, an important task is reviewing and configuring device policies:

- **Default policies**:

    - [Next-generation protection](mdb-next-generation-protection)
    - [Firewall protection](mdb-firewall)
- **Other settings**:

    - [Attack surface reduction features](mdb-asr)
- **Settings for advanced features**:

    - [Turn on (or off) advanced features](mdb-portal-advanced-feature-settings#view-settings-for-advanced-features)
    - [Specifying which time zone to use in the Microsoft Defender portal](mdb-portal-advanced-feature-settings#view-and-edit-other-settings-in-the-microsoft-365-defender-portal)
    - [Whether to receive preview features as they become available](/en-us/defender-xdr/preview)

## Choose where to manage security policies and devices

Before you create or edit security policies, decide which portal to use:

- [Microsoft Defender portal](https://security.microsoft.com)
- [Microsoft Intune admin center](https://intune.microsoft.com)

The following table explains both options.

| Option | Description |
| --- | --- |
| Defender portal | A one-stop shop for managing company devices, security policies, and security settings in Defender for Business. With a simplified configuration process, you can use the Defender portal to: <br>- Onboard devices.<br>- Access your security policies and settings.<br>- Use the [Microsoft Defender Vulnerability Management dashboard](mdb-view-tvm-dashboard).<br>- [View and manage incidents](mdb-view-manage-incidents)<br><br>. |
| Intune admin center | Although Defender for Business doesn't include Microsoft Intune, you can use the Intune admin center to: <br>- Manage your company devices and apps, including how they access your company data.<br>- Onboard devices and access your security policies and settings in Intune.<br>- Set up and configure attack surface reduction rules.<br><br> If your company has Intune, you can continue using Intune to manage your devices and security policies. To learn more, see [Manage device security with endpoint security policies in Microsoft Intune](/en-us/intune/intune-service/protect/endpoint-security-policy). |

If you use Intune, and you attempt to view or edit security policies in the Defender portal by going to **Configuration management** &gt; **Device configuration**, you're prompted to choose whether to continue using Intune, or switch to using the Defender portal, as shown in the following screenshot:

![Screenshot showing the prompt to keep using Intune or switch to the Microsoft Defender portal.](media/mdb-usingintune-switchquestion.png)

In the preceding screenshot, **Use Defender for Business configuration instead** refers to using the Defender portal. The Defender portal provides a simplified configuration experience designed for small and medium-sized businesses. If you decide to use the Defender portal, you need to delete any existing security policies in Intune to avoid policy conflicts. For more information, see [I need to resolve a policy conflict](mdb-troubleshooting#i-need-to-resolve-a-policy-conflict).

Note

Policies you manage in the Defender portal are listed in the Intune admin center as **Antivirus** or **Firewall** policies. When you view your firewall policies in the Intune admin center, you see two policies listed: one policy for firewall protection and another for custom rules.

You can export your list of policies from the Intune admin center.
