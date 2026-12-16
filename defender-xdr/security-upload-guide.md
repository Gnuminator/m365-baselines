---
source: https://learn.microsoft.com/defender-xdr/security-upload-guide
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "hwS0Sq0HcY88jZkJfm9hBl/Jui0="
last_modified: Sat, 05 Dec 2026 09:24:06 GMT
learn_updated_at: 2026-12-05T08:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-xdr/security-upload-guide
sha256: f3c0da9cbecd362ebdc073507f5437df08904b889eeda5315bb03cd3247e546e
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Customize Copilot for your organization - Microsoft Defender XDR

[Microsoft Security Copilot](/en-us/security-copilot/microsoft-security-copilot) in the Microsoft Defender portal provides guided responses to support the response team in resolving incidents. Copilot in Defender uses AI and machine learning to contextualize an incident and learn from previous investigations to generate appropriate response actions.

This guide outlines how to upload your organization's specific guidelines to Microsoft Security Copilot to improve the guided response recommendations.

## Prerequisites

- You must be at least a security administrator to upload, approve, or delete files. Security operators can review the guidebooks but not manage them.
- Your organization-specific guidelines should be in a supported format (PDF, DOCX, TXT) and shouldn't exceed the maximum file size limit of 3 MB.

## Steps to customize Copilot's guided response using your organization's guidebook

Upload your guidebook from Copilot settings. You can get there in one of two ways:

- From the Microsoft Defender portal, select **System** &gt; **Settings** &gt; **Copilot in Defender** &gt; **Custom guidebooks**.

    ![Screenshot of adding custom guidebooks from settings.](media/security-upload-guide/add-from-settings.png)
- From the Copilot tasks pane inside an incident, go to **Create tasks from your own guidebook** and select **Open Copilot settings**.

    ![Screenshot of opening Copilot settings from the tasks pane.](media/security-upload-guide/add-from-incident.png)

Then follow these steps:

1. Select **Add new guidebook**.
2. Select **Upload file**.
3. Browse to the file location, choose the file, and then select **Generate**.
4. After the file is uploaded, go to the **Pending review** tab.

    ![Screenshot of the pending review tab for uploaded guidebooks.](media/security-upload-guide/pending-review.png)
5. The pending review tab shows the new recommendations based on the uploaded guidebook. Review the file to ensure it meets your organization's standards. Select the guidebook name and review the suggested generated tasks.
6. If the guidebook meets your standards, select **Approve and activate** to make it available for use in guided responses. If it doesn't meet your standards, select **Delete** to remove it.

    ![Screenshot of the approve and activate button for uploaded guidebooks.](media/security-upload-guide/approve-guidebook.png)
7. Make sure the guidebook appears as active in the **Guidebooks** tab. To deactivate it later, select the guidebook and choose **Deactivate**.

    ![Screenshot of the active guidebooks tab.](media/security-upload-guide/active-guidebooks.png)

Copilot will prioritize your organization's custom guidebooks over the default ones provided by Microsoft. If multiple guidebooks are relevant, Copilot will use the one that best matches the incident context.

![Screenshot of suggested responses based on the custom guidebooks.](media/security-upload-guide/custom-responses.png)

You have the opportunity to provide feedback on the effectiveness of the guided responses generated from your organization's guidebooks. This feedback helps improve future recommendations.

![Screenshot of the feedback window for guided responses.](media/security-upload-guide/feedback.png)

## Best practices for creating effective guidebooks

For examples of Microsoft's own incident response playbooks, see [Incident response playbooks](/en-us/security/operations/incident-response-playbooks).

To create a guidebook for your organization, start with the [SOP template - Compromised identity](sop-documentation-template).

When creating your organization's guidebooks, keep in mind that the guidebook can only read text. Avoid using images, graphs, or complex formatting that may hinder text extraction.
