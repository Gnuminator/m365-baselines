---
source: https://learn.microsoft.com/defender-endpoint/manage-automation-file-uploads
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "ZuUSM+wFb7XWnn1NeCLoP5I+75c="
last_modified: Sat, 05 Dec 2026 09:22:11 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-endpoint/manage-automation-file-uploads
sha256: de29a3252ca07eb17a9fb8b18a6d93b642c8ed78c8bfed2ba1c558391377414d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage automation file uploads - Microsoft Defender for Endpoint

Enable the content analysis capability so that certain files and email attachments can automatically be uploaded to the cloud for additional inspection in Automated investigation.

Microsoft uses cloud-based file inspection mechanisms to inspect and analyze files.

Identify the files and email attachments by specifying the file extension names and email attachment extension names.

For example, if you add *exe* and *bat* as file or attachment extension names, then all files or attachments with those extensions will automatically be sent to the cloud for additional inspection during Automated investigation.

Note

Microsoft securely stores the files submitted for a six-month period. Files are promptly deleted after six months.

## Add file extension names and attachment extension names

Use the following steps to add file extension names and attachment extension names for automated investigation.

Important

Microsoft recommends that you use roles with the fewest permissions. This helps improve security for your organization. Global Administrator is a highly privileged role that should be limited to emergency scenarios when you can't use an existing role.

1. Sign in to the [Microsoft Defender portal](https://go.microsoft.com/fwlink/p/?linkid=2077139) using an account with the Security administrator or Global administrator role assigned.
2. In the navigation pane, select **Settings** &gt; **Endpoints** &gt; **Rules** &gt; **Automation uploads**.
3. Toggle **Content analysis** between **On** and **Off**.
4. Configure the following extension names and separate extension names with a comma:

    - **File extension names** - Suspicious files except email attachments will be submitted for additional inspection

Note

By default, several extension names are automatically filled. One of them is ***double quotes (")***, which includes files that don't have any file extensions at all.
