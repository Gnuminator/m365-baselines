---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/import-org-data-success-factors
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "GLrVfAWgluaLw036aD3Go9y5GmM="
last_modified: Wed, 16 Dec 2026 02:28:58 GMT
learn_updated_at: 2026-12-16T00:44:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/import-org-data-success-factors
sha256: 1790d7e559c9223a3c12c2439a3ffa4cbe5ed02a8b634bbb31c0b40fdcd3b687
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Import organizational data from SAP SuccessFactors - Microsoft 365 Apps

You can import organizational data into Microsoft 365 with the SAP SuccessFactors connector. Here's how.

## Prerequisites

Before you can set up a connection between SAP SuccessFactors and Microsoft 365, you'll need the following information about your SAP SuccessFactors environment from your SAP SuccessFactors Administrator.

### For direct connections

- Company ID
- DataCenter URL
- User ID
- API key
- Completed steps within SAP SuccessFactors described below in Step 2

### For connections via middleware

- If you're hosting a Proxy API, we support client secret-based authentication. Ask your Proxy API owner to provide these credentials: **Token URL**; **Proxy URL**; **ClientID**; and **Client Secret**. These are used to fetch an access token to call the Proxy API.
- The Proxy API should forward requests to your SAP SuccessFactors instance, accept OData requests such as $expand and $select, and return responses unchanged in structure.

## Summary of steps

| Primary role | Coordinate with | Actions | Resources | Estimated time |
| --- | --- | --- | --- | --- |
| Microsoft 365 Global/Organizational Data Source Administrator | App admin, such as Viva Glint Administrator or Insights Administrator | **Choose which apps / services receive the data**:1. Visit **Microsoft 365 Organizational Data Service** &gt; **Data connections** &gt; **New import** &gt; **SAP SuccessFactors connector** 2. Apps and services include Viva Insights including Copilot Dashboard, Viva Glint, People Skills and Microsoft 365 Profile 3. Public Microsoft 365 attributes are automatically shared with all eligible Microsoft 365 and Viva apps and services | [Choose apps and services to share data](../distribute/applications) | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | SAP SuccessFactors admin | In the Microsoft 365 admin center, start the SAP SuccessFactors connector setup, choose to connect directly with SAP SuccessFactors, and download the certificate. | This article | 5 minutes |
| SAP SuccessFactors admin | N/A | In SAP SuccessFactors, create and identify an API user; create an API permission role with Employee Central Foundation OData API (read-only), Employee Central HRIS OData API (read-only), and the Employee Data view fields to share; create a group and assign the role. | The steps in this article | 0.5 to 1 day |
| SAP SuccessFactors admin | Microsoft 365 Global/Organizational Data Source Administrator | **Register the OAuth2 client in SAP SF and share the credentials**. Create a unique application name, valid application URL, Bind to users = the API user, paste the x509 certificate public key, and copy the API key. | Register OAuth2 client using this article | 0.5 to 1 day |
| Microsoft 365 Global/Organizational Data Source Administrator | N/A | **Set up the connection** 1. Enter Company ID, DataCenter URL, User ID and API key2. Pick refresh (weekly or monthly).- Initial full import: Entire active user dataset is imported. Inactive users are excluded.<br>- Subsequent incremental imports: All users (active and inactive) whose data has changed since the last import will be included. 3. Only if you want to test first: Turn on data staging | Set up connection | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | SAP SuccessFactors admin | **Mapping**: Download and edit the default mapping or use it as is. Use AI mapping suggestions for quick mapping. | SAP SuccessFactors attribute mapping | 10 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | App admin, such as Viva Glint Administrator or Insights Administrator | **Choose attribute access**: Decide which attributes are shared with which destination apps. 2. Public Microsoft 365 attributes are automatically shared with all eligible Microsoft 365 and Viva apps and services. | [Attribute access and sharing](../distribute/applications) | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator (Optional - test only) | N/A | **Only if you want to test first**: Turn on data staging to review the validation details before sharing the data with downstream apps. Export the ingested data file to confirm it looks right. After reviewing, approve data sharing within 48 hours, after which the ingested file is no longer available. | [Validate in staging](review-quality-imported-data) | 1 hour |
| Microsoft 365 Global/Organizational Data Source Administrator | N/A | **Validate and publish**. Allow up to 24 hours to process. The first upload can take up to 72 hours. |  | 5 minutes |
| Microsoft 365 Global/Organizational Data Source Administrator | SAP SuccessFactors admin | Troubleshoot common errors and how to fix them. | - [Validation errors and warnings](validation-errors-warnings)<br>- [Viva Glint errors](/en-us/troubleshoot/viva/Glint/data-file-upload/data-file-upload-warnings-errors) | 1 hour |

## Overview video tutorial

## Setup steps video tutorial

## 1. Set up your SAP SuccessFactors connection

*Applies to: Microsoft 365 Global Administrator*

1. Start the import from the **Data Connections** page on the **Microsoft 365 Organizational Data Service** page. ([Learn how to access Microsoft 365 Organizational Data Service](../get-started#step-3-access-microsoft-365-organizational-data-service).)

    1. You can also start the import by selecting **Copilot** on the left, then select **Connectors**.
    2. Under **Connectors**, select **Your connections**.
    3. Select **Add connection**.
    4. At the bottom of the page, under **Legal + Human resources & recruiting**, and next to **SAP SuccessFactors**, select **Add**.
2. Select **Get started** (if this is the first time you're importing data), or **New import** (if you've already imported data).
3. On the **Select connection type** page, select **Start SuccessFactors setup**. You can create multiple instances of the SAP SuccessFactors connector. Each SAP SuccessFactors connector instance should have unique credentials.
4. Select the apps and services with which you'd like to share data. By default, all public reserved attributes are shared across Microsoft 365 and Viva apps and services. Use this page to select apps with which to share application-specific and custom attributes and select **Next** to move forward. You can change your selections at any time within **Settings**.

    - Under each app, select **View app specific attributes** to see a list of attributes that can be accepted by that app. You'll set attribute-specific access later.

    ![Screenshot that shows how to choose apps and services for data sharing.](../media/modis-choose-apps-01.png)
5. On the **Set up SAP SuccessFactors connection details** page, choose how you'd like to connect to SAP SuccessFactors. You can connect directly using a certificate, or through a secure intermediary layer.

    **If you're connecting directly**

    - On the right, select **Download certificate**. An X.509 certificate file will download called "publicKey.pem". Open the file in a text editor and copy its contents. Share this with the SAP SuccessFactors admin.
    - Read the acknowledgment note and select **Next**.
    - On the right, select **Download default mapping** to access a .csv mapping file, which includes the default attribute mapping for the apps with which you're sharing data. To customize how you map your data to each app's required attributes, you can edit the file. For custom mapping, you'll use this file in a later step.

    **If you're connecting through middleware**

    - There's several types of information you'll need from your proxy API owner, such as **Token URL**, **Proxy URL**, **Client ID**, and **Client Secret**. Refer to the on-screen guidance for more details.
    - On the right, select **Download default mapping** to access a .csv mapping file, which includes the default attribute mapping for the apps with which you're sharing data. To customize how you map your data to each app's required attributes, you can edit the file. For custom mapping, you'll use this file in a later step.
6. Continuing on the **Set up SAP SuccessFactors connection details** page:

    1. Enter a name for your connection.
    2. If connecting directly, contact your SAP SuccessFactors admin to complete the steps in SAP SuccessFactors described below in Step 2. Enter the SAP SuccessFactors **Company ID**, **DataCenter URL**, **User ID**, and **API key** provided by the SAP SuccessFactors admin.

        [![Screenshot that shows how to set up the SuccessFactors connection details.](media/import-org-data-success-factors/set-up-successfactors-connection-details.png)](media/import-org-data-success-factors/set-up-successfactors-connection-details.png#lightbox)
    3. If connecting through middleware, contact your Proxy API owner to complete the steps below. Enter the **Token URL**, **Proxy URL**, **ClientID**, and **Client Secret** provided by your proxy API owner. These credentials are used to fetch an access token to call the Proxy API.

        [![Screenshot that shows how to set up the connection details if connecting through middleware.](media/import-org-data-success-factors/set-up-successfactors-connection-details-middleware.png)](media/import-org-data-success-factors/set-up-successfactors-connection-details-middleware.png#lightbox)
    4. Under **Refresh schedule**, select how frequently you want SAP SuccessFactors to send data to Microsoft 365: daily; weekly; or monthly.
    5. Confirm you agree to the terms of transferring your data using the SAP SuccessFactors API. Select **Next**.
7. On the **Set up SAP SuccessFactors connection settings** page, if you're sharing data with Viva Glint, under **Enable full imports for Viva Glint**, select **Turn on full imports for Viva Glint** if this connector provides the complete list of users who should remain active in Viva Glint and you need to update the active user population. Eligible imports, such as during initial setup or after mapping changes, are processed as full imports in Viva Glint until you turn off this setting. Users missing from the import are marked inactive in Viva Glint, including active users from other connectors that aren't included in this connector. Turn it off if other connectors provide additional active users.
8. On the **Set up SAP SuccessFactors connection settings** page, if you'd like to review the details about the quality of your ingested data before making it available to downstream apps, select **Turn on data staging**. [Learn more](review-quality-imported-data). Select **Next**.
9. After your credentials are validated, map reserved attributes to the imported data. This means you'll match attributes from your SAP SuccessFactors data to their corresponding attributes for the apps with which you're sharing data. Any imported attributes that you **don't** match to reserved attributes are used as custom attributes and can't be renamed.
10. On the **Upload attribute mapping** page, select **Download default mapping** to access a .csv file with the list of reserved attributes and the recommended mapping. You can edit this file to customize the mapping. Once you've reviewed the file and made your edits (if any), at the bottom of the screen, select **Browse** to upload it.

    - Or, if you're using the default mapping, you don't need to upload a .csv file. Select **Next** at the bottom of the page.

        [![Screenshot that shows how to map attributes for the SuccessFactors connection.](media/import-org-data-success-factors/successfactors-map-attributes.png)](media/import-org-data-success-factors/successfactors-map-attributes.png#lightbox)
11. On the next page, review your reserved attribute mapping. To make changes, at the bottom of the screen select **Back**, and upload a new .csv mapping file with your edits. Otherwise, if everything looks correct, select **Next**, then on the next screen select **Validate mapping**.
12. If you've imported any custom attributes, review them on the next page. These can't be renamed and you can't change their data type. To make changes to the names, go back to the **Upload attribute mapping** page and upload a new .csv file. If everything looks good, at the bottom of the page, select **Validate mapping**.
13. If you sent any app-specific or custom data to any destination, you'll choose which apps can access those attributes you mapped, then view the global attributes that are used for all Microsoft 365 apps and services. [Learn more about how to map attributes to your chosen apps](../distribute/map-attributes-set-access#4-choose-attribute-access-for-apps).
14. Review all the details, apps, and attribute mapping for the SAP SuccessFactors connection. If everything looks correct, select **Connect**. Once validation is complete, the organizational data will be made available to the apps and services you selected.

    Note

    If you set up periodic exports, your data will be validated for Viva and Microsoft 365 services requirements. Validation takes a few hours; however, it can take up to three days for your complete data upload to be available in the profile store. You can check the validation status on the **Data connections** page in the Microsoft 365 admin center. When the validation is complete, a message lets you know that your data is in use and managed by Viva and Microsoft 365.

## 2. Steps within SAP SuccessFactors for direct connection

*Applies to: SAP SuccessFactors Admin*

1. Create/identify an API user to be used for OData API access. The UserId/Username of this user is required for future steps. This user is assigned permissions to access user data through the SAP SuccessFactors OData APIs.
2. **Create an API Permissions Role**

    1. In the SAP SuccessFactors Admin Center, navigate to **Manage Permission Roles**, and select **Create** to create a new role.
    2. Add a Role Name and Description for the new permission role. The name and description should indicate that the role is for API usage permissions.
    3. In the **Add Permissions** section, on the left under **Administrator Permissions**, search for "Employee Central API." This role requires the **Employee Central Foundation OData API (read-only)** and **Employee Central HRIS OData API (read-only)** permissions.
    4. Some permissions are required under the **Employee Data** section. This restricts which fields are ingested. Ensure the view column is selected for all the fields you want to share, such as User id, email, or manager. The relevant fields are listed under **Standard Element** on [this page](https://help.sap.com/docs/successfactors-employee-central/implementing-employee-central-core/fields-hard-coded-for-syncing). A subset of these can be selected to start for testing, such as User id, email, and manager.

        Note

        The status and lastModified fields are required because they're used for filtering. These fields must always be included for the connector to work.
    5. Once all the permissions are set up, select **Next** and then save the permission role.
3. Create an API Permissions Group for the assigned role. Navigate to **Manage Permission Groups** in the Microsoft 365 admin center and create a new group. Search for the user created in Step 1 and assign that user to the newly created group, for example:

    [![Screenshot that shows how to create an API permissions group.](../media/import-org-data-sap-01.png)](../media/import-org-data-sap-01.png#lightbox)
4. Assign the Permission Role to the new Permission Group. In **Manage Permission Roles**, select **Add Role Assignments** to assign the created role to the group. Name the role assignment whatever you want, then on the **Grant Access To** page, select the group you created in Step 2c, for example:

    [![Screenshot that shows how to assign the permission role.](../media/import-org-data-sap-02.png)](../media/import-org-data-sap-02.png#lightbox)

    Then, advance through the rest of the screens and select **Save**. You now have all the required permissions to create an OAuth token and fetch user data.
5. **Register a new OAuth2 Client Application**

    1. In the admin center, navigate to the **Manage OAuth2 Client Applications** page and select **Register Client Application**. [Learn more](https://help.sap.com/docs/successfactors-platform/using-sap-successfactors-boomi-connectors/registering-your-oauth2-client-application).
    2. The Application Name can be anything but it must be unique, such as "Microsoft 365."
    3. Set the Application URL to any valid URL.
    4. Enable **Bind to users** and enter the User ID from Step 1 into the "User IDs" field. This ensures that only the created user is allowed to generate OAuth tokens.
    5. **X.509 Certificate** should contain the full public key copied in Step 2.
    6. After registering the client application, view it so you can copy the "API Key" for the next step.
    7. Save the following information and share it with the Microsoft 365 global admin to enter in the Microsoft 365 admin center:
        - Company ID is your SAP SuccessFactors company ID
        - DataCenter URL is your SAP SuccessFactors data center URL. [See a list of SAP SuccessFactors API Servers](https://help.sap.com/docs/successfactors-platform/sap-successfactors-api-reference-guide-odata-v2/list-of-sap-successfactors-api-servers).
        - User ID is the user that has the required API permissions. If you enabled **bind to user**, that user's id must be used in the "User ID" field.
        - A "Secret" or "SecretUri" is required depending on how you provide the API key.

## Make changes to the connection or data

1. Go to **Microsoft 365 Organizational Data Service** &gt; **Data Connections**. [Learn how to access Microsoft 365 Organizational Data Service](../get-started#step-3-access-microsoft-365-organizational-data-service).
2. Select the SAP SuccessFactors connector you want to edit, then select **Review connector configuration**.
3. To change which apps can access your data, select **Edit data access selections** on the first page and make your changes, using the same process as described above.
4. Continue the process and advance through the screens, making any changes you need to on the appropriate page, such as your credentials, attribute access, and mapping. Skip any pages that don't require updates.
5. When you're done, review your new connection details on the **Finish setup** page. If everything looks good, select **Connect**.

## One-time imports

You can run an on-demand import outside of your configured schedule. This doesn't change the schedule. To do so:

1. Select **Microsoft 365 Organizational Data Service** &gt; **Data Connections**, then select **SAP SuccessFactors connector** to go to the connector details page.
2. Select **Run one-time import**.
3. Select **Incremental import** or **Full import**.

## Import behavior and data refresh types

When using the SAP SuccessFactors connector, data ingestion works differently depending on how your imports are configured.

### Full and incremental imports

- Your first import always performs a full import for all active users. Inactive users are excluded.
- Subsequent scheduled imports are incremental, meaning only changes since the last import are processed. Both active and inactive users are included.

A full import is triggered:

- When you initially set up the connector
- When you update the attribute mapping file (even if the connector is configured for incremental imports)
- When you perform a full import through a one-time import action

## How SAP SuccessFactors sends data to Microsoft 365

When you connect SAP SuccessFactors to Microsoft 365, SAP SuccessFactors sends a set of predefined source columns if using the default mapping file. These columns are mapped to fields in Microsoft 365. You can change these predefined fields by updating the mapping file.

### Field mapping

The table below shows how SAP SuccessFactors fields correspond to Microsoft 365 fields in the default mapping file. [Learn more about Microsoft 365 fields, including data type and formatting requirements](orgdata-attributes).

| Attribute | SAP SuccessFactors Field |
| --- | --- |
| Microsoft\_PersonEmail | personNav.emailNav.results[?(@.emailTypeNav.externalCode == 'B')].emailAddress |
| Microsoft\_ManagerEmail | jobInfoNav.results[?(@.effectiveLatestChange == true)].managerEmploymentNav.personNav.emailNav.results[?(@.emailTypeNav.externalCode == 'B')].emailAddress |
| Microsoft\_DotLineManagersEmailAndLabel | userNav.matrixManager.results[\*]/(email | 'Dot-Line Manager') |
| Microsoft\_Organization (Department) | jobInfoNav.results[?(@.effectiveLatestChange == true)].departmentNav.name |
| Microsoft\_Layer | No mapping from SAP SuccessFactors |
| Microsoft\_LevelDesignation | jobInfoNav.results[?(@.effectiveLatestChange == true)].positionNav.jobLevel |
| Microsoft\_JobDiscipline | jobInfoNav.results[?(@.effectiveLatestChange == true)].jobClassificationCountryNavUSA.cust\_jobDiscipline Or EmpJob.results[?(@.endDate == null)].jobClassificationCountryNavUSA.cust\_jobDiscipline |
| Microsoft\_CompanyOfficeLocation | jobInfoNav.results[?(@.effectiveLatestChange == true)].locationNav.internalCode |
| Microsoft\_CompanyOfficeCountryOrRegion | jobInfoNav.results[?(@.effectiveLatestChange == true)].locationNav.addressNavDEFLT.country |
| Microsoft\_CompanyPostOfficeBox | No mapping from SAP SuccessFactors |
| Microsoft\_CompanyOfficeStreet | jobInfoNav.results[?(@.effectiveLatestChange == true)].locationNav.addressNavDEFLT.address1 |
| Microsoft\_CompanyOfficeCity | jobInfoNav.results[?(@.effectiveLatestChange == true)].locationNav.addressNavDEFLT.city |
| Microsoft\_CompanyOfficeState | jobInfoNav.results[?(@.effectiveLatestChange == true)].locationNav.addressNavDEFLT.state |
| Microsoft\_CompanyOfficePostalCode | jobInfoNav.results[?(@.effectiveLatestChange == true)].locationNav.addressNavDEFLT.zipCode |
| Microsoft\_Company | jobInfoNav.results[?(@.effectiveLatestChange == true)].companyNav.name |
| Microsoft\_CompanyCode | No mapping from SAP SuccessFactors |
| Microsoft\_FirstName | personNav.personalInfoNav.results[0].firstName |
| Microsoft\_LastName | personNav.personalInfoNav.results[0].lastName |
| Microsoft\_DisplayName | personNav.personalInfoNav.results[0].displayName |
| Microsoft\_JobTitle | jobInfoNav.results[?(@.effectiveLatestChange == true)].jobTitle |
| Microsoft\_SecondaryJobTitle | No mapping from SAP SuccessFactors |
| Microsoft\_UserSkillNames | No mapping from SAP SuccessFactors |
| Microsoft\_EmploymentType | jobInfoNav.results[?(@.effectiveLatestChange == true)].employmentTypeNav.picklistLabels.results[?(@.locale == 'en\_US')].label |
| Microsoft\_ManagerID | jobInfoNav.results[?(@.effectiveLatestChange == true)].managerEmploymentNav.personIdExternal |
| Microsoft\_EmployeeID | personIdExternal |
| Microsoft\_HireDate | startDate |
| Microsoft\_CostCenter | jobInfoNav.results[?(@.effectiveLatestChange == true)].positionNav.costCenter |
| Microsoft\_Division | jobInfoNav.results[?(@.effectiveLatestChange == true)].division |
| Microsoft\_Phone | personNav.phoneNav.results[?(@.phoneType == '10605')].phoneNumber |
| Microsoft\_EmploymentStatus | jobInfoNav.results[0].emplStatusNav.picklistLabels.results[?(@.locale == 'en\_US')].label |
