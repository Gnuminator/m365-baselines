---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-migrate-user-accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "vEPVTMmjF+Du8FtcFLNXcDaW2W8="
last_modified: Sat, 05 Dec 2026 09:00:24 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-migrate-user-accounts
sha256: 899d7b8f75d5a2c50354402e6228c758cd8807c4627228f88f172b4063dc4338
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Migrate User Accounts

By default, all users are migrated. The only way to specify which users to include and exclude is on the command line by using the [ScanState User options](usmt-scanstate-syntax#user-options) and the [LoadState User options](usmt-loadstate-syntax#user-options). Users can't be specified in the migration XML files or by using the `Config.xml` file.

## To migrate all user accounts and user settings

Links to detailed explanations of commands are available in the Related articles section.

1. Sign into the source computer as an administrator.
2. Enter the following `ScanState.exe` command line in a command prompt window:

    ```cmd
    ScanState.exe \\server\share\migration\mystore /i:MigDocs.xml /i:MigApp.xml /o
    ```
3. Sign into the destination computer as an administrator.
4. Enter one of the following `LoadState.exe` command lines in a command prompt window:

    - If migrating domain accounts, enter:

        ```cmd
        LoadState.exe  \\server\share\migration\mystore /i:MigDocs.xml /i:MigApp.xml
        ```
    - If migrating local accounts along with domain accounts, enter:

        ```cmd
        LoadState.exe  \\server\share\migration\mystore /i:MigDocs.xml /i:MigApp.xml /lac /lae
        ```

        Note

        The `/lae` option doesn't need to be specified, which enables the account that was created with the `/lac` option. Instead, create a disabled local account by specifying only the `/lac` option, and then a local administrator needs to enable the account on the destination computer.

## To migrate two domain accounts (User1 and User2)

Links to detailed explanations of commands are available in the Related articles section.

1. Sign into the source computer as an administrator.
2. Enter the following `ScanState.exe` command line in a command prompt window:

    ```cmd
    ScanState.exe \\server\share\migration\mystore /ue:*\* /ui:contoso\user1 /ui:fabrikam\user2 /i:MigDocs.xml /i:MigApp.xml /o
    ```
3. Sign into the destination computer as an administrator.
4. Enter the following `LoadState.exe` command line in a command prompt window:

    ```cmd
    LoadState.exe  \\server\share\migration\mystore /i:MigDocs.xml /i:MigApp.xml
    ```

## To migrate two domain accounts (User1 and User2) and move both accounts from the Contoso domain to the Fabrikam domain

Links to detailed explanations of commands are available in the Related articles section.

1. Sign into the source computer as an administrator.
2. Enter the following `ScanState.exe` command line in a command prompt window:

    ```cmd
    ScanState.exe \\server\share\migration\mystore /ue:*\* /ui:contoso\user1 /ui:contoso\user2 /i:MigDocs.xml /i:MigApp.xml /o
    ```
3. Sign into the destination computer as an administrator.
4. Enter the following `LoadState.exe` command line in a command prompt window:

    ```cmd
    LoadState.exe  \\server\share\migration\mystore /mu:contoso\user1:fabrikam\user1 /mu:contoso\user2:fabrikam\user2 /i:MigDocs.xml /i:MigApp.xml
    ```
