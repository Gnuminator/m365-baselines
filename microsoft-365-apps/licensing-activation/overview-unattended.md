---
source: https://learn.microsoft.com/microsoft-365-apps/licensing-activation/overview-unattended
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "mXxLtrHAivL7I9+B5Bp/Vz5p/vA="
last_modified: Fri, 04 Dec 2026 02:55:23 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/licensing-activation/overview-unattended
sha256: 9201fde2b519a23f06224c83cb43ef3d09e93bf90b9df56f2ce39b6e3ddd854b
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Overview of the unattended robotic process automation with Microsoft 365 Apps for enterprise - Microsoft 365 Apps

Robotic process automation (RPA) is the process of automating business procedures through mimicking and automatically executing rule-based tasks. Through RPA, a machine copies and records the set of actions that a user takes to complete a task.

There are two main forms of RPA:

- *Attended RPA*: The collaboration between the user and the bot. It's also known as the virtual assistant.
- *Unattended RPA*: The execution of tasks and interactions, independent of the user. With unattended RPA, the bot can run automation on its own.

This article discusses unattended RPA sessions.

## Requirements for using Microsoft 365 Apps for enterprise with unattended RPA

Here are the requirements for using Microsoft 365 Apps for enterprise with unattended RPA:

- The account that's running an RPA unattended task must have a license for Microsoft 365 Apps for enterprise (unattended). The account can be a regular user account, a system/service account, or a robot account.
- It's available for only the Office apps for Windows.
- It requires Version 2009 or later of Microsoft 365 Apps for enterprise.

Note

- Each unattended license allows the use of the Microsoft 365 suite in only a single unique physical or virtual OSE for robotic process automation. For more information, see the [Microsoft 365 Unattended License Overview (June 2022)](https://download.microsoft.com/download/3/d/4/3D42BDC2-6725-4B29-B75A-A5B04179958B/Licensing_brief_PLT_Microsoft365_Unattended_License_overview.pdf) and the [Microsoft 365 Product Terms](https://www.microsoft.com/licensing/terms/productoffering/Microsoft365/EAEAS#ServiceSpecificTerms).
- RPA doesn't support [shared computer activation](overview-shared-computer-activation).

Like with an attended user license, admins can manage the Microsoft 365 Apps for enterprise (unattended) licenses in the Microsoft 365 admin center.

If the account doesn't have a license for Microsoft 365 Apps for enterprise (unattended), the Office app that's being used for unattended RPA runs in reduced functionality mode. The unattended process can open and print existing documents in Office apps, but it can't create new documents or edit and save existing documents. In this case, the following message appears under the ribbon in the document: "LICENSE REQUIRED The account &lt;*account sign-in name*&gt; requires an Office license for unattended use."

## Steps to use Microsoft 365 Apps for enterprise with unattended RPA

You can use one of the following options.

## Use the command prompt window

This process applies mostly to UI automation scenarios.

After you start the app:

1. Open the command prompt window (using your automation mechanism).
2. At the command prompt, call your Office app.

    - After the app is called, a switch appears as the next command line.
3. At the command-line switch, pass an argument to indicate that you're using RPA unattended:

    *“[appname].exe -unattended”*

    Note

    *appname* is dependent on the name of the Office app that you're opening.

This scenario happens every time that you want to run an unattended RPA scenario in Office. You can also save the syntax offline and paste it back into the prompt later.

## Using the registry key

This process is mostly applicable if you're running unattended RPA on a dedicated device. To indicate unattended usage, you can set the below registry value:

 HKEY\_CURRENT\_USER\Software\Microsoft\Office\Common\Licensing, key = Unattended, type = DWORD, and value = 1

Once that value is set, users can open the application using any method and it uses the unattended license. They don't have to use the command prompt to open it.
