---
source: https://learn.microsoft.com/purview/upgrade-scanner-migrate
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "BLBmqJk3e0Xy4Kn/MCojvkq7/Ao="
last_modified: Wed, 09 Dec 2026 06:50:46 GMT
learn_updated_at: 2026-12-08T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/purview/upgrade-scanner-migrate
sha256: 642f6649c063360dc133eaa9dc254b8a264e799e22313b983534862b229c6af7
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Upgrade the Microsoft Purview Information Protection scanner

Use the following instructions to upgrade the [information protection scanner](deploy-scanner) to the latest version from the [Microsoft Purview Information Protection client](information-protection-client):

- From the Azure Information Protection unified labeling client (2.x)
- From a previous version of the scanner from the [Microsoft Purview Information Protection client](information-protection-client) (3.x)

For the latest release information and support timelines for each version, see [Microsoft Purview Information Protection client - Release management and supportability](information-protection-client).

## Upgrade the scanner from the Azure Information Protection client (version 2.x)

Important

Upgrading the Microsoft Purview Information Protection scanner from client version 2.x to version 3.x requires additional and specific steps because service names and other components are renamed.

To avoid misconfigurations that can result in the scanner no longer working, make sure you follow each step that follows.

1. On any scanner node in the cluster, run the following command and make a note of the SQL database name and cluster:

    ```PowerShell
    Get-AIPScannerConfiguration
    ```
2. Get ready to install the new version of the scanner on each node in the cluster by stopping the scanner service:

    ```PowerShell
    Net Stop AIPScanner
    ```
3. Uninstall the existing scanner service:

    ```PowerShell
    Uninstall-AIPScanner
    ```
4. Restart the Windows server computer to completely remove the service.
5. Uninstall version 2.x of the Azure Information Protection unified labeling client.
6. [Install version 3.x of the Microsoft Purview Information Protection client](information-protection-client#install-or-upgrade-the-information-protection-client)
7. Install the scanner from the information protection client:

    ```PowerShell
    Install-Scanner -SqlServerInstance  <SQL\InstanceName>  -Cluster <cluster-name>
    ```

    For example, to upgrade the scanner that uses the SQL Server instance named SCANNER that runs on the server named SQLSERVER1 and uses the cluster name of EU as the database for the scanner configuration:

    ```PowerShell
    Install-Scanner -SqlServerInstance SQLSERVER1\SCANNER -Cluster EU
    ```

    For more details and other examples that include using the SQL Server default instance and SQL Server Express, see the examples from [Install-Scanner](/en-us/powershell/module/purviewinformationprotection/install-scanner#examples).
8. Stop the scanner service:

    ```PowerShell
    Net Stop MIPScanner
    ```
9. Update the scanner database: On one scanner node, run the following command:

    ```PowerShell
    Update-ScannerDatabase
    ```
10. Start the scanner service on the Windows server computer.
11. For each node in the cluster, start the scanner service:

    ```PowerShell
    Net Start MIPScanner
    ```

The scanner is now upgraded for the Microsoft Purview Information Protection client and ready to resume any scanning jobs that are configured.

## Upgrade a previous version of the scanner from the information protection client (version 3.x)

Use the following instructions to upgrade the scanner from an earlier version from the Microsoft Purview Information Protection client (version 3.x).

For example, you're upgrading from a preview version of the Microsoft Purview Information Protection client to a general availability (GA) version. Or, you're upgrading from a GA version of the Microsoft Purview Information Protection client to the latest version of this client.

1. Get ready to install the new version of the scanner on each node in the cluster by stopping the scanner service:

    ```PowerShell
    Net Stop MIPScanner
    ```
2. [Install the latest version of the Microsoft Purview Information Protection client](information-protection-client#install-or-upgrade-the-information-protection-client).
3. Update the scanner database: On one scanner node, run the following command:

    ```PowerShell
    Update-ScannerDatabase
    ```
4. Start the scanner service on the Windows server computer.
5. For each node in the cluster, start the scanner service:

    ```PowerShell
    Net Start MIPScanner
    ```

The scanner is now upgraded to the latest version from the Microsoft Purview Information Protection client and ready to resume any scanning jobs that are configured.
