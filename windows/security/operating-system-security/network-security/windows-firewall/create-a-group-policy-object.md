---
source: https://learn.microsoft.com/windows/security/operating-system-security/network-security/windows-firewall/create-a-group-policy-object
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "KNQZjzSzAfo8IaRTBRkbqcYeSRs="
last_modified: Sun, 06 Dec 2026 01:33:59 GMT
learn_updated_at: 2021-11-12T17:51:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj717274(v=ws.11)
sha256: 35080cd99f4227e9e44954e39fc8f009c312eeb1dfbb4d8bd512b553a777bd4f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Create a Group Policy Object

Applies To: Windows Server 2012

To create a new GPO, use the Active Directory Users and Computers MMC snap-in.

**Administrative credentials**

To complete this procedure, you must be a member of the Domain Administrators group, or otherwise be delegated permissions to create new GPOs.

## To create a new GPO

1. On a computer that has the Group Policy Management feature installed, click the **Start** charm, and then click the **Group Policy Management** tile.
2. In the navigation pane, expand \*\*Forest:\*\**YourForestName*, expand **Domains**, expand *YourDomainName*, and then click **Group Policy Objects**.
3. Click **Action**, and then click **New**.
4. In the **Name** text box, type the name for your new GPO.

    Note

    Be sure to use a name that clearly indicates the purpose of the GPO. Check to see if your organization has a naming convention for GPOs.
5. Leave **Source Starter GPO** set to **(none)**, and then click **OK**.
6. If your GPO will not contain any user settings, then you can improve performance by disabling the **User Configuration** section of the GPO. To do this, perform these steps:

    1. In the navigation pane, click the new GPO.
    2. In the details pane, click the **Details** tab.
    3. Change the **GPO Status** to **User configuration settings disabled**.

If you arrived at this page by clicking a link in a checklist, use your browser’s **Back** button to return to the checklist.
