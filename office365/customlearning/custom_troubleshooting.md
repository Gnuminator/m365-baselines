---
source: https://learn.microsoft.com/office365/customlearning/custom_troubleshooting
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "vA+lUm3Ycpav5F6uESPBwiPton8="
last_modified: Sat, 05 Dec 2026 08:34:01 GMT
learn_updated_at: 2025-06-26T20:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/office365/customlearning/custom_troubleshooting
sha256: 1064b0e3cdc97e39cd7117d60602674bc014b96ab04cd08cd778c753a5b3b212
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshooting Microsoft 365 learning pathways

Here are troubleshooting tips for problems that can occur with Microsoft 365 learning pathways or the SharePoint Online Provisioning Service.

## How to know if you have Tenant Admin permissions

Sign in to the SharePoint Online Provisioning Service and provisioning Custom Learning requires Tenant Admin permissions. If you're experiencing sign in issues with the SharePoint Online Provisioning Service, make sure that you're assigned the Global administrator role. The Custom Learning solution requires Tenant Admin permissions, otherwise known as Office 365 Global Administrator role. Here’s how to determine if you're assigned the Global Administrator role.

1. Sign in to Office.com.
2. Select **Admin**
3. Under **Users**, select **Active Users**
4. Search for your name
5. Select your name in Search results. You should see Global administrator for your role.

![Global administrator for role](media/cg-globaladminrole.png)

### If you don’t have the Global administrator role

- Find a Global Administrator in your organization and have that person sign into the service or have them assign the Global administrator role to you.

## Tenant App Catalog Troubleshooting

Custom Learning requires an App Catalog to be provisioned in the target tenant. Creating an app catalog requires Global Administrator permissions. Here’s are troubleshooting steps for common App Catalog issues:

### How to know if you have a Tenant app catalog

For starters, ensure that you have Global administrator permissions. See the steps for Tenant Admin permissions:

1. From Office 365, select **Admin**, select the expanded arrow &gt;, select **Show all** &gt; **Admin centers** &gt; **SharePoint**.
2. Select **Classic Admin SharePoint Center** &gt; **apps** &gt; **App Catalog**.
3. Under **Apps**, you should see a tile titled **Distribute apps for SharePoint**. If you see the tile, you have a Tenant App Catalog. See the **How to ensure you are a Site Collection...** section. If you don’t see the tile, you need to create a tenant app catalog for your tenant. See the **How to create a Tenant App Catalog** section.

### How to ensure you're a Site Collection Owner on the Tenant App Catalog

To provision Microsoft 365 learning pathways, you need to be a Site Collection Owner on the Tenant App Catalog. Here’s how to determine if you're an Owner.

1. From Office 365, select **Admin**, select the expanded arrow &gt;, select **Show all** &gt; **Admin centers** &gt; **SharePoint**.
2. Select **Classic Admin SharePoint Center**, and then select the **app catalog**.
3. Select **Owner**, and then ensure you're a Site Collection Owner. It should look something like this.

![Site collection owner](media/cg-sitecollectionowner.png)

### How to create a Tenant App Catalog if one doesn’t exists

1. Sign in to Office 365 with your SharePoint Online admin account.
2. Select **Admin**.
3. Under **Admin centers**, select **SharePoint**.
4. Select **Apps** &gt; **App Catalog**.
5. Select **Create a new app catalog site**, and then select **OK**.
6. Enter the information for the App Catalog. You can include more than one Administrator. The following shows an example.

![Finish entering information for app catalog](media/cg-appcatalogfinish.png)

1. That’s it. You’re done. But before you move to provisioning Custom Learning, you need to wait at least 30 minutes to make sure the App Catalog creation is complete.

Important

Wait at least 30 minutes after creating the Tenant App Catalog before provisioning Custom Learning. This ensures that the App Catalog provisioning process is complete within SharePoint.
