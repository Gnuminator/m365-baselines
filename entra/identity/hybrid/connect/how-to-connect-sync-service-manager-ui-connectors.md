---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/how-to-connect-sync-service-manager-ui-connectors
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "iHyh5f+b4ZpD/tI1eQV01V2H1F0="
last_modified: Sat, 05 Dec 2026 09:54:14 GMT
learn_updated_at: 2026-11-19T23:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-service-manager-ui-connectors
sha256: 5eca786b57413d60723c92956eeb73e43bf76b9fef554301038b004765ff2ea2
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Connectors in the Microsoft Entra Connect Sync Service Manager UI' - Microsoft Entra ID

![Screenshot that shows the Microsoft Entra Connect Sync Service Manager.](media/how-to-connect-sync-service-manager-ui-connectors/connectors.png)

The Connectors tab is used to manage all systems the sync engine is connected to.

## Connector actions

| Action | Comment |
| --- | --- |
| Create | Not supported. For connecting additional AD forests, use the configuration wizard. |
| Properties | Read-only. Connector properties for connectivity, domain and OU filtering and attribute selection and anchors. |
| Delete  (connector or connector space) | Not supported. For removing AD forests, reinstall the Microsoft Entra Connect product. |
| Configure Run Profiles | Read-only. Connector run profiles. |
| Run | Starts a one-off connector run profile. |
| Stop | Stops a connector run profile. |
| Export Connector | Read-only. Exports the connector configuration. |
| Import Connector | Not supported. |
| Update Connector | Not supported. |
| Refresh Schema | Not supported. Use the "Refresh directory schema" task in the configuration wizard which also updates sync rules. |
| Search Connector Space | Finds objects and shows object data across the Metaverse and other connected sources. |

Warning

Deleting a connector or connector space is **not supported** and can have serious consequences for your hybrid identity environment. Don't use these actions as a troubleshooting step.

### Configure Run Profiles

This option allows you to see the run profiles configured for a Connector.

![Screenshot that shows the &quot;Configure Run Profiles&quot; window with &quot;Delta Import&quot; selected.](media/how-to-connect-sync-service-manager-ui-connectors/configurerunprofiles.png)

### Search Connector Space

The search connector space action is useful to find objects and troubleshoot data issues.

![Screenshot that shows the &quot;Search Connector Space&quot; window.](media/how-to-connect-sync-service-manager-ui-connectors/cssearch.png)

Start by selecting a **scope**. You can search based on data (RDN, DN, Anchor, Sub-Tree), or state of the object (all other options). ![Screenshot that shows the &quot;Scope&quot; drop-down menu.](media/how-to-connect-sync-service-manager-ui-connectors/cssearchscope.png) If you, for example, do a Sub-Tree search, you get all objects in one OU. ![Screenshot that shows an example of a &quot;Sub-Tree&quot; search.](media/how-to-connect-sync-service-manager-ui-connectors/cssearchsubtree.png) From this grid you can select an object, select **properties**, and [follow it](tshoot-connect-object-not-syncing) from the source connector space, through the metaverse, and to the target connector space.

### Changing the AD DS account password

If you change the account password, the Synchronization Service will no longer be able to import/export changes to on-premises AD. You may see the following:

- The import/export step for the AD connector fails with "no-start-credentials" error.
- Under Windows Event Viewer, the application event log contains an error with Event ID 6000 and message “The management agent “contoso.com” failed to run because the credentials were invalid.”

To resolve the issue, update the AD DS user account using the following:

1. Start the Synchronization Service Manager (START → Synchronization Service). ![Sync Service Manager](media/how-to-connect-sync-service-manager-ui-connectors/startmenu.png)
2. Go to the **Connectors** tab.
3. Select the AD Connector which is configured to use the AD DS account.
4. Under Actions, select **Properties**.
5. In the pop-up dialog, select Connect to Active Directory Forest:
6. The Forest name indicates the corresponding on premises AD.
7. The User name indicates the AD DS account used for synchronization.
8. Enter the new password of the AD DS account in the Password textbox ![Microsoft Entra Connect Sync Encryption Key Utility](media/how-to-connect-sync-service-manager-ui-connectors/key6.png)
9. Select OK to save the new password and restart the Synchronization Service to remove the old password from memory cache.
