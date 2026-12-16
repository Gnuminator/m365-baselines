---
source: https://learn.microsoft.com/purview/sit-use-exact-data-manage-schema
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Rlr+oaKUok7mjY4eCtsD+QBLM0k="
last_modified: Wed, 09 Dec 2026 06:50:36 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/sit-use-exact-data-manage-schema
sha256: d5c7f1a714c7b52d10a06c5f4b8a7f5da9f38bf0662a15881d9f8eb1bfc7de97
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage your exact data match schema

## Editing the schema for EDM-based classification manually

If you want to make changes to your EDM schema, for example the **edm.xml** file, such as changing which fields are used for EDM-based classification, follow these steps:

Tip

You can change your EDM schema and sensitive information table source file to take advantage of **configurable match**. When configured, EDM will ignore case differences and some delimiters when it evaluates an item. This makes defining your xml schema and your sensitive data files easier. To learn more see, [Using the caseInsensitive and ignoredDelimiters fields](sit-get-started-exact-data-match-create-schema#using-the-caseinsensitive-and-ignoreddelimiters-fields).

1. Edit your **edm.xml** file (this file is discussed in the [Create the schema for exact data match based sensitive information types](sit-get-started-exact-data-match-create-schema#create-the-schema-for-exact-data-match-based-sensitive-information-types).
2. [Connect to Security & Compliance PowerShell](/en-us/powershell/exchange/connect-to-scc-powershell).
3. To update your database schema, run the following command:

    ```powershell
    Set-DlpEdmSchema -FileData ([System.IO.File]::ReadAllBytes('.\\edm.xml')) -Confirm:$true
    ```

    You're prompted to confirm as follows:

>
> Confirm
>
> Are you sure you want to perform this action?
>
> EDM Schema for the data store 'patientrecords' will be updated.
>
> [Y] Yes [A] Yes to All [N] No [L] No to All [?] Help (default is "Y"):

    Tip

    If you want your changes to occur without confirmation, don't use `-Confirm:$true` in Step 3.

    Note

    It can take between 10-60 minutes to update the EDMSchema with additions. The update must complete before you execute steps that use the additions.

## Removing the schema for EDM-based classification manually

If you want to remove the schema you're using for EDM-based classification, follow these steps:

1. [Connect to Security & Compliance PowerShell](/en-us/powershell/exchange/connect-to-scc-powershell).
2. Run the following command, substituting the data store name of "patient records" with the one you want to remove (using the patientrecords store as an example):

    ```powershell
    Remove-DlpEdmSchema -Identity 'patientrecords'
    ```

    You're prompted to confirm the following message:

>
> Confirm
>
> Are you sure you want to perform this action?
>
> EDM Schema for the data store 'patientrecords' will be removed.
>
> [Y] Yes [A] Yes to All [N] No [L] No to All [?] Help (default is "Y"):

    Tip

    If you want the schema removal to occur without confirmation, omit the `-Confirm:$true` parameter from the `Remove-DlpEdmSchema` command.

### Edit or delete the EDM schema with the wizard

To edit or delete an EDM schema by using the wizard, follow these steps:

1. Open **Compliance center** &gt; **Data classification** &gt; **Classifiers**.
2. Choose **EDM classifiers**.
3. Double-click on the EDM SIT you want to edit.
4. Choose **Edit EDM sensitive info type** or **Delete EDM sensitive info type** from the flyout.
5. Follow the steps in the wizard to complete your edits or to delete the classifier.

Important

If you want to remove a schema, and it is already associated with an EDM sensitive info type, you must first delete the EDM sensitive info type, then you can delete the schema.
