---
source: https://learn.microsoft.com/windows/deployment/windows-autopatch/manage/windows-autopatch-programmatic-controls-windows-quality-updates
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Uk0EIr7D4mkeaJq9B6E8RvSWaMI="
last_modified: Sat, 05 Dec 2026 09:00:36 GMT
learn_updated_at: 2026-11-21T00:45:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/manage/windows-autopatch-programmatic-controls-windows-quality-updates
sha256: c38f765cc7e4197b96a44e3b944a5eafecde48036b553473bc535da736ea8009
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Programmatic controls for Windows quality updates - Windows Autopatch

Use Windows Autopatch programmatic controls to approve and schedule software updates through the [Microsoft Graph API](/en-us/graph/use-the-api). You can call the API directly, use a [Graph SDK](/en-us/graph/sdks/sdks-overview), or integrate them with a management tool such as [Microsoft Intune](/en-us/mem/intune).

This article uses [Graph Explorer](/en-us/graph/graph-explorer/graph-explorer-overview) to walk through the process of deploying a Windows quality update to clients. In this article, you will:

- Open Graph Explorer
- Create a quality update policy
- Create a ring and assign Microsoft Entra groups
- Find quality update content to approve
- Approve content for deployment
- Pause a content approval
- Resume a paused approval
- Pause a ring
- Resume a paused ring

Important

The Windows Autopatch quality update Graph APIs are in preview and use the beta endpoint. They're subject to change. For questions or issues, contact AutopatchGraphAPI@service.microsoft.com.

## Prerequisites

Meet all of the [Windows Autopatch prerequisites](../prepare/windows-autopatch-prerequisites).

### Permissions

The following permissions are needed for the queries listed in this article:

- [WindowsUpdates.ReadWrite.All](/en-us/graph/permissions-reference#windows-updates-permissions) for [Windows Autopatch](/en-us/graph/api/resources/adminwindowsupdates) operations.
- At least [Device.Read.All](/en-us/graph/permissions-reference#device-permissions) permission to display [device](/en-us/graph/api/resources/device) information.

Some roles, such as the [Windows Update deployment administrator](/en-us/azure/active-directory/roles/permissions-reference#windows-update-deployment-administrator), already have these permissions.

### Required endpoints

You must have access to the following endpoints:

[Windows Update endpoints](/en-us/windows/privacy/manage-windows-1809-endpoints#windows-update)

- \*.prod.do.dsp.mp.microsoft.com
- \*.windowsupdate.com
- \*.dl.delivery.mp.microsoft.com
- \*.update.microsoft.com
- \*.delivery.mp.microsoft.com
- tsfe.trafficshaping.dsp.mp.microsoft.com

Graph API endpoints:

- devicelistenerprod.microsoft.com
- login.windows.net
- payloadprod\*.blob.core.windows.net

## Open Graph Explorer

For this article, use Graph Explorer to make requests to the [Microsoft Graph APIs](/en-us/graph/api/resources/adminwindowsupdates) to retrieve, add, delete, and update data. Graph Explorer is a developer tool that you can use to learn about Microsoft Graph APIs. For more information about using Graph Explorer, see [Get started with Graph Explorer](/en-us/graph/graph-explorer/graph-explorer-overview).

Warning

- To use the requests listed in this article, sign in with a Microsoft 365 account. If needed, a free one-month trial is available for [Microsoft 365 Business Premium](https://www.microsoft.com/microsoft-365/business/microsoft-365-business-premium).
- Use a test tenant to learn and verify the deployment process. Graph Explorer is intended to be a learning tool. Ensure you understand [granting consent](/en-us/graph/security-authorization) and the [consent type](/en-us/graph/api/resources/oauth2permissiongrant#properties) for Graph Explorer before proceeding.

1. From a browser, go to [Graph Explorer](https://developer.microsoft.com/graph/graph-explorer) and sign in by using a Microsoft Entra user account.
2. You might need to enable the [`WindowsUpdates.ReadWrite.All` permission](/en-us/graph/permissions-reference#windows-updates-permissions) to use the queries in this article. To enable the permission:

    1. Select the **Modify permissions** tab in Graph Explorer.
    2. In the permissions dialog box, select the **WindowsUpdates.ReadWrite.All** permission, and then select **Consent**. You might need to sign in again to grant consent. [![Screenshot of the modify permissions tab in Graph Explorer.](../media/7512398-graph-modify-permission.png)](../media/7512398-graph-modify-permission.png#lightbox)
3. To make requests:

    1. Select either GET, POST, PUT, PATCH, or DELETE from the drop-down list for the HTTP method.
    2. Enter the request into the URL field. The version populates automatically based on the URL.
    3. If you need to modify the request body, edit the **Request body** tab.
    4. Select the **Run query** button. The results appear in the **Response** window.

    Tip

    You typically don't need to specify `content-type: application/json` for Graph Explorer, but you can add it by selecting the **Headers** tab and adding the `content-type` to the **Request headers** field as the **Key** and `application/json` as the **Value**.

## Create a quality update policy

A quality update policy defines how quality updates are approved and deployed. The following example creates a policy with an automatic approval rule. For each approval rule:

- `cadence` is either `monthly` or `outOfBand`.
- `classification` is either `security` or `nonSecurity`.
- `deferralInDays` is the number of days to defer the update after it's released.

The rings you create in the next section specify the devices that receive the updates. Devices enroll in quality update management automatically, so you don't need to enroll them explicitly.

```msgraph
POST https://graph.microsoft.com/beta/admin/windows/updates/policies
Content-Type: application/json

{
  "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdatePolicy",
  "displayName": "Display Name value",
  "description": "Description value",
  "approvalRules": [
    {
      "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateApprovalRule",
      "deferralInDays": 0,
      "classification": "security",
      "cadence": "monthly"
    }
  ]
}
```

The request returns an HTTP status code of `201 Created` with the following body, where `id` is the **Policy ID**:

```json
{
  "@odata.context": "https://graph.microsoft.com/beta/admin/windows/updates/$metadata#policies/microsoft.graph.windowsUpdates.qualityUpdatePolicy/$entity",
  "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdatePolicy",
  "displayName": "Display Name value",
  "description": "Description value",
  "id": "1cf00cc5-7b19-4193-9a47-6404c57c0cbb",
  "createdDateTime": "2025-02-12T23:39:44.971849-08:00",
  "lastModifiedDateTime": "2025-02-12T23:39:54-08:00",
  "approvalRules": [
    {
      "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateApprovalRule",
      "deferralInDays": 0,
      "classification": "security",
      "cadence": "monthly"
    }
  ]
}
```

## Create a ring and assign Microsoft Entra groups

After you create a policy, create rings with deployment settings and assign Microsoft Entra groups to the ring's assignments. Use the **Policy ID** in the URL.

```msgraph
POST https://graph.microsoft.com/beta/admin/windows/updates/policies/1cf00cc5-7b19-4193-9a47-6404c57c0cbb/rings
Content-Type: application/json

{
  "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateRing",
  "displayName": "Display Name value",
  "description": "Description value",
  "deferralInDays": 0,
  "isPaused": false,
  "isHotpatchEnabled": true,
  "includedGroupAssignment": {
    "assignments": [
      {
        "groupId": "3ee6cc4e-b04b-4cfe-8576-5daf28443498"
      },
      {
        "groupId": "99cf3453-3cce-4d48-95d9-cc9a7f56386b"
      },
      {
        "groupId": "709ca16d-4fd1-4fe0-8253-663da5c5289d"
      }
    ]
  }
}
```

The request returns an HTTP status code of `201 Created` with the following truncated body, where `id` is the **Ring ID**:

```json
{
  "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateRing",
  "displayName": "Display Name value",
  "description": "Description value",
  "deferralInDays": 0,
  "isPaused": false,
  "id": "e56f5f2b-13fe-4334-8e03-484010edeb73",
  "createdDateTime": "2025-02-12T23:51:24.6080343-08:00",
  "lastModifiedDateTime": "2025-02-12T23:51:25-08:00",
  "isHotpatchEnabled": true,
  "includedGroupAssignment": {
    "assignments": [
      {
        "groupId": "3ee6cc4e-b04b-4cfe-8576-5daf28443498"
      }
    ]
  }
}
```

## Find quality update content to approve

Query the Windows Autopatch catalog API to get a list of quality updates that you can deploy to devices:

```msgraph
GET https://graph.microsoft.com/beta/admin/windows/updates/catalog/entries?$filter=isof('microsoft.graph.windowsUpdates.qualityUpdateCatalogEntry')
```

The following truncated response displays a catalog entry with a **Catalog ID** of `f795a66dfafd6fd18b48d4fc922f4efa4b91a43d8b84f5b31cb154c1697d2b37`:

```json
{
  "@odata.context": "https://graph.microsoft.com/beta/$metadata#admin/windows/updates/catalog/entries",
  "value": [
    {
      "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateCatalogEntry",
      "id": "f795a66dfafd6fd18b48d4fc922f4efa4b91a43d8b84f5b31cb154c1697d2b37",
      "displayName": "04/08/2025 - 2025.04 B SecurityUpdate for Windows 10 and later",
      "deployableUntilDateTime": null,
      "releaseDateTime": "2025-04-08T00:00:00Z",
      "isExpeditable": true,
      "qualityUpdateClassification": "security",
      "catalogName": "2025-04 Cumulative Update for Windows 10 and later",
      "shortName": "2025.04 B",
      "qualityUpdateCadence": "monthly",
      "cveSeverityInformation": {
        "maxSeverity": "critical",
        "maxBaseScore": 9.8,
        "exploitedCves": [
          {
            "number": "CVE-2025-29824",
            "url": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-29824"
          }
        ]
      }
    }
  ]
}
```

## Approve content for deployment

You deploy content to the devices in the assigned groups when you add an approval to the policy. Add an approval for the **Catalog ID** to the policy with the **Policy ID** `1cf00cc5-7b19-4193-9a47-6404c57c0cbb`:

```msgraph
POST https://graph.microsoft.com/beta/admin/windows/updates/policies/1cf00cc5-7b19-4193-9a47-6404c57c0cbb/approvals
Content-Type: application/json

{
  "catalogEntryId": "f795a66dfafd6fd18b48d4fc922f4efa4b91a43d8b84f5b31cb154c1697d2b37",
  "status": "approved"
}
```

The request returns an HTTP status code of `201 Created` with the following body, where `id` is the **Approval ID**:

```json
{
  "catalogEntryId": "f795a66dfafd6fd18b48d4fc922f4efa4b91a43d8b84f5b31cb154c1697d2b37",
  "status": "approved",
  "id": "30d62e80-4028-4b1c-a458-da06c33173b0",
  "createdDateTime": "2025-04-08T13:57:53.2926929-08:00",
  "lastModifiedDateTime": "2025-04-08T13:57:54-08:00"
}
```

## Pause a content approval

While a deployment is in progress, you can update a ring's assignments to add more devices to the deployment. You can also prevent the content from being offered to devices that didn't already receive it by setting the status property of the approval to suspended. To resume offering the content, set status back to approved.

```msgraph
PATCH https://graph.microsoft.com/beta/admin/windows/updates/policies/1cf00cc5-7b19-4193-9a47-6404c57c0cbb/approvals/30d62e80-4028-4b1c-a458-da06c33173b0
Content-Type: application/json

{
  "status": "suspended"
}
```

The request returns an HTTP status code of `200 OK` with the following body:

```json
{
  "catalogEntryId": "f795a66dfafd6fd18b48d4fc922f4efa4b91a43d8b84f5b31cb154c1697d2b37",
  "status": "suspended",
  "id": "30d62e80-4028-4b1c-a458-da06c33173b0",
  "createdDateTime": "2025-04-08T13:57:53.2926929-08:00",
  "lastModifiedDateTime": "2025-04-08T13:58:57-08:00"
}
```

## Resume a paused approval

To resume offering the content, set the status property of the approval back to approved.

```msgraph
PATCH https://graph.microsoft.com/beta/admin/windows/updates/policies/1cf00cc5-7b19-4193-9a47-6404c57c0cbb/approvals/30d62e80-4028-4b1c-a458-da06c33173b0
Content-Type: application/json

{
  "status": "approved"
}
```

## Pause a ring

To stop offering quality updates to the devices assigned to a ring, set the `isPaused` property of the ring to `true`. Use the **Policy ID** and **Ring ID** in the URL.

```msgraph
PATCH https://graph.microsoft.com/beta/admin/windows/updates/policies/1cf00cc5-7b19-4193-9a47-6404c57c0cbb/rings/e56f5f2b-13fe-4334-8e03-484010edeb73
Content-Type: application/json

{
  "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateRing",
  "isPaused": true
}
```

## Resume a paused ring

To resume offering quality updates to the ring, set `isPaused` back to `false`.

```msgraph
PATCH https://graph.microsoft.com/beta/admin/windows/updates/policies/1cf00cc5-7b19-4193-9a47-6404c57c0cbb/rings/e56f5f2b-13fe-4334-8e03-484010edeb73
Content-Type: application/json

{
  "@odata.type": "#microsoft.graph.windowsUpdates.qualityUpdateRing",
  "isPaused": false
}
```
