---
source: https://learn.microsoft.com/microsoftteams/expand-teams-across-your-org/setup-classwork
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "+au6j3kvyNdWsE+QSi3rlVsbu6Q="
last_modified: Fri, 04 Dec 2026 08:58:51 GMT
learn_updated_at: 2026-10-29T14:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/expand-teams-across-your-org/setup-classwork
sha256: 71a57187a29d4581dfd011ebb091686a8aa9fc4a471861da7a40d6db5f76ac0c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up Classwork in Teams for Education - Microsoft Teams

The Classwork feature in Teams for Education allows educators to create and organize class resources, including Assignments, OneNote Class Notebook pages, web links, files, and Teams channels. With Classwork, educators can curate a view of content and resources that will help students navigate a class and see everything in one place.

### Permission support

For details about delegated and application permissions, see [Permission types](/en-us/graph/permissions-overview). To learn more about these permissions, see the [permissions reference](/en-us/graph/permissions-reference).

#### EduCurricula.Read

| Category | Application | Delegated |
| --- | --- | --- |
| Identifier | - | 484859e8-b9e2-4e92-b910-84db35dadd29 |
| DisplayText | - | Read the user's class modules and resources |
| Description | - | Allows the app to read the user's modules and resources on behalf of the signed-in user. |
| AdminConsentRequired | - | Yes |

#### EduCurricula.Read.All

| Category | Application | Delegated |
| --- | --- | --- |
| Identifier | 6cdb464c-3a03-40f8-900b-4cb7ea1da9c0 | - |
| DisplayText | Read all class modules and resources | - |
| Description | Allows the app to read all modules and resources, without a signed-in user. | - |
| AdminConsentRequired | Yes | - |

#### EduCurricula.ReadWrite

| Category | Application | Delegated |
| --- | --- | --- |
| Identifier | - | 4793c53b-df34-44fd-8d26-d15c517732f5 |
| DisplayText | - | Read and write the user's class modules and resources |
| Description | - | Allows the app to read and write user's modules and resources on behalf of the signed-in user. |
| AdminConsentRequired | - | Yes |

#### EduCurricula.ReadWrite.All

| Category | Application | Delegated |
| --- | --- | --- |
| Identifier | 6a0c2318-d59d-4c7d-bf2e-5f3902dc2593 | - |
| DisplayText | Read and write all class modules and resources | - |
| Description | Allows the app to read and write all modules and resources, without a signed-in user. | - |
| AdminConsentRequired | Yes | - |

### Remove Classwork for a specific user or your entire tenant

To remove Classwork for an individual user, go to the **Teams Admin Center** and navigate to **Teams apps** &gt; **Permission policies** to create a new app permission policy definition. When creating the new policy definition, set the **Microsoft apps** policy to **Block specific apps and allow all others** and add **Classwork** to the list of blocked applications. Once your new policy definition is saved, assign it to the appropriate users.

To remove Classwork for your entire tenant, go to **Teams Admin Center**, navigate to **Teams apps** &gt; **Manage apps**, and search for and select **Classwork** from the application list. Change the status setting within the application's settings page to **Blocked**.
