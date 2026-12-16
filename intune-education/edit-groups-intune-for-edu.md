---
source: https://learn.microsoft.com/intune-education/edit-groups-intune-for-edu
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "cfIvC+8SrvQ3xl7el7QCxgeSk7Q="
last_modified: Sat, 05 Dec 2026 20:45:05 GMT
learn_updated_at: 2026-06-12T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/intune-education/edit-groups-intune-for-edu
sha256: 0f49eecc9dfe27825e5ce5c08ca395dc0f0c3c97dd48a5dd58a4e9993a084f50
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Edit and delete groups in Intune for Education - Intune for Education

**Applies to**:

- iOS
- Windows

This article describes how to change the following group attributes in Intune for Education:

- Group name
- Group membership
- Group position in hierarchy
- Group rules
- Delete a group

## Edit group name

Change the name of an existing group.

1. Sign in to [Intune for Education](https://intuneeducation.portal.azure.com) and go to **Groups**.
2. Select the group you want to edit.
3. Select **Rename group**.
4. Enter a new group name.
5. Select **OK**.

## Manually assign members to groups

Follow this procedure to add or remove users and devices from an existing assigned group.

If you add or remove a member of a group, the user or device member might experience a change in access or permissions.

These instructions describe how to edit *user* membership. You can also follow these steps to edit membership for device groups.

1. Go to **Groups**.
2. Select the group you want to assign users to.
3. Go to **Group members** &gt; **Users**.
4. To assign users: a. Select **Add users**. b. Start typing the name of a user in the search field. c. Select each user you want to add. Then choose **Select**.
5. To unassign users: a. Select the user you want to unassign. b. Select **Remove users**. c. Select **Yes** to confirm the removal.

## Edit dynamic group rules

Adjust dynamic group rules to accommodate new devices, locations, or school years.

Editing existing rules can remove devices or users who were previously members of the group, and can cause them to experience a change in permissions or access.

1. Go to **Groups**.
2. Find the group you want to edit. Don't select the group, but go to its menu (**...**), and then select **Edit group rules**.
3. Edit the rules.
4. Select **Save changes**.

## Move a group

Move a group to a different position in the group hierarchy. A group's position in the hierarchy determines which settings it inherits from its parent, so moving it can change its scope of settings.

Generally, the higher the position of the group, such as at parent level, the broader its settings.

To move a group, search for and select a group that's already at the level where you want to move. The group you're moving lands at that same level, alongside the group you selected.

For example, if you have a group called *6th Grade* with a subgroup called *6th Grade Math*, and you want to move *6th Grade Math* up to the same level as *6th Grade*, search for and select a top-level group such as *All Users*. *6th Grade Math* then moves to the top level alongside *All Users* and *6th Grade*.

1. Go to **Groups** and find the group you want to move.
2. Don't select the group, but go to its menu (**...**), and then select **Move group**.
3. Search for or select a group that is already at the level where you want to move. The group you're moving lands at that same level.
4. Select **OK**.

## Delete a group

When you delete a *device* group, apps and settings are removed from the devices that belonged to the group. The devices themselves aren't deleted. When you delete a *user* group, user members can no longer access assigned apps. The users themselves aren't deleted.

Deleting a group doesn't remove users or devices from Intune management.

1. Go to **Groups**.
2. Find the group you want to delete. At the end of the row, select the **More** (**...**) menu.
3. Select **Delete group**.
4. Select **Delete** to confirm.
