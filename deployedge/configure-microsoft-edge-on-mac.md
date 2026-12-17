---
source: https://learn.microsoft.com/deployedge/configure-microsoft-edge-on-mac
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "NsSM1/B/JMSYI0XYEmc43+u7Ra8="
last_modified: Fri, 04 Dec 2026 13:10:27 GMT
learn_updated_at: 2026-06-15T22:43:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/configure-microsoft-edge-on-mac
sha256: 72b5d7f8436efe13ae889f4c19c33a3321059c2c522c9e6a8792e8e8ffae21e5
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure Microsoft Edge for macOS using a property list.

This article describes how to configure Microsoft Edge on macOS using a property list (.plist) file. You'll learn how to create this file and then deploy it to Microsoft Intune.

For more information, see [About Information Property List Files](https://developer.apple.com/library/archive/documentation/General/Reference/InfoPlistKeyReference/Articles/AboutInformationPropertyListFiles.html) (Apple's website).

## Configure Microsoft Edge policies on macOS

The first step is to create your plist. You can create the plist file with any text editor. Another option is to use Terminal to create the configuration profile. However, it's easier to create and edit a plist file with a tool that formats the XML code for you. *Xcode* is a free integrated development environment that's available at the following locations:

- [Apple developer website](https://developer.apple.com/xcode/)
- [Mac App Store](https://apps.apple.com/app/xcode/id497799835?mt=12)

For a list of supported policies and their preference key names, see [Microsoft Edge browser policies reference](microsoft-edge-policies). In the policy templates file, which can be downloaded from the [Microsoft Edge Enterprise landing page](https://aka.ms/EdgeEnterprise), there's a plist example (*itadminexample.plist*) in the **examples** folder. This file contains all supported data types that you can customize to define your policy settings.

After you create the contents of your plist, name the plist using the Microsoft Edge preference domain, which is "*com.microsoft.Edge*". This name is case-sensitive and shouldn't include the channel you're targeting because it applies to all Microsoft Edge channels. The plist file name must be ***com.microsoft.Edge.plist***.

Important

Starting with build 78.0.249.2, all Microsoft Edge channels on macOS read from the **com.microsoft.Edge** preference domain. All prior releases read from a channel specific domain, such as **com.microsoft.Edge.Dev** for Dev channel.

The last step is to deploy your plist to your users' Mac devices using your preferred MDM provider, such as Microsoft Intune. For instructions see Deploy your plist.

### Create a configuration profile using Terminal

1. In Terminal, use the following command to create a plist for Microsoft Edge on your desktop with your preferred settings:

    ```
    /usr/bin/defaults write ~/Desktop/com.microsoft.Edge.plist RestoreOnStartup -int 1
    ```
2. Convert the plist from binary to plain text format:

    ```
    /usr/bin/plutil -convert xml1 ~/Desktop/com.microsoft.Edge.plist
    ```

After converting the file verify that your policy data is correct and contains the settings, you want for your configuration profile.

Note

Only key value pairs should be in the contents of the plist or xml file. Prior to uploading your file into Intune remove all the &lt;plist&gt; and &lt;dict&gt; values, and xml headers from your file. The file should only contain key value pairs.

## Deploy your plist

Using Microsoft Intune, create a new device configuration profile targeting the macOS platform and select the *Preference file* profile type. Target **com.microsoft.Edge** as the preference domain name and upload your plist. For more information, see [Add a property list file to macOS devices using Microsoft Intune](/en-us/mem/intune/configuration/preference-file-settings-macos).

For Jamf, upload the .plist file as a *Custom Settings* payload.
