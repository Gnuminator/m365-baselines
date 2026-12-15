---
source: https://learn.microsoft.com/entra/global-secure-access/tutorial-private-access-connector-setup
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "X0iPjtL/IHBUnPsXHRERnU7r2mM="
last_modified: Sat, 05 Dec 2026 09:50:59 GMT
learn_updated_at: 2026-12-02T23:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/global-secure-access/tutorial-private-access-connector-setup
sha256: 85493fc1a44053f1fc5dd39df95de5fb203d903215c6aed6284f37df2c004b6f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Tutorial: Set up the Private Network Connector - Microsoft Entra Private Access

This tutorial establishes the foundation for the remaining Private Access tutorials by confirming your prerequisite setup, installing the Private Network Connector on a server, validating registration in the portal, and moving the connector into a dedicated connector group.

In this tutorial, you learn how to:

- Confirm environment and prerequisites
- Install Private Network Connector software on the server
- Verify connector registration in the Microsoft Entra admin center
- Create a new connector group
- Move the connector out of the default group

## Sample walkthrough video

This video covers most steps across the Private Access tutorials including connector installation, configuration of Quick Access, Private DNS, app segmentation, and client connectivity.

## Background

Before configuring any Microsoft Entra Private Access applications, you should validate your test environment meets the prerequisites and deploy at least one Private Network Connector. The connector is the bridge between Microsoft's service edge and your internal resources and uses only outbound connectivity from your internal network.

## Key concepts

Tip

**Why connector setup matters:** The Private Network Connector enables secure access to private resources without exposing inbound ports.

- Connector servers initiate outbound connections to Microsoft.
- Connector groups let you control routing and segment applications by environment.
- Using a dedicated Connector group helps prevent unintended connectivity problems while simplifying future app segmentation and troubleshooting.

### Step 1: Confirm environment and prerequisites

1. Validate your server meets the [minimum requirements](how-to-configure-connectors#windows-server) such as .NET and TLS versions.
2. Confirm the server can access the [required outbound URLs](how-to-configure-connectors#allow-access-to-urls) on ports 80 and 443.
3. Confirm your connector server can reach the target private resource (for example, a file share or internal web app) and can resolve DNS for the target resource.

Important

You need both components before proceeding: (1) a connector server and (2) at least one private resource that the connector server can reach.

### Step 2: Install Private Network Connector software

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com/) as a **Global Secure Access Administrator**.
2. Browse to **Global Secure Access** &gt; **Connect** &gt; **Connectors and sensors**.
3. Select **Download connector service**.
4. Copy the downloaded package to your connector server (if you didn't download it directly).
5. On the connector server, run the installer with local administrator privileges.
6. Complete sign-in when prompted using an account with the Application Admin role.
7. Wait for installation and registration to complete.
8. Run the Connector Diagnostics to verify proper connectivity and function.
    - You can launch of the Connector Diagnostics from the system tray or directly from `C:/Program Files/Microsoft Entra Private Network Connector/ConnectorDiagnosticsTool.exe`.

[![Screenshot of the Connector Diagnostics Health Check tab showing that all eight checks passed.](media/tutorial-private-access-connector-setup/connector-health-check.png)](media/tutorial-private-access-connector-setup/connector-health-check.png#lightbox)

### Step 3: Verify connector registration in the Microsoft Entra admin center

1. Return to **Global Secure Access** &gt; **Connect** &gt; **Connectors and sensors**.
2. Confirm your newly installed connector appears in the connector list.
3. Verify connector status shows as **Active**.
4. Open the connector details and confirm key metadata such as:
    - Machine Name
    - External IP
    - Version

Note

Newly registered connectors typically become visible in the portal within a couple of minutes but can take up to 10 minutes. Refresh the page if the connector doesn't appear immediately.

### Step 4: Create a new connector group

1. In **Global Secure Access** &gt; **Connect** &gt; **Connectors and sensors**, select **New Connector Group**.
2. Enter a name such as `PA-Tutorial-Connectors`.
3. Open the **Connectors** menu and check the box for the connector you just installed.
4. Select the appropriate Country/Region.
5. Select **Save**.

Tip

You've now moved your new connector out of the default group. Newly added connector servers are always initially added to the default group. For this reason, it's best practice to *not* use it for application traffic. Newly added servers would immediately start serving traffic requests but might not have line of sight to the resource.

Note

Private Network Connectors support multi-geo configuration which allows traffic to be routed using the Microsoft Entra SSE backend that is regionally closer to the application. If you do not specify a Country/Region for the connector group it will use the tenant default which could impact network performance. Note that Quick Access does not support multi-geo and is always routed to the same regional backend as the tenant.

![Diagram that illustrates how Multi-Geo support routes traffic with Microsoft Entra private network connectors.](media/tutorial-private-access-connector-setup/multi-geo-connector-routing.png)

## What you learned

In this exercise, you accomplished the following:

- **Validated your Private Access foundation** - You confirmed server/resource prerequisites.
- **Installed and registered a Private Network Connector** - You established the path for private app access without opening any inbound ports to your network.
- **Verified connector health in the Microsoft Entra admin center** - You confirmed the service can manage and monitor your connector.
- **Implemented connector group organization** - You created a custom connector group and moved the connector out of the Default connector group.

Connector readiness is a hard dependency for successful private resource access in all remaining tutorials.
