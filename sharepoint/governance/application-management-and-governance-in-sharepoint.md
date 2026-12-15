---
source: https://learn.microsoft.com/sharepoint/governance/application-management-and-governance-in-sharepoint
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "2znS8VWJHIt/RWovXV3OfjrXgAI="
last_modified: Fri, 04 Dec 2026 19:27:16 GMT
learn_updated_at: 2023-01-25T18:37:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/governance/application-management-and-governance-in-sharepoint
sha256: 4d8beba97367469ba76ee76afee4235409eb29f0b8202ef7439f684e6c82ea40
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Application management and governance in SharePoint - SharePoint Server

**APPLIES TO:**![yes-img-13](../sharepointserver/media/yes.png)2013 ![yes-img-16](../sharepointserver/media/yes.png)2016 ![yes-img-19](../sharepointserver/media/yes.png)2019 ![yes-img-se](../sharepointserver/media/yes.png)Subscription Edition ![no-img-sop](../sharepointserver/media/no.png)SharePoint in Microsoft 365

How will you manage the applications that are developed for your environment? What customization do you allow in your applications, and what are your processes for managing those applications?

For effective and manageable applications, your organization should consider the following:

- [Customization policy](application-management-and-governance-in-sharepoint#Customization) SharePoint Server 2016 includes customizable features and capabilities that span multiple product areas, such as business intelligence, forms, workflow, and content management. Customization can introduce risks to the stability, maintenance, and security of the environment. To support customization while controlling its scope, you should develop a customization policy.
- [Life-cycle management](application-management-and-governance-in-sharepoint#Lifecycle) Follow best practices to manage applications and keep your environments in sync.
- [Branding](application-management-and-governance-in-sharepoint#Branding) If you are designing an information architecture and a set of sites to use across an organization, consider including branding in your governance plan. A formal set of branding policies helps ensure that sites consistently use enterprise imagery, fonts, themes, and other design elements.
- [Solutions or apps for SharePoint?](application-management-and-governance-in-sharepoint#SolutionsApps) Decide whether a solution or an app for SharePoint would be the best choice for specific customizations.

## Customization policy

Determine the types of customizations you want to allow and how to manage them. Your customization policy should include:

- **Service-level descriptions** What are the parameters for supporting and managing customizations in your environments? See [Service-level agreements](it-governance-in-sharepoint#SLA).
- **Guidelines for updating customizations** How do you manage changes to customizations, and how do you roll out those changes to your environments? Consider ways to manage source code, such as a source control system and standards for documenting the code.
- **Processes for analyzing** How do you understand whether a particular customization is working well in your environment, or how do you decide which ones to create, change, or retire?
- **Approved tools for customization** Consider development standards, such as coding best practices and the tools that you will to use across your organization. For example, you should decide whether to allow the use of SharePoint Designer 2013 and [Design Manager](/en-us/sharepoint/dev/general-development/overview-of-design-manager-in-sharepoint), and specify which site elements can be customized and by whom.
- **Process for piloting and testing customizations** How do you test and deploy customizations? How many people should be in a pilot testing group? What are your standards for testing and validating customizations?
- **Who is responsible for ongoing support** Who will be responsible for supporting customizations in your environments—individual teams or a central group?
- **Guidelines for packaging and deploying customizations** Do you have individual packages for each, or do you include several in a feature or solution? Which customizations should be apps for SharePoint instead of solutions? How do you ensure that customizations in one environment do not affect the rest of your SharePoint implementation?
- **Specific policies regarding each potential type of customization** What types of customizations do you allow?

    For more information about kinds of customizations and their potential risks, see the Customizations table later in this article. Most of this content still applies to SharePoint Server 2016.
- **Policies around using the App Catalog and SharePoint Store** Which apps for SharePoint do you want to make available to your organization? Can users purchase apps directly? See [Solutions or apps for SharePoint?](application-management-and-governance-in-sharepoint#SolutionsApps) later in this article for more information.

The highly customizable design of SharePoint products enables you to provide the look, behavior, or functionality that meets your business needs. Customizations can introduce risk to your environment, whether that risk is to the environment's performance, availability, or supportability. Conversely, a "no customizations" policy severely restricts your organization's ability to take advantage of the SharePoint platform.

All customizations are not the same. You must decide carefully which kinds of customizations to allow in your environment. You must ensure the customizations support the performance, availability, and supportability you want for your environment. Your governance policy should balance a level of acceptable risk against the business needs for your organization.

What is considered a customization? All of the following are considered kinds of customizations in SharePoint products:

- **Configuration** Using the SharePoint user interface to configure SharePoint products.
- **Branding** Changing logos, styles, colors, master pages and page layouts, and so on to create a custom look for your SharePoint sites. See more about [Branding](application-management-and-governance-in-sharepoint#Branding).
- **Custom code** Using developer tools to add or change functionality in SharePoint products or to interact with other applications. Risk can vary depending on kind of functionality and level of trust (full trust solutions should be rarely used; consider apps for SharePoint first).

    Tip

    Sandboxed solutions are deprecated in this release, so they are not the best option for custom code in the long term

Some customizations have very little risk or impact on your environment. Others have the potential for much higher risk and impact. The following table provides examples of different kinds of customizations, the risk level associated with that kind of customization, and potential issues that you might face if you allow that kind of customization.

**Customizations**

| **Risk level** | **Types of customizations and examples** | **Considerations or impact** |
| --- | --- | --- |
| Unsupported/High | Unsupported customizations such as direct changes to the database schema or modifying files on the file system. | Will not be supported through Microsoft Customer Support.  Will be unable to upgrade.  Do not use. |
| Moderate to high | Creating applications that interact with or redirect actions in key pipelines, such as events, claims, and so on. | Potential for service outage or performance issues.  Might require rework at upgrade |
| Moderate to low | Using a custom Web Part outside a sandbox environment, creating custom actions such as adding a menu item, or creating a custom site provisioning process. | Short or long-term performance issues or page errors.  Might require rework at upgrade. |
| Low | Using solutions in a sandbox environment. | Short-term performance issues; you can avoid some performance issues by using resource throttling and quotas. |
| Very low to no risk | Using apps for SharePoint or using functionality within the product or configurations, such as associating a workflow with a list or using an instance of a built in Web Part. | Minor configuration or page errors that would have to be addressed. Apps can be uninstalled or updated. |

Note

For more information about customizations and upgrade, see [Create a plan for current customizations during upgrade to SharePoint 2013](/en-us/previous-versions/office/sharepoint-server-2010/cc263203%28v=office.14%29#Considerations).

Also, when you think through the customizations to allow in your environment, consider carefully whether a particular customization is necessary. If it recreates functionality that is already available in the product (such as creating a Web Part that does the same thing as the Content Editor Web Part or the Content by Query Web Part), then that might be unnecessary work. Consider first whether the standard functionality can do what you want, or check the SharePoint Store to see if there is an app for SharePoint available that does what you need.

## Lifecycle management

Follow these best practices to manage applications based on SharePoint Server 2016 throughout their life cycle:

- Use separate development, preproduction, and production environments, and keep these environments as synchronized as possible so that you can accurately test your customizations.
- Test all customizations before releasing the first time and after any updates have been made before you release them to your production environment.
- Use source code control and solution and feature versioning to track changes to code.

## Branding

Consistent branding with a corporate style guide makes for more cohesive-looking sites and easier development. Store approved themes in the theme gallery for consistency so that users will know when they visit the site that they are in the right place.

SharePoint Server 2016 includes a new feature to use for branding, Design Manager. By using Design Manager, you can create a visual design for your website with whatever web design tool or HTML editor you prefer and then upload that design into SharePoint. Design Manager is the central hub and interface where you manage all aspects of a custom design.

## Solutions or apps for SharePoint?

SharePoint Server 2016 has a new development model based on apps for SharePoint. Apps for SharePoint are self-contained pieces of functionality that extend the capabilities of a SharePoint website. An app may include SharePoint features such as lists, workflows, and site pages, but it can also use a remote web application and remote data in SharePoint. An app has few or no dependencies on any other software on the device or platform where it is installed, other than what is built into the platform. Apps have no custom code that runs on the SharePoint servers.

The guidance for whether to use apps for SharePoint or SharePoint solutions is to:

- **Design apps for end users**

    Apps for SharePoint:

    - Are easy for users (tenant administrators and site owners) to discover and install.
    - Use safe SharePoint extensions.
    - Provide the flexibility to develop future upgrades.
    - Can integrate with cloud-based resources.
    - Are available for both sites in SharePoint Server and sites in SharePoint in Microsoft 365.
- **Use farm solutions for administrators**

    SharePoint solutions:

    - Can access the server-side object-model APIs that are needed to extend SharePoint management, configuration, and security
    - Can extend Central Administration, Microsoft PowerShell cmdlets, timer jobs, custom backups, and so on.
    - Are installed by administrators.
    - Can have farm, web application, or site-collection scope.

For more information about the [new development model](/en-us/sharepoint/dev/general-development/what-s-changed-in-sharepoint-designer), [Apps for SharePoint compared with SharePoint solutions](/en-us/sharepoint/dev/general-development/sharepoint-server-application-lifecycle-management), and [Deciding between apps for SharePoint and SharePoint solutions](/en-us/sharepoint/dev/general-development/what-s-changed-in-sharepoint-designer).

Set a policy for using apps for SharePoint in your organization. Can users purchase and download apps? How do you make your organization's apps available? How do you tell if they're being used?

- **SharePoint Store** Determine whether users can purchase or download apps from the SharePoint Store.
- **App Catalog** Make specific apps for SharePoint available to your users by adding them to the App Catalog.
- **App requests** Configure app requests to control which apps are purchased and how many licenses are available.
- **Monitor apps** Monitor specific apps in SharePoint Server 2016 to check for errors and to track usage.
