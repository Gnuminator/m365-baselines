---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-recognized-environment-variables
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "fEijMlF4nJqy592I5qZJRDt/RUk="
last_modified: Sat, 05 Dec 2026 01:11:11 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-recognized-environment-variables
sha256: dc791f58ea3e96d2cea67f216e4cdc3cec818cc1e864154e2eb3a86023fa4606
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Recognized environment variables

When the XML files `MigDocs.xml`, `MigApp.xml`, and `MigUser.xml` are used, the environment variables can be used to identify folders that can be different on different computers. Constant special item ID list (CSIDL) values provide a way to identify folders that applications use frequently but could have different names or locations on any given computer. For example, the **Documents** folder could be `C:\Users\<Username>\Documents` on one computer and `C:\Users\<Username>\My Documents` on another. The asterisk (\*) wildcard character can be used in the `MigUser.xml`, `MigApp.xml` and `MigDoc.xml` files. However, the asterisk (\*) wildcard character can't be used in the `Config.xml` file.

## Variables that are processed for the operating system and in the context of each user

These variables can be used within sections in the **.xml** files with `context=UserAndSystem`, `context=User`, and `context=System`.

| Variable | Explanation |
| --- | --- |
| *ALLUSERSAPPDATA* | Same as **CSIDL\_COMMON\_APPDATA**. |
| *ALLUSERSPROFILE* | Refers to `%PROFILESFOLDER%\Public` or `%PROFILESFOLDER%\all users`. |
| *COMMONPROGRAMFILES* | Same as **CSIDL\_PROGRAM\_FILES\_COMMON**. |
| *COMMONPROGRAMFILES*(X86) | Refers to the `C:\Program Files (x86)\Common Files` folder on 64-bit systems. |
| *CSIDL\_COMMON\_ADMINTOOLS* | Version 10.0. The file-system directory that contains administrative tools for all users of the computer. |
| *CSIDL\_COMMON\_ALTSTARTUP* | The file-system directory that corresponds to the non-localized Startup program group for all users. |
| *CSIDL\_COMMON\_APPDATA* | The file-system directory that contains application data for all users. A typical path Windows is `C:\ProgramData`. |
| *CSIDL\_COMMON\_DESKTOPDIRECTORY* | The file-system directory that contains files and folders that appear on the desktop for all users. A typical path is `C:\Users\Public\Desktop`. |
| *CSIDL\_COMMON\_DOCUMENTS* | The file-system directory that contains documents that are common to all users. A typical path is `C:\Users\Public\Documents`. |
| *CSIDL\_COMMON\_FAVORITES* | The file-system directory that serves as a common repository for favorites common to all users. A typical path is C:\Users\Public\Favorites. |
| *CSIDL\_COMMON\_MUSIC* | The file-system directory that serves as a repository for music files common to all users. A typical path is `C:\Users\Public\Music`. |
| *CSIDL\_COMMON\_PICTURES* | The file-system directory that serves as a repository for image files common to all users. A typical path is `C:\Users\Public\Pictures`. |
| *CSIDL\_COMMON\_PROGRAMS* | The file-system directory that contains the directories for the common program groups that appear on the **Start** menu for all users. A typical path is `C:\ProgramData\Microsoft\Windows\Start Menu\Programs`. |
| *CSIDL\_COMMON\_STARTMENU* | The file-system directory that contains the programs and folders that appear on the **Start** menu for all users. A typical path in Windows is `C:\ProgramData\Microsoft\Windows\Start Menu`. |
| *CSIDL\_COMMON\_STARTUP* | The file-system directory that contains the programs that appear in the Startup folder for all users. A typical path is `C:\ProgramData\Microsoft\Windows\Start Menu\Programs\Startup`. |
| *CSIDL\_COMMON\_TEMPLATES* | The file-system directory that contains the templates that are available to all users. A typical path is `C:\ProgramData\Microsoft\Windows\Templates`. |
| *CSIDL\_COMMON\_VIDEO* | The file-system directory that serves as a repository for video files common to all users. A typical path is `C:\Users\Public\Videos`. |
| *CSIDL\_DEFAULT\_APPDATA* | Refers to the `Appdata` folder inside `%DEFAULTUSERPROFILE%`. |
| C*SIDL\_DEFAULT\_LOCAL\_APPDATA* | Refers to the local `Appdata` folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_COOKIES* | Refers to the Cookies folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_CONTACTS* | Refers to the Contacts folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_DESKTOP* | Refers to the Desktop folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_DOWNLOADS* | Refers to the Downloads folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_FAVORITES* | Refers to the Favorites folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_HISTORY* | Refers to the History folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_INTERNET\_CACHE* | Refers to the Internet Cache folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_PERSONAL* | Refers to the Personal folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_MYDOCUMENTS* | Refers to the Documents folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_MYPICTURES* | Refers to the Pictures folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_MYMUSIC* | Refers to the Music folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_MYVIDEO* | Refers to the Videos folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_RECENT* | Refers to the Recent folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_SENDTO* | Refers to the Send To folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_STARTMENU* | Refers to the Start Menu folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_PROGRAMS* | Refers to the Programs folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_STARTUP* | Refers to the Startup folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_TEMPLATES* | Refers to the Templates folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_DEFAULT\_QUICKLAUNCH* | Refers to the Quick Launch folder inside `%DEFAULTUSERPROFILE%`. |
| *CSIDL\_FONTS* | A virtual folder containing fonts. A typical path is `C:\Windows\Fonts`. |
| *CSIDL\_PROGRAM\_FILESX86* | The Program Files folder on 64-bit systems. A typical path is `C:\Program Files (x86)`. |
| *CSIDL\_PROGRAM\_FILES\_COMMONX86* | A folder for components that are shared across applications on 64-bit systems. A typical path is `C:\Program Files (x86)\Common`. |
| *CSIDL\_PROGRAM\_FILES* | The Program Files folder. A typical path is `C:\Program Files`. |
| *CSIDL\_PROGRAM\_FILES\_COMMON* | A folder for components that are shared across applications. A typical path is `C:\Program Files\Common`. |
| *CSIDL\_RESOURCES* | The file-system directory that contains resource data. A typical path is `C:\Windows\Resources`. |
| *CSIDL\_SYSTEM* | The Windows System folder. A typical path is `C:\Windows\System32`. |
| *CSIDL\_WINDOWS* | The Windows directory or system root path. This value corresponds to the `%WINDIR%` or `%SYSTEMROOT%` environment variables. A typical path is `C:\Windows`. |
| *DEFAULTUSERPROFILE* | Refers to the value in `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList [DefaultUserProfile]`. |
| *PROFILESFOLDER* | Refers to the value in `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList [ProfilesDirectory]`. |
| *PROGRAMFILES* | Same as **CSIDL\_PROGRAM\_FILES**. |
| *PROGRAMFILES(X86)* | Refers to the `C:\Program Files (x86)` folder on 64-bit systems. |
| *SYSTEM* | Refers to `%WINDIR%\system32`. |
| *SYSTEM16* | Refers to `%WINDIR%\system`. |
| *SYSTEM32* | Refers to `%WINDIR%\system32`. |
| *SYSTEMDRIVE* | The drive that holds the Windows folder. This value is a drive name and not a folder name (`C:` not `C:\`). |
| *SYSTEMPROFILE* | Refers to the value in `HKLM\SOFTWARE\Microsoft\Windows NT\CurrentVersion\ProfileList\S-1-5-18 [ProfileImagePath]`. |
| *SYSTEMROOT* | Same as **WINDIR**. |
| *WINDIR* | Refers to the Windows folder located on the system drive. |

## Variables that are recognized only in the user context

These variables can be used in the **.xml** files within sections with `context=User` and `context=UserAndSystem`.

| Variable | Explanation |
| --- | --- |
| *APPDATA* | Same as **CSIDL\_APPDATA**. |
| *CSIDL\_ADMINTOOLS* | The file-system directory that is used to store administrative tools for an individual user. The Microsoft Management Console (MMC) saves customized consoles to this directory, which roams with the user profile. |
| *CSIDL\_ALTSTARTUP* | The file-system directory that corresponds to the user's non-localized Startup program group. |
| *CSIDL\_APPDATA* | The file-system directory that serves as a common repository for application-specific data. A typical path is `C:\Users\<username>\AppData\Roaming`. |
| *CSIDL\_BITBUCKET* | The virtual folder that contains the objects in the user's Recycle Bin. |
| *CSIDL\_CDBURN\_AREA* | The file-system directory acting as a staging area for files waiting to be written to CD. A typical path is `C:\Users\<username>\AppData\Local\Microsoft\Windows\MasteredBurning\Disc Burning`. |
| *CSIDL\_CONNECTIONS* | The virtual folder representing Network Connections that contains network and dial-up connections. |
| *CSIDL\_CONTACTS* | This value refers to the Contacts folder in **%CSIDL\_PROFILE%**. |
| *CSIDL\_CONTROLS* | The virtual folder that contains icons for the Control Panel items. |
| *CSIDL\_COOKIES* | The file-system directory that serves as a common repository for Internet cookies. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Cookies`. |
| *CSIDL\_DESKTOP* | The virtual folder representing the Windows desktop. |
| *CSIDL\_DESKTOPDIRECTORY* | The file-system directory used to physically store file objects on the desktop, which shouldn't be confused with the desktop folder itself. A typical path is `C:\Users\<username>\Desktop`. |
| *CSIDL\_DRIVES* | The virtual folder representing **This PC** that contains everything on the local computer: storage devices, printers, and Control Panel. The folder could also contain mapped network drives. |
| *CSIDL\_FAVORITES* | The file-system directory that serves as a common repository for the user's favorites. A typical path is `C:\Users\<username>\Favorites`. |
| *CSIDL\_HISTORY* | The file-system directory that serves as a common repository for Internet history items. |
| *CSIDL\_INTERNET* | A virtual folder for Internet Explorer. |
| *CSIDL\_INTERNET\_CACHE* | The file-system directory that serves as a common repository for temporary Internet files. A typical path is `C:\Users\<username>\AppData\Local\Microsoft\Windows\Temporary Internet Files` |
| *CSIDL\_LOCAL\_APPDATA* | The file-system directory that serves as a data repository for local, non-roaming applications. A typical path is `C:\Users\<username>\AppData\Local`. |
| *CSIDL\_MYDOCUMENTS* | The virtual folder representing the **Documents** folder.A typical path is `C:\Users\<username>\Documents`. |
| *CSIDL\_MYMUSIC* | The file-system directory that serves as a common repository for music files. A typical path is `C:\Users\<username>\Music`. |
| *CSIDL\_MYPICTURES* | The file-system directory that serves as a common repository for image files. A typical path is `C:\Users\<username>\Pictures`. |
| *CSIDL\_MYVIDEO* | The file-system directory that serves as a common repository for video files. A typical path is `C:\Users\<username>\Videos`. |
| *CSIDL\_NETHOOD* | A file-system directory that contains the link objects that could exist in the **Network** virtual folder. It isn't the same as *CSIDL\_NETWORK*, which represents the network namespace root. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Network Shortcuts`. |
| *CSIDL\_NETWORK* | A virtual folder representing the **Network** desktop item, the root of the network namespace hierarchy. |
| *CSIDL\_PERSONAL* | The virtual folder representing the **&lt;User&gt;** desktop item. This value is equivalent to **CSIDL\_MYDOCUMENTS**. A typical path is `C:\User\<username>\Documents`. |
| *CSIDL\_PLAYLISTS* | The virtual folder used to store play albums, typically `C:\Users\<username>\Music\Playlists`. |
| *CSIDL\_PRINTERS* | The virtual folder that contains installed printers. |
| *CSIDL\_PRINTHOOD* | The file-system directory that contains the link objects that can exist in the Printers virtual folder. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Printer Shortcuts`. |
| *CSIDL\_PROFILE* | The user's profile folder. A typical path is `C:\Users\<username>`. |
| *CSIDL\_PROGRAMS* | The file-system directory that contains the user's program groups, which are themselves file-system directories. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Start Menu\Programs`. |
| *CSIDL\_RECENT* | The file-system directory that contains shortcuts to the user's most recently used documents. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Recent`. |
| *CSIDL\_SENDTO* | The file-system directory that contains **Send To** menu items. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\SendTo`. |
| *CSIDL\_STARTMENU* | The file-system directory that contains **Start** menu items. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Start Menu`. |
| *CSIDL\_STARTUP* | The file-system directory that corresponds to the user's Startup program group. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Start Menu\Programs\Startup`. |
| *CSIDL\_TEMPLATES* | The file-system directory that serves as a common repository for document templates. A typical path is `C:\Users\<username>\AppData\Roaming\Microsoft\Windows\Templates`. |
| *HOMEPATH* | Same as the standard environment variable. |
| *TEMP* | The temporary folder on the computer. A typical path is `%USERPROFILE%\AppData\Local\Temp`. |
| *TMP* | The temporary folder on the computer. A typical path is `%USERPROFILE%\AppData\Local\Temp`. |
| *USERPROFILE* | Same as **CSIDL\_PROFILE**. |
| *USERSID* | Represents the current user-account security identifier (SID). For example, `S-1-5-21-1714567821-1326601894-715345443-1026`. |
