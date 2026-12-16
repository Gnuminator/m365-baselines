---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-org-data-workday
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "yIkMnIiTfMXwzFyHBMty7opRz0A="
last_modified: Wed, 16 Dec 2026 02:29:01 GMT
learn_updated_at: 2026-12-16T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/import-org-data-workday
sha256: 5978554485e307b8effbac3ea73802dcb74bfc774bf782cc77895aaf94fcd84f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Import organizational data from Workday - Microsoft 365 Apps

You can import organizational data into Microsoft 365 with the Workday connector if your data is available in the Workday Simple Object Access Protocol (SOAP) API, and your data has no more than 100,000 users, using the process described below.

Otherwise, you can send data from Workday Enterprise Interface Builder (EIB) without calling the Workday SOAP API, using one of the two methods below:

- Send data from Workday EIB to an Azure Blob Storage connection using [these steps](import-org-data-azure#step-5-set-up-periodic-exports-to-azure-blob-storage-including-from-workday-report-as-a-service-raas-optional).
- Send data from Workday EIB to an API-based connection using [these steps](import-org-data-api-tokens).

## Prerequisites

Before you can set up a connection between Workday and Microsoft 365, you'll need the following information about your Workday environment from your Workday admin:

- Workday web services URL
- Token URL
- Username
- ClientID
- Complete steps within Workday described in later section

## Summary of steps

| Primary role | Coordinate with | Actions | Resoures | Estimated time |
| --- | --- | --- | --- | --- |
| Microsoft 365 Global/Organizational Data Source Administrator | App admin, such as Viva Glint Administrator or Insights Administrator | **Choose which services receive the data**:1. Go to **Microsoft 365 Organizational Data Service** &gt; **Data connections** &gt; **New import** &gt; **Workday connector** 2. Apps and services include Viva Insights including Copilot Dashboard, Viva Glint, People Skills and Microsoft 365 Profile 3. Public Microsoft 365 attributes are automatically shared with all eligible Microsoft 365 and Viva apps and services | [Choose apps and services to share data](../distribute/applications) | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | Workday admin | In the Microsoft 365 admin center, start Workday set up and download the certificate | This article | 5 minutes |
| Workday admin | N/A | **Configure Workday access**. In Workday, create an Integration System User (ISU) and an unconstrained security group; grant Get-only permissions on the required worker/person domains; activate the security policy changes. | This article | 0.5 to 1 day |
| Workday admin | Microsoft 365 Global/Organizational Data Source Administrator | **Register the API client in Workday and share credentials**. Jwt Bearer Grant; paste the x509 certificate; scopes: Staffing, Contact Information, Worker Profile and Skills. | Register an API client using this article | 0.5 to 1 day |
| Microsoft 365 Global/ Organizational Data Source Administrator | N/A | **Set up the connection** 1. Enter the Workday Web Services URL, Token URL, Username and ClientID 2. Pick refresh (weekly or monthly). Each pull fetches all active users; inactive users are excluded. 3. Only if you want to test first: Turn on data staging | This article | 5 minutes |
| Microsoft 365 Global/ Organizational Data Source Administrator | Workday admin | **Mapping**: Download and edit the default mapping or use it as is. Use AI mapping suggestions for quick mapping. | Workday attribute mapping using this article | 10 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | App admin, such as Viva Glint Administrator or Insights Administrator | **Choose attribute access**:1. Decide which attributes are shared with which destination apps. 2. Public Microsoft 365 attributes are automatically shared with all eligible Microsoft 365 and Viva apps and services | [Attribute access and sharing](../distribute/applications) | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator (Optional - Test only) | N/A | **Only if you want to test first**: Turn on data staging to review the validation details before sharing the data with downstream apps. Export the ingested data file to confirm it looks right. After reviewing, you need to approve data sharing within 48 hours, after which the ingested file is no longer available. | [Validate in staging](review-quality-imported-data) | 1 hour |
| Microsoft 365 Global/Organizational Data Source Administrator | N/A | **Validate and publish**. Allow up to 24 hours to process. The first upload can take up to 72 hours. |  | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | Workday admin | Troubleshoot common errors and how to fix them | - [Validation errors and warnings](validation-errors-warnings)<br>- [Viva Glint errors](/en-us/troubleshoot/viva/Glint/data-file-upload/data-file-upload-warnings-errors) | 1 hour |

## Overview video tutorial

## Setup steps video tutorial

## 1. Set up your Workday connection

*Applies to: Microsoft 365 Global Administrator*

1. Start the import from **Microsoft 365 Organizational Data Service** &gt; **Data Connections**. ([Learn how to access the Microsoft 365 Organizational Data Service](../get-started#step-3-access-microsoft-365-organizational-data-service).)

    1. You can also start the import by selecting **Copilot** on the left, then select **Connectors**.
    2. Under **Connectors**, select **Your connections**.
    3. Select **Add connection**.
    4. At the bottom of the page, under **Legal + Human resources & recruiting**, and next to **Workday**, select **Add**.

        [![Screenshot that shows how to select the Workday connector.](media/import-org-data-workday/workday-connector-select-connection.png)](media/import-org-data-workday/workday-connector-select-connection.png#lightbox)
2. Select **Get started** (if this is the first time you're importing data), or **New import** (if you've already imported data).
3. On the **Select connection type** page, select **Start Workday setup**. You can create multiple instances of the Workday connector. Each Workday connector instance is recommended to have unique credentials.
4. Select the apps and services with which you'd like to share data. By default, all public reserved attributes are shared across Microsoft 365 and Viva apps and services. Use this page to select apps with which to share application-specific and custom attributes and select **Next** to move forward. You can change your selections at any time within **Settings**. [Learn more](../distribute/map-attributes-set-access#first-upload).

    - Under each app, select **View app specific attributes** to see a list of attributes that can be accepted by that app. You'll set attribute-specific access later.
5. On the **Set up Workday connection details** page, on the right, select **Download certificate**. A x509 certificate file will download called "publicKey.pem." Open the file in a text editor and copy its contents. Share this with the Workday admin.

    - This page also includes a .csv mapping file for mapping your Workday attributes to their required fields in the Viva apps you selected in Step 4 above. Learn more about how Workday sends data to Microsoft 365 and the default field mapping. If the default field mapping works for your needs, you don't need to use the .csv file. But, if you'd like to customize the mapping, select **Download default mapping**, and make your edits to the file.
6. Under **Set up Workday connection details**:

    1. Enter a name for your connection.
    2. Contact your Workday admin to complete the steps in Workday described below.
    3. Enter the Workday **Web services URL**, **Token URL**, and **ClientID** provided by the Workday admin.
    4. For **username**, enter the name of the ISU created by the Workday admin.
    5. Under **Refresh schedule**, select how frequently you want Workday to send data to Microsoft 365: weekly or monthly.
    6. Confirm you agree to the terms of transferring data using the Workday API. Select **Next**.

        ![Screenshot of the page to set up the connection.](../media/modis-workday-selected.png)
7. On the **Set up Workday connection settings** page, if you're sharing data with Viva Glint, under **Enable full imports for Viva Glint**, select **Turn on full imports for Viva Glint** if this connector provides the complete list of users who should remain active in Viva Glint and you need to update the active user population. Every import from this connector is processed as a full import in Viva Glint until you turn off this setting. Users missing from the import are marked "inactive" in Viva Glint, including active users from other connectors that aren't included in this connector. Turn off if other connectors provide additional active users.
8. On the **Set up Workday connection settings** page, if you'd like to review the details about the quality of your ingested data before making it available to downstream apps, select **Turn on data staging**. [Learn more](review-quality-imported-data).
9. On the **Upload attribute mapping** page, select **Download default mapping** to access a .csv file with the list of reserved attributes and the recommended mapping. You can edit this file to customize the mapping. Once you've reviewed the file and made your edits (if any), at the bottom of the screen, select **Browse** to upload it.

    - Or, if you're using the default mapping, you don't need to upload a .csv file. Select **Next** at the bottom of the page.
10. Review the details for your reserved attribute mapping. To make changes, go back to the **Upload attribute mapping** page and upload a new .csv file. If everything looks good, at the bottom of the page, select **Next**.
11. If you've imported any custom attributes, review them on the next page. These can't be renamed and you can't change their data type. To make changes to the names, go back to the **Upload attribute mapping** page and upload a new .csv file. If everything looks good, at the bottom of the page, select **Validate mapping**.
12. Next, if you sent any app-specific or custom data to any destination, choose which apps can access the attributes you mapped, then view the global attributes that are used for all Microsoft 365 apps and services. [Learn how](../distribute/map-attributes-set-access#4-choose-attribute-access-for-apps).
13. On the last page, review all the details, apps, and attribute mapping for your connection. If everything looks correct, select **Connect**. Once validation is complete, the organizational data will be made available to the apps and services you selected.

    Note

    If you set up periodic exports, your data will be validated for Viva and Microsoft 365 services requirements. Validation takes a few hours; however, it can take up to three days for your complete data upload to be available in the profile store. You can check the validation status on the **Data connections** page in the Microsoft 365 admin center. When validation is complete, a message will say your data is in use and managed by Viva and Microsoft 365.

## 2. Steps within Workday

*Applies to: Workday admin*

1. Open Workday. Search for "Create Integration System User" and select it. This is a system user not associated with a real person.

    ![Screenshot of the search field for Create Integration System user.](../media/org-data-workday-01.png)
2. Under **Create Integration System User**, fill out each field, then select **OK**.

    [![Screenshot that shows how to create an integration system user.](media/import-org-data-workday/workday-create-integration-system-user.png)](media/import-org-data-workday/workday-create-integration-system-user.png#lightbox)
3. Create a security group. In Workday, search for "Create Security Group" and select it.
4. Select **Integration System Security Group (Unconstrained)**.

    ![Screenshot of the page to create a security group.](../media/org-data-workday-03.png)
5. Add the Integration System User to this group.
6. Search for "Maintain security group" and select **Maintain Permissions for Security Group**.

    ![Screenshot of the page to maintain permissions for the security group.](../media/org-data-workday-04.png)
7. Next to **Operation**, select **Maintain**. Next to **Source Security Group**, select your created security group.

    ![Screenshot of the page to select your created security group.](../media/org-data-workday-05.png)
8. Select the "+" icon to add a new **Domain Security Policy Permission**.

    1. Leave the **Selected** checkbox selected.
    2. Next to **View/Modify Access**, select **Get Only**.
    3. For **Domain Security Policy**:

        1. Add **Worker Data: Public Worker Reports**
        2. Add **Worker Data: Organization Information**
        3. Add **Person Data: Private Work Email Integration**
        4. Add **Person Data: Skills**
        5. Add **Worker Data: Current Staffing Information**

        ![Screenshot of the page to add domain security policies.](../media/org-data-workday-06.png)
9. Search for "Activate Pending Security Policy Changes" and select it.
10. Add a descriptive comment about the change and select **OK**.
11. Select **Confirm**, then select **OK**. You now have a new system user with the proper permissions they need to get worker data.

## 3. Register an API Client

1. Search for "Register API Client" and select it.

    ![Screenshot of the page to search for an API client.](../media/org-data-workday-08.png)
2. Fill out the following fields:

    1. Give the client an appropriate name, such as "VivaConnectorClient."
    2. For the client grant type, select **Jwt Bearer Grant**.
    3. For **x509 certificate**:
        1. Select **Create x509 Public Key**.
        2. Give the certificate an appropriate name, such as "VivaX509Certificate."
        3. Paste the contents of the publicKey.pem file shared by the Global admin from the earlier step.
        4. Select **OK**.
        5. Ensure this certificate is selected for the field **x509 Certificate**.
    4. For **Integration System User**, enter the user you created earlier.
    5. Leave the access token type as "Bearer."
    6. Under **Scope (Functional Areas)**, search for and select "Staffing," "Contact Information," and "Worker Profile and Skills."
    7. Leave **Include Workday Owned Scope** cleared.
    8. Select the default values for the remaining fields.
3. Select **OK**.

    [![Screenshot that shows how to view an API client.](media/import-org-data-workday/workday-view-client.png)](media/import-org-data-workday/workday-view-client.png#lightbox)
4. A few new fields should populate below **Restricted to IP Ranges**. Save the following information and share it with the Global admin to enter in the Microsoft 365 admin center:

    1. "ClientID"
    2. Your Workday Token URL, such as `https://wd3-impl-services1.workday.com/ccx/oauth2/contoso4/token`.
    3. Your Workday web services URL, such as `https://wd3-impl-services1.workday.com/ccx/service/contoso4`. Microsoft 365 Organizational Data Service uses the [Get Workers Operation Details](https://community.workday.com/sites/default/files/file-hosting/productionapi/Human_Resources/v42.1/Get_Workers.html) web service, which is part of the Human\_Resources Extensible Markup Language (XML)/SOAP web service.

        Note

        This isn't the same as the Workday REST API Endpoint. If you're not familiar with your Workday web services URL, you can create it by copying your Token Endpoint, replacing "oauth2" with "service," and removing "/token" from the end.

## Make changes to the connection or data

1. Go to **Microsoft 365 Organizational Data Service** &gt; **Data Connections**. ([Learn how to access the Microsoft 365 Organizational Data Service](../get-started#step-3-access-microsoft-365-organizational-data-service).)
2. Select the Workday connector you want to edit, then select **Review connector configuration**.
3. To change which apps can access your data, select **Edit data access selections** on the first page, and make your changes, using the same process as described above.
4. Continue the process and advance through the screens, making any changes you need to on the appropriate page, such as your credentials, attribute access, and mapping. Skip any pages that don't require updates.
5. When you're done, review your new connection details on the **Finish setup** page. If everything looks good, select **Connect**.

## One-time imports

You can run an on-demand import outside of your configured schedule. This doesn't change the schedule. To do so:

1. Select **Microsoft 365 Organizational Data Service** &gt; **Data Connections**, then select **Workday connector** to go to the connector details page.
2. Select **Run one-time import**.
3. Select **Full import**. (Incremental imports aren't supported.)

## Import behavior and data refresh types

When using the Workday connector, data ingestion allows full imports only, not incremental imports. Each scheduled import refreshes the entire dataset from Workday for all active users. Inactive users are excluded. A full import is triggered:

- When you initially set up the connector
- When you update the attribute mapping file
- When you perform a full import through a one-time import action

## How Workday sends data to Microsoft 365

When you connect Workday to Microsoft 365, Workday sends over a set of predefined source columns if using the default mapping file. These columns are mapped to fields in Microsoft 365. You can change these predefined fields by updating the mapping file.

### Field mapping

The table below shows how Workday fields correspond to Microsoft 365 fields in the default mapping file. [Learn more about Microsoft 365 fields including data type and formatting requirements](orgdata-attributes).

| Attribute | Workday field |
| --- | --- |
| Microsoft\_PersonEmail | /wd:Worker/wd:Worker\_Data/wd:Personal\_Data/wd:Contact\_Data/wd:Email\_Address\_Data/wd:Email\_Address |
| Microsoft\_ManagerEmail | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Manager\_as\_of\_last\_detected\_manager\_change\_Reference/wd:ID[@wd:type="Employee\_ID" or @wd:type=\"Contingent\_Worker\_ID"][1] |
| Microsoft\_DotLineManagersEmailAndLabel | ExternalSource\_PersonIdentifier, ExternalSource\_DotLineManagersIdAndLabel, Microsoft\_PersonEmail |
| Microsoft\_Organization (Department) | /wd:Worker/wd:Worker\_Data/wd:Organization\_Data/wd:Worker\_Organization\_Data[1]/wd:Organization\_Data/wd:Organization\_Name |
| Microsoft\_Layer | No mapping from Workday |
| Microsoft\_LevelDesignation | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Job\_Profile\_Summary\_Data/wd:Management\_Level\_Reference/wd:ID[@wd:type="Management\_Level\_ID"] |
| Microsoft\_JobDiscipline | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Job\_Profile\_Summary\_Data/wd:Job\_Family\_Reference/wd:ID[@wd:type="Job\_Family\_ID"] |
| Microsoft\_CompanyOfficeLocation | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Site\_Summary\_Data/wd:Location\_Reference/wd:ID[@wd:type="Location\_ID"] |
| Microsoft\_CompanyOfficeCountryOrRegion | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Site\_Summary\_Data/wd:Address\_Data/wd:Country\_Reference/wd:ID[@wd:type="ISO\_3166-1\_Alpha-3\_Code"] |
| Microsoft\_CompanyPostOfficeBox | No mapping from Workday |
| Microsoft\_CompanyOfficeStreet | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Site\_Summary\_Data/wd:Address\_Data/wd:Address\_Line\_Data |
| Microsoft\_CompanyOfficeCity | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Site\_Summary\_Data/wd:Address\_Data/wd:Municipality |
| Microsoft\_CompanyOfficeState | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Site\_Summary\_Data/wd:Address\_Data/wd:Country\_Region\_Descriptor |
| Microsoft\_CompanyOfficePostalCode | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Site\_Summary\_Data/wd:Address\_Data/wd:Postal\_Code |
| Microsoft\_Company | /wd:Worker/wd:Worker\_Data/wd:Organization\_Data/wd:Worker\_Organization\_Data[1]/wd:Organization\_Data/wd:Organization\_Name |
| Microsoft\_CompanyCode | No mapping from Workday |
| Microsoft\_FirstName | /wd:Worker/wd:Worker\_Data/wd:Personal\_Data/wd:Name\_Data/wd:Legal\_Name\_Data/wd:Name\_Detail\_Data/wd:First\_Name |
| Microsoft\_LastName | /wd:Worker/wd:Worker\_Data/wd:Personal\_Data/wd:Name\_Data/wd:Legal\_Name\_Data/wd:Name\_Detail\_Data/wd:Last\_Name |
| Microsoft\_DisplayName | /wd:Worker/wd:Worker\_Data/wd:Personal\_Data/wd:Name\_Data/wd:Preferred\_Name\_Data/wd:Name\_Detail\_Data/@wd:Formatted\_Name |
| Microsoft\_JobTitle | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Business\_Title |
| Microsoft\_SecondaryJobTitle | No mapping from Workday |
| Microsoft\_UserSkillNames | /wd:Worker/wd:Worker\_Data/wd:Skill\_Data/wd:Worker\_Skill\_Item/wd:Skill\_Data[@wd:Inactive="0"]/@wd:Name |
| Microsoft\_EmploymentType | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Worker\_Type\_Reference/wd:ID[@wd:type="Employee\_Type\_ID" or @wd:type=\"Contingent\_Worker\_Type\_ID"][1] |
| Microsoft\_EmployeeID | /wd:Worker/wd:Worker\_Data/wd:Worker\_ID |
| Microsoft\_ManagerID | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Manager\_as\_of\_last\_detected\_manager\_change\_Reference/wd:ID[@wd:type="Employee\_ID" or @wd:type=\"Contingent\_Worker\_ID"][1] |
| Microsoft\_HireDate | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Status\_Data/wd:Hire\_Date |
| Microsoft\_EmploymentStatus | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Status\_Data/wd:Active (1 is mapped to "Active" and 0 is mapped to "Inactive") |
| Microsoft\_GlintEmploymentStatus | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Status\_Data/wd:Active (1 is mapped to "Active" and 0 is mapped to "Inactive") |
| Microsoft\_Phone | /wd:Worker/wd:Worker\_Data/wd:Personal\_Data/wd:Contact\_Data/wd:Phone\_Data/@wd:Tenant\_Formatted\_Phone |
| Microsoft\_CostCenter | /wd:Worker/wd:Worker\_Data/wd:Organization\_Data/wd:Worker\_Organization\_Data/wd:Organization\_Reference/wd:ID[@wd:type='Cost\_Center\_Reference\_ID'][1] |
| ExternalSource\_PersonIdentifier | /wd:Worker/wd:Worker\_Data/wd:Worker\_ID |
| ExternalSource\_ManagerIdentifier | /wd:Worker/wd:Worker\_Data/wd:Employment\_Data/wd:Worker\_Job\_Data/wd:Position\_Data/wd:Manager\_as\_of\_last\_detected\_manager\_change\_Reference/wd:ID[@wd:type="Employee\_ID" or @wd:type=\"Contingent\_Worker\_ID"][1] |
| ExternalSource\_DotLineManagersIdAndLabel | /wd:Worker/wd:Worker\_Data/wd:Management\_Chain\_Data/wd:Worker\_Matrix\_Management\_Chain\_Data/wd:Management\_Chain\_Data/wd:Manager\_Reference/(wd:ID[@wd:type="Employee\_ID" or @wd:type="Contingent\_Worker\_ID"] | 'Dot-Line Manager') |
