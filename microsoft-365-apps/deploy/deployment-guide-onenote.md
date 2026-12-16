---
source: https://learn.microsoft.com/microsoft-365-apps/deploy/deployment-guide-onenote
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "bW2jmt5LG2xPwSqVRs04ReLIR94="
last_modified: Fri, 04 Dec 2026 11:22:56 GMT
learn_updated_at: 2025-12-09T09:55:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-365-apps/deploy/deployment-guide-onenote
sha256: 18c6f3eab730fa43d5b8909f7fcceab6aa91c2618d39b559b0bb50add2d89069
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Deployment guide for OneNote - Microsoft 365 Apps

Important

OneNote for Windows 10 will reach end of support in October 2025. Enterprise customers should switch from OneNote for Windows 10 to OneNote on Windows, which is available from the Microsoft Store and with a Microsoft 365 subscription. OneNote on Windows offers new features and updates and allows you to customize user settings through Group Policy.

OneNote is included with Word, Excel, and PowerPoint when you deploy Microsoft 365 Apps, Office Long Term Service Channel (LTSC) 2024, Office LTSC 2021, or Office 2019. There are no other steps you need to take to include OneNote with new installations of Office. But, always be sure to check the deployment settings before you deploy, for example when using the wizards in Configuration Manager (current branch) or Microsoft Intune.

Use the [Office Deployment Tool](overview-office-deployment-tool) or enterprise deployment software like Microsoft Configuration Manager to include or exclude OneNote when you deploy Office in your organization.

### To add OneNote to an existing installation of Office

If you install Office on your device but OneNote is missing, use the Office Deployment Tool and the following configuration.xml file to add OneNote.

```xml
<Configuration>
   <Add>
      <Product ID="OneNoteFreeRetail">
       <Language ID="MatchInstalled"/>
      </Product>
   </Add>
</Configuration>
```

When you deploy the free version of OneNote, the license updates automatically to match the Office version already installed on the device once the user opens OneNote for the first time.

Note

- Using OneNoteFreeRetail isn't supported with volume licensed versions of Office, such as Office LTSC Professional Plus 2021 or Office Standard 2019. To add OneNote back to those versions of Office, you can run an Online Repair.
- If you deploy the freemium version of OneNote, when you go to **Control Panel** &gt; **Programs** &gt; **Programs and Features**, OneNote will appear as a standalone entry named Microsoft OneNote Home and Student 2016.

### To exclude OneNote from being installed

There are different ways to exclude OneNote from being installed with Office, depending on which deployment method you're using, as shown in the following table.

| Method | Instructions |
| --- | --- |
| Office Deployment Tool | You can use the [ExcludeApp element](office-deployment-tool-configuration-options#excludeapp-element) in your configuration.xml file.  We recommend that you use the [Office Customization Tool](../admin-center/overview-office-customization-tool) to help you create your configuration.xml file. |
| Microsoft Configuration Manager (current branch) | In the Office 365 Client Installation wizard, you can set **OneNote** to the **Off** position when you configure the Office settings. |
| Microsoft Intune | On the **Configure app suite** page, you can clear the check box for OneNote in the **Select Office apps** drop-down list. |

If you're allowing your users to install Office for themselves from the Microsoft 365 portal, there's no way to exclude OneNote from being installed.

## Additional information about deploying OneNote

### OneNote training resources

We're providing [free and shareable eBooks](https://support.microsoft.com/office/4e08cf8b-dc37-4229-bdef-1f580220b6f5) to help your users transition to the user interface and functionalities in OneNote.

### Configure OneNote settings

You can use Group Policy to configure certain OneNote settings for your users. To use Group Policy, download the latest [Administrative Template files (ADMX/ADML) for Office](https://www.microsoft.com/download/details.aspx?id=49030) from the Microsoft Download Center and implement the policy settings by using Active Directory Domain Services.

Note

- Group Policy requires the devices with OneNote to be joined to an Active Directory domain.
- Most of these same policy settings can be applied by using [Cloud Policy](../admin-center/overview-cloud-policy), which doesn't require the device to be joined to a domain.
- Group Policy can't be used with Microsoft 365 Apps for business or with OneNote for Windows 10.
- Cloud Policy can only be used with Microsoft 365 Apps for enterprise.

### Supported languages

While both OneNote and OneNote for Windows 10 are available in most of the same languages, there are a few differences. The lists of the supported languages are available here: [OneNote](https://support.microsoft.com/office/26d30382-9fba-45dd-bf55-02ab03e2a7ec#ID0EAABAAA=Windows_Desktop), [OneNote for Windows 10](https://support.microsoft.com/office/26d30382-9fba-45dd-bf55-02ab03e2a7ec#ID0EAABAAA=Windows_Phone&amp;ID0EAACAAA=Windows_Phone&amp;ID0EBBF=Windows_Phone)

### Other platforms

There are also versions of OneNote for Mac, iPad, iPhone, Android, and for web browsers. For more information, see [What's the difference between the OneNote versions?](https://support.microsoft.com/office/a624e692-b78b-4c09-b07f-46181958118f)
