---
source: https://learn.microsoft.com/intune/app-management/configuration/microsoft-365-policies
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "6GL7bH17sr3kZ3fOPSMaW2RYcD4="
last_modified: Fri, 04 Dec 2026 08:23:22 GMT
learn_updated_at: 2026-11-11T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune/app-management/configuration/microsoft-365-policies
sha256: c3dca0795d81b38b7e416790914679fab5d930a580dc7451360f23bb0c9cef37
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Policies for Microsoft 365 Apps - Microsoft Intune

Intune provides policies specifically for Microsoft 365 (Office) apps. You can select specific options to create mobile app management policies for Office mobile apps that connect to Microsoft 365 services. There are many policies for Microsoft 365 apps that you can add to Microsoft Intune and apply to groups of end users.

Examples of just a few of the Office app policies include the following:

- Microsoft Word: *Turn off Protected View for attachments opened from Outlook*
- Microsoft Visio: *Block macros from running in Office files from the Internet*
- Microsoft Project: *Allow Trusted Locations on the network*
- Microsoft Publisher: *Publisher Automation Security Level*
- Microsoft PowerPoint: *Turn off Protected View for attachments opened from Outlook*

Note

When you select to configure each specific app policy, additional policy details are provided. You can filter the Office policy list to quickly select the recommended **security baseline** policies.

You can also protect access to Exchange on-premises mailboxes by creating Intune app protection policies for Outlook for iOS/iPadOS and Android enabled with hybrid Modern Authentication. Before using this feature, you must meet the requirements for using the Office cloud policy service. App protection policies are not supported for other apps that connect to on-premises Exchange or SharePoint services. For related information, see [Overview of the Office cloud policy service for Microsoft 365 Apps for enterprise](/en-us/deployoffice/overview-office-cloud-policy-service).

## Prerequisites

You must meet the requirements to use policies for Microsoft 365 apps. For more information, see [Requirements for using the Office cloud policy service](/en-us/deployoffice/overview-office-cloud-policy-service#requirements-for-using-the-office-cloud-policy-service).

## To add an Office app policy

After you set up Intune for your organization, you can create an Office app policy.

1. Sign in to the [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431).
2. Select **Apps** &gt; **Policies for Microsoft 365** &gt; **Create**.
3. Add the following values:

    - **Name:** Type a name (required) for your new policy.
    - **Description:** (Optional) Type a description.
    - **Select the scope:** Select how this policy configuration will be applied.
    - **Select the groups:** If applicable, select the group for this policy configuration.
    - **Configure settings:** Select the Office policy that you want to apply. You can sort the provided list based on policy, platform, application, recommendation, and status.
4. Select **Create** after reviewing the configuration. The policy is created and appears in the table on the **Policy configurations** pane.

    Tip

    The **Policy configurations** pane provides the **Priority** for each policy.

## Quiet time notification policies

The global quiet time settings allow you to create policies to schedule quiet time for your end users. These settings automatically mute Microsoft Outlook email and Teams notifications on iOS/iPadOS and Android platforms. These policies can be used to limit end user work-related notifications received after work hours. You can find these settings in [Microsoft Intune admin center](https://go.microsoft.com/fwlink/?linkid=2109431) by selecting **Apps** &gt; **Quiet Time** &gt; **Policies**.

## Additional information

- [Overview of the Office cloud policy service for Microsoft 365 Apps for enterprise](/en-us/deployoffice/overview-office-cloud-policy-service)
- [Use policy settings to manage privacy controls for Microsoft 365 Apps for enterprise](/en-us/deployoffice/privacy/manage-privacy-controls)
- [Use preferences to manage privacy controls for Office for Mac](/en-us/deployoffice/privacy/mac-privacy-preferences)
- [Use preferences to manage privacy controls for Office on iOS devices](/en-us/deployoffice/privacy/ios-privacy-preferences)
- [Use policy settings to manage privacy controls for Office on Android devices](/en-us/deployoffice/privacy/android-privacy-controls)
