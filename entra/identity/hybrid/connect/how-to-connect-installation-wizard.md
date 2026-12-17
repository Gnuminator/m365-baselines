---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-installation-wizard
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "w/Uw3stUZ3a4t6Y5VgEhLAaiuXU="
last_modified: Sat, 05 Dec 2026 09:54:09 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-installation-wizard
sha256: afc5189f8f8c95db0f5d282f48c61ff462f678e552ab0dfafcfa41b624cbf6e2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Re-running the Microsoft Entra Connect install wizard - Microsoft Entra ID

The first time you run the Microsoft Entra Connect installation wizard, it walks you through how to configure your installation. If you run the installation wizard again, it offers options for maintenance.

Important

Be aware that you can't run the installation wizard while a synchronization is in progress. Please verify that a synchronization is not running before launching the wizard.

You can find the installation wizard in the start menu named **Microsoft Entra Connect**.

![Start menu](media/how-to-connect-installation-wizard/startmenu.png)

When you start the installation wizard, you see a page with these options:

![Page with a list of other tasks](media/how-to-connect-installation-wizard/additionaltasks.png)

If you have installed ADFS with Microsoft Entra Connect, you have even more options. The other options you have for ADFS are documented in [ADFS management](how-to-connect-fed-management#manage-ad-fs).

Select one of the tasks and click **Next** to continue.

Important

While the installation is wizard open, all operations in the sync engine are suspended. Make sure you close the installation wizard as soon as you have completed your configuration changes.

## View current configuration

This option gives you a quick view of your currently configured options.

![Page with a list of all options and their state](media/how-to-connect-installation-wizard/viewconfig.png)

Click **Previous** to go back. If you select **Exit**, you close the installation wizard.

## Customize synchronization options

This option is used to make changes to the sync configuration. You see a subset of options from the custom configuration installation path. You see this option even if you used express installation initially.

- [Add more directories](how-to-connect-install-custom#connect-your-directories).
- [Change Domain and OU filtering](how-to-connect-install-custom#domain-and-ou-filtering).
- Remove Group filtering.
- [Change optional features](how-to-connect-install-custom#optional-features).

The other options from the initial installation can't be changed and aren't available. These options are:

- Change the attribute to use for userPrincipalName and sourceAnchor.
- Change the joining method for objects from different forest.
- Enable group-based filtering.

## Refresh directory schema

This option is used if you have changed the schema in one of your on-premises AD DS forests. For example, you might have installed Exchange or upgraded to a Windows Server 2012 schema with device objects. In this case, you need to instruct Microsoft Entra Connect to read the schema again from AD DS and update its cache. This action also regenerates the Sync Rules. If you add the Exchange schema, as an example, the Sync Rules for Exchange are added to the configuration.

When you select this option, all the directories in your configuration are listed. You can keep the default setting and refresh all forests or unselect some of them.

![Page with a list of all directories in the environment](media/how-to-connect-installation-wizard/refreshschema.png)

## Configure staging mode

This option allows you to enable and disable staging mode on the server. More information about staging mode and how it's used can be found in [Operations](how-to-connect-sync-staging-server).

The option shows if staging is currently enabled or disabled:![Screenshot that shows staging mode disabled.](media/how-to-connect-installation-wizard/stagingmodecurrentstate.png)

To change the state, select this option and select or unselect the checkbox.![Option that is also showing the current state of staging mode](media/how-to-connect-installation-wizard/stagingmodeenable.png)

## Change user sign-in

This option allows you to change the user sign-in method to and from password hash sync, pass-through authentication or federation. You can't change to **do not configure**.

For more information on this option, see [user sign-in](plan-connect-user-signin#changing-the-user-sign-in-method).
