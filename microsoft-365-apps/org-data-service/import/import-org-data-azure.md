---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-org-data-azure
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "XogMVkkoVYiGj6Pd3QtgX+mcoE0="
last_modified: Sat, 05 Dec 2026 19:13:31 GMT
learn_updated_at: 2026-10-28T02:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/import-org-data-azure
sha256: f2e12dd8d424e85cfb47e8ba4b8525d32e904a71b56e357370b009d913d37de3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Import organizational data with Azure Blob Storage connector - Microsoft 365 Apps

In this document, you'll learn how to import organizational data into the Microsoft 365 environment with Azure Blob Storage.

With an Azure Blob Storage connector, your **Azure Administrator** creates a blob container on the Azure portal, and the **Organizational Data Source Administrator** configures a periodic export from the data source system to the blob container's location. Then, in the Microsoft 365 admin center, the Organizational Data Source Admin sets up the Azure Blob Storage connector to regularly poll the container and pull new .csv files containing the organizational data.

To set up an Azure Blob Storage connector there are five steps you must follow:

1. Download the .csv template
2. Set up your Azure Blob Container
3. Authorize Service Principal
4. Set up Periodic Exports to Azure Blob Storage
5. Set up Your Azure Storage Connector in the Microsoft Admin Center

There's an additional service principal provisioning required for Organizational Data Source Administrators to use Azure Blob Storage connectors. This provisioning must be completed by a Microsoft 365 Global Administrator. If service principal provisioning hasn't been completed, you'll see this notification when you select the connection type:

![A screenshot shows the notification if service principal provisioning hasn't been completed. ](../media/modis-service-principal.png)

Ask a global admin to log into Microsoft 365 Organizational Data Service and the provisioning will begin automatically. Once complete, you'll be able to use this connection type.

## Step 1: Download the .csv template

*Applies to: Organizational Data Source Administrator*

1. Sign in to the Microsoft 365 admin center as a user with Organizational Data Source Administrator permissions.
2. On the **Microsoft 365 Organizational Data Service** page, select **Get started** (if this is the first time you're importing data) or **New import**. ([Learn how to access Microsoft 365 Organizational Data Service](../get-started#step-3-access-microsoft-365-organizational-data-service).)
3. On the **Select connection type** page, select **Start Blob Storage setup**.
4. Select the apps and services with which to share data, and select **Next** to move forward.
5. On the **Preparation and set up overview** page, select **Download template**.

## Step 2: Set up your Azure blob container

*Applies to: Azure Administrator*

Ask your Azure admin to create a secure blob container on the Azure portal. The blob store location should be secure for sensitive organizational data, and it needs to be set up in your Azure subscription.

Important

Both the Azure blob container with the granted service principal and the Azure blob storage connection in the Microsoft 365 admin center must be set up within the same tenant.

1. Open a browser and sign in to your organization's Azure portal.
2. Under **Azure services**, select **Storage accounts**.
3. Under **Storage accounts** at the top left, select **Create** to set up a new storage account.
4. Under **Project details**, use the default settings.
5. Under **Instance details**, enter a storage account name and select your region. For Primary service, use a Gen 2 Storage account that supports hierarchical namespace.
6. For Performance and Redundancy, you can use the default settings unless you need to make changes.
7. At the bottom, select **Next** to go to Advanced section.
8. For all other Advanced settings, you can use the default settings unless you need to make changes.
9. At the bottom, select **Next: Networking**.
10. Under **Network connectivity**, select **Enable public access from all networks**.
11. Under **Network routing**, select your routing preference.
12. At the bottom, select **Next: Data protection**.
13. On the Data protection page, you can use the default settings unless you need to make changes.
14. At the bottom, select **Next: Encryption**.
15. On the Encryption page, you can use the default settings unless you need to make changes.
16. At the bottom, select **Next: Tags**.
17. Optional: Add tags to the account.
18. At the bottom, select **Next: Review**.
19. Review your selections. Then, at the bottom left, select **Create**.
20. On the next page, a message will appear that says, "Deployment is in progress." Once deployment is complete, your storage account and its settings will appear.
21. On the left, under **Data storage**, select **Containers**.
22. To create a new container, at the top, select **Container**. Then, on the right, enter a name for the container. At the bottom, select **Create**.

[See more detailed information about how to set up a blob container](/en-us/azure/storage/blobs/storage-quickstart-blobs-portal#create-a-container).

## Step 3: Authorize service principal

*Applies to: Azure Administrator, Microsoft 365 Global Administrator, Organizational Data Source Administrator*

Once the blob container is set up, follow these steps:

1. Service principal provisioning must be completed in the Microsoft 365 admin center.
2. The Azure admin authorizes the service principal and securely shares the blob URL with the organizational data source admin.

To complete service principal provisioning in the Microsoft 365 admin center, follow these steps:

1. Log into the Microsoft 365 admin center with a global admin account.
2. Under the navigation on the left, select **Setup**.
3. Under Setup, select **Migration and imports**.
4. In the Tools to migrate or import data table, select **Microsoft 365 Organizational Data Service**.
5. Select **Get started** to advance through the screens.
6. Once you've finished, select **Start an upload**. Your tenant will start to provision. This can take up to 15 minutes.
7. Once provisioning is complete, you'll be automatically redirected to **Select connection type**. A banner will confirm service principal provisioning has been completed.

Once the service principal provisioning is complete in the Microsoft 365 admin center, the Azure admin authorizes the service principal and securely share the blob URL with the organizational data source admin.

1. Open a browser and sign in to your organization's Azure portal.
2. Navigate to the storage account and container you created in Step 2: Set up your Azure blob container.
3. On the left panel, select **Access Control**.
4. At the top, select **Add**, then select **Add role assignment**.
5. In the list of roles, find and select **Storage Blob Data Reader**.
6. Next to **Members**, select **Select members**. In the search field on the right, enter **Microsoft 365 Organizational Data Service**, and select it. If you can't find the app in the list, that means you haven't yet completed the service principal provisioning with this tenant in the Microsoft Admin Center. Complete those steps and wait for about 10 minutes before trying again.
7. At the bottom left, select **Review + assign**.
8. On the left panel, under **Data storage**, select **Containers**.
9. Select the storage container you created in the above steps.
10. On the left panel, under **Settings**, select **Properties**.
11. Copy and securely share the URL with the organizational data source admin.
12. Let the source system admin know, who will populate the data in this container. They'll need Storage Blob Data Contributor access.

[Learn more about how to authorize a service principal](/en-us/azure/role-based-access-control/role-assignments-portal).

## Step 4: Set up your Azure storage connector in the Microsoft 365 admin center

*Applies to: Organizational Data Source Administrator*

Once you've (1) set up the Azure Blob Container, (2) the service principal has been authorized (the blob URL has been shared with the organizational data source admin), and (3) you've configured the periodic exports, it's time to finish setting up the connector in the Microsoft 365 admin center.

1. Start the import from the **Data Connections** page on the **Microsoft 365 Organizational Data Service** page (**Home** &gt; **Setup** &gt; **Migration and imports** &gt; **Microsoft 365 Organizational Data Service** &gt; **Data Connections**).
2. Select **Get started** (if this is the first time you're importing data) or **New import** (if you haven't yet imported data).
3. On the Select connection type page, select **Start Blob Storage setup**.
4. Select the apps and services with which to share data, and select **Next** to move forward.
5. On the Setup and preparation page, select **Next** to move forward.
6. On the **Azure Blob Storage connection** page, enter a connection name, and the Azure blob container URL that was shared with you.
7. If you'd like to review the details about the quality of your ingested data before making it available to downstream apps, select **Manually approve data before sharing**. [Learn how](review-quality-imported-data).
8. If you're using PGP encryption, select **Send files with PGP encryption** and download the encryption key. Use this key to encrypt the data that's sent to the Azure blob container. Otherwise, select **Send files without PGP encryption**.
9. Select **Next**.
10. Follow the [on-screen prompts](../distribute/map-attributes-set-access#2-map-reserved-attributes-to-your-imported-data) to import attribute headers, map attributes, and give attribute access. Select **Next** to move forward. To automatically map columns and skip manual mapping, use reserved attribute names with the "Microsoft\_" prefix, such as Microsoft\_PersonEmail, in your .csv column headers. [See the complete list of reserved attribute names](orgdata-attributes).
11. Review your connection details, then select **Connect**.

Note

If you set up periodic exports, your data will be validated for Viva and Microsoft 365 services requirements. If you haven't configured periodic exports, the connector will be set up, but data won't be pulled into the system to be validated. Instead, you'll see an "Awaiting connection" status on the **Data connections** tab in the Microsoft 365 admin center. Selecting that connection shows that the data source admin hasn't configured the periodic exports. You'll be prompted to reach out to them to get that process started.

## Step 5: Set up periodic exports to Azure Blob Storage, including from Workday Report as a Service (RaaS) (optional)

*Applies to: Organizational Data Source Administrator*

1. To ensure you have fresh data sent to Microsoft from your HRIS system, set up periodic exports from your HRIS system to Azure Blob Storage.
2. Before exporting your data, prepare your file with all the required and reserved attributes you want.
3. Send your data to the Azure container created in Step 2. Files must have a .csv extension if unencrypted, or a .pgp extension if using PGP encryption based on how the connector was set up in Step 4.

If you have organizational data stored in Workday RaaS that you'd like to send to the Azure blob container, follow the process below.

### Add a local user and enable SFTP in the Azure portal

1. First, go to the storage account you created on the Azure portal in Step 2 above.
2. Under **Settings** on the left, select **SFTP**.
3. At the top of the page, select **Add local user**.

    ![A screenshot shows how to add a local user on the Azure portal. ](../media/azure-add-local-user.png)
4. Enter a username and securely save it. You'll use it in a later step below.
5. Under **Username**, enable **SSH Password**.
6. At the top of the window, select **Permissions**.
7. Next to **Containers**, select the Azure blob container you created in Step 2 above.
8. Under **Permissions** for the container, select **Write**.
9. Next to **Home (landing) directory**, enter that same container name.

    ![A screenshot shows how to edit a local user. ](../media/azure-edit-local-user.png)
10. At the bottom of the window, select **Add**.
11. Securely copy the SSH password that appears. You'll use it in a later step below.
12. At the top of the page, select **Enable SFTP**.

#### Additional resources

- [SSH File Transfer Protocol (SFTP) support for Azure Blob Storage](/en-us/azure/storage/blobs/secure-file-transfer-protocol-support)
- [Enable or disable SFTP support in Azure Blob Storage](/en-us/azure/storage/blobs/secure-file-transfer-protocol-support-how-to)
- [Authorize access to Azure Blob Storage for an SFTP client](/en-us/azure/storage/blobs/secure-file-transfer-protocol-support-authorize-access)

### Create a custom report in Workday

1. Open Workday, search for "Create custom report," and select it.

    ![A screenshot shows how to search for a custom report. ](../media/workday-raas-create-report.png)
2. Enter a name for your report.
3. Next to **Report Type**, select **Advanced**.
4. Next to **Data Source**, select **Workers for HCM Reporting**.
5. Leave **Optimized for Performance** cleared to filter out workers that don't have an email address. Microsoft identifies workers by email address, so it's a required field.

    ![A screenshot shows the report details page. ](../media/workday-create-report.png)
6. At the bottom of the page, select **OK**.
7. To add manager email fields:

    1. Select the three-dot menu to the right of your report's name.
    2. Select **Calculated Field for Report** &gt; **Create Calculated Field**.

        ![A screenshot shows how to create a calculated field. ](../media/workday-create-calculated-field.png)
    3. Enter a name for the new field, such as "Manager Email."
    4. Next to **Business Object**, enter "Worker."
    5. Next to **Function**, enter "Lookup Related Value."

        ![A screenshot shows the calculated field details. ](../media/workday-calculated-field-details.png)
    6. Select **OK**.
    7. On the next screen, next to **Lookup Field**, enter "Manager – Level 01."
    8. Next to **Return Value**, enter your desired email field, such as **Public Primary Work Email Address**.

        ![A screenshot shows the calculated field lookup details. ](../media/workday-report-edit-calculated-field.png)
    9. At the bottom of the page, select **OK**.
8. Add fields and customize the report based on your organization's needs:

    1. Select the three-dot menu to the right of your report's name.
    2. Select **Custom Report** &gt; **Edit**.
    3. Next to **Data Source Filter**, enter "All Active Workers (All Types)."
    4. Under the **Columns** tab, select the "+" icon on the top left to add fields.

        ![A screenshot shows how to customize the report. ](../media/workday-report-add-fields.png)

#### Example of mappings for most reserved fields listed [here](orgdata-attributes)

- The **Manager Email** field references the calculated field you set up above.
- This is a best guess for the mapping of each field; there might be more suitable mappings for your tenant specifically.
- Any of the reserved fields linked above can be added here if they're not already. You can also add any custom fields you want with any name, and those can be imported into any apps that use custom fields.

| Business Object | Field | Column Heading Override | Column Heading Override XML Alias |
| --- | --- | --- | --- |
| Worker | Employee ID | Microsoft\_EmployeeID | Set this column to be the same value as **Column Heading Override** |
| Worker | Public Primary Work Email Address | Microsoft\_PersonEmail |  |
| Worker | Manager Email | Microsoft\_ManagerEmail |  |
| Worker | Supervisory Organization | Microsoft\_Organization |  |
| Worker | Management Level | Microsoft\_LevelDesignation |  |
| Worker | Single Job Family | Microsoft\_JobDiscipline |  |
| Worker | Business Title | Microsoft\_JobTitle |  |
| Worker | Location - Name | Microsoft\_CompanyOfficeLocation |  |
| Worker | Hire Date | Microsoft\_HireDate |  |
| Worker | First Name | Microsoft\_FirstName |  |
| Worker | Last Name | Microsoft\_LastName |  |
| Worker | Legal Name in Reporting Display Format | Microsoft\_DisplayName |  |
| Worker | Company - Name | Microsoft\_Company |  |
| Worker | Work Address - Formatted Line 1 | Microsoft\_CompanyOfficeStreet |  |
| Worker | Work Address - City | Microsoft\_CompanyOfficeCity |  |
| Worker | Work Address - State/Province | Microsoft\_CompanyOfficeState |  |
| Worker | Work Address - Postal Code | Microsoft\_CompanyOfficePostalCode |  |
| Worker | Work Address - Country/Region | Microsoft\_CompanyOfficeCountryOrRegion |  |
| Worker | Worker Type - Text | Microsoft\_EmploymentType |  |
| Worker | Active Skills | Microsoft\_UserSkillNames |  |
| Worker | Public Primary Work Phone Number | Microsoft\_Phone |  |
| Worker | Cost Center - ID | Microsoft\_CostCenter |  |
| Worker | Division | Microsoft\_Division |  |

Filter out workers that don't have an email by adding to the **Filter** tab, such as:

![A screenshot shows how to filter out workers who don't have an email. ](../media/workday-report-filter-on-instances.png)

After you customize the report, select **Advanced**. Then, under **Web Services Options**, select **Enable As Web Service**.

### Create an integration in Workday RaaS

1. If you're using PGP encryption:

    1. At the top of the screen, search for "Create PGP Public Key" and select it.
    2. Enter a name for the PGP public key. You will use this key when you create the integration below.
    3. Next to **Certificate**, paste the contents of the public key file from Step 4.
2. At the top of the screen, search for "Create EIB," and select it.
3. On the **Create EIB** page:

    1. Enter a name for the integration.
    2. Select **Outbound**.
    3. Select **OK**.
4. Review and confirm the details on the **General Settings** page. If everything looks good, select **Next**.
5. On the **Get Data** page:

    1. Next to **Data Source Type**, select **Custom Report**.
    2. Next to **Custom Report**, select the report you want to integrate with your Azure Blob Storage connector.
    3. Under **Details**, next to **Alternate Output Format**, select **CSV**.

        ![A screenshot shows how to enter details on the Get Data page. ](../media/workday-edit-outbound.png)
    4. At the bottom of the page, select **Next**.
6. On the **Transform** page, you don't need to make any changes. Select **Next**.
7. On the **Deliver** page:

    1. Next to **Delivery Method**, select **SFTP**.
    2. Next to **SFTP Address**, copy the Azure blob container URL used in Step 4, replace "https" with "sftp," and remove the container name from the end, such as "sftp://storageAccount1.blob.core.windows.net."
    3. Next to **Authentication Method**, select **User Name / Password**.
    4. Next to **User Id**, enter the ID in this format: "[name of the Azure blob storage account your Azure Administrator created in Step 2 above].[name of the local user you created on the Azure portal in this step above].", such as "storageAccount1.localUser1."
    5. Next to **New Password**, enter the SSH password you copied from the Azure portal in this step above.
    6. Next to **File Name**, enter your desired file name. If you're using PGP encryption, the file extension must be .pgp. Otherwise, it must be .csv.

        ![A screenshot shows how to enter details on the Deliver page. ](../media/workday-deliver-page.png)
    7. Under **Details**:

        1. Next to **MIME Type**, select **CSV**.
        2. Turn on **Containing Integrity Check**.
        3. If you're using PGP encryption, next to **Encrypt using**, select the PGP public key you added above.
        4. You don't need to fill out the other fields.

            ![A screenshot shows how to enter details on the Details page. ](../media/workday-details-page.png)
    8. At the bottom of the **Deliver** page, select **Next**.
8. Review the details on the **Review and Submit** page. If everything looks good, select **OK**.
9. Next to the name of your integration, select **Actions**.
10. Hover over **Integration**, then select **Launch/Schedule**.

    ![A screenshot shows how to launch the integration. ](../media/workday-run-integration.png)
11. On the **Launch/Schedule Integration** page:

    1. Next to **Integration**, select the name of the integration you created.
    2. Next to **Run Frequency**, choose your desired frequency.
    3. Select **OK**.

    ![A screenshot shows how to enter the details of the launched integration. ](../media/workday-integration-details.png)

## Subsequent uploads

Azure blob storage connectors check every 15 minutes if there's new data available to import.

If there aren't any changes to the attributes you're importing -- only new rows of data -- you don't need to do anything for this data to be imported, validated, and shared. The connector takes care of this process automatically, and any validation errors are flagged. You should check back in periodically if you notice anything unexpected with your data to see if there are validation errors.

There are two ways to import new attributes.

### Option 1

Follow the steps described above in the **View attribute mapping** section for Azure Blob connectors.

### Option 2

1. In the Microsoft 365 admin center, under **Settings** on the left, select **Setup**.
2. Under **Setup**, select **Migration and Imports**.
3. Under the Tools to migrate or import data table, select **Microsoft 365 Organizational Data Service**.
4. On the **Microsoft 365 Organizational Data Service** page, select **Data connections**.
5. On **Data connections**, select **New import**.
6. On **Select connector type**, select **Start Blob Storage setup**.
7. When you're asked to edit your existing connection, select **Edit connection**.

    ![A screenshot shows the notification when you're asked to edit your existing connection.](../media/modis-azure-established.png)
8. Follow the on-screen prompts to make your changes, using the same process for the first upload described above.

    Note

    For the Azure Blob connector, under the attribute mapping step, Imported attributes shows all attributes imported through this connector, not just the attributes included in the .csv file.

## FAQ

**How long does it take to set up the Azure Blob Container Connector?**

Once you've (1) set up the Azure Blob Container, (2) the service principal has been authorized (the blob URL has been shared with the Microsoft 365 global admin), (3) the periodic exports have been configured, and (4) the Connector has been set up in the Microsoft 365 admin center, validation will start. Validation takes a few hours; however, it can take up to three days for your complete data upload to be available in the profile store.
