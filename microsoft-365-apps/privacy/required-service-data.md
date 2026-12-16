---
source: https://learn.microsoft.com/microsoft-365-apps/privacy/required-service-data
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Hq5FM69wOlJ9wEhuhFnuoI8TMSA="
last_modified: Sat, 05 Dec 2026 16:18:37 GMT
learn_updated_at: 2026-10-29T21:11:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/privacy/required-service-data
sha256: 68bd306b6dd58b647b7c970e40a60a67fd4bd67af6b6423c4cdaf03a4d053b5a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Required service data for Microsoft 365 products - Microsoft 365 Apps

Note

For a list of Microsoft 365 products covered by this privacy information, see [Privacy controls available for Office products](products-versions-privacy-controls).

As you use services with Microsoft 365 apps, such as inserting an image into a PowerPoint slide or updating to the latest version of Excel, data is sent to and processed by Microsoft to provide you with that functionality. This data, which we refer to as required service data, is necessary for Microsoft to deliver this functionality, helping ensure that it’s secure, up to date, and performing as expected.

[Connected experiences](connected-experiences), [Microsoft Copilot](/en-us/microsoft-365/copilot/microsoft-365-copilot-application-card), and [essential services](essential-services) all generate required service data when you interact with Microsoft 365 apps.

- Connected experiences use cloud-based functionality to provide enhanced Microsoft 365 apps features. For example, Editor to help check grammar in Word documents or Focused Inbox to help organize your emails in Outlook.
- Microsoft Copilot provides Microsoft 365 apps with the use of artificial intelligence (AI) backed functionality. For example, Copilot can summarize a long Word document or create action items from a Microsoft Teams meeting.
- Essential services are a set of services that are key to how Microsoft 365 apps function. For example, the licensing service that confirms that you’re properly licensed to use Microsoft 365 apps or Click-to-Run that helps update Microsoft 365 apps on Windows devices.

## Service calls, content, and service-related diagnostic data

Required service data isn’t a specific data type, such as Customer Data or Personal Data (which are defined in the [Microsoft Products and Services Data Protection Addendum (DPA)](https://www.microsoft.com/licensing/docs/view/Microsoft-Products-and-Services-Data-Protection-Addendum-DPA)). Instead, it’s a general description for all data required to be processed when interacting with a service through Microsoft 365 apps. It consists of the following distinct elements:

- **Service calls**, which are transient information and instructions needed by the service to perform its task.
- **Content**, which becomes Customer Data when stored and processed in Microsoft 365.
- **Service-related diagnostic data**, which includes information related to the operation of the connected experience that is needed to keep the underlying service secure, up to date, and performing as expected. This data doesn't include a user's name or email address, the content of the user's files, or information about apps unrelated to Office.

The following diagram illustrates the elements of required service data, including its relationship to client-related diagnostic data ([required diagnostic data](required-diagnostic-data) and [optional diagnostic data](optional-diagnostic-data)).

![Diagram visualizing the relationship between diagnostic data (required and optional) and the 3 elements of required service data.](../media/elements-required-service-data.png)

### Additional information about diagnostic events

- The diagnostic events that are part of required service data don’t contain content, but they may contain pseudonymized identifiers. These events are stored and processed as Personal Data in Microsoft 365.
- The diagnostic events collected for a specific user’s activity with Microsoft 365 apps can be reviewed in a Data Service Request (DSRs). For more information, see the [Microsoft Privacy Statement](https://www.microsoft.com/privacy/privacystatement), [Office 365 Data Subject Requests for the GDPR and CCPA](/en-us/compliance/regulatory/gdpr-dsr-Office365), and [Understanding Microsoft 365 diagnostic events in exported data](diagnostic-events-exported-data).
- The diagnostic events are grouped into event namespaces. Event namespaces signify the feature, application, or service that generates the event. For more information, see [Diagnostic event namespaces for Microsoft 365 products and Microsoft Copilot](diagnostic-event-namespaces).
- The diagnostic events are collected using standard internet protocols. As documentation on those protocols is available online elsewhere, it’s not covered in this article.

## Example scenarios of the data collected and sent to Microsoft

Here are two examples of the required service data that could be collected and sent to Microsoft.

### Use Microsoft Copilot to summarize a Word document

In Word, you ask Microsoft Copilot to create a summary of the document. The data sent to Microsoft and processed to fulfill your request could include the following information.

**Service calls**

- The client IP address so the result can be returned.
- HTTP protocol information needed to manage the HTTP request.

**Content**

- The prompt that you provided to Microsoft Copilot. For example, “Create a summary of the document.”
- Any grounding information needed to provide the response to the prompt. In this scenario, the contents of your document that you want Microsoft Copilot to summarize.

**Service-related diagnostic data**

- Whether Microsoft Copilot successfully returned a response.
- How long it took Microsoft Copilot to respond.
- Whether you kept the summary suggested by Microsoft Copilot.

### Use PowerPoint Designer to get slide design ideas

In PowerPoint, you ask PowerPoint Designer to provide design ideas for a slide. The data sent to Microsoft and processed to fulfill your request could include the following information.

**Service calls**

- The client IP address so the result can be returned.
- HTTP protocol information needed to manage the HTTP request.

**Content**

- The text or images you added to your slide.
- Which slide you’re working on and the slide’s layout.

**Service-related diagnostic data**

- Whether the design idea was correctly applied to your slide.
- Whether the interaction between PowerPoint and the Designer service performed as expected.

## Manage the data that is collected and sent to Microsoft

For connected experiences and Microsoft Copilot, you can use our existing privacy controls and settings to prevent required service data from being collected and sent to Microsoft.

- For connected experiences, you can choose which types of connected experiences you want to use in Microsoft 365 apps. For example, if you choose to turn off [connected experiences that analyze your content](connected-experiences#connected-experiences-that-analyze-your-content), no required service data about those connected experiences is collected and sent to Microsoft. For more information, see [Overview of privacy controls for Microsoft 365 Apps for enterprise](overview-privacy-controls#connected-experiences-for-microsoft-365-apps-for-enterprise).
- For Microsoft Copilot, some privacy settings for connected experiences can be used to turn off Microsoft Copilot. For more information, see [Microsoft Copilot and privacy controls for connected experiences](/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy#microsoft-copilot-and-privacy-controls-for-connected-experiences).

For essential services, required service data is always collected and sent to Microsoft. You can’t turn off these essential services because they’re key to how Microsoft 365 apps function.
