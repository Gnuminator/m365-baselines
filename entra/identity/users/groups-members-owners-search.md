---
source: https://learn.microsoft.com/entra/identity/users/groups-members-owners-search
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "Ywz8rgDBF+pqDtGTM+X76BNA4bg="
last_modified: Sat, 05 Dec 2026 09:59:07 GMT
learn_updated_at: 2026-06-23T22:38:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/groups-members-owners-search
sha256: 91bbe901b9d5f626cce6ca059222d2856f32ee1960a4be1644b23af38429b5a4
fetcher: baseline_fetch/1
licence: Microsoft Learn text, CC BY 4.0, copied unmodified, attribution: Microsoft. Read on the date above.
---
# Search and filter groups members and owners (preview) - Microsoft Entra ID

## Overview

This article tells you how to search for members and owners of a group and how to use search filters in Microsoft Entra ID, part of Microsoft Entra. Search functions for groups include:

- Groups search capabilities, such as substring search in group names
- Filtering and sorting options on member and owner lists
- Search capabilities for member and owner lists

## Group search and sort

On the **All groups** page, when you enter a search string, you can toggle between **contains** and **starts with** searches on the **All groups** page only.

Important

The contains search uses tokenized matching, not literal substring matching. This means the system breaks both your query and the stored values into smaller chunks (tokens), usually words or alphanumeric segments, and checks if any query token appears in the stored tokens.

The substring search is done using whole words only, and any special characters are searched for also as an ANDed search. For example, searching for -Name starts a search for the substring "Name" and a search for "-". Substring search is case-sensitive. Object ID or mailNickname properties are also searched.

![Screenshot of new substring searches on the All Groups page.](media/groups-members-owners-search/members-list.png)

For example, a search for “policy” returns both "MDM policy – West" and "Policy group." A group named "New\_policy" wouldn't be returned. You can sort the **All groups** list by name in ascending or descending order.

## Group member search and filter

### Search group member and owner lists

When you search the members or owners of a group, a tokenized contains search is automatically used. For example, a search for “Scott” returns both Scott Wilkinson and Maya Scott.

![Screenshot of new substring searches on the group members and owners lists.](media/groups-members-owners-search/groups-search-preview.png)

### Filter member and owner lists

You can also filter the group members and owners lists by user type. This information is found in the **User Type** column in the members or owners list. You can filter the list to see only members or guests.

The **Members** page includes all the unique members of group including anyone who inherits their group membership from another group.

You can also search and filter the lists individually. Filtering the all members list doesn't affect filters that are applied to the direct members list.

## Group memberships

You can also view group memberships on the **Group memberships** page. The **Group memberships** page supports search, sort, and filter operations that are similar to the other Groups pages.

## Group member counts

The group **Overview** page provides member counts for groups. You can see the total number of direct members for a group and the total membership count (all the unique members of group including inherited memberships) on the **Overview** page.

![Screenshot of higher accuracy in group membership counts.](media/groups-members-owners-search/member-numbers.png)
