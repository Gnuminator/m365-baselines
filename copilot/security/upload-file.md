---
source: https://learn.microsoft.com/copilot/security/upload-file
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "B2oWbFEJmshrO5QP/P1fHzoy848="
last_modified: Fri, 04 Dec 2026 08:24:39 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/upload-file
sha256: cd61e0cdffcd0ab2eb3f2b87304eeeed4a2963b3608eb670dd7d36d2a9bbd5e1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upload a file

Important

Some information in this article relates to a prereleased product which might be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

You can upload a file in Microsoft Security Copilot to allow Copilot to refer to the contents of the file for responses when you prompt Copilot and mention your "uploaded files."

Examples of files you can upload are your organization’s policy and compliance documents, investigation and response procedures, and templates. Integrating this wealth of knowledge into Copilot allows Copilot to reason over the knowledge base or documents and generate responses that are more relevant, specific, and customized to your operational needs.

Note

The file upload feature in Copilot doesn't support use cases such as evaluation or detonation of malicious files today.

## Upload a file to Security Copilot

1. Check that the file you're about to upload is a common text file type like DOCX, MD, PDF, and TXT formats, and that each file doesn't exceed 3 MB. You can upload files up to 20 MB in total.
2. In the Copilot home page, select the sources icon ![Screenshot of sources icon.](media/sources-icon.png) in the prompt bar to open the **Manage sources** page.
3. Select **Files** to open the file upload section.

    [![Screenshot of the file upload dialog box.](media/copilot-security-upload-files.png)](media/copilot-security-upload-files.png#lightbox)
4. Select **Upload file** to look for your file.
5. Wait for the file to appear in **Uploads**. If an error message appears, correct the problem and try again.
6. To include the file as a source in your current session, toggle the button beside the file until the toggle is on the right (lit up). If you aren't going to use the file yet, or exclude the file as a source in your current session, keep the toggle button untoggled. (Toggle is on the left, in grey.)
7. To prompt using the uploaded file, read [Prompting for an uploaded file](connect-org-kb#prompting-for-an-uploaded-file).

## Storage and availability

Uploaded files are always stored in the home Geo of the tenant. Uploaded files are stored in the Security Copilot service, not inside your Microsoft tenant boundary.

Uploaded files are only available to the user account that uploaded them, and not available to other users within or outside the tenant.

To learn more about how Security Copilot handles Customer Data, read [Privacy and data security in Security Copilot](privacy-data-security#customer-data-storage-location).

## Delete an uploaded file

To delete the file, select the trash icon next to the file name in **Manage sources &gt; Files &gt; Uploads**.

## Restrict file upload (for owners)

Owners can choose who are allowed to upload files in owner settings. The options are:

- No one can upload files
- Contributors and Owners can upload files

By default, file upload is available for all users (Contributors and Owners).

[![Screenshot of files upload dialog box.](media/copilot-security-upload-file-owner.png)](media/copilot-security-upload-file-owner.png#lightbox)
