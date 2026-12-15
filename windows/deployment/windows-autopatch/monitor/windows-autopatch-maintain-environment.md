---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/monitor/windows-autopatch-maintain-environment
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4EERIbGnczSYyMQ4isypxyxPjDk="
last_modified: Sat, 05 Dec 2026 09:00:40 GMT
learn_updated_at: 2026-11-17T15:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-maintain-environment
sha256: fd57eac6730d19e9b22332a968f8930a58f519df978056764c696de523236de8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Maintain the Windows Autopatch environment

If any of the following items apply to your environment, make the adjustments as described.

Note

If you make changes to policies in Microsoft Intune, Microsoft Entra ID, or Microsoft 365 that affect Windows Autopatch, it's possible that Windows Autopatch could stop operating properly.

## Windows Autopatch tenant management

### Windows Autopatch tenant actions

The Tenant management blade presents IT admins with any actions that are required to maintain Windows Autopatch service health. The **Tenant management** blade can be found by navigating to **Tenant administration** &gt; **Windows Autopatch** &gt; **Tenant management**.

Important

If you have any critical actions in your tenant, you must take action as soon as possible. When a critical action is active, you might not be able to use Windows Autopatch features, and your tenant may be considered **inactive** by the service.

The type of banner that appears depends on the severity of the action. Currently, only critical actions are listed.

### Tenant action severity types

| Severity | Description |
| --- | --- |
| Critical | You must take action as soon as possible to avoid disruption to the Windows Autopatch service.<br>If no action is taken, you might lose access to Windows Autopatch features and your tenant could be marked as **inactive**.<br><br>To restore service health and return to an active status, all critical pending actions must be resolved. |

### Critical actions

| Action type | Severity | Description |
| --- | --- | --- |
| Maintain tenant access | Critical | Required licenses expired. The licenses include:<br>- Microsoft Intune<br>- Microsoft Entra ID P1 or P2<br>- Microsoft 365 Business Premium<br>- Windows 10/11 Education A3 or higher<br>- Windows 10/11 Enterprise E3 or higher<br>    - For more information about specific services plans, see [Windows Autopatch Prerequisites](../prepare/windows-autopatch-prerequisites).<br><br>    To take action on missing licenses, you can visit the Microsoft 365 admin center or contact your Microsoft account manager. Until you renew the required licenses to run the service, Windows Autopatch marks your tenant as **inactive**. For more information, see [Microsoft 365 - What happens after my subscription expires?](/en-us/microsoft-365/commerce/subscriptions/what-if-my-subscription-expires) |

### Inactive status

Note

Only the Windows Autopatch sections of your tenant are marked as **inactive**.

When Windows Autopatch is **inactive**, you're alerted with banners on all Windows Autopatch blades and have minimal access to Windows Autopatch features.

To be taken out of the **inactive** status, you must resolve any critical actions shown in the Tenant management blade.

Note

Once critical actions are resolved, it can take up to two hours for Windows Autopatch to return to an **active** state.
