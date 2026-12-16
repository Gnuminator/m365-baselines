---
source: https://learn.microsoft.com/defender-cloud-apps/discovery-kubernetes
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "8ebF8XHFmryfMWHkBekdCLgXW38="
last_modified: Mon, 14 Dec 2026 13:37:58 GMT
learn_updated_at: 2026-12-14T08:35:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/defender-cloud-apps/discovery-kubernetes
sha256: dc70ed1c7667fc330d449aaa3412d4f95449ed8e22787ac5ab8b0b7fcc19ba78
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure automatic log upload using Azure Kubernetes Service - Microsoft Defender for Cloud Apps

This article describes how to configure automatic log upload for continuous reports in Defender for Cloud Apps using a Docker container on Azure Kubernetes Service (AKS).

Note

Microsoft Defender for Cloud Apps is now part of [Microsoft Defender XDR](https://security.microsoft.com), which correlates signals from across the Microsoft Defender suite and provides incident-level detection, investigation, and powerful response capabilities. For more information, see [Microsoft Defender for Cloud Apps in Microsoft Defender XDR](/en-us/microsoft-365/security/defender/microsoft-365-security-center-defender-cloud-apps).

## Setup and configuration

1. Sign into the Defender portal and select **Settings &gt; Cloud Apps &gt; Cloud Discovery &gt; Automatic log upload**.
2. Make sure that you have a data source defined on the **Data sources** tab. If you don't, select **Add a data source** to add one.
3. Select the **Log collectors** tab, which lists all the log collectors deployed on your tenant.
4. Select the **Add log collector** link. Then, in the **Create log collector** dialog enter:

    | Field | Description |
    | --- | --- |
    | **Name** | Enter a meaningful name, based on key information that the log collector uses, such as your internal naming standard or a site location. |
    | **Host IP address or FQDN** | Enter your log collector's host machine or virtual machine (VM) IP address. Make sure that your syslog service or firewall can access the IP address / FQDN you enter. |
    | **Data source(s)** | Select the data source you want to use. If you're using multiple data sources, the selected source is applied to a separate port so that the log collector can continue to send data consistently. For example, the following list shows examples of data source and port combinations: - Palo Alto: 601 - CheckPoint: 602 - ZScaler: 603 |
5. Select **Create** to show further instructions on the screen for your specific situation.
6. Go to your AKS cluster configuration and run:

    ```AzureCLI
    kubectl config use-context <name of AKS cluster>
    ```
7. Run the helm command using the following syntax:

    ```AzureCLI
    helm install <release-name> oci://mcr.microsoft.com/mcas/helmchart/logcollector-chart --version 1.0.5 --set inputString="<generated id> ",env.PUBLICIP="<public ip>",env.SYSLOG="true",env.COLLECTOR="<collector-name>",env.CONSOLE="<Console-id>",env.INCLUDE_TLS="on" --set-file ca=<absolute path of ca.pem file> --set-file serverkey=<absolute path of server-key.pem file> --set-file servercert=<absolute path of server-cert.pem file> --set replicas=<no of replicas> -n <namespace>
    ```

    Find the values for the helm command using the docker command used when the collector is configured. For example:

    ```azurecli
    (echo <Generated ID>) | docker run --name SyslogTLStest
    ```

When successful, the logs show pulling an image from mcr.microsoft.com and continuing to create blobs for the container.
