---
source: https://learn.microsoft.com/microsoft-365/identity/add-several-users-at-the-same-time
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "GyTsUsSjvVQpPCFqDGxyyTlrH1I="
last_modified: Tue, 15 Dec 2026 18:54:39 GMT
learn_updated_at: 2026-12-15T17:18:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365/identity/add-several-users-at-the-same-time?view=o365-worldwide
sha256: 8771a23f1ee21f42379439dc1edb7cb25f37db46019ffcc76e0aa25e4d2400d7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add several users at the same time to Microsoft 365 - Admin Help

Each person on your team needs a user account before they can sign in and access Microsoft 365 services, such as email and the Microsoft 365 apps. If you have many users, you can add their accounts all at once from an Excel spreadsheet or other file saved in CSV format. [Not sure what CSV format is](add-several-users-at-the-same-time#not-sure-what-csv-format-is)?

## Add multiple users in the Microsoft 365 admin center

1. Sign in to Microsoft 365 with your work or school account.
2. In the admin center, choose **Users** &gt; [**Active users**](https://go.microsoft.com/fwlink/p/?linkid=834822).
3. Select **Add multiple users**.
4. On the **Import multiple users** panel, you can optionally download a sample CSV file with or without sample data filled in.

    Your spreadsheet needs to include the **exact same column headings** as the sample one (User Name, First Name, and so on). If you use the template, open it in a text editing tool, like Notepad, and consider leaving all the data in row 1 alone, and only entering data in rows 2 and below.

    Your spreadsheet also needs to include values for the user name (like bob@contoso.com) and a display name (like Bob Kelly) for each user.

    ```console
    User Name,First Name,Last Name,Display Name,Job Title,Department,Office Number,Office Phone,Mobile Phone,Fax,Alternate email address,Address,City,State or Province,ZIP or Postal Code,Country or Region
    chris@contoso.com,Chris,Green,Chris Green,IT Manager,Information Technology,123451,123-555-1211,123-555-6641,123-555-6700,chris@contoso.com,1 Microsoft way,Redmond,Wa,98052,United States
    ben@contoso.com,Ben,Andrews,Ben Andrews,IT Manager,Information Technology,123452,123-555-1212,123-555-6642,123-555-6700,chris@contoso.com,1 Microsoft way,Redmond,Wa,98052,United States
    david@contoso.com,David,Longmuir,David Longmuir,IT Manager,Information Technology,123453,123-555-1213,123-555-6643,123-555-6700,chris@contoso.com,1 Microsoft way,Redmond,Wa,98052,United States
    cynthia@contoso.com,Cynthia,Carey,Cynthia Carey,IT Manager,Information Technology,123454,123-555-1214,123-555-6644,123-555-6700,chris@contoso.com,1 Microsoft way,Redmond,Wa,98052,United States
    melissa@contoso.com,Melissa,MacBeth,Melissa MacBeth,IT Manager,Information Technology,123455,123-555-1215,123-555-6645,123-555-6700,chris@contoso.com,1 Microsoft way,Redmond,Wa,98052,United States
    ```
5. Enter a file path into the box, or choose **Browse** to browse to the CSV file location, then choose **Verify**.

    If there are problems with the file, the problem is displayed in the panel. You can also download a log file.
6. On the **Set user options** dialog you can set the sign-in status and choose the product license that will be assigned to all users.
7. On the **View your result** dialog you can choose to send the results to either yourself or other users (passwords will be in plain text) and you can see how many users were created, and if you need to purchase more licenses to assign to some of the new users.
