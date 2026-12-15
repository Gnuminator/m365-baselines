---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/tshoot-connect-attribute-not-syncing
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "IcIT9P6BUTzOutMACU7Dyw3NDkY="
last_modified: Tue, 08 Dec 2026 19:52:59 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/tshoot-connect-attribute-not-syncing
sha256: 2142fbc33a6263f9a19d6063101ab7ef81c1d8e435b4fa9a7f0a67a6679297e8
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot an attribute not synchronizing in Microsoft Entra Connect' - Microsoft Entra ID

## **Recommended Steps**

Before investigating attribute syncing issues, let’s understand the **Microsoft Entra Connect** syncing process:

![Microsoft Entra Connect Synchronization Process](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/syncingprocess.png)

### **Terminology**

- **CS:** Connector Space, a table in database.
- **MV:** Metaverse, a table in database.
- **AD:** Active Directory

### **Synchronization Steps**

- Import from AD: Active Directory objects are brought into AD CS.
- Import from Microsoft Entra ID: Microsoft Entra objects are brought into Microsoft Entra CS.
- Synchronization: **Inbound Synchronization Rules** and **Outbound Synchronization Rules** are run in the order of precedence number from lower to higher. To view the Synchronization Rules, you can go to **Synchronization Rules Editor** from the desktop applications. The **Inbound Synchronization Rules** brings in data from CS to MV. The **Outbound Synchronization Rules** moves data from MV to CS.
- Export to AD: After running Synchronization, objects are exported from AD CS to **Active Directory**.
- Export to Microsoft Entra ID: After running Synchronization, objects are exported from Microsoft Entra CS to **Microsoft Entra ID**.

### **Step by Step Investigation**

- We'll start our search from the **Metaverse** and look at the attribute mapping from source to target.
- Launch **Synchronization Service Manager** from the desktop applications, as shown below:

    ![Launch Synchronization Service Manager](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/startmenu.png)
- On the **Synchronization Service Manager**, select the **Metaverse Search**, select **Scope by Object Type**, select the object using an attribute, and click **Search** button.

    ![Metaverse Search](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/mvsearch.png)
- Double click the object found in the **Metaverse** search to view all its attributes. You can click on the **Connectors** tab to look at corresponding object in all the **Connector Spaces**.

    ![Metaverse Object Connectors](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/mvattributes.png)
- Double click on the **Active Directory Connector** to view the **Connector Space** attributes. Click on the **Preview** button, on the following dialog click on the **Generate Preview** button.

    ![Screenshot that shows the Connector Space Object Properties screen with the Preview button highlighted.](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/csattributes.png)
- Now click on the **Import Attribute Flow**, this shows flow of attributes from **Active Directory Connector Space** to the **Metaverse**. **Sync Rule** column shows which **Synchronization Rule** contributed to that attribute. **Data Source** column shows you the attributes from the **Connector Space**. **Metaverse Attribute** column shows you the attributes in the **Metaverse**. You can look for the attribute not syncing here. If you don't find the attribute here, then this isn't mapped and you have to create new custom **Synchronization Rule** to map the attribute.

    ![Connector Space Attributes](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/cstomvattributeflow.png)
- Click on the **Export Attribute Flow** in the left pane to view the attribute flow from **Metaverse** back to **Active Directory Connector Space** using **Outbound Synchronization Rules**.

    ![Screenshot that shows the attribute flow from Metaverse back to Active Directory Connector Space using Outbound Synchronization Rules.](media/tshoot-connect-attribute-not-syncing/tshoot-connect-attribute-not-syncing/mvtocsattributeflow.png)
- Similarly, you can view the **Microsoft Entra Connector Space** object and can generate the **Preview** to view attribute flow from **Metaverse** to the **Connector Space** and vice versa, this way you can investigate why an attribute isn't syncing.

## **Recommended Documents**

- [Microsoft Entra Connect Sync: Technical Concepts](how-to-connect-sync-technical-concepts)
- [Microsoft Entra Connect Sync: Understanding the architecture](concept-azure-ad-connect-sync-architecture)
- [Microsoft Entra Connect Sync: Understanding Declarative Provisioning](concept-azure-ad-connect-sync-declarative-provisioning)
- [Microsoft Entra Connect Sync: Understanding Declarative Provisioning Expressions](concept-azure-ad-connect-sync-declarative-provisioning-expressions)
- [Microsoft Entra Connect Sync: Understanding the default configuration](concept-azure-ad-connect-sync-default-configuration)
- [Microsoft Entra Connect Sync: Understanding Users, Groups, and Contacts](concept-azure-ad-connect-sync-user-and-contacts)
- [Microsoft Entra Connect Sync: Shadow attributes](how-to-connect-syncservice-shadow-attributes)
