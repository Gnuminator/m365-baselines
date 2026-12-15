---
source: https://learn.microsoft.com/windows/client-management/mdm/office-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "gafh7OazbCnayUoP9fcTw/OUSmw="
last_modified: Fri, 04 Dec 2026 05:46:50 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/office-csp
sha256: 9263f9390664a77a4298337f8b65438062ef1d57d47f747263052f6538a5d9a9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Office CSP

The Office configuration service provider (CSP) enables a Microsoft Office client to be installed on a device via the Office Deployment Tool (ODT). For more information, see [Configuration options for the Office Deployment Tool](/en-us/deployoffice/office-deployment-tool-configuration-options) and [Add Microsoft 365 Apps to Windows devices with Microsoft Intune](/en-us/mem/intune/apps/apps-add-office365).

The following list shows the Office configuration service provider nodes:

- ./Device/Vendor/MSFT/Office
    - Installation
        - {id}
            - FinalStatus
            - Install
            - Status
        - CurrentStatus
- ./User/Vendor/MSFT/Office
    - Installation
        - {id}
            - FinalStatus
            - Install
            - Status
        - CurrentStatus

## Device/Installation

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Office/Installation
```

Installation options for the office CSP.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### Device/Installation/{id}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Office/Installation/{id}
```

A unique identifier which represents the installation instance id.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | UniqueName: A unique identifier which represents the installation instance id. |

#### Device/Installation/{id}/FinalStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1809 [10.0.17763] and later |

```Device
./Device/Vendor/MSFT/Office/Installation/{id}/FinalStatus
```

Final Office 365 installation status.

- When Office CSP is triggered to install, it will first check if the FinalStatus node exists or not. If the node exists, delete it.
- When Office installation reaches any terminal states (either success or failure), this node is created that contains the following values:
    - When status = 0: 70 (succeeded)
    - When status != 0: 60 (failed)

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

#### Device/Installation/{id}/Install

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Office/Installation/{id}/Install
```

The install action will install office given the configuration in the data. The string data is the xml configuration to use in order to install office.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Exec, Get |

#### Device/Installation/{id}/Status

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```Device
./Device/Vendor/MSFT/Office/Installation/{id}/Status
```

The installation status of the CSP.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

### Device/Installation/CurrentStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```Device
./Device/Vendor/MSFT/Office/Installation/CurrentStatus
```

The current Office 365 installation status on the machine.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get |

## User/Installation

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```User
./User/Vendor/MSFT/Office/Installation
```

Installation options for the office CSP.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### User/Installation/{id}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```User
./User/Vendor/MSFT/Office/Installation/{id}
```

A unique identifier which represents the installation instance id.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | UniqueName: A unique identifier which represents the installation instance id. |

#### User/Installation/{id}/FinalStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1809 [10.0.17763] and later |

```User
./User/Vendor/MSFT/Office/Installation/{id}/FinalStatus
```

Final Office 365 installation status.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

#### User/Installation/{id}/Install

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```User
./User/Vendor/MSFT/Office/Installation/{id}/Install
```

The install action will install office given the configuration in the data. The string data is the xml configuration to use in order to install office.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Exec, Get |

#### User/Installation/{id}/Status

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1703 [10.0.15063] and later |

```User
./User/Vendor/MSFT/Office/Installation/{id}/Status
```

The installation status of the CSP.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Get |

### User/Installation/CurrentStatus

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1709 [10.0.16299] and later |

```User
./User/Vendor/MSFT/Office/Installation/CurrentStatus
```

The current Office 365 installation status on the machine.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Get |

## Examples

Sample SyncML to install Microsoft 365 Apps for business Retail from current channel.

```xml
<SyncML xmlns="SYNCML:SYNCML1.2">
  <SyncBody>
    <Exec>
      <CmdID>7</CmdID>
        <Item>
          <Target>
            <LocURI>./Vendor/MSFT/Office/Installation/0AA79349-F334-4859-96E8-B4AB43E9FEA0/install</LocURI>
          </Target>
          <Meta>
            <Format xmlns="syncml:metinf">chr</Format>
          </Meta>
          <Data>&lt;Configuration&gt;&lt;Add OfficeClientEdition=&quot;32&quot; Channel=&quot;Current&quot;&gt;&lt;Product ID=&quot;O365BusinessRetail&quot;&gt;&lt;Language ID=&quot;en-us&quot; /&gt;&lt;/Product&gt;&lt;/Add&gt;&lt;Display Level=&quot;None&quot; AcceptEULA=&quot;TRUE&quot; /&gt;&lt;/Configuration&gt;</Data>
        </Item>
    </Exec>
    <Final/>
  </SyncBody>
</SyncML>
```

To uninstall the Office 365 from the system:

```xml
<SyncML xmlns="SYNCML:SYNCML1.2">
  <SyncBody>
    <Exec>
      <CmdID>7</CmdID>
        <Item>
          <Target>
            <LocURI>./Vendor/MSFT/Office/Installation/E24B23D8-94A8-4997-9E6E-8FF25025845B/install</LocURI>
          </Target>
          <Meta>
            <Format xmlns="syncml:metinf">chr</Format>
          </Meta>
          <Data>&lt;Configuration&gt;&lt;Remove All=&quot;TRUE&quot;/&gt;&lt;Display Level=&quot;None&quot; AcceptEULA=&quot;TRUE&quot; /&gt;&lt;/Configuration&gt;</Data>
        </Item>
    </Exec>
    <Final/>
  </SyncBody>
</SyncML>
```

To get the current status of Office 365 on the device.

```xml
<SyncML xmlns="SYNCML:SYNCML1.2">
  <SyncBody>
    <Get>
      <CmdID>7</CmdID>
      <Item>
        <Target>
          <LocURI>./Vendor/MSFT/Office/Installation/CurrentStatus</LocURI>
        </Target>
      </Item>
    </Get>
    <Final />
  </SyncBody>
</SyncML>
```

## Status code

| Status | Description | Comment |
| --- | --- | --- |
| 0 | Installation succeeded | OK |
| 997 | Installation in progress |  |
| 13 | ERROR\_INVALID\_DATA Cannot verify signature of the downloaded Office Deployment Tool (ODT) | Failure |
| 1460 | ERROR\_TIMEOUT Failed to download ODT | Failure |
| 1602 | ERROR\_INSTALL\_USEREXIT User canceled the installation | Failure |
| 1603 | ERROR\_INSTALL\_FAILURE Failed any pre-req check.- SxS (Tried to install when 2016 MSI is installed)<br>- Bit mismatch between the currently installed Office and the Office that was attempting to be installed (such as when you try to install a 32-bit version while 64-bit version is currently installed.) | Failure |
| 17000 | ERROR\_PROCESSPOOL\_INITIALIZATION Failed to start C2RClient | Failure |
| 17001 | ERROR\_QUEUE\_SCENARIO Failed to queue installation scenario in C2RClient | Failure |
| 17002 | ERROR\_COMPLETING\_SCENARIO Failed to complete the process. Possible reasons:- Installation canceled by user<br>- Installation canceled by another installation<br>- Out of disk space during installation<br>- Unknown language ID | Failure |
| 17003 | ERROR\_ANOTHER\_RUNNING\_SCENARIO Another scenario is running | Failure |
| 17004 | ERROR\_COMPLETING\_SCENARIO\_NEED\_CLEAN\_UP Possible reasons:- Unknown SKUs<br>- Content doesn't exist on CDN<br>- Such as trying to install an unsupported LAP, like zh-sg<br>- CDN issue that content is not available<br>- Signature check issue, such as failed the signature check for Office content<br>- User canceled | Failure |
| 17005 | ERROR\_SCENARIO\_CANCELLED\_AS\_PLANNED | Failure |
| 17006 | ERROR\_SCENARIO\_CANCELLED Blocked update by running apps | Failure |
| 17007 | ERROR\_REMOVE\_INSTALLATION\_NEEDED The client is requesting client clean-up in a "Remove Installation" scenario | Failure |
| 17100 | ERROR\_HANDLING\_COMMAND\_LINE C2RClient command-line error | Failure |
| 0x80004005 | E\_FAIL ODT cannot be used to install Volume license | Failure |
| 0x8000ffff | E\_UNEXPECTED Tried to uninstall when there is no C2R Office on the machine. | Failure |
