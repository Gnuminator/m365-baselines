---
source: https://learn.microsoft.com/windows/client-management/mdm/agentgovernance-csp
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "y3ZppV062bQMHybW9aWYMNthmB4="
last_modified: Mon, 07 Dec 2026 19:00:02 GMT
learn_updated_at: 2026-12-07T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/agentgovernance-csp
sha256: 50a125439336119350a49cda7b34110310e62c29330075c71e48bc198cb88516
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# AgentGovernance CSP

![Logo of Windows Insider.](images/insider.png)

Important

This CSP contains some settings that are under development and only applicable for [Windows Insider Preview builds](/en-us/windows-insider/). These settings are subject to change and may have dependencies on other features or services in preview.

The following list shows the AgentGovernance configuration service provider nodes:

- ./Device/Vendor/MSFT/AgentGovernance
    - Policy
        - {AgentId}
            - SandboxPolicy
    - ProfileConfig
        - {ProfileID}
            - ResourcePolicy
- ./User/Vendor/MSFT/AgentGovernance
    - AgentUsers
        - {AgentId}
            - AgentProfileIds
                - {AgentUserProfileId}
            - ClientId
            - PFN
    - Policy
        - {AgentId}
            - SandboxPolicy
    - ProfileConfig
        - {ProfileID}
            - ResourcePolicy

## Device/Policy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/AgentGovernance/Policy
```

Container node for Agent Governance policy definitions.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### Device/Policy/{AgentId}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/AgentGovernance/Policy/{AgentId}
```

Dynamic node keyed by a human-readable management name for one caller policy.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

#### Device/Policy/{AgentId}/SandboxPolicy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/AgentGovernance/Policy/{AgentId}/SandboxPolicy
```

Complete Agent Governance executable policy JSON for the specified management object.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## Device/ProfileConfig

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/AgentGovernance/ProfileConfig
```

Container node for agent governance policy profiles.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### Device/ProfileConfig/{ProfileID}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/AgentGovernance/ProfileConfig/{ProfileID}
```

Dynamic node keyed by a server-generated agent policy profile identifier.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

#### Device/ProfileConfig/{ProfileID}/ResourcePolicy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```Device
./Device/Vendor/MSFT/AgentGovernance/ProfileConfig/{ProfileID}/ResourcePolicy
```

JSON payload for the specified agent policy profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## User/AgentUsers

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/AgentUsers
```

Container node for agent user profile associations. Available in the user scope only.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### User/AgentUsers/{AgentId}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/AgentUsers/{AgentId}
```

Dynamic node keyed by the ATID or PFN that identifies the agentic application.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

#### User/AgentUsers/{AgentId}/AgentProfileIds

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/AgentUsers/{AgentId}/AgentProfileIds
```

Container node for the per-user agent profile associations of the agent.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

##### User/AgentUsers/{AgentId}/AgentProfileIds/{AgentUserProfileId}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/AgentUsers/{AgentId}/AgentProfileIds/{AgentUserProfileId}
```

Dynamic node keyed by the agent user profile identifier for the specified agentic application.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

#### User/AgentUsers/{AgentId}/ClientId

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/AgentUsers/{AgentId}/ClientId
```

Client identifier associated with the agent. Defaults to an empty string when the parent AgentId node is added. An empty value is permitted. Replace overwrites the complete string value.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

#### User/AgentUsers/{AgentId}/PFN

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/AgentUsers/{AgentId}/PFN
```

Package family name associated with the agent. Defaults to an empty string when the parent AgentId node is added. An empty value is permitted. Replace overwrites the complete string value.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## User/Policy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/Policy
```

Container node for Agent Governance policy definitions.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### User/Policy/{AgentId}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/Policy/{AgentId}
```

Dynamic node keyed by a human-readable management name for one caller policy.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

#### User/Policy/{AgentId}/SandboxPolicy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/Policy/{AgentId}/SandboxPolicy
```

Complete Agent Governance executable policy JSON for the specified management object.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

## User/ProfileConfig

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/ProfileConfig
```

Container node for agent governance policy profiles.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Get |

### User/ProfileConfig/{ProfileID}

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/ProfileConfig/{ProfileID}
```

Dynamic node keyed by a server-generated agent policy profile identifier.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `node` |
| Access Type | Add, Delete, Get |
| Dynamic Node Naming | ServerGeneratedUniqueIdentifier |

#### User/ProfileConfig/{ProfileID}/ResourcePolicy

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows Insider Preview |

```User
./User/Vendor/MSFT/AgentGovernance/ProfileConfig/{ProfileID}/ResourcePolicy
```

JSON payload for the specified agent policy profile.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |
