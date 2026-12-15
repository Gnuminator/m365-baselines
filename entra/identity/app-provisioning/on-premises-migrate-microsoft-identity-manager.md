---
source: https://learn.microsoft.com/entra/identity/app-provisioning/on-premises-migrate-microsoft-identity-manager
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "74wwqrVp9XdcdWXZbkIF13PGSSU="
last_modified: Sat, 05 Dec 2026 09:52:35 GMT
learn_updated_at: 2026-02-05T23:07:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/app-provisioning/on-premises-migrate-microsoft-identity-manager
sha256: aaff91a910072ded45457fbd8b2b0f8140438baa86ba5d73c7f9e94993da8f1f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Export a Microsoft Identity Manager connector for use with the Microsoft Entra ECMA Connector Host - Microsoft Entra ID

You can import into the Microsoft Entra ECMA Connector Host a configuration for a specific connector from a Microsoft Identity Manager Synchronization Service (MIM Sync) installation.

## Create a connector configuration in MIM Sync

This section is included for illustrative purposes, if you wish to set up MIM Sync with a connector. The MIM Sync installation is only used for the initial configuration, not for the ongoing synchronization from Microsoft Entra ID. If you already have MIM Sync with your ECMA connector configured, skip to the next section.

1. Prepare a Windows Server 2016 server, which is distinct from the server that will be used for running the Microsoft Entra ECMA Connector Host. This host server should either have a SQL Server 2016 database colocated or have network connectivity to a SQL Server 2016 database. One way to set up this server is by deploying an Azure virtual machine with the image **SQL Server 2016 SP1 Standard on Windows Server 2016**. This server doesn't need internet connectivity other than remote desktop access for setup purposes.
2. Create an account for use during the MIM Sync installation. It can be a local account on that Windows Server instance. To create a local account, open **Control Panel** &gt; **User Accounts**, and add the user account **mimsync**.
3. Add the account created in the previous step to the local Administrators group.
4. Give the account created earlier the ability to run a service. Start **Local Security Policy** and select **Local Policies** &gt; **User Rights Assignment** &gt; **Log on as a service**. Add the account mentioned earlier.
5. Install MIM Sync on this host.
6. After the installation of MIM Sync is complete, sign out and sign back in.
7. Install your connector on the same server as MIM Sync. For illustration purposes, use either of the Microsoft-supplied SQL or LDAP connectors for download from the [Microsoft Download Center](https://www.microsoft.com/download/details.aspx?id=51495).
8. Start the Synchronization Service UI. Select **Management Agents**. Select **Create**, and specify the connector management agent. Be sure to select a connector management agent that's ECMA based.
9. Give the connector a name, and configure the parameters needed to import and export data to the connector. Be sure to configure that the connector can import and export single-valued string attributes of a user or person object type.

## Export a connector configuration from MIM Sync

1. On the MIM Sync server computer, start the Synchronization Service UI, if it isn't already running. Select **Management Agents**.
2. Select the connector, and select **Export Management Agent**. Save the XML file, and the DLL and related software for your connector, to the Windows server that will be holding the ECMA Connector Host.

At this point, the MIM Sync server is no longer needed.

## Import a connector configuration

1. Install the ECMA Connector host and provisioning agent on a Windows Server, using the [provisioning users into SQL based applications](on-premises-sql-connector-configure#3-install-and-configure-the-azure-ad-connect-provisioning-agent) or [provisioning users into LDAP directories](on-premises-ldap-connector-configure#install-and-configure-the-azure-ad-connect-provisioning-agent) articles.
2. Sign in to the Windows server as the account that the Microsoft Entra ECMA Connector Host runs as.
3. Change to the directory C:\Program Files\Microsoft ECMA2host\Service\ECMA. Ensure there are one or more DLLs already present in that directory. Those DLLs correspond to Microsoft-delivered connectors.
4. Copy the MA DLL for your connector, and any of its prerequisite DLLs, to that same ECMA subdirectory of the Service directory.
5. Change to the directory C:\Program Files\Microsoft ECMA2Host\Wizard. Run the program Microsoft.ECMA2Host.ConfigWizard.exe to set up the ECMA Connector Host configuration.
6. A new window appears with a list of connectors. By default, no connectors will be present. Select **New connector**.
7. Specify the management agent XML file that was exported from MIM Sync earlier. Continue with the configuration and schema-mapping instructions from the section "Create a connector" in either the [provisioning users into SQL based applications](on-premises-sql-connector-configure#6-create-a-generic-sql-connector) or [provisioning users into LDAP directories](on-premises-ldap-connector-configure#configure-a-generic-ldap-connector) articles.
