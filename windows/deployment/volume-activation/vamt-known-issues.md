---
source: https://learn.microsoft.com/windows/deployment/volume-activation/vamt-known-issues
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SefYicQY4Xihrdmhe+7/xHk6SE4="
last_modified: Fri, 04 Dec 2026 09:40:36 GMT
learn_updated_at: 2024-08-23T10:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/volume-activation/vamt-known-issues
sha256: 968f72afdfd83f50fe879469f6bc8f274df6f9b4f56b0440b592f30464c35e8a
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# VAMT known issues

The current known issues with the Volume Activation Management Tool (VAMT), versions 3.0. and 3.1, include:

- VAMT Windows Management Infrastructure (WMI) remote operations might take longer to execute if the target computer is in a sleep or standby state.
- When you open a Computer Information List (CIL) file that was saved by using a previous version of VAMT, the edition information isn't shown for each product in the center pane. You must update the product status again to obtain the edition information.
- The remaining activation count can only be retrieved for Multiple Activation Key (MAKs).

## Workarounds for adding CSVLKs for Windows 10 activation to VAMT 3.1

Another known issue is that when you try to add a Windows 10 Key Management Service (KMS) Host key (CSVLK) or a Windows Server 2012 R2 for Windows 10 CSVLK into VAMT 3.1 (version 10.0.10240.0), you receive the error message shown here.

![VAMT error message.](images/vamt-known-issue-message.png)

This issue occurs because VAMT 3.1 doesn't contain the correct Pkconfig files to recognize this kind of key. To work around this issue, use one of the following methods.

### Method 1

Don't add the CSVLK to the VAMT 3.1 tool. Instead, use the ` slmgr.vbs /ipk <CSVLK>` command to install a CSVLK on a KMS host. In this command, &lt;*CSVLK*&gt; represents the specific key that you want to install. For more information about how to use the `Slmgr.vbs` tool, see [Slmgr.vbs options for obtaining volume activation information](/en-us/windows-server/get-started/activation-slmgr-vbs-options).

### Method 2

On the KMS host computer, perform the following steps:

1. Download the hotfix from [July 2016 update rollup for Windows 8.1 and Windows Server 2012 R2](https://support.microsoft.com/help/3172614/).
2. In Windows Explorer, right-click **485392\_intl\_x64\_zip** and extract the hotfix to C:\KB3058168.
3. To extract the contents of the update, run the following command:

    ```cmd
    expand c:\KB3058168\Windows8.1-KB3058168-x64.msu -f:* C:\KB3058168\
    ```
4. To extract the contents of Windows8.1-KB3058168-x64.cab, run the following command:

    ```cmd
    expand c:\KB3058168\Windows8.1-KB3058168-x64.cab -f:pkeyconfig-csvlk.xrm-ms c:\KB3058168
    ```
5. In the

    `C:\KB3058168\x86_microsoft-windows-s..nent-sku-csvlk-pack_31bf3856ad364e35_6.3.9600.17815_none_bd26b4f34d049716`

    folder, copy the

    `pkeyconfig-csvlk.xrm-ms`

    file. Paste this file into the

    `C:\Program Files (x86)\Windows Kits\10\Assessment and Deployment Kit\VAMT3\pkconfig`

    folder.
6. Restart VAMT.
