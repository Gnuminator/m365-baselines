---
source: https://learn.microsoft.com/microsoftteams/manage-teams-with-policies
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "HKPeMcPJU0rKql8cwXKe/YzVjos="
last_modified: Wed, 09 Dec 2026 17:08:27 GMT
learn_updated_at: 2026-12-09T12:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/manage-teams-with-policies
sha256: ae1599f103c959697b69c7247598512d702a2beafe60d1db7787367ffc15cfe4
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage Teams with policies - Microsoft Teams

Policies are an important part of managing Teams. Use this article to navigate how to use policies to benefit your organization.

## What you use policies for

Policies are used to accomplish many tasks in your organization across different areas such as messaging, meetings, and applications. Some of the things you can do include allowing users to schedule meetings in a teams channel, enabling users to edit sent messages, and controlling whether users can pin apps to the Teams app bar.

Note

Policies are managed through the Teams Admin Center or the Teams PowerShell module, and changes may take up to 24 hours to take effect.

## How to assign policies

Policies can be assigned in several different ways depending on what your organization is trying to accomplish. You can make and view assignments in the Teams admin center.

[![Screenshot of Teams group policy assignment.](media/group-policy-assignment-small.png)](media/group-policy-assignment.png#lightbox)

Learn more about assigning policies [here](policy-assignment-overview).

Note

To unassign policies, you can remove assignments in bulk for all users directly assigned to a policy. To learn more, read [Unassign policies in bulk](assign-policies-users-and-groups#unassign-policies-in-bulk).

## How to manage policies

Policies are managed with the Microsoft Teams admin center or [using PowerShell](teams-powershell-managing-teams#manage-policies-via-powershell).

For example, an app setup policy can allow you to enable users to upload custom apps, install apps on behalf of your users, and pin apps to the Teams app bar. These policies are configured in the Teams admin center.

[![Screenshot of app setup policy.](media/app-setup-policy-small.png)](media/app-setup-policy.png#lightbox)

Each policy has multiple controls which you can use to choose the options you want to use for your organization. For example, meeting policies allow you to specify meeting scheduling options for the people in your organization.

[![Screenshot of meeting policy.](media/teams-meetings-policies-global-general.png)](media/engineering-meeting-policy.png#lightbox)

### Teams for Education

You can also use the [Teams for Education policy wizard](easy-policy-setup-edu) to easily set up and manage policies for your learning environment.

[![Screenshot of Teams for Education policy wizard.](media/easy-policy-setup-quick-setup-small.png)](media/easy-policy-setup-quick-setup.png#lightbox)

## Types of policies

The following policies can be managed with Microsoft Teams.

| Policy type | Description |
| --- | --- |
| [Policy packages](manage-policy-packages) | A policy package in Microsoft Teams is a collection of predefined policies and settings you can assign to users who have similar roles in your organization. |
| [Meeting policies](meeting-policies-overview) | A meeting policy is used to control the features that are available to meeting participants for meetings scheduled by users in your organization. Meeting policies include the following topics. - Audio and video policies - Content and screen sharing policies - Participants, guests, and access policies - General policies |
| [Voice and calling policies](voice-and-calling-policies) | Voice and calling policies manage these settings through teams such as emergency calling, call routing, and caller ID. |
| [App policies](app-policies) | App policies are used to control applications in Microsoft Teams. Admins can allow or block which apps users can install, pin applications to a user's Teams app bar, and install application on behalf of your users. |
| [Messaging policies](messaging-policies-in-teams) | Messaging policies control chat and channel feature availability. |

This video is about differences between policies and settings.
