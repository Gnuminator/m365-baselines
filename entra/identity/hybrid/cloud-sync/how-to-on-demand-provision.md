---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/how-to-on-demand-provision
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "V1emQuKADkxDLl+404uE1sEl+Wg="
last_modified: Tue, 08 Dec 2026 14:49:36 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-on-demand-provision
sha256: 284a9252976ab1e078766a65b25c0afe6af4227e9878a76a40f9f23c57ccb3d1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# On-demand provisioning in Microsoft Entra Cloud Sync - Microsoft Entra ID

You can use the cloud sync feature of Microsoft Entra Connect to test configuration changes by applying these changes to a single user. This on-demand provisioning helps you validate and verify that the changes made to the configuration were applied properly and are being correctly synchronized to Microsoft Entra ID.

This article covers on-demand provisioning for configurations that provision from Active Directory to Microsoft Entra ID. If you're looking for information about provisioning from Microsoft Entra ID to Active Directory, see [On-demand provisioning - Microsoft Entra ID to Active Directory](how-to-on-demand-provision-entra-to-active-directory).

Important

When you use on-demand provisioning, the scoping filters are not applied to the user that you selected. You can use on-demand provisioning on users who are outside the organization units that you specified.

For additional information and an example see the following video.

## Validate a user

Note

On-demand provisioning from Active Directory to Microsoft Entra ID supports only user objects. Group objects aren't supported.

To use on-demand provisioning, follow these steps:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least a [Hybrid Identity Administrator](../../role-based-access-control/permissions-reference#hybrid-identity-administrator).
2. Browse to **Entra ID** &gt; **Entra Connect** &gt; **Cloud sync**.

    [![Screenshot that shows the Microsoft Entra Connect Cloud Sync home page.](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png)](../../../includes/media/cloud-sync-sign-in/cloud-sync-configurations.png#lightbox)

1. Under **Configuration**, select your configuration.
2. On the left, select **Provision on demand**.
3. Enter the distinguished name of a user and select the **Provision** button.

[![Screenshot of user distinguished name.](media/how-to-on-demand-provision/new-ux-2.png)](media/how-to-on-demand-provision/new-ux-2.png#lightbox)

1. After provisioning finishes, a success screen appears with four green check marks. Any errors appear to the left.

[![Screenshot of on-demand success.](media/how-to-on-demand-provision/new-ux-3.png)](media/how-to-on-demand-provision/new-ux-3.png#lightbox)

## Get details about provisioning

Now you can look at the user information and determine if the changes that you made in the configuration have been applied. The rest of this article describes the individual sections that appear in the details of a successfully synchronized user.

### Import user

The **Import user** section provides information on the user who was imported from Active Directory. This is what the user looks like before provisioning into Microsoft Entra ID. Select the **View details** link to display this information.

By using this information, you can see the various attributes (and their values) that were imported. If you created a custom attribute mapping, you can see the value here.

[![Screenshot of import user.](media/how-to-on-demand-provision/new-ux-4.png)](media/how-to-on-demand-provision/new-ux-4.png#lightbox)

### Determine if user is in scope

The **Determine if user is in scope** section provides information on whether the user who was imported to Microsoft Entra ID is in scope. Select the **View details** link to display this information.

By using this information, you can see if the user is in scope.

[![Screenshot of scope determination.](media/how-to-on-demand-provision/new-ux-5.png)](media/how-to-on-demand-provision/new-ux-5.png#lightbox)

### Match user between source and target system

The **Match user between source and target system** section provides information on whether the user already exists in Microsoft Entra ID and whether a join should occur instead of provisioning a new user. Select the **View details** link to display this information.

By using this information, you can see whether a match was found or if a new user is going to be created.

[![Screenshot of matching user.](media/how-to-on-demand-provision/new-ux-6.png)](media/how-to-on-demand-provision/new-ux-6.png#lightbox)

The matching details show a message with one of the three following operations:

- **Create**: A user is created in Microsoft Entra ID.
- **Update**: A user is updated based on a change made in the configuration.
- **Delete**: A user is removed from Microsoft Entra ID.

Depending on the type of operation that you've performed, the message varies.

### Perform action

The **Perform action** section provides information on the user who was provisioned or exported into Microsoft Entra ID after the configuration was applied. This is what the user looks like after provisioning into Microsoft Entra ID. Select the **View details** link to display this information.

By using this information, you can see the values of the attributes after the configuration was applied. Do they look similar to what was imported, or are they different? Was the configuration applied successfully?

This process enables you to trace the attribute transformation as it moves through the cloud and into your Microsoft Entra tenant.

[![Screenshot of perform action.](media/how-to-on-demand-provision/new-ux-7.png)](media/how-to-on-demand-provision/new-ux-7.png#lightbox)
