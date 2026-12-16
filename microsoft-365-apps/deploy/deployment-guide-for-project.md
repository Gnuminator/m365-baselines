---
source: https://learn.microsoft.com/microsoft-365-apps/deploy/deployment-guide-for-project
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "O7nmxv1dm97yUPulPexUeaeJ2jc="
last_modified: Fri, 04 Dec 2026 06:38:08 GMT
learn_updated_at: 2026-09-29T23:36:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/deployment-guide-for-project
sha256: 86d6a931175879b6388c281379ef9888b473da333ad0b8ff32228e47054c903f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deployment guide for Project - Microsoft 365 Apps

How you deploy Project to the users in your organization depends on which version of Project you purchase. A common purchase option for organizations is one of the following versions of Project:

- Microsoft Project desktop client, available as a subscription with Planner and Project Plan 3 or Planner and Project Plan 5.
- Project Professional 2024 or Project Standard 2024, available as a one-time purchase through a volume licensing agreement.
- Project Professional 2021 or Project Standard 2021, available as a one-time purchase through a volume licensing agreement.
- Project Professional 2019 or Project Standard 2019, available as a one-time purchase through a volume licensing agreement.
- Project Professional 2016 or Project Standard 2016, available as a one-time purchase through a volume licensing agreement.

Before you deploy, be sure to [review the system requirements](https://support.microsoft.com/topic/9e73a4c7-f110-473b-9223-1ab62769ec59) for the version of Project that you plan to deploy to the users in your organization.

Important

There are some combinations of Office, Visio, and Project that can't be installed together on the same device. For more information, see [Supported scenarios for installing different versions of Office, Visio, and Project on the same computer](install-different-office-visio-and-project-versions-on-the-same-computer).

## Deploy Project

The following sections provide guidance on how to deploy different versions of Project.

### Deploy Project

Here are the general steps to deploy Project to users in your organization:

1. Purchase either Planner and Project Plan 3 or Planner and Project Plan 5, which includes Project and the Planner app, with enough licenses for all of your Project users.
2. Sign in to the [Microsoft 365 admin center](/en-us/microsoft-365/admin/admin-overview/about-the-admin-center) and [assign licenses](/en-us/microsoft-365/admin/manage/assign-licenses-to-users) for Project to those users.
3. Have your users sign in at https://m365.cloud.microsoft/apps, select **Install apps** &gt; **Microsoft 365 apps**. In the portal, select **Apps & devices**. Users can select **Install Project** and install it on their device. Users must be local administrators on their devices to complete the installation.

If you want to have more control over how Project is deployed to your users, you can do the following instead:

1. [Download](https://www.microsoft.com/download/details.aspx?id=49117) the Office Deployment Tool from the Microsoft Download Center.
2. Create a [configuration.xml file](office-deployment-tool-configuration-options) to use with the Office Deployment Tool to install Project.
    - We recommend using the [Office Customization Tool](https://config.office.com/officeSettings/configurations) in the [Microsoft 365 Apps admin center](https://config.office.com) to create the configuration file. Leave the **Office Suite** field empty and choose your version in the **Project** dropdown.
    - We also recommend reviewing the [Build dynamic, lean, and universal packages for Microsoft 365 Apps](../best-practices/build-dynamic-lean-universal-packages) article on how to optimize your configuration file. This step is optional.
3. Use the [Office Deployment Tool](overview-office-deployment-tool) to deploy Project on your users' devices.
    - We recommend installing Project without downloading the source files beforehand. This reduces the overall network utilization and removes the need to maintain the source files.

If you already use other tools to deploy software to your users, such as Microsoft Configuration Manager, you can use the Office Deployment Tool along with those tools to deploy Project.

### Deploy a volume licensed version of Project 2024

To deploy a volume licensed version of Project Professional 2024 or Project Standard 2024 to users in your organization, follow these general steps:

1. Purchase Project 2024 as part of a volume licensing agreement.
2. Use the Office Deployment Tool and a configuration.xml file to install Project 2024 from the Office Content Delivery Network (CDN) on the internet. For more information, see [Deploy Office LTSC 2024](/en-us/office/ltsc/2024/deploy)
    - It's recommended to use the [Office Customization Tool](https://config.office.com/officeSettings/configurations) in the [Microsoft 365 Apps admin center](https://config.office.com) to create the configuration file. Leave the **Office Suite** field empty and choose your version in the **Project** dropdown.
    - It’s recommended to install Project directly without downloading the source files beforehand. This approach reduces overall network utilization and eliminates the need to maintain the source files.

If you use other tools, such as Microsoft Configuration Manager, to deploy software to your users, you can integrate the Office Deployment Tool with those tools to deploy volume licensed versions of Project.

Note

- Volume licensed versions of Project 2024 are available directly from the Office CDN.
- Volume licensed versions of Project 2024 are installed using Click-to-Run rather than Windows Installer (MSI).
- The Office Customization Tool (OCT) used for Windows Installer (MSI) versions of Project isn't applicable for volume licensed versions of Project 2024.

### Deploy a volume licensed version of Project 2021

Here are the general steps to deploy a volume licensed version of Project Professional 2021 or Project Standard 2021 to users in your organization:

1. Purchase Project 2021 as part of a volume licensing agreement.
2. Use the Office Deployment Tool and a configuration.xml file to install Project 2021 from the Office Content Delivery Network (CDN) on the internet. For more information, see [Deploy Office LTSC 2021](/en-us/office/ltsc/2021/deploy).
    - We recommend using the [Office Customization Tool](https://config.office.com/officeSettings/configurations) in the [Microsoft 365 Apps admin center](https://config.office.com) to create the configuration file. Leave the **Office Suite** field empty and choose your version in the **Project** dropdown.
    - We recommend installing Project without downloading the source files beforehand. This reduces the overall network utilization and removes the need to maintain the source files.

If you already use other tools to deploy software to your users, such as Microsoft Configuration Manager, you can use the Office Deployment Tool along with those tools to deploy volume licensed versions of Project.

Note

- Volume licensed versions of Project 2021 are available directly from the Office CDN.
- Volume licensed versions of Project 2021 are installed by using Click-to-Run instead of by using Windows Installer (MSI).
- The Office Customization Tool (OCT) that's used for Windows Installer (MSI) versions of Project isn't used with volume licensed versions of Project 2021.

### Deploy a volume licensed version of Project 2019

Here are the general steps to deploy a volume licensed version of Project Professional 2019 or Project Standard 2019 to users in your organization:

1. Purchase Project 2019 as part of a volume licensing agreement.
2. Use the Office Deployment Tool and a configuration.xml file to install Project 2019 from the Office Content Delivery Network (CDN) on the internet. For more information, see [Deploy Office 2019 (for IT Pros)](/en-us/office/2019/deploy).
    - We recommend using the [Office Customization Tool](https://config.office.com/officeSettings/configurations) in the [Microsoft 365 Apps admin center](https://config.office.com) to create the configuration file. Leave the **Office Suite** field empty and choose your version in the **Project** dropdown.
    - We recommend installing Project without downloading the source files beforehand. This reduces the overall network utilization and removes the need to maintain the source files.

If you already use other tools to deploy software to your users, such as Microsoft Configuration Manager, you can use the Office Deployment Tool along with those tools to deploy volume licensed versions of Project.

Note

- Volume licensed versions of Project 2019 are available directly from the Office CDN.
- Volume licensed versions of Project 2019 are installed by using Click-to-Run instead of by using Windows Installer (MSI).
- The Office Customization Tool (OCT) that's used for Windows Installer (MSI) versions of Project isn't used with volume licensed versions of Project 2019.

### Deploy a volume licensed version of Project 2016

Here are the general steps to deploy a volume licensed version of Project Professional 2016 or Project Standard 2016 to users in your organization:

1. Purchase Project 2016 as part of a volume licensing agreement.
2. To download your version of Project 2016, go to [Microsoft 365 admin center](https://admin.microsoft.com/) &gt; **Billing** &gt; **Your products** &gt; **Volume licensing** &gt; **Download and keys**.
3. If you want to configure user settings for when Project is installed, you can use the [Office Customization Tool (OCT)](/en-us/office/customization-tool/oct-2016-help-overview).
4. Deploy Project 2016 to your users. For example, you can send your users a script to run that installs Project from a network share on your local network.

If you already use other tools to deploy software to your users, such as Microsoft Configuration Manager, you can use the Office Customization Tool (OCT) along with those tools to deploy Project.

Note

The Office Customization Tool (OCT) is only available for versions of Project 2016 that are purchased as part of a volume licensing agreement. The OCT can't be used for retail versions of Project 2016, such as versions bought at a retail store or online.

## Configure user settings for Project by using Group Policy

If you want to specify and maintain certain user settings for your Project installations, you can [download the Group Policy Administrative Template files (ADMX/ADML) for Office](https://www.microsoft.com/download/details.aspx?id=49030) and use them to configure Group Policy settings. Group Policy can be used only with devices joined to a domain.

The same Group Policy settings work for Project, and volume licensed versions of Project.

## End user resources for Project

To help your users get started with Project, here are some resources to share with them:

- [Project help & learning](https://support.microsoft.com/project)
- [Get started with Project](https://support.microsoft.com/topic/ed95837e-5675-4f6b-ad2e-7f1fd8524eac#ID0EAABAAA=Project_Desktop&amp;ID0EBBD=Project_Desktop)
