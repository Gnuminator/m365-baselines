---
source: https://learn.microsoft.com/microsoft-365-apps/org-data-service/import/validation-errors-warnings
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "+Z1OSTbOmlW4G4VbCUAhPjYhJxw="
last_modified: Sat, 05 Dec 2026 18:37:56 GMT
learn_updated_at: 2026-09-09T05:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/org-data-service/import/validation-errors-warnings
sha256: a37dc8fd052441f57b85943e7df0d916bee1263cad743352b76930a458fe6fcc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# How to fix validation errors and warnings when importing data - Microsoft 365 Apps

When you import your data using Microsoft 365 Organizational Data Service, you might encounter error messages or warnings, depending on the type of connection you set up. In some cases, you need to correct the errors before you can proceed. In other cases, there's no action needed. Here's a list of these messages, what they mean, and what steps you can take to resolve them, if needed.

## Ingestion status messages

| Message | Action |
| --- | --- |
| "Data processing" | No action needed. |
| "Validation complete – Review details" | No action needed. |
| "Partial success – Review details" | Some rows of data from your upload weren't imported. Rows of data with no issues have been validated. Your data might not import because the "Microsoft\_PersonEmail" column had blank rows, or because your organizational data didn't match the data type. Select **Review details** to download the import log to review and correct any issues before the next import. Partial success statuses apply only to API-based connectors, Workday connectors, and SAP SuccessFactors connectors. |
| "Validation on hold – Review details" | This is due to a temporary API error, which should resolve on its own within several minutes. There's no action needed. |
| "Validation failed – Review details" | There was an error while validating your data. Multiple types of data or mapping issues can trigger it. Select **Review details** to download the import log to review and correct any issues before the next import. Common issues that can trigger a validation failure: 1. Check for blank rows under the "Microsoft\_PersonEmail" column. Each row must contain a valid, non-empty value. 2. Confirm all required attributes for each selected application are included. If an app requires attributes, they must be present and mapped. Missing attributes might cause the validation to fail immediately. 3. Look for blank or empty data rows. Rows with no values might block the validation. Remove or complete any empty rows in the file. 4. Verify that you're not sending data to apps you're not licensed for. If the file includes data for an application your organization can't access, validation will fail. Remove or correct data meant for apps you don't have licenses for. 5. Check for custom attributes that are included in the file but aren't supported by any selected applications. If your file includes custom attributes but the apps you're sending data to don't support custom attributes, validation will fail. Remove unsupported custom attributes, or only send data to apps that support custom attributes. 6. Ensure no attribute name conflicts with "Microsoft\_ reserved" names. |
| "Suspended – Review details" | There could be a couple reasons for a suspended status message: 1. Something in the import process might have gone wrong. This is not a user error. For manual .csv imports, API-based connectors, or Azure Blob Storage connectors, wait a day and try your import again. For Workday and SAP SuccessFactors connectors, this might be fixed by the next scheduled import. 2. The system might be unavailable. Any import processes running during this time will be suspended. For manual .csv imports, API-based connectors, or Azure Blob Storage connectors, wait a day and try your import again. For Workday and SAP SuccessFactors connectors, this might be fixed by the next scheduled import. |
| "Canceled – Review details" | This can happen because the system automatically terminated the run, perhaps due to timeout or configuration changes. A canceled ingestion does **not** indicate a data or file issue. No action is needed. However, you can: 1. Select **Review details** to see whether a validation report is available. 2. If the ingestion was canceled unintentionally, you can start a new import, depending on the connector type. For manual .csv imports, API-based connectors, or Azure Blob Storage connectors, you can retry the import. For Workday and SAP SuccessFactors connectors, you don't need to trigger anything manually. The connector automatically pulls data on the established refresh schedule. |

## Messages that can appear when setting up a manual .csv import

| Message | Action |
| --- | --- |
| "The CSV file is empty. Please upload a different CSV file." | Populate the provided .csv template, or your own template, with organizational data, and upload it. |
| "This file is incomplete. Please upload a CSV file containing both headers and data and try again." | Open the .csv file and check if it includes both a header row and at least one row of data. Both are required to map and import your data. Update the file to include whatever is missing and upload the file again. |
| "This file contains duplicate header names. Please remove the duplicates and try again." | Open your .csv file and review the header rows. Look for any columns that appear more than once, such as two columns named "Microsoft\_PersonEmail." Rename or remove the duplicate column name, save the file, and upload it again. |
| "This file is too large. Please upload a file that is smaller than 25MB." | This message appears when you're trying to import locally. Check the size of your .csv file. If it's larger than 2 GB, try splitting the data into multiple smaller files. This requires multiple uploads, but allows you to bring in all your desired data. You can also try removing unnecessary attributes. Save the smaller file and upload it again. |
| "This file is too large. Please upload a file that is smaller than 2GB." | This message appears when you're trying to upload from SharePoint. Check the size of your .csv file. If it's larger than 25 MB, try splitting the data into multiple smaller files. This requires multiple uploads, but allows you to bring in all your desired data. You can also try removing unnecessary attributes. Save the smaller file and upload it again. |
| "This file contains headers that begin with "Microsoft" but are not recognized as reserved attributes. Only reserved attributes can use "Microsoft" as a prefix. Please rename or remove these attributes and upload the file again." | There's a defined set of reserved attributes that can use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your file includes column headers that use this prefix but aren't part of this reserved list. Open your .csv file and locate any headers beginning with "Microsoft\_." If these are custom attributes, rename them to remove the Microsoft prefix. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. |
| "Only CSV files can be imported." | Verify both the file type and the SharePoint URL you're using: 1. Confirm the file is actually a .csv file. Open the file to ensure it's saved as a .csv file and not another format like .xlsx, .txt, or .zip. 2. Confirm the correct file path is being used. Even when the correct .csv file exists in SharePoint, using the wrong URL (like a sharing link instead of a file path) will cause errors. Follow the steps outlined [here](import-orgdata#sharepoint-instructions) to generate the correct path. After verifying the file type and URL, retry the upload using the correct .csv file and file path. |
| "Missing some required attributes. You haven't mapped some of the attributes required for the applications you want to send data to. The upload to these apps may fail if the required mapping isn't complete." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all be mapped. 2. Map the required attribute with a column from your .csv file that contains the appropriate data. If your .csv file doesn't contain the appropriate attribute, update your file to include the data needed for the required attribute. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "One or more of your data access selections are missing required mapped attributes, which may cause imports to those apps to fail. Map the missing attributes or remove access to the relevant apps to prevent this error." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Go to the **Map attributes** page. 2. Check the list of required attributes for the applications you're sending data to. These attributes must all be mapped. 3. Map the required attribute with a column from your .csv file that contains the appropriate data. If your .csv file doesn't contain the appropriate attribute, update your file to include the data needed for the required attribute. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "Some imported attributes need attention. This can happen when unmapped attributes would become custom attributes that your apps don't support, or when the file includes attribute names that conflict with reserved names. Download the error log to review the specific issues, then map or remove the affected attributes and upload a new file. Learn more about fixing validation errors." | Download the error log to see which attributes need to be corrected. Choose apps to share data that accept custom attributes, then map the attributes to a reserved attribute. Or, remove them from your file. There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your .csv file might include column headers that use names that are part of the set of reserved attributes. For example, you shouldn't have a column header named "PersonEmail" since Microsoft\_PersonEmail is a reserved attribute. Open your .csv file and locate any headers using names that are used for reserved attributes. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. Or, map these attributes to reserved attribute names. Review the full list of reserved attributes. |

## Messages that can appear when setting up an Azure Blob Storage connector

| Message | Action |
| --- | --- |
| "Invalid credentials. Contact your Azure admin to update." | The Azure blob authentication URL you entered is incorrect. To resolve this: Contact your Azure admin to review the credentials associated with the storage account. They should confirm that: 1. The service principal is still active 2. The correct client ID and tenant ID are used The correct role assignment is used (Storage Blob Data Reader) Once the Azure admin provides the updated credentials, return to the connector setup page and enter the new authentication details. |
| "The CSV file is empty. Please upload a different CSV file." | Upload a valid header-only .csv file that includes the attributes you plan to map and import. 1. Create your .csv file and ensure the first row contains all the attributes you intend to import. 2. No data rows are required. Once complete, save the file in a .csv format and upload the file again. |
| "This file contains duplicate header names. Please remove the duplicates and try again." | Open your .csv file and review the headers. Look for any columns that appear more than once, such as two columns named "Microsoft\_PersonEmail." Rename or remove the duplicate column name, save the file, and upload it again. |
| "This file is too large. Please upload a file that is smaller than 512 KB." | Check the size of your .csv file. If it's larger than 512 KB, try splitting the headers into multiple smaller files. This requires more uploads, but allows you to bring in all your desired attributes. You can also try removing unnecessary attributes. Save the reduced file and upload it again. |
| "This file contains headers that begin with "Microsoft" but are not recognized as reserved attributes. Only reserved attributes can use "Microsoft" as a prefix. Please rename or remove these attributes and upload the file again." | There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your file includes column headers that use this prefix but aren't part of this reserved list. Open your .csv file and locate any headers beginning with "Microsoft\_." If these are custom attributes, rename them to remove the Microsoft prefix. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. |
| "Only CSV files can be imported." | Confirm the file is actually a .csv file. Open the file to ensure it's saved as a .csv file and not another format such as .xlsx, .txt, or .zip. After verifying the file type, retry the upload using the correct file. |
| "This CSV file should only contain headers. Please remove any data rows and upload the file again." | Upload a .csv file that contains only attribute names and no organizational data. To resolve this: 1. Open your .csv file. 2. Delete all data rows, leaving only the header row. 3. Ensure there are no blank rows, extra lines, or hidden content beneath the header. Once complete, save the file as a .csv file and upload it again. |
| "Missing some required attributes. You haven't mapped some of the attributes required for the applications you want to send data to. The upload to these apps may fail if the required mapping isn't complete.” | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all be mapped. 2. Map the required attribute with a column from your .csv file that contains the appropriate data. If your file doesn't contain the appropriate attribute, update your file to include the data needed for the required attribute. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "One or more of your data access selections are missing required mapped attributes, which may cause imports to those apps to fail. Map the missing attributes or remove access to the relevant apps to prevent this error." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Go to the **Map attributes** page. 2. Check the list of required attributes for the applications you're sending data to. These attributes must all be mapped. 3. Map the required attribute with a column from your .csv file that contains the appropriate data. If your file doesn't contain the appropriate attribute, update your file to include the data needed for the required attribute. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "Something went wrong with the provided link. Please make sure the URL is correct and that you have the necessary permissions and access. If this problem persists, contact Microsoft support." | The Azure blob authentication URL needs to be correct for the connector to be set up. To resolve this: 1. Verify that the URL is correct. Make sure you're using the correct link, not a shared link. Confirm the link includes the correct container and path. 2. Check for typos or partial links. Ensure the entire URL was copied. 3. Check with your Azure admin to ensure the service principal has the required permissions. If access was removed, the Azure admin needs to restore it. Once you've confirmed and have an updated URL, go back to the Azure Blob Storage connection page and re-enter the credentials. If the problem persists, contact Microsoft support for additional help. |
| "Some imported attributes need attention. This can happen when unmapped attributes would become custom attributes that your apps don't support, or when the file includes attribute names that conflict with reserved names. Download the error log to review the specific issues, then map or remove the affected attributes and upload a new file. Learn more about fixing validation errors." | Download the error log to see which attributes need to be corrected. Choose apps to share data that accept custom attributes, then map the attributes to a reserved attribute. Or, remove them from your file. There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your .csv header file might include column headers that use names that are part of the set of reserved attributes. For example, you shouldn't have a column header named "PersonEmail" since Microsoft\_PersonEmail is a reserved attribute. Open your .csv header file and locate any headers using names that are used for reserved attributes. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. Or, map these attributes to reserved attribute names. Review the full list of reserved attributes. |

## Messages that can appear when setting up an API-based connector

| Message | Action |
| --- | --- |
| "This App ID is not valid. Please check the entry and try again." | The App ID is invalid and can't authenticate or establish a connection to the API endpoint until you provide a valid App ID.To resolve, ask your Global admin to:1. Verify the App ID is copied exactly as shown. 2. Confirm the App ID belongs to the correct tenant. 3. Ensure the app registration still exists. 4. If the app was deleted or renamed, create a new registration. Once complete, update the connector setup with the correct App ID. |
| "The CSV file is empty. Please upload a different CSV file." | Upload a valid header-only .csv file that includes the attributes you plan to map and import. 1. Create your .csv file and ensure the first row contains all the attributes you intend to import. 2. No data rows are required. Once complete, save the file in .csv format and upload the file again. |
| "This file contains duplicate header names. Please remove the duplicates and try again." | Open your .csv file and review the headers. Look for any columns that appear more than once, such as two columns named "Microsoft\_PersonEmail." Rename or remove the duplicate column name, save the file, and upload it again. |
| "This file is too large. Please upload a file that is smaller than 512 KB." | Check the size of your .csv file. If it's larger than 512 KB, try splitting the headers into multiple smaller files. This requires more uploads, but allows you to bring in all your desired attributes. You can also try removing unnecessary attributes. Save the reduced file and upload it again. |
| "This file contains headers that begin with "Microsoft" but are not recognized as reserved attributes. Only reserved attributes can use "Microsoft" as a prefix. Please rename or remove these attributes and upload the file again." | There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your file includes column headers that use this prefix but aren't part of this reserved list. Open your .csv file and locate any headers beginning with "Microsoft\_." If these are custom attributes, rename them to remove the Microsoft prefix. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. |
| "Only CSV files can be imported." | Confirm the file is actually a .csv file. Open the file to ensure it's saved as a .csv file and not another format like .xlsx, .txt, or .zip. After verifying the file type, retry the upload using the correct file. |
| "This CSV file should only contain headers. Please remove any data rows and upload the file again." | Upload a .csv file that contains only attribute names and no organizational data. To resolve this: 1. Open your .csv file. 2. Delete all data rows, leaving only the header row. 3. Ensure there are no blank rows, extra lines, or hidden content beneath the header. Once complete, save the file as a .csv file and upload it again. |
| "Missing some required attributes. You haven't mapped some of the attributes required for the applications you want to send data to. The upload to these apps may fail if the required mapping isn't complete." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all be mapped. 2. Map the required attribute with a column from your .csv file that contains the appropriate data. If your file doesn't contain the appropriate attribute, update your file to include the data needed for the required attribute. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "One or more of your data access selections are missing required mapped attributes, which may cause imports to those apps to fail. Map the missing attributes or remove access to the relevant apps to prevent this error." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Go to the **Map attributes** page. 2. Check the list of required attributes for the applications you're sending data to. These attributes must all be mapped. 3. Map the required attribute with a column from your .csv file that contains the appropriate data. If your file doesn't contain the appropriate attribute, update your file to include the data needed for the required attribute. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "Some imported attributes need attention. This can happen when unmapped attributes would become custom attributes that your apps don't support, or when the file includes attribute names that conflict with reserved names. Download the error log to review the specific issues, then map or remove the affected attributes and upload a new file. Learn more about fixing validation errors." | Download the error log to see which attributes need to be corrected. Choose apps to share data that accept custom attributes, then map the attributes to a reserved attribute. Or, remove them from your file. There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your .csv header file might include column headers that use names that are part of the set of reserved attributes. For example, you shouldn't have a column header named "PersonEmail" since Microsoft\_PersonEmail is a reserved attribute. Open your .csv header file and locate any headers using names that are used for reserved attributes. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. Or, map these attributes to reserved attribute names. Review the full list of reserved attributes. |

## Messages that can appear when setting up an SAP SuccessFactors connector

| Message | Action |
| --- | --- |
| "Something went wrong. Share the code LGN0005 with your SAP SuccessFactors admin or use the code to get details in the [SAP SuccessFactors API Reference Guide](https://go.microsoft.com/fwlink/?linkid=2314925)." | There were one or more errors trying to validate your SAP SuccessFactors credentials. Share the code on the error with your SAP SuccessFactors admin or share the details in the SAP SuccessFactors API Reference Guide for help. |
| "Errors were found when validating mappings. To continue, you need to upload a new file. Download the error log to see the issues, then correct your JSON file and upload a new one. Or use the default mapping by downloading that file and uploading the JSON file." | There was an error validating your attribute mapping. One or more of your JPaths are incorrect. 1. Download the error log to see which attributes require correction. 2. Update your JSON mapping file. Fix any invalid JPaths, and correct any formatting issues. 3. Re-upload the corrected JSON file to continue. To use the provided default mapping, download the file and upload that instead. The default mapping file does **not** include custom attributes. |
| "This file contains invalid headers. Only reserved attributes can use the Microsoft prefix as part of their name. Rename or remove these attributes, and then upload your file again." | There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your file includes column headers that use this prefix but aren't part of this reserved list. Open your JSON file and locate any headers beginning with "Microsoft\_." If these are custom attributes, rename them to remove the Microsoft prefix. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. |
| "The file is missing the required Microsoft\_PersonEmail mapping. Make sure your file contains this information and try again." | "Microsoft\_PersonEmail" is a system required attribute and is required to process organizational data. Seeing this message can mean: 1. This attribute is missing from the file entirely. 2. The attribute is in the file, but it's misspelled or listed under a different name. Update the file to include "Microsoft\_PersonEmail," spelled exactly as required, and upload the file again. |
| "One or more custom attribute names are missing. Please upload a new file that includes a name for each custom attribute." | Attribute names are required for custom attributes. One or more are missing from your file. 1. Open your file and confirm that a name has been assigned to any custom attributes. 2. Ensure the name doesn't conflict with any reserved Microsoft\_ attributes. Save the JSON and upload the file again. |
| "Access to one or more properties is restricted. To continue, contact an administrator to request the necessary permissions and re-upload the file, or remove the restricted properties and upload a new JSON file." | Your JSON file contains one or more attributes with restrictions. Attributes with permissions can't be validated or ingested. To resolve: 1. Contact your SAP SuccessFactors Administrator to request the necessary permissions. 2. Or, remove the attributes with restrictions from your JSON file. Once permissions have been granted, or the file has been updated, upload the file again. |
| "Missing some required attributes. You haven't mapped some of the attributes required for the applications you want to send data to. The upload to these apps may fail if the required mapping isn't complete. If you want to add those mappings, upload a new JSON file." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all have a JPath in your JSON file. 2. Update your JSON mapping file to include any missing JPaths. Save the JSON file and upload the file again. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "One or more of your data access selections are missing required mapped attributes, which may cause imports to those apps to fail. Map the missing attributes or remove access to the relevant apps to prevent this error." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all have a JPath in your JSON file. Update your JSON mapping file to include any missing JPaths. Save the JSON file and upload the file again. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "Some imported attributes need attention. This can happen when unmapped attributes would become custom attributes that your apps don't support, or when the file includes attribute names that conflict with reserved names. Download the error log to review the specific issues, then map or remove the affected attributes and upload a new file. Learn more about fixing validation errors." | Download the error log to see which attributes need to be corrected. Choose apps to share data that accept custom attributes, then map the attributes to a reserved attribute. Or, remove them from your file. There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your mapping file might include JPaths that use names that are part of the set of reserved attributes. For example, you shouldn't include "PersonEmail" since Microsoft\_PersonEmail is a reserved attribute. Open your mapping file and locate any attribute names that are used for reserved attributes. If the name was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. Review the full list of reserved attributes. |

## Messages that can appear when setting up a Workday connector

| Message | Action |
| --- | --- |
| "Something went wrong with your Workday web services URL and/or Token URL. Show this message to your Workday admin: No such host is known. (wd2-impl-services7.workday.com:443)" | A connection can't be made using the Web services URL and/or Token URL you provided. This typically indicates that the URL is incorrect, unreachable, mis-typed, or referencing a Workday tenant or domain that doesn't exist or can't resolve. Contact your Workday admin to:1. Verify that the URLs are correct. Ensure there are no typos, extra spaces, missing segments, or truncated URLs. Re-copy the URLs from your Workday admin console if needed. 2. Confirm your Workday tenant is active and reachable. 3. Validate permissions and access. After verifying or updating the URLs, return to the connector setup and re-type the values. |
| "Errors were found when validating mappings. To continue, you need to upload a new file. Download the error log to see the issues, then correct your JSON file and upload a new one. Or use the default mapping by downloading that file and uploading the JSON file." | There was an error validating your attribute mapping. One or more of your XPaths are incorrect. 1. Download the error log to see which attributes require correction. 2. Update your JSON mapping file. Fix any invalid XPaths, and correct any formatting issues. 3. Re-upload the corrected JSON file to continue. To use the provided default mapping, download the file and upload that file instead. The default mapping file does **not** include custom attributes. |
| "This file contains invalid headers. Only reserved attributes can use the Microsoft prefix as part of their name. Rename or remove these attributes, and then upload your file again." | There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your file includes column headers that use this prefix but aren't part of this reserved list. Open your JSON file and locate any headers beginning with "Microsoft\_." If these are custom attributes, rename them to remove the Microsoft prefix. If the column was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. |
| "The file is missing the required Microsoft\_PersonEmail mapping. Make sure your file contains this information and try again." | "Microsoft\_PersonEmail" is a system required attribute and is required to process organizational data. Seeing this message can mean: 1. This attribute is missing from the file entirely. 2. The attribute is in the file but it's misspelled or listed under a different name. Update the file to include "Microsoft\_PersonEmail," spelled exactly as required, and upload the file again. |
| "One or more custom attribute names are missing. Please upload a new file that includes a name for each custom attribute." | Attribute names are required for custom attributes. One or more are missing from your file. 1. Open your file and confirm that a name has been assigned to any custom attributes. 2. Ensure the name doesn't conflict with any reserved "Microsoft\_" attributes. Save the JSON and upload the file again. |
| "Access to one or more properties is restricted. To continue, contact an administrator to request the necessary permissions and re-upload the file, or remove the restricted properties and upload a new JSON file." | Your JSON file contains one or more attributes with restrictions. Attributes with permissions can't be validated or ingested. To resolve: 1. Contact your Workday Administrator to request the necessary permissions. 2. Or, remove the attributes with restrictions from your JSON file. Once you grant permissions or update the file, upload the file again. |
| "Missing some required attributes You haven't mapped some of the attributes required for the applications you want to send data to. The upload to these apps may fail if the required mapping isn't complete. If you want to add those mappings, upload a new JSON file." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all have an XPath in your JSON file. 2. Update your JSON mapping file to include any missing JPaths. Save the JSON file and upload the file again. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "One or more of your data access selections are missing required mapped attributes, which may cause imports to those apps to fail. Map the missing attributes or remove access to the relevant apps to prevent this error." | Each app and service has its own set of required attributes. To ensure your mappings are complete: 1. Check the list of required attributes for the applications you're sending data to. These attributes must all have an XPath in your JSON file. 2. Update your JSON mapping file to include any missing JPaths. Save the JSON file and upload the file again. If you'd rather not add the missing attribute mapping, remove that application from your destination list. If you don't, the upload might fail. |
| "This JSON file isn't valid because it's missing one or more brackets. Please correct the formatting and try again." | The JSON mapping file you uploaded contains a formatting error. One or more opening or closing brackets are missing. To correct this error, open the JSON file and look for errors such as:1. This missing closing brace: "}"2. This missing closing bracket: "]"3. Extra commas after the last item in an object or array 4. Unmatched nested objects or arrays Correct the bracket structure, save the file, and re-upload it. |
| "The file is missing one or both required system attributes. Make sure your file contains this information which can be found in the default mapping and try again." | "The JSON mapping file you uploaded is missing one or both required system attributes. Open the JSON mapping file and confirm it contains the "Microsoft\_PersonEmail" and "ExternalSource" attributes. Seeing this message can mean: 1. The attributes are missing from the file entirely. 2. The attributes are in the file but are misspelled or listed under a different name. Update the file to include these required attributes and upload the file again. |
| "Some imported attributes need attention. This can happen when unmapped attributes would become custom attributes that your apps don't support, or when the file includes attribute names that conflict with reserved names. Download the error log to review the specific issues, then map or remove the affected attributes and upload a new file. Learn more about fixing validation errors." | Download the error log to see which attributes need to be corrected. Choose apps to share data that accept custom attributes, then map the attributes to a reserved attribute. Or, remove them from your file. There's a defined set of reserved attributes that use the "Microsoft\_" prefix. Review the full list [here](orgdata-attributes).Your mapping file might include XPaths that use names that are part of the set of reserved attributes. For example, you shouldn't include "PersonEmail" since Microsoft\_PersonEmail is a reserved attribute. Open your mapping file and locate any attribute names that are used for reserved attributes. If the name was intended to reference a reserved attribute, update it to match the exact name from the official list. Save the updated file and upload it again. Review the full list of reserved attributes. |

## Rules for custom attribute names by app

The attribute names listed below will cause errors if you upload them as custom attributes.

### Viva Insights

- PersonId
- IsActive
- Domain
- ObjectId
- EmployeeJobTitle
- FunctionType
- LevelDesignation
- InferredTeamSize
- PopulationType
- Layer
- OrgCompany
- OrgCompanyCode
- Organization
- Location
- CompanyPostOfficeBox
- CompanyOfficeStreet
- CompanyOfficeCity
- CompanyOfficeState
- CountryOrRegion
- CompanyOfficePostalCode
- ManagerId
- Person\_IsManager
- PrimaryCollaborator\_PersonId
- SecondaryCollaborator\_PersonId
- System\_ExternalSourcePersonIdentifier
- PeopleHistoricalId
- PersonWorkMode
- EmploymentType
- HireDate
- EffectiveDate
- MetricDate
- HourlyRate
- SupervisorIndicator
- WeeklyBadgeOnsiteDays
- WeekendDays
- WorkDayStart
- WorkDayEnd
- CostCenter
- Division
- CurrentEmploymentStatus

### Microsoft 365 Profile

- (empty string)
- First Name
- Last Name
- Display Name
- Job Title
- Role
- Level
- Layer
- Company Name
- Company Code
- Department Name
- Office Location
- PO Box
- Street
- City
- State
- Country or region
- Postal Code
- Manager
- Employment type
- Job Title (2)
- Hire Date
- Employee Number
- Cost Center
- Division
- Phone

### Workforce Insights

- PersonId
- EmployeeJobTitle
- FunctionType
- LevelDesignation
- Layer
- CompanyOfficeCity
- CompanyOfficeState
- CountryOrRegion
- ManagerId
- EmploymentType
- HireDate
- HourlyRate
- SupervisorIndicator
- WeeklyBadgeOnsiteDays
- CurrentEmploymentStatus

### Viva Glint

- Email Address
- First Name
- Last Name
- Display Name
- Job Title
- Job Discipline
- Level Designation
- Layer
- Company
- Company Code
- Organization
- Company Office Location
- Company Post Office Box
- Company Office Street
- Company Office City
- Company Office State
- Company Office CountryOrRegion
- Company Office Postal Code
- Manager Email
- Employment Type
- Supervisor Indicator
- Status
- Manager ID
- Employee ID
- End Date

### People Skills

- Microsoft\_PersonEmail
- Microsoft\_UserSkillNames
