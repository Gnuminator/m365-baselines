---
source: https://learn.microsoft.com/purview/developer/use-the-api
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "FsAPWtIiHMiIxPuo4hGe4uUufho="
last_modified: Fri, 04 Dec 2026 02:40:25 GMT
learn_updated_at: 2026-06-15T23:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/developer/use-the-api
sha256: 434ed5bedd5fef4930dd503e70db6c9ae6e1fc24c8ddef01f90cc235aeb093bf
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use Microsoft Purview APIs to leverage your policies in your apps - purview-sdk

All apps, including Enterprise AI apps, handle sensitive data that requires protection against data leaks, unauthorized access, and compliance violations. Microsoft Purview policies help organizations protect sensitive information. Your apps can integrate with the Microsoft Purview APIs to ensure Microsoft Purview policies support your app's security posture.

This article provides a walkthrough of how you can add the Microsoft Purview APIs to your existing enterprise app to leverage your policies. The example used in this article is a GenAI app, but the same concepts can easily be applied to non-AI apps. At the end of this walkthrough, you'll understand:

- When and how to call the Purview APIs for a known user for an activity they are performing in your app.
- Evaluate user inputs and app outputs (for example, prompts and AI responses, or any user-submitted text and generated content) against those policies.
- Enforce policy actions in your app such as blocking or keeping current with policy modifications in your tenant.

Note

Use Microsoft Purview APIs to send data into Microsoft Purview and support Purview policies associated with that data. There are no APIs available to extract data or analytics from Microsoft Purview.

## Prerequisites

Before you begin, ensure you have:

- An Azure subscription with Microsoft Purview configured.
- An application registered in Microsoft Entra ID with the appropriate permissions.
- Basic familiarity with Microsoft Graph API calls.
- Access to the user inputs and app outputs you want to evaluate (for example, prompts and responses in a GenAI app, or text uploaded/downloaded by a line-of-business app).
- For end-to-end testing, create policies in your Microsoft Purview portal. For more information on the available policies, see [Use Microsoft Purview to manage data security & compliance for Entra-registered AI apps](/en-us/purview/ai-entra-registered).

    Important

    To create a DLP policy that applies to your Entra-registered app, you must use the `New-DlpComplianceRule` PowerShell cmdlet. The Microsoft Purview portal doesn't currently support creating DLP policies for Entra-registered applications. For more information, see [New-DlpComplianceRule](/en-us/powershell/module/exchangepowershell/new-dlpcompliancerule?#example-4).

## How to get started with Microsoft Graph

If you're entirely new to using Microsoft Graph, see [Microsoft Graph Fundamentals](/en-us/training/paths/m365-msgraph-fundamentals/).

The following steps help you **experiment** with the API. Don't use these steps to plan a production deployment of your application.

1. Learn about the Microsoft Purview APIs in Microsoft Graph to integrate into your app. These APIs are described in detail later in this article.
2. Have your Entra Admin **register your app** in Entra. Depending on your company's policy, they may let you register an app or you might need to follow a registration process. Be sure to check with your Entra admin to understand the process to follow for your tenant. For more information, see the following resources:

    - [Register an application with the Microsoft identity platform](/en-us/graph/auth-register-app-v2).
    - [Microsoft identity platform code samples for authentication and authorization](/en-us/entra/identity-platform/sample-v2-code?tabs=apptype).
    - [Microsoft Graph authentication and authorization overview](/en-us/graph/auth/).
    - [Establish applications in the Microsoft Entra ID ecosystem](/en-us/entra/architecture/establish-applications).
    - [Microsoft Entra ID Guide for independent software developers](/en-us/entra/architecture/guide-for-independent-software-developers).
3. Configure your app with the required permissions. Make sure your app requests these permissions when it requests the token from Microsoft Graph. For example, you can assign the `Content.Process.User` and `ProtectionScopes.Compute.User` permissions to your app. For more information, see [Microsoft Graph permissions reference](/en-us/graph/permissions-reference) and [Authorize applications, resources, and workloads with Microsoft Entra ID](/en-us/entra/architecture/authorize-applications-resources-workloads).
4. Have your tenant admin **configure Microsoft Purview policies and settings**. For more information, see [Configure Microsoft Purview solutions in Data Security Posture Management (DSPM) for AI for custom AI applications](/en-us/purview/developer/configurepurview). Your administrator must use the `New-DlpComplianceRule` PowerShell cmdlet to create DLP policies for your Entra-registered apps. The Microsoft Purview portal doesn't support this scenario.
5. Test your app. For more information, see [How to test an AI application using the Purview API](/en-us/purview/developer/how-to-test-an-ai-application-integrated-with-purview-sdk).

## Microsoft Purview API integration overview

Your application performs two key API calls to support your Microsoft Purview policies:

1. **`Compute protection scopes`**: Determines which user activities (uploadText, downloadText, uploadFile, downloadFile) require policy evaluation for a specific user.
2. **`Process content`**: Your app sends a content activity for policy evaluation and returns policy actions your app must enforce (such as blocking or detecting policy modifications).

The following sections provide step-by-step implementation guidance, including code examples and how to handle responses.

For a detailed walkthrough of a demo app that makes these API calls, see the [Microsoft Reactor video](https://www.youtube.com/watch?v=gQSEhMlCdVo).

## Step 1: Compute protection scopes for the user

The first step is to identify which policies and restrictions apply to a specific user based on the activities they can perform in your application (such as uploading text input/prompts or downloading AI responses). This is called computing the protection scope of the user.

Protection scopes are an abstraction of policies in the tenant that apply to the user. For any given user and activity that user performs in your app, you want to compute the protection scope. The protection scope indicates the action that the app should take next, which can be evaluate and block, evaluate and don’t block, or no evaluation needed.

Note

We recommend that immediately after user authentication, your app calls [Compute protection scopes](/en-us/graph/api/userprotectionscopecontainer-compute). To call `protectionScopes/compute` you must have the user's Entra ID.

If you only have the user's **userPrincipalName**, use the following URL to retrieve their object ID.

`GET https://graph.microsoft.com/v1.0/users/{userPrincipalName}?$select=id`

Here's an example of a request to `protectionScopes/compute`.

```http
POST https://graph.microsoft.com/v1.0/users/7c1f8f10-cba8-4a8d-9449-db4b876d1ef70/dataSecurityAndGovernance/protectionScopes/compute
Content-type: application/json

{
   "activities": "uploadText,downloadText",
   "locations": [
      {
         "@odata.type": "microsoft.graph.policyLocationApplication",
         "value": "83ef208a-0396-4893-9d4f-d36efbffc8bd"
      }
   ]
}
```

In the preceding call to compute the protection scope, you must include the user activities that the user is performing in your app. Accepted user activities include:

- uploadText - users send text input to the app (for example, a prompt sent to an AI, a message in a chat app, or text pasted into a form).
- downloadText - text-based output the app returns to the user (for example, an AI response or a generated document body).
- uploadFile - user submits a file to the app (for example, a file attached to a prompt for processing).
- downloadFile - a file returned by the app to the user (for example, a file generated by AI or exported by a line-of-business app).

For more information on user activities, see [userActivityTypes values](/en-us/graph/api/resources/enums-security#useractivitytypes-values).

The call to compute protection scopes returns a collection of [policyUserScopes](/en-us/graph/api/resources/policyuserscope). Here is an example of a response with 2 protection scopes.

```http
HTTP/1.1 200 OK
Content-type: application/json

{
  "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#Collection(microsoft.graph.policyUserScope)",
  "value": [
    {
      "activities": "uploadText,downloadText",
      "executionMode": "evaluateOffline",
      "locations": [
        {
          "@odata.type": "#microsoft.graph.policyLocationApplication",
          "value": "83ef198a-0396-4893-9d4f-d36efbffc8bd"
        }
      ],
      "policyActions": []
    },
    {
      "activities": "uploadText",
      "executionMode": "evaluateInline",
      "locations": [
        {
          "@odata.type": "#microsoft.graph.policyLocationApplication",
          "value": "83ef198a-0396-4893-9d4f-d36efbffc8bd"
        }
      ],
      "policyActions": []
    }
  ]
}
```

It's important that your app parses this response to determine which user activity (for example, `uploadText`) requires policy evaluation on the content submitted by or sent to the user.

**If the returned policyUserScopes collection is empty:** No policies apply to the user for the user activity. When no policies apply to this user for this activity, we recommend calling [Content activity](/en-us/graph/api/activitiescontainer-post-contentactivities) to log activities for audit compliance and anomaly detection. You can make this a configurable setting in your app.

**If the policyUserScopes collection contains scopes:** When protection scopes are returned, your app needs to parse the response by inspecting the values of `activities` and `executionMode` for each protection scope. In the preceding example, 2 protection scopes are returned in the `policyUserScopes` collection.

`executionMode` helps you determine what restriction applies to a particular user for a user activity. The following list shows the valid values for `executionMode`:

- `evaluateOffline`: means you can make an async call to evaluate the content against a policy when calling `processContent`.
- `evaluateInline`: means your app's main thread must block until the call returns from `processContent`.

For more information, see [executionMode values](/en-us/graph/api/resources/enums-security#executionmode-values).

Tip

If `protectionScopes/compute` always returns protection scopes with their `executionMode` always equal to `evaluateOffline`, verify that you created your DLP policy using the `New-DlpComplianceRule` PowerShell cmdlet. Confirm that the policy is listed and enabled in **DSPM &gt; Collection policies**. Policies created through the Microsoft Purview portal UI don't apply to Entra-registered applications.

The `activity` indicates the user activity that the protection scope applies to. You may find that an `activity` is repeated in more than 1 protection scope. For example, notice in the preceding sample that `uploadText` is returned in both protection scopes. In this situation, your app must apply the more restrictive protection scope to that user activity.

The following example shows how your app would parse the preceding returned `policyUserScopes` collection:

1. By parsing the first protection scope, we see the following information:
    - `uploadText` (or prompts sent to the AI) and `downloadText` (or responses from AI) must be evaluated offline.
2. When parsing the second protection scope, we see the following information:
    - `uploadText` (or prompts sent to the AI) must be evaluated inline.
3. For any of the other user activities (`uploadFile`, `downloadFile`), no protection scopes apply to those user activities. Consider calling Content activity as described previously.

The logic your app must implement for these different user activities are as follows:

| User activity | Action in your app |
| --- | --- |
| `uploadText` | Block the main thread when calling `processContent`. |
| `downloadText` | Make an async call when calling `processContent`. |

Important

Cache the `ETag` value: The call to `protectionScopes/compute` returns an `ETag` header which represents the current state of the protection scopes for that user. Your app must cache this value and send it with all calls to [processContent](/en-us/graph/api/userdatasecurityandgovernance-processcontent).

## Step 2: Process content

Next, based on the user's protection scope state, your app may need to call [processContent](/en-us/graph/api/userdatasecurityandgovernance-processcontent).

As described earlier, any user activities where the `executionMode` was either `evaluateInline` or `evaluateOffline` are required to call `processContent`.

When you make the call, send the `ETag` value that your app cached from the call to `protectionScopes/compute` in Step 1 to determine if policy modifications were made in your tenant. You send the `ETag` value in the **If-None-Match** header.

Here is an example of a call to `processContent`.

```http
POST https://graph.microsoft.com/v1.0/me/dataSecurityAndGovernance/processContent
Content-Type: application/json

{
    "contentToProcess": {
       "contentEntries": [
          {
             "@odata.type": "microsoft.graph.processConversationMetadata",
             "identifier": "07785517-9081-4fe7-a9dc-85bcdf5e9075",
             "content": {
                "@odata.type": "microsoft.graph.textContent",
                "data": "Write an acceptance letter for Alex Wilber with Credit card number 4532667785213500, ssn: 120-98-1437 at One Microsoft Way, Redmond, WA 98052"
             },
             "name":"PC Purview API Explorer message",
             "correlationId": "d63eafd2-e3a9-4c1a-b726-a2e9b9d9580d",
             "sequenceNumber": 0,
             "isTruncated": false,
             "createdDateTime": "2025-05-27T17:23:20",
             "modifiedDateTime": "2025-05-27T17:23:20"
          }
       ],
       "activityMetadata": {
          "activity": "uploadText"
       },
       "deviceMetadata": {
          "deviceType": "Unmanaged",
          "operatingSystemSpecifications": {
             "operatingSystemPlatform": "Windows 11",
             "operatingSystemVersion": "10.0.26100.0"
          },
          "ipAddress": "127.0.0.1"
       },
       "protectedAppMetadata": {
          "name": "PC Purview API Explorer",
          "version": "0.2",
          "applicationLocation":{
             "@odata.type": "microsoft.graph.policyLocationApplication",
             "value": "83ef208a-0396-4893-9d4f-d36efbffc8bd"
          }
       },
       "integratedAppMetadata": {
          "name": "PC Purview API Explorer",
          "version": "0.2"
       }
    }
}
```

Note

**Conversation/thread implementation guidance:**

- If your application supports multiple threads or conversations (for example, chat threads in an AI app or messaging app), use a unique `correlationId` for each thread.
- If you maintain conversation context in a given thread, increment `sequenceNumber` for each user message (for example, use 0, 1, 2, and so on).

Here is an example of a response from `processContent`.

```http
HTTP/1.1 200 OK
Content-Type: application/json

{
  "@odata.context": "https://graph.microsoft.com/v1.0/$metadata#microsoft.graph.processContentResponse",
  "protectionScopeState": "modified",
  "policyActions": [
    {
      "@odata.type": "#microsoft.graph.restrictAccessAction",
      "action": "restrictAccess",
      "restrictionAction": "block"
    }
  ],
  "processingErrors": []
}
```

In the preceding example, there are two actions your app must take:

1. The `processContentResponse` contains the `protectionScopeState` property which is set to `modified`. `modified` indicates that the policies in the tenant have changed. Because the policies have changed, your app must first call `protectionScopes/compute` to get the new protection scopes for that user, which is described in Step 1. Ensure you cache the new `ETag` value.
2. Because the `policyActions` collection is not empty, your app needs to step through each `action` to determine the appropriate action it must take. In this example, `restrictAccess` means that your app must block the user from the requested action. If the `policyActions` collection in the `processContentResponse` was empty, your app would continue with the requested activity. If you are building agents, the agent must also block before calling another agent when the `action` is set to `restrictAccess`.

Important

If it's been 60 minutes since your last call to `processContent`, we recommend calling [Compute protection scopes](/en-us/graph/api/userprotectionscopecontainer-compute) to detect if any policy changes made in the tenant now apply to the user. If there was a change that now applies to the user, the call to `protectionScopes/compute` returns a new `ETag` value which must be cached in your app and used when calling `processContent`.
