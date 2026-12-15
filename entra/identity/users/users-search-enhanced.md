---
source: https://learn.microsoft.com/entra/identity/users/users-search-enhanced
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "zodLDocUe6Vy7f96/rr7m57nUBk="
last_modified: Sat, 05 Dec 2026 09:00:12 GMT
learn_updated_at: 2026-05-08T22:24:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/users/users-search-enhanced
sha256: 3ca26218ad7ddf8f49141894e582f41bdbec7fbae96870c5dde38b0629a0e44f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# User management enhancements - Microsoft Entra ID

## Overview

This article describes how to use the user management enhancements in the Microsoft Entra admin center. In this article, you review the **All users** and **user profile** pages.

Enhancements include:

- Preloaded scrolling so that you no longer have to select **Load more** to view more users.
- More user properties can be added as columns including city, country/region, employee ID, employee type, and external user state.
- More user properties can be filtered on including custom security attributes, on-premises extension attributes, and manager.
- More ways to customize your view, like using drag-and-drop to reorder columns.
- Copy and share your customized All Users view with others.
- An enhanced User Profile experience that gives you quick insights about a user and lets you view and edit more properties.

Note

These enhancements aren't currently available for Azure AD B2C tenants.

## All users page

The columns and filters available on the **All users** page have been updated. In addition to the existing columns for managing your list of users, the option to add more user properties as columns and filters including employee ID, employee hire date, on-premises attributes, and more has been added.

![Screenshot of new user properties displayed on All users page and user profile pages.](media/users-search-enhanced/user-properties.png)

### Reorder columns

You can customize your list view by reordering the columns on the page in one of two ways. One way is to directly drag and drop the columns on the page. Another way is to select **Columns** to open the column picker and then drag and drop the three-dot "handle" next to any given column.

### Share views

If you want to share your customized list view with another person, you can select **Copy link to current view** in the upper right corner to share a link to the view.

## User profile enhancements

The user profile page is now organized into three tabs: **Overview**, **Monitoring**, and **Properties**.

### Overview tab

The overview tab contains key properties and insights about a user, such as:

- Properties like user principal name, object ID, created date/time, and user type
- Selectable aggregate values such as the number of groups that the user is a member of, the number of apps to which they have access, and the number of licenses that are assigned to them
- Quick alerts and insights about a user such as their current account enabled status, the last time they signed in, whether they can use multifactor authentication, and B2B collaboration options

![Screenshot of new user profile displaying the Overview tab contents.](media/users-search-enhanced/user-profile-overview.png)

Note

Some insights about a user may not be visible to you unless you have sufficient role permissions.

### Monitoring tab

The monitoring tab is the new home for the chart showing user sign-ins over the past 30 days.

### Properties tab

The properties tab now contains more user properties. Properties are broken up into categories including Identity, Job information, Contact information, Parental controls, Settings, and On-premises.

![Screenshot of new user profile displaying the Properties tab contents.](media/users-search-enhanced/user-profile-properties.png)

You can edit properties by selecting the pencil icon next to any category, which will then redirect you to a new editing experience. Here, you can search for specific properties or scroll through property categories. You can edit one or many properties, across categories, before selecting **Save**.

![Screenshot of user profile properties open for editing.](media/users-search-enhanced/user-properties-edit.png)

Note

Some properties won't be visible or editable if they are read-only or if you don’t have sufficient role permissions to edit them.
