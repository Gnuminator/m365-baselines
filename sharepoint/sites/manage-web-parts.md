---
source: https://learn.microsoft.com/sharepoint/sites/manage-web-parts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "H2qfJZTpMpgRz4aMRgSDFHIj6+I="
last_modified: Fri, 04 Dec 2026 19:28:17 GMT
learn_updated_at: 2023-01-19T18:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/sites/manage-web-parts
sha256: 1f49f489907d5a757533fffed431deddddbc6430899b3eb58724c5b8b3134f96
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Manage web parts in SharePoint Server - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

In SharePoint Server, a web parts page is a collection of web parts that combines list data, timely information, or useful graphics into a dynamic web page. The layout and content of a web parts page can be set for all users and then, optionally, personalized for individual users. A site owner or a site member with the appropriate permissions can create and customize web parts pages by using a browser to add, reconfigure, or remove web parts.

You can use web parts on web parts pages, wiki pages, content pages, and publishing pages.

The web parts infrastructure in SharePoint Server exists on a layer above the ASP.NET web parts infrastructure. To effectively protect SharePoint sites, server administrators must be familiar with security guidelines and best practices for ASP.NET. For more information, see [Security Guidelines: ASP.NET](/en-us/previous-versions/msp-n-p/ff649487%28v=pandp.10%29).

Note

The apps for SharePoint add functionality to a site. Site owners can add apps for SharePoint to SharePoint sites so that they and other users of the site can use the application. For more information, see [Add apps for SharePoint to a SharePoint site](../administration/add-apps-for-sharepoint-to-a-sharepoint-site).

## Security for web parts pages and controls

Protecting web parts pages and controls is a collaborative effort. Developers, site administrators, and server administrators must work together to improve security for web parts and web parts pages. Developers should validate Web Part input to prevent server attacks. Server administrators must configure Internet Information Services (IIS) to use an appropriate authentication method.

Server administrators also configure and deploy web parts solutions to a web server or web farm. After the solution is deployed, site administrators or server administrators define the permission levels and permissions that allow access to web parts pages.

The following table shows the security roles that are responsible for configuring permissions on Web Parts pages and Web Parts.

**Table: Security roles to configure Web Parts and Web Parts pages**

| **Role** | **Category** | **Applies to** | **Description** | **Recommended guidelines** |
| --- | --- | --- | --- | --- |
| Developer | Input Validation | Web Part code | Input validation refers to how your application filters, scrubs, or rejects input before additional processing. This includes verification that the input that your application receives is valid and safe. | [Building Secure ASP.NET Pages and Controls](/en-us/previous-versions/msp-n-p/ff648635%28v=pandp.10%29) [Creating Web Parts For SharePoint](/en-us/visualstudio/sharepoint/creating-web-parts-for-sharepoint) |
| Server administrator | Authentication | IIS | Authentication is the process where an entity validates the identity of another entity, typically through credentials such as a user name and password. | [Plan for user authentication methods in SharePoint Server](../security-for-sharepoint-server/plan-user-authentication) |
| Site administrator/ Server administrator | Authorization | Site collections | Authorization is the process that provides access controls for Web sites, lists, folders, or items by determining which users can perform specific actions on a given object. The authorization process assumes that the user has already been authenticated. | [Authorization and Authentication](/en-us/sharepoint/dev/general-development/authentication-authorization-and-security-in-sharepoint) |
| Server administrator | Configuration Management | .NET Framework configuration | Configuration management encompasses a broad range of settings that allow an administrator to manage the Web application and its environment. These settings are stored in XML configuration files, some of which control computer-wide settings, while others control application-specific configurations. You can define special security constraints in configuration files and computer-level code access security permissions. | [Code Access Security](/en-us/dotnet/framework/misc/code-access-security) [Microsoft Windows SharePoint Services and Code Access Security](/en-us/previous-versions/office/developer/sharepoint2003/dd583158%28v=office.11%29) [Using Code Access Security with ASP.NET](/en-us/previous-versions/msp-n-p/ff648665%28v=pandp.10%29) |

Thank you to Waqas Sarwar, Microsoft MVP, for providing the following article about web part security in SharePoint Server 2016, [SharePoint 2016 Central Admin - Security - Manage Web Part security](https://social.technet.microsoft.com/wiki/contents/articles/37543.sharepoint-2016-central-admin-security-manage-web-part-security.aspx).

The following articles about managing web parts in SharePoint Server are available in this section:

| **Content** | **Description** |
| --- | --- |
| [Configure and deploy web parts in SharePoint Server](configure-and-deploy-web-parts) | How to secure and deploy web parts in SharePoint Server. |
| [Edit existing web parts in SharePoint Server](edit-existing-web-parts-in-sharepoint) | How to edit web parts and web part properties in SharePoint Server, |
