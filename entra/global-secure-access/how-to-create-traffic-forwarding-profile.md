---
source: https://learn.microsoft.com/entra/global-secure-access/how-to-create-traffic-forwarding-profile
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "ITQYRlsq11M7BQXSkUz80btrLn4="
last_modified: Sat, 05 Dec 2026 09:50:42 GMT
learn_updated_at: 2026-09-22T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-create-traffic-forwarding-profile
sha256: cc5da74bf296454ff7a9cebf4d8775ad323e9c9da4da333e0d29ca9f88193463
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a Microsoft Entra Private Access traffic forwarding profile - Global Secure Access

Global Secure Access includes a default traffic forwarding profile for each traffic type. You can create custom Private Access traffic forwarding profiles to:

- Provide different sets of private applications to different users or devices.
- Use separate profiles for desktop and mobile device platforms.
- Roll out Private Access to selected users, groups, or devices.
- Control which profile takes precedence when more than one profile applies.

Note

Creating custom traffic forwarding profiles is currently in preview. This information relates to a prerelease product that might be substantially modified before release. Microsoft makes no warranties, expressed or implied, with respect to the information provided here. For more information, see the [Microsoft Entra preview terms](https://azure.microsoft.com/support/legal/preview-supplemental-terms/).

During preview, you can create up to 10 custom Private Access traffic forwarding profiles.

## Prerequisites

To create a Private Access traffic forwarding profile, you must have:

- A [Global Secure Access Administrator](../identity/role-based-access-control/permissions-reference#global-secure-access-administrator) role in Microsoft Entra ID.
- An [Application Administrator](../identity/role-based-access-control/permissions-reference#application-administrator) role to manage Private Access applications.
- A Microsoft Entra Private Access or Microsoft Entra Suite license. For more information, see the licensing section of [What is Global Secure Access](overview-what-is-global-secure-access).
- A tenant onboarded to Global Secure Access.
- The latest Global Secure Access client installed on applicable end-user devices.

## Create a profile

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as a Global Secure Access Administrator.
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Traffic forwarding**.
3. Select **Create new traffic forwarding profile**, and then select **Private access profile**.

    ![Screenshot of the Traffic forwarding page with Create new traffic forwarding profile highlighted.](media/how-to-create-traffic-forwarding-profile/create-new-traffic-forwarding-profile.png)
4. Enter the profile settings:

    - **Profile name**: Enter a unique, descriptive name.
    - **Description**: Describe the users, devices, or applications intended for the profile.
    - **Priority**: Enter a value from 101 through 199. If multiple Private Access profiles apply to the same user and device, only the applicable profile with the highest priority is used.
    - **Status**: Select **Enabled** to make the profile available after you configure its acquisition rules and assignments.
5. Select **Next**, review the settings, and then select **Create**.

The new profile is created without application acquisition rules or assignments. Configure both before using the profile.

## Configure acquisition rules

1. From **Global Secure Access** &gt; **Connect** &gt; **Traffic forwarding**, select the custom profile.
2. Select **Acquisition rules**.
3. Configure **Quick Access** to include or exclude Quick Access destinations.
4. Select the applications link, such as **0 Applications selected**.
5. Select the Private Access applications to include, and then select **Select**.

    ![Screenshot of the application selection pane with Select all and an application removal button highlighted.](media/how-to-create-traffic-forwarding-profile/select-private-access-applications.png)

Use **Select all** if most applications should be included, and then remove the applications that you want to exclude.

## Attach an application from its properties

You can also associate a Private Access application with one or more profiles from the application:

1. Browse to **Global Secure Access** &gt; **Applications** &gt; **Enterprise applications**.
2. Select the Private Access application.
3. Select **Network access properties**.
4. Select **Manage attached profiles**.
5. Select one or more traffic forwarding profiles, and then select **Save**.

    ![Screenshot of Network access properties and the Profile Assignment pane with multiple profiles selected.](media/how-to-create-traffic-forwarding-profile/manage-attached-profiles.png)

## Configure assignments

After you select the applications for the profile, assign the profile to the intended users, groups, devices, and device platforms. Assignment conditions are evaluated together, and profile priority resolves cases where multiple profiles apply.

For detailed steps, see [Assign users and devices to traffic forwarding profiles](how-to-manage-users-groups-assignment).
