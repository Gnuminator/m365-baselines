---
source: https://learn.microsoft.com/compliance/regulatory/gdpr-dsr-visual-studio-family
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fv7oCwutuMxAOJBoOM4dTWmKj/I="
last_modified: Sat, 05 Dec 2026 08:23:17 GMT
learn_updated_at: 2026-05-05T22:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/compliance/regulatory/gdpr-dsr-visual-studio-family
sha256: 93a1d7a7b6157fb2176ed7d9e7c8f86c7bc71bddfa5cf7030d62d90df936109d
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Visual Studio Family Data Subject Requests for the GDPR and CCPA - Microsoft GDPR

## Products covered by this guide

This guide discusses how to use Microsoft tools to export or delete personal data collected during authenticated (signed-in) session usage of Visual Studio and Visual Studio for Mac (through December 2024), as well as for Microsoft extensions for these products. This guide also covers how to make data subject requests for personal data collected when using Visual Studio Developer Community, NuGet.org, and the ASP.NET website. These products can enable the use of non-Microsoft tools and extensions, and Microsoft isn't a data processor or controller for these tools and extensions. Users should contact the tool or extension provider to understand the personal data and collection policies for these tools and extensions.

For GDPR terminology definitions, see [General Data Protection Regulation](gdpr#terminology). For information about Microsoft's role as a data processor, see [Microsoft as data processor](gdpr#microsoft-as-data-processor).

For general DSR process information, see [Data Subject Requests and the GDPR and CCPA](gdpr-data-subject-requests). For general information about GDPR, see the [GDPR section of the Service Trust portal](https://servicetrust.microsoft.com/ViewPage/GDPR).

- For Azure DevOps, see [Azure DevOps Services Data Subject Requests for the GDPR](/en-us/compliance/regulatory/gdpr-dsr-vsts).
- For Visual Studio Code, see [GDPR and VS Code](https://code.visualstudio.com/docs/getstarted/telemetry#_gdpr-and-vs-code).

## Additional privacy information

The Microsoft Software License Terms accompanying the products, the [Microsoft Privacy Statement](https://go.microsoft.com/fwlink/?LinkId=660726), and [Microsoft's GDPR Commitments](/en-us/legal/gdpr) describe our data processing practices.

## Visual Studio and Visual Studio for Mac

### Personal data we collect

As a data processor under the GDPR, Microsoft collects the data it needs from users to provide experiences for and improve Visual Studio and Microsoft extensions for Visual Studio. (Microsoft also collects telemetry data for Visual Studio for Mac through December 2025.) There are two categories of data: customer data and system-generated logs. Customer data includes user-identifiable transactional and interactional data that these products need to perform the service they provide. For example, to provide users with personalized experiences such as roaming settings, Microsoft needs to collect user account information and settings data. System-generated logs are usage or diagnostic data that Microsoft uses to help identify and resolve issues and improve products and services. These logs might also contain identifiable information about users, such as a user name. Microsoft retains system-generated logs for no more than 18 months. As an example, system-generated logs are aggregated for each day of product usage and include the usage date, the product used (for example, "Visual Studio 2022"), the action you took (for example, "vs/core/packagecostsummary/solutionload"), and the number of times the action was taken, as shown in this sample:

```Log
{Time":"2/23/2018 12:00:00 AM","AppName":"Visual Studio 2017","Action":"vs/core/packagecostsummary/solutionload","Target":"1 times",
"DevicePlatform":"Windows 10 Enterprise","IP":null,"InputMethod":null,
"SearchTerm":null,"SearchResult":null}

{Time":"2/23/2018 12:00:00 AM","AppName":"Visual Studio 2017","Action":"vs/ide/connected/accountmanagement/account","Target":"1 times",
"DevicePlatform": "Windows 10 Enterprise","IP":null,"InputMethod":null,
"SearchTerm":null,"SearchResult":null}

{"Time":"2/27/2018 12:00:00 AM","AppName":"Visual Studio 2017","Action":"vs/core/perf/satellitepagefileusage","Target":"23 times",
"DevicePlatform":"Windows 10 Enterprise","IP":null,"InputMethod":null,
"SearchTerm":null,"SearchResult":null}
```

For more information, see [System-generated logs collected by Visual Studio](/en-us/visualstudio/ide/visual-studio-experience-improvement-program).

Only personal data that is attached to authenticated identities can be serviced by a DSR. So, for example, because Visual Studio Code doesn't support sign-in, system-generated logs from it aren't attached to an authenticated identity and can't be serviced. For more information, see [GDPR and Visual Studio Code](https://code.visualstudio.com/docs/getstarted/telemetry#_gdpr-and-vs-code). In general, we don't store data for Visual Studio 2013 and earlier. However, certain extensions and components can provide data attached to authenticated identities and can be serviced by a DSR as outlined in this article.

### How users can control personal data

Visual Studio 2015 and later, Visual Studio for Mac, and Visual Studio Code provide the following means for your users to stop data collection. In addition, Visual Studio and Visual Studio for Mac allow you as controller to export, or delete data that you already gathered.

#### In-app settings

Users can control the privacy settings for these products. For more information, see the following articles:

- [How to manage privacy settings in Visual Studio](/en-us/visualstudio/ide/visual-studio-experience-improvement-program).
- [How to manage privacy settings in Visual Studio for Mac](/en-us/visualstudio/ide/visual-studio-experience-improvement-program).
- [How to disable telemetry reporting in Visual Studio Code](https://code.visualstudio.com/docs/supporting/faq#_how-to-disable-telemetry-reporting).

#### Export or delete data

Controllers can manage customer data and system-generated logs collected from their data subjects by one of two methods, depending upon how their Visual Studio Family product or Microsoft extensions were registered. In some cases, both methods must be used. Both methods allow Controllers to download a copy of their activity history managed by that method. Closure of a Microsoft Entra ID or MSA account deletes associated Visual Studio customer data, and anonymizes personally identifiable data in system-generated logs pertaining to these products. Anonymized system-generated logs are retained for no more than 18 months.

- Users that register a Visual Studio Family product (excluding VS Code) by using an account that's backed by an Azure tenant, such as a Microsoft Entra ID account or MSA account associated with an Azure subscription, can follow the instructions in [Azure Data Subject Requests for the GDPR](/en-us/compliance/regulatory/gdpr-dsr-azure).
- Users that register a Visual Studio Family product (excluding VS Code) without an account that's backed by an Azure tenant, such as many accounts using a Microsoft Account (MSA), can use [the web-based Microsoft Privacy Response Center](https://aka.ms/userprivacysite) available through their Microsoft account to view, control, and delete activity data tied to their Microsoft account across multiple Microsoft services. In this scenario, the user is a controller for their own personal data.

Note

When an MSA account holder deletes their account, all their personally identifiable data pertaining to these products is deleted, whether the account is backed by an Azure tenant or not, and system-generated logs are anonymized.

For Visual Studio 2013, the data we collect is anonymized. For Visual Studio 2012 and earlier releases, we immediately delete the data upon receipt. In both cases, there's nothing to view, export, or delete at a later time.

## Visual Studio Developer Community

We support [General Data Protection Regulation (GDPR)](https://commission.europa.eu/law/law-topic/data-protection/eu-data-protection-rules_en) requests through the [Developer Community](https://developercommunity.visualstudio.com/home) website. You can view, export, or delete your feedback data. For more information, see [Developer Community GDPR Data Subject Request processing](/en-us/visualstudio/ide/developer-community-privacy).

## NuGet

For more information on DSR for NuGet.org, see [NuGet User Data Requests](/en-us/nuget/policies/data-requests).

## ASP.NET

For information on DSR for the ASP.NET website, see [The ASP.NET Website and GDPR Data Subject Request processing](https://www.asp.net/gdpr).

## IIS.NET

For information on DSR for the IIS.NET website, see [The IIS.NET Website and GDPR Data Subject Request processing](https://www.iis.net/gdpr).

## Feedback mechanisms used by Visual Studio Family Services

### SurveyMonkey

From time to time, we invite customers to provide feedback on these products via SurveyMonkey. This data is deleted from SurveyMonkey within 28 days. Microsoft may retain this data internally for up to 18 months. If survey responses are authenticated, then we include them in export and delete data subject requests when servicing data subject requests for these products.

### Usabilla (Get Feedback)

Data is deleted within a month.

### Qualtrics

Qualtrics provides the ability to request data subject requests from within the tool.

## Learn more

- [Microsoft's GDPR Commitments to Customers of our Generally Available Enterprise Software Products](/en-us/legal/gdpr)
- [Microsoft Trust Center](https://www.microsoft.com/en-us/trust-center/privacy/gdpr-overview)
- [Service Trust portal](https://servicetrust.microsoft.com/ViewPage/GDPR)
- [Microsoft Privacy Dashboard](https://account.microsoft.com/account/privacy?ru=https%3A%2F%2Faccount.microsoft.com%2Fprivacy&amp;destrt=privacy-dashboard)
- [Microsoft Privacy Response Center](https://aka.ms/userprivacysite)
- [Azure Data Subject Requests for the GDPR](/en-us/compliance/regulatory/gdpr-dsr-azure)
