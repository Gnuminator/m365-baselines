---
source: https://learn.microsoft.com/entra/identity/monitoring-health/howto-view-service-principal-creation-with-audit-log-properties
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "XmocBPu7dnmNtrByFMABAEDWG9c="
last_modified: Mon, 07 Dec 2026 09:55:51 GMT
learn_updated_at: 2026-12-07T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-view-service-principal-creation-with-audit-log-properties
sha256: 2a13de04ea8e04f8f66eb7209b75224c39f3dec63c8bae331e3f779830c689c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to investigate why a service principal was created in your tenant - Microsoft Entra ID

When a new service principal appears in your tenant, you might want to understand why it was created and who or what initiated the process. The [new audit log properties](understand-service-principal-creation-with-new-audit-log-properties) `ServicePrincipalProvisioningType`, `SubscribedSkus`, and `AppOwnerOrganizationId` help you quickly determine whether the service principal was provisioned by Microsoft, created by a user, or added by an external application. The following steps show you how to access these properties in the Microsoft Entra admin center to use them in your investigations. You can also leverage Microsoft Graph API and Log Analytics to access these new properties.

## Prerequisites

To view and use these properties in Microsoft Entra audit logs, you need:

- Access to the Microsoft Entra admin center.
- One of the following roles (or a role with equivalent permissions): [Security Administrator](../role-based-access-control/permissions-reference#security-administrator), [Security Reader](../role-based-access-control/permissions-reference#security-reader), or [Reports Reader](../role-based-access-control/permissions-reference#reports-reader).
- Audit logging enabled for your tenant. For more information, see the [Microsoft Entra audit logs overview](concept-audit-logs).

## View audit log properties to understand service principal details

To view audit log properties in the Microsoft Entra admin center:

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/).
2. Browse to **Monitoring & health** &gt; **Audit logs**.
3. Set **Category** to **ApplicationManagement** and apply the filter.
4. Filter **Activity** to **Add service principal** and apply the filter.
5. Select an event and expand **Additional details**. Look for these properties `ServicePrincipalProvisioningType`, `SubscribedSkus`, and `AppOwnerOrganizationId`.

If you send audit logs to Log Analytics, Microsoft Sentinel, or another destination, the same properties are available in the **AuditLogs** table under the **AdditionalDetails** JSON. You can parse these fields in your queries to group events by provisioning type, SKU, or owning tenant.

## Investigate the new service principal

Once the new properties are available in your tenant, you can use them to streamline investigations into new service principals in Log Analytics and Microsoft Sentinel:

1. Start with `ServicePrincipalProvisioningType` to distinguish Microsoft-driven provisioning from direct user or app activity in your tenant.
2. When the value is subscription, review `SubscribedSkus` to see which subscriptions or service plans in your tenant made the Microsoft service principal eligible for just-in-time provisioning.
3. Use `AppOwnerOrganizationId` to understand whether the app is homed in your tenant, in a Microsoft services tenant, or in another external tenant.
4. Combine these fields with existing audit log properties such as `initiatedBy` and `targetResources` to get a full picture of who or what created the service principal, without relying on additional API calls.

Note

The `AppOwnerOrganizationId` property will only show for events where there is a backing application object. The `SubscribedSkus` property will only show for events when `ServicePrincipalProvisioningType` = `Subscription`.

These enhancements are designed to make it easier for you to interpret service principal creation events, quickly understand the meaning of different values, and plug that information into your own alerting and governance workflows. These alerts can categorize service principal creation events as "expected" versus "unexpected" based on your tenant security preferences.

## Use Microsoft Graph

To retrieve these events programmatically, query the [List directoryAudits](/en-us/graph/api/directoryaudit-list?view=graph-rest-1.0&amp;preserve-view=true) operation and filter on the activity name. The new properties are returned in the `additionalDetails` collection of each event.

```http
GET https://graph.microsoft.com/v1.0/auditLogs/directoryAudits?$filter=activityDisplayName eq 'Add service principal'
```
