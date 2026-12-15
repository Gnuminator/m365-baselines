---
source: https://learn.microsoft.com/sharepoint/assign-roles-and-permissions-to-manage-term-sets
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "tI9gUnua6vhbXQpMyfvPWufPP+Q="
last_modified: Fri, 04 Dec 2026 19:27:03 GMT
learn_updated_at: 2026-07-01T18:12:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/assign-roles-and-permissions-to-manage-term-sets
sha256: 379c4891fd88f20e05f5b666c0a38e74cb222d7efd806f9f1385bd13b59f5aef
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Assign roles and permissions to manage term sets - SharePoint in Microsoft 365

The tasks that you can do in the term store are determined by the specific role that you're assigned.

To be able to create or change a term, you must have one of three specific roles: term store admin, group manager, or contributor.

A term store admin can do these tasks:

- Create or delete term set groups.
- Add or remove group managers or contributors, or other term store admins
- Change the working languages for the term store.
- Any task that a group manager or contributor can do.

When you set up a term set, you can designate a group or a person as an Owner, Contact, or Stakeholders for the term set. These labels do not grant any specific permission to work with the term set. Instead, they provide a useful way to track the business owners or stakeholders for a term set.

## Add term store admins

1. In the SharePoint admin center, under **Content services**, select [**Term store**](https://go.microsoft.com/fwlink/?linkid=2185073).
2. In the tree view pane on the left, select the taxonomy.
3. In the **Term store** page, for **Admins**, select **Edit**. The **Edit term store admin** panel appears. Enter the names or email addresses of the people who you want to add as term store admins. Select **Save**.

## Add group managers

A group manager can do these tasks:

- Add or remove contributors.
- Any task that a contributor can do.

Important

You must be a term store admin to add new Group Managers.

To add a group manager:

1. In the SharePoint admin center, under **Content services**, select [**Term store**](https://go.microsoft.com/fwlink/?linkid=2185073).
2. In the tree view pane on the left, select the Group for which you want to add a Group Manager.
3. From the **People** page, select **Edit**. The **Edit name and description** panel appears. Add a term group name and description to help users understand the purpose of this term group. Select **Save**.
4. For **Group Managers**, to add people who can create new term groups, set and assign users to the group manager and contributor role, select **Edit**. The **Edit admins** panel appears. Enter the names or email addresses of the people who you want to add as Group Managers. Select **Save**.

## Add contributors

A contributor can create or change a term set.

You must be either a term store admin or a group manager of a specific group to add contributors to that group.

1. In the SharePoint admin center, under **Content services**, select [**Term store**](https://go.microsoft.com/fwlink/?linkid=2185073).
2. In the tree view pane on the left, select the Group to which you want to add a Contributor.
3. For **Contributors**, set and assign users to the group manager and contributor role, select **Edit**. The **Edit contributors** panel appears. Enter the names or email addresses of the people who you want to add as Contributors. Select **Save**.

## Metadata tasks that site users can perform

Site users who do not have an assigned role in the term store can use terms and terms sets in other ways.

Site members can do the following tasks with managed metadata:

- Update values in managed metadata columns (if terms sets associated with the columns are open and if the column lets fill-in choices).
- Add new terms to a term set when they update the value for a managed metadata column.
- Create new enterprise keywords when they update the enterprise keywords column for a list or library.
- Use metadata navigation in lists or libraries to filter the display of items.
- Use managed terms or enterprise keywords in search queries, and then refine search results based on these terms.

In addition, site users who have appropriate permissions (such as site owners) can create new managed metadata columns for lists, libraries, or content types. When site users create these columns, they can create new term sets that apply only to the site (previously called "site collection"), and they can manage the terms within these term sets.
