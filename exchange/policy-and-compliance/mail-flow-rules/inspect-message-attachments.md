---
source: https://learn.microsoft.com/exchange/policy-and-compliance/mail-flow-rules/inspect-message-attachments
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "0m/ouxxTH/zxLo/8/e60f66qjSE="
last_modified: Sat, 05 Dec 2026 03:31:20 GMT
learn_updated_at: 2025-12-19T04:50:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/exchange/policy-and-compliance/mail-flow-rules/inspect-message-attachments
sha256: 26cd32545f9b5700be60a0ff2b538eedfda93143ae75683ca82c84d840d7cb27
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Use mail flow rules to inspect message attachments in Exchange Server

**APPLIES TO:**![yes-img-16](../../exchangeserver/media/yes.png)2016 ![yes-img-19](../../exchangeserver/media/yes.png)2019 ![yes-img-se](../../exchangeserver/media/yes.png)Subscription Edition

You can inspect email attachments in your organization by setting up mail flow rules (also known as transport rules). Exchange offers mail flow rules that provide the ability to examine email attachments as a part of your messaging security and compliance needs. When you inspect attachments, you can then take action on the messages that were inspected based on the content or characteristics of those attachments. Here are some attachment-related tasks you can do by using mail flow rules:

- Search files in compressed attachments such as `.zip` and `.rar` files and, if there's any text that matches a pattern you specify, add a disclaimer to the end of the message.
- Inspect content within attachments and, if there are any keywords you specify, redirect the message to a moderator for approval before it's delivered.
- Check for messages with attachments that can't be inspected and then block the entire message from being sent.
- Check for attachments that exceed a certain size and then notify the sender of the issue, if you choose to prevent the message from being delivered.
- Create notifications that alert users if they send a message that has matched a mail flow rule.
- Block all messages containing attachments. For examples, see [Common attachment blocking scenarios](../../security-and-compliance/data-loss-prevention/data-loss-prevention).

Exchange administrators can create mail flow rules by going to **Exchange admin center** &gt; **Mail flow** &gt; **Rules**. You need to be assigned permissions before you can perform this procedure. After you start to create a new rule, you can see the full list of attachment-related conditions by clicking **More options** &gt; **Any attachment** under **Apply this rule if**. The attachment-related options are shown in the following diagram.

![Dialog box to select attachment-related rules.](../../exchangeserver/media/2ae4a179-bfd2-4a0e-abe1-53ed4e9e3368.jpg)

For more information about mail flow rules, including the full range of conditions and actions that you can choose, see [Mail flow rules (transport rules) in Exchange Server](mail-flow-rules). Organizations that use [the Built-in security add-on for on-premises mailboxes](/en-us/exchange/standalone-eop/standalone-eop) can benefit from the mail flow rules best practices provided in [Best practices for configuring the Built-in security add-on for on-premises mailboxes](/en-us/exchange/standalone-eop/best-practices-for-configuring-eop). If you're ready to start creating rules, see [Procedures for mail flow rules in Exchange Server](mail-flow-rule-procedures).

## Inspect the content within attachments

You can use the mail flow rule conditions in the following table to examine the content of attachments to messages. For these conditions, only the first 150 KB of an attachment is inspected. In order to start using these conditions when inspecting messages, you need to add them to a mail flow rule. Learn about creating or changing rules at [Procedures for mail flow rules in Exchange Server](mail-flow-rule-procedures).

| Condition name in EAC | Condition name in the Shell | Description |
| --- | --- | --- |
| **Any attachment content includes any of these words** | `AttachmentContainsWords` | This condition matches messages with supported file type attachments that contain a specified string or group of characters. |
| **Any attachment content matches these text patterns** | `AttachmentMatchesPatterns` | This condition matches messages with supported file type attachments that contain a text pattern that matches a specified regular expression. |

The Exchange Management Shell names for the conditions listed here are parameters that require the `TransportRule` cmdlet.

- Learn more about the cmdlet at [New-TransportRule](/en-us/powershell/module/exchangepowershell/New-TransportRule).
- Learn more about property types for these conditions at [Mail flow rule conditions and exceptions (predicates) in Exchange Server](conditions-and-exceptions).

Mail flow rules can inspect only the content of supported file types. If the mail flow rules agent encounters an attachment that isn't in the list of supported file types, the `AttachmentIsUnsupported` condition is triggered. The supported file types are listed in the following section. Any file not listed will trigger the `AttachmentIsUnsupported` condition.

## Compressed archive files

If the message contains a compressed archive file such as a `.zip` or `.cab` file, the mail flow rules agent will inspect the files contained within that attachment. Such messages are processed in a manner similar to messages that have multiple attachments. The properties of compressed archive files aren't inspected. For example, if the container file type supports comments, that field isn't inspected.

## Supported file types for mail flow rule content inspection

The following table lists the file types supported by mail flow rules. The system automatically detects file types by inspecting file properties rather than the actual file name extension. This behavior helps to prevent hackers from bypassing mail flow rule filtering by renaming a file extension. A list of file types with executable code that can be checked within the context of mail flow rules is listed later in this topic.

Starting with the Exchange Server 2019 CU15 (2025H1) release, [Exchange Server uses DocParser instead of the Oracle Outside In Technology](https://support.microsoft.com/topic/7db3ca38-f76b-4fff-804d-03b7d9aa5dfb). This update also introduces support for additional file types. If you are using Exchange Server 2019 CU15 or a later version, the following file types can be inspected:

| Category | File extension | Notes |
| --- | --- | --- |
| Adobe PDF | `.pdf` | None |
| Compressed archive files | `.arj, .bz2, .cab, .chm, .gz, .gzip, .lha, .lzh, .lzma, .mhtml, .msp, .rar, .rar4, .tar, .xar, .xz, .zip, .7z` | None |
| HTML | `.ascx, .asp, .aspx, .css, .hta, .htm, .html, .htw, .htx, .jhtml` | None |
| JSON | `.adaptivecard, .json, .messagecard` | None |
| Mail | `.eml, .msg, .nws` | None |
| Microsoft Office | `.doc, .docb, .docm, .docx, .dot, .dotm, .dotx, .obd, .obt, .one, .pot, .potm, .potx, .ppa, .ppam, .pps, .ppsm, .ppsx, .ppt, .pptm, .pptx, .xlb, .xlc, .xlm, .xls, .xlsb, .xlsm, .xlsx, .xlt, .xltm, .xltx, .xlw` | The contents of any embedded parts contained within these file types are also inspected. However, any objects that aren't embedded (for example, linked documents) aren't inspected. Content within the custom properties is also scanned. |
| Microsoft Office xml | `.excelml, .powerpointml, .wordml` | None |
| Microsoft Visio | `.vdw, .vdx, .vsd, .vsdm, .vsdx, .vss, .vssm, .vssx, .vst, .vstm, .vstx, .vsx, .vtx` | None |
| OpenDocument | `.odp, .ods, .odt` | No parts of .odf files are processed. For example, if the .odf file contains an embedded document, the contents of that embedded document aren't inspected. |
| Other | `.dfx, .dxf, .encoffmetro, .fluid, .mime, .pointpub, .pub, .rtf, .vtt, .xps` | None |
| Text | `.asm, .bat, .c, .class, .cmd, .cpp, .cs, .csv, .cxx, .def, .dic, .h, .hpp, .hxx, .ibq, .idl, .inc, .inf, .ini, .inx, .java, .js, .json, .lnk, .log, .m3u, messagestorage, .mpx, .php, .pl, .pos, .tsv, .txt, .vcf, .vcs` | Other files that are text based are also scanned. This list is representative. |
| XML | `.infopathml, .jsp, .mspx, .xml` | None |

If you are using a version earlier than Exchange Server 2019 CU15 (2025H1), the following file types can be inspected:

| Category | File extension | Notes |
| --- | --- | --- |
| Office 2013, Office 2010, and Office 2007 | `.docm, .docx, .pptm, .pptx, .pub, .one, .xlsb, .xlsm, .xlsx` | Microsoft OneNote and Microsoft Publisher files aren't supported by default. You can enable support for these file types by using IFilter integration. For more information, see [Register IFilters Filter Packs in Exchange Server](register-filter-pack-ifilters-with-exchange-server).  The contents of any embedded parts contained within these file types are also inspected. However, any objects that aren't embedded (for example, linked documents) aren't inspected. |
| Office 2003 | `.doc, .ppt, .xls` | None |
| Additional Office files | `.rtf, .vdw, .vsd, .vss, .vst` | None |
| Adobe PDF | `.pdf` | None |
| HTML | `.html` | None |
| XML | `.xml` | None |
| Text | `.txt, .asm, .bat, .c, .cmd, .cpp, .cxx, .def, .dic, .h, .hpp, .hxx, .ibq, .idl, .inc, inf, .ini, inx, .js, .log, .m3u, .pl, .rc, .reg, .vbs, .wt` | None |
| OpenDocument | `.odp, .ods, .odt` | No parts of .odf files are processed. For example, if the .odf file contains an embedded document, the contents of that embedded document aren't inspected. |
| AutoCAD Drawing | `.dxf` | AutoCAD 2013 files aren't supported. **Note:** File types can no longer be inspected after the [Exchange Server March 2024 SU](https://techcommunity.microsoft.com/t5/exchange-team-blog/released-march-2024-exchange-server-security-updates/ba-p/4075348) was installed. |
| Image | `.jpg, .tiff` | Only the metadata text associated with these image files is inspected. There's no optical character recognition. **Note:** File types can no longer be inspected after the [Exchange Server March 2024 SU](https://techcommunity.microsoft.com/t5/exchange-team-blog/released-march-2024-exchange-server-security-updates/ba-p/4075348) was installed. |

## Inspect the file properties of attachments

The following mail flow rule conditions inspect the properties of a file that's attached to a message. In order to start using these conditions when inspecting messages, you need to add them to a mail flow rule. A list of supported file types with executable code that can be checked within the context of mail flow rules is listed here. For more information about creating or changing rules, see [Procedures for mail flow rules in Exchange Server](mail-flow-rule-procedures).

| Condition name in EAC | Condition name in the Shell | Description |
| --- | --- | --- |
| **Any attachment file name matches these text patterns** | `AttachmentNameMatchesPatterns` | This condition matches messages with supported file type attachments when those attachments have a name that contains the characters you specify. |
| **Any attachment file extension includes these words** | `AttachmentExtensionMatchesWords` | This condition matches messages with supported file type attachments when the file name extension matches what you specify. |
| **Any attachment size is greater than or equal to** | `AttachmentSizeOver` | This condition matches messages with supported file type attachments when those attachments are larger than the size you specify. |
| **Any attachment didn't complete scanning** | `AttachmentProcessingLimitExceeded` | This condition matches messages when an attachment isn't inspected by the mail flow rules agent. |
| **Any attachment has executable content** | `AttachmentHasExecutableContent` | This condition matches messages that contain executable files as attachments. The supported file types are listed here. |
| **Any attachment is password protected** | `AttachmentIsPasswordProtected` | This condition matches messages with supported file type attachments when those attachments are protected by a password. |

The Exchange Management Shell names for the conditions listed here are parameters that require the `TransportRule` cmdlet.

- Learn more about the cmdlet at [New-TransportRule](/en-us/powershell/module/exchangepowershell/New-TransportRule).
- Learn more about property types for these conditions at [Mail flow rule conditions and exceptions (predicates) in Exchange Server](conditions-and-exceptions).

## Supported executable file types for mail flow rule inspection

The transport agent uses true type detection by inspecting file properties rather than merely the file extensions. This detection helps to prevent hackers from bypassing your rule by renaming a file extension. The following table lists the executable file types supported by these conditions. If a file is found that isn't listed here, the `AttachmentIsUnsupported` condition is triggered.

| Type of file | Native extension |
| --- | --- |
| 32-bit Windows executable file with a dynamic link library extension. | `.dll` |
| Self-extracting executable program file. | `.exe` |
| Uninstallation executable file. | `.exe` |
| Program shortcut file. | `.exe` |
| 32-bit Windows executable file. | `.exe` |
| Microsoft Visio XML drawing file. | `.vxd` |
| OS/2 operating system file. | `.os2` |
| 16-bit Windows executable file. | `.w16` |
| Disk-operating system file. | `.dos` |
| European Institute for Computer Antivirus Research standard antivirus test file. | `.com` |
| Windows program information file. | `.pif` |
| Windows executable program file. | `.exe` |

Important

`.rar` (self-extracting archive files created with the WinRAR archiver), `.jar` (Java archive files), and `.obj` (compiled source code, 3D object, or sequence files) files are **not** considered to be executable file types. To block these files, you can use mail flow rules that look for files with these extensions as described earlier in this article.

## Extending the number of supported file types

The supported file types listed in this topic can be revised at any time using IFilter integration. For more information, see [Register IFilters Filter Packs in Exchange Server](register-filter-pack-ifilters-with-exchange-server).

The file types you add using this process become supported file types and no longer trigger the `AttachmentIsUnsupported` condition.

## Data loss prevention policies and attachment mail flow rules

To help you manage important business information in email, you can include any of the attachment-related conditions along with the rules of a data loss prevention (DLP) policy. For example, you might want to allow messages with passport numbers to be sent but only if the passport numbers are in a password-protected attachment. To accomplish this, do the following steps:

- Create a DLP policy that inspects mail for passport-related sensitive information. Learn more at [Data loss prevention in Exchange Server](../data-loss-prevention/data-loss-prevention).
- Add the **Any attachment is password protected** exception in the **Except if...** mail flow rule area.
- Define an action to take on mail that contains passport numbers that aren't in the protected file.

DLP policies and attachment-related conditions can help you enforce your business needs by defining those needs as mail flow rule conditions, exceptions, and actions. When you include the sensitive information inspection in a DLP policy, any attachments to messages are scanned for that information only. However, attachment-related conditions such as size or file type aren't included until you add the conditions listed in this topic. DLP isn't available with all versions of Exchange; learn more at [Data loss prevention](../../security-and-compliance/data-loss-prevention/data-loss-prevention).
