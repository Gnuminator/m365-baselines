---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-test-and-enable-provisioning-entra-to-active-directory
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "PmU0RnRQkL/RycTTzlsHl5q1zOo="
last_modified: Tue, 08 Dec 2026 14:34:51 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-test-and-enable-provisioning-entra-to-active-directory
sha256: 9e8cfbd0454a488ee40ca2b7bc33cbba7afc6d32943702867e2252552eb15f48
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Test Microsoft Entra provisioning (Preview) - Microsoft Entra ID

After you configure scoping filters and attribute mappings, test the configuration, review default properties, and enable it. These steps are the same for all deployment options: users only, groups only, or users and groups.

## Prerequisites

Complete the steps in [Configure Microsoft Entra ID to Active Directory provisioning](how-to-configure-entra-to-active-directory) before you continue.

## Test with on-demand provisioning

Before you enable the configuration for all in-scope objects, apply it to a single user or group and check the outcome. On-demand provisioning reports each step separately — import, scope evaluation, match, and the action taken on the target object — so you can see exactly where an object would fail.

Groups have one extra consideration: members aren't provisioned automatically, so you select up to five members to test alongside the group.

When the test finishes, the portal shows a message with the next configuration step. Select the link in that message to continue.

For the full procedure for both users and groups, see [On-demand provisioning - Microsoft Entra ID to Active Directory](how-to-on-demand-provision-entra-to-active-directory).

## Default properties: accidental deletes and email notifications

The default properties section provides settings for accidental deletions and email notifications.

[![Screenshot of the default properties option.](media/how-to-configure/new-ux-configure-10.png)](media/how-to-configure/new-ux-configure-10.png#lightbox)

The accidental delete feature protects you from configuration changes and on-premises directory changes that would affect many users and groups. It lets you:

- Prevent accidental deletes automatically.
- Set the number of objects (threshold) beyond which the protection takes effect.
- Set a notification email address for when a sync job is placed in quarantine for this scenario.

For more information, see [Accidental deletes](how-to-accidental-deletes).

Select the **pencil** next to **Basics** to change the defaults in a configuration.

[![Screenshot of the configuration basics properties.](media/how-to-configure/new-ux-configure-11.png)](media/how-to-configure/new-ux-configure-11.png#lightbox)

## Enable your configuration

After you finalize and test your configuration, enable it.

On the left, select **Overview** &gt; **Review and enable**, and then select **Enable configuration**.

[![Screenshot of reviewing and enabling a provisioning configuration.](media/how-to-test-enable-provisioning-active-directory/enable-provisioning-configuration.png)](media/how-to-test-enable-provisioning-active-directory/enable-provisioning-configuration.png#lightbox)

The service runs an initial cycle for all in-scope objects, followed by delta cycles on the recurring schedule.

## Quarantines

Cloud Sync monitors the health of your configuration and places unhealthy objects in a quarantine state. If most or all calls made against the target system consistently fail because of an error, such as invalid admin credentials, the sync job is marked as in quarantine. For more information, see [Provisioning quarantined problems](how-to-troubleshoot#provisioning-quarantined-problems).

## Restart provisioning

If you don't want to wait for the next scheduled run, trigger the provisioning run by using **Restart sync**.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.
3. Under **Configuration**, select your configuration.
4. At the top, select **Restart sync**.

## Remove a configuration

To delete a configuration:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.
3. Under **Configuration**, select your configuration.
4. At the top of the configuration screen, select **Delete configuration**.

Important

There's no confirmation before a configuration is deleted. Make sure this is the action you want to take before you select **Delete**.
