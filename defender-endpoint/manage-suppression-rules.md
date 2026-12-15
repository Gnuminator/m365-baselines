---
source: https://learn.microsoft.com/defender-endpoint/manage-suppression-rules
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "6U3SGBE3loLCDvnZpzHEQjh1VVM="
last_modified: Mon, 14 Dec 2026 09:45:39 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/manage-suppression-rules
sha256: 8ee304c1ec84ed85afa993a9c32d6a0ed6947f6533dca13b473164804823b5da
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Microsoft Defender for Endpoint suppression rules - Microsoft Defender for Endpoint

There might be scenarios where you need to suppress alerts from appearing in the portal. You can create suppression rules for specific alerts that are known to be innocuous such as known tools or processes in your organization. For more information on how to suppress alerts, see [Suppress alerts](/en-us/defender-xdr/investigate-alerts?toc=/defender-endpoint/toc.json&amp;bc=/defender-endpoint/breadcrumb/toc.json#manage-alerts).

You can view a list of all the suppression rules and manage them in one place. You can also turn an alert suppression rule on or off.

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

1. Sign in to the [Microsoft Defender portal](https://go.microsoft.com/fwlink/p/?linkid=2077139) using an account with the Security administrator or Global Administrator role assigned.
2. In the navigation pane, select **Settings** &gt; **Endpoints** &gt; **Rules** &gt; **Alert suppression**. The list of suppression rules that users in your organization have created is displayed.
3. Select a rule by clicking on the check-box beside the rule name.
4. Click **Turn rule on**, **Edit rule**, or **Delete rule**. When making changes to a rule, you can choose to release alerts that the rule has already suppressed, regardless whether or not these alerts match the new criteria.

## View details of a suppression rule

To view the details of a suppression rule, perform the following steps:

1. In the navigation pane, select **Settings** &gt; **Endpoints** &gt; **Rules** &gt; **Alert suppression**. The list of suppression rules that users in your organization have created is displayed.
2. Select a rule name. Details of the rule is displayed. You'll see the rule details such as status, scope, action, number of matching alerts, created by, and date when the rule was created. You can also view associated alerts and the rule conditions.
