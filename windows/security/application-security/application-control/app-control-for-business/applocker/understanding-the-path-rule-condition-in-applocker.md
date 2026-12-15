---
source: https://learn.microsoft.com/windows/security/application-security/application-control/app-control-for-business/applocker/understanding-the-path-rule-condition-in-applocker
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "Zf42WSBbhVVaOU2PBJQ9Rnh2qps="
last_modified: Fri, 04 Dec 2026 03:29:11 GMT
learn_updated_at: 2025-02-24T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/application-security/application-control/app-control-for-business/applocker/understanding-the-path-rule-condition-in-applocker
sha256: 9ab3a27c6a5106507a8e6709cb7533aaff1c74838b3688b8ec2f1ec9566fdfda
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Understanding the path rule condition in AppLocker

This article explains how to apply the AppLocker path rule condition and its advantages and disadvantages.

The path condition identifies an application by its location in the file system of the computer or on the network.

Path rules that use the deny action, are less effective than other types of rules, because a user (or malware acting as a user) can easily copy the file to a different location to run it. Because path rules specify locations within the file system, you should ensure that there are no subdirectories that are writable by nonadministrators. For example, if you create a path rule using the allow action for C:\, any file under that location can run, including file within users' profiles. The following table describes the advantages and disadvantages of the path condition.

| Path condition advantages | Path condition disadvantages |
| --- | --- |
| - You can easily control many folders or a single file.<br>- You can use the asterisk (\*) as a wildcard character within path rules. | - It might be less secure if a rule that is configured to use a folder path contains subfolders that are writable by nonadministrators.<br>- You must specify the full path to a file or folder when creating path rules so that the rule is properly enforced. |

AppLocker doesn't enforce rules that specify paths with short names. You should always specify the full path to a file or folder when creating path rules so that the rule is properly enforced.

The asterisk (\*) wildcard character can be used within **Path** field. The asterisk (\*) character used by itself represents any path. When combined with any string value, the rule is limited to the path of the file and all the files under that path. For example, %ProgramFiles%\Internet Explorer\\* indicates that the rule affects all files and subfolders within the Internet Explorer folder.

AppLocker uses path variables for well-known directories in Windows. Path variables aren't environment variables. The AppLocker engine can only interpret AppLocker path variables. The following table details these path variables.

| Windows directory or drive | AppLocker path variable | Windows environment variable |
| --- | --- | --- |
| Windows | %WINDIR% | %SystemRoot% |
| System32 and sysWOW64 | %SYSTEM32% | %SystemDirectory% |
| Windows installation directory | %OSDRIVE% | %SystemDrive% |
| Program Files | %PROGRAMFILES% | %ProgramFiles% and %ProgramFiles(x86)% |
| Removable media (for example, CD or DVD) | %REMOVABLE% |  |
| Removable storage device (for example, USB flash drive) | %HOT% |  |

For an overview of the three types of AppLocker rule conditions and their advantages and disadvantages of each, see [Understanding AppLocker rule condition types](understanding-applocker-rule-condition-types).
