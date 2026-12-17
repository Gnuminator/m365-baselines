---
source: https://learn.microsoft.com/deployedge/microsoft-edge-policies/inprivatemodeavailability
read_on: 2026-12-17
checked_on: 2026-12-17
etag: "t6JtsYNw8GV+zYbsDZpeJvwJAoE="
last_modified: Fri, 04 Dec 2026 07:20:14 GMT
learn_updated_at: 2026-07-09T16:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/inprivatemodeavailability
sha256: db6093ba13ca2c75c32bf74b615fe1aceed855517b1c9678ba91fa25d13faa1c
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Edge Browser Policy Documentation InPrivateModeAvailability

## Configure InPrivate mode availability

## Supported versions

- Windows: ≥ 77
- macOS: ≥ 77
- Android: ≥ 30
- iOS: ≥ 90

## Description

Specifies whether the user can open pages in InPrivate mode in Microsoft Edge.

If you don't configure this policy or set it to 'Enabled', users can open pages in InPrivate mode.

Set this policy to 'Disabled' to stop users from using InPrivate mode.

Set this policy to 'Forced' to always use InPrivate mode.

The [InPrivateModeUrlAllowlist](inprivatemodeurlallowlist) policy takes precedence over this policy and can allow specific URLs to open in InPrivate mode.

If this policy disables InPrivate mode and an allowlist is configured, InPrivate mode is permitted only for URLs that match entries in the allowlist. All other URLs are blocked from opening in InPrivate mode.

Policy options mapping:

- Enabled (0) = InPrivate mode available
- Disabled (1) = InPrivate mode disabled
- Forced (2) = InPrivate mode forced

Use the preceding information when configuring this policy.

## Policy options mapping:

>
> Use this information when configuring this policy.

- Enabled (0) = InPrivate mode available
- Disabled (1) = InPrivate mode disabled
- Forced (2) = InPrivate mode forced
    - Windows: ≥ 77
    - macOS: ≥ 77
    - Android: ≥ 116
    - iOS: ≥ 116

## Supported features

- Can be mandatory: Yes
- Can be recommended: No
- Dynamic Policy Refresh: Yes
- Per Profile: Yes
- Applies to a profile that is signed in with a Microsoft account: Yes

## Data type

- Integer

## Windows information and settings

### Group Policy (ADMX) info

- GP unique name: InPrivateModeAvailability
- GP name: Configure InPrivate mode availability
- GP path (Mandatory): Administrative Templates/Microsoft Edge
- GP path (Recommended): N/A
- GP ADMX file name: MSEdge.admx

#### Example value

```
InPrivate mode disabled
```

### Registry settings

- Path (Mandatory): SOFTWARE\Policies\Microsoft\Edge
- Path (Recommended): N/A
- Value name: InPrivateModeAvailability
- Value type: REG\_DWORD

#### Example registry value

```
0x00000001
```

## Mac information and settings

- Preference Key name: InPrivateModeAvailability
- Example value:

```xml
<integer>1</integer>
```

## Android information and settings

- Preference Key name: InPrivateModeAvailability
- Example value:

```
1
```

## iOS information and settings

- Preference Key name: InPrivateModeAvailability
- Example value:

```xml
<integer>1</integer>
```
