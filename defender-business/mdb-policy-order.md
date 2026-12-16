---
source: https://learn.microsoft.com/defender-business/mdb-policy-order
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vpCY6DFrbB8vlMLJdZ69y+cAruc="
last_modified: Sat, 05 Dec 2026 09:20:48 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-business/mdb-policy-order
sha256: 82a552c662e7881783cc798e896d3d9b11bae6bb84f4cf264d5abf09410a5ce8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understand Policy Order in Microsoft Defender for Business - Microsoft Defender for Business

Defender for Business includes [predefined policies](mdb-view-edit-create-policies#default-policies-in-defender-for-business) to help ensure user devices are protected. Your security team can [add new policies](mdb-view-edit-create-policies#create-a-new-policy) as well.

For example, suppose that your security team wants to apply different settings to different groups of devices. They can accomplish this goal by adding more next-generation protection policies or firewall policies. As you add policies, policy order comes into play.

## Policy order in Defender for Business

When you add policies, a priority order is assigned to all policies in the group, as shown in the following screenshot:

[![Screenshot showing multiple policies and policy order column.](media/mdb-deviceconfig-multpolicies.png)](media/mdb-deviceconfig-multpolicies.png#lightbox)

The **Order** column lists the priority for each policy. Predefined policies move down in priority order when you add new policies. You can edit the order of priority for policies you create. Select a policy, and then choose **Change order**. You can't change the priority of default policies. They're always last.

For example, suppose you have three next-generation protection policies that apply to Windows client devices. The default policy is priority 3 (last) and you can't change it. You can change the priority of policies 1 and 2 (switch places).

When multiple policies apply to a device, the device receives the policy with the highest priority only. After the settings of the highest priority policy are applied, policy processing for that type of policy stops. In the preceding example, the affected Windows client devices get the next-generation policy with priority 1. The devices never receive policies 2 and 3.

## Key points to remember about policy order

- Policies automatically get assigned a priority.
- You can change the priority for custom policies, but not for default policies.
- Default policies always get the lowest priority as you add new policies.
- Devices receive the first applied policy only, even if the devices are included in multiple policies.
