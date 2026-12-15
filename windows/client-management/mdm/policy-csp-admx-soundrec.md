---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-admx-soundrec
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "9F9OhvQnMrjm+G0RU7l4b8gL+eQ="
last_modified: Fri, 04 Dec 2026 05:47:49 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-admx-soundrec
sha256: 53ad9a0321a094969e766a1b3af42919ce9628c427d688cb7be1b1d4f18d66ba
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# ADMX_SoundRec Policy CSP

Tip

This CSP contains ADMX-backed policies which require a special SyncML format to enable or disable. You must specify the data type in the SyncML as `<Format>chr</Format>`. For details, see [Understanding ADMX-backed policies](../understanding-admx-backed-policies).

The payload of the SyncML must be XML-encoded; for this XML encoding, there are a variety of online encoders that you can use. To avoid encoding the payload, you can use CDATA if your MDM supports it. For more information, see [CDATA Sections](http://www.w3.org/TR/REC-xml/#sec-cdata-sect).

## Soundrec\_DiableApplication\_TitleText\_1

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```User
./User/Vendor/MSFT/Policy/Config/ADMX_SoundRec/Soundrec_DiableApplication_TitleText_1
```

Specifies whether Sound Recorder can run.

Sound Recorder is a feature of Microsoft Windows Vista that can be used to record sound from an audio input device where the recorded sound is encoded and saved as an audio file.

- If you enable this policy setting, Sound Recorder won't run.
- If you disable or don't configure this policy setting, Sound Recorder can be run.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | Soundrec\_DiableApplication\_TitleText\_1 |
| Friendly Name | Do not allow Sound Recorder to run |
| Location | User Configuration |
| Path | Windows Components &gt; Sound Recorder |
| Registry Key Name | SOFTWARE\Policies\Microsoft\SoundRecorder |
| Registry Value Name | Soundrec |
| ADMX File Name | SoundRec.admx |

## Soundrec\_DiableApplication\_TitleText\_2

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 2004 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19041.1202] and later  ✅ Windows 10, version 20H2 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19042.1202] and later  ✅ Windows 10, version 21H1 with [KB5005101](https://support.microsoft.com/help/5005101) [10.0.19043.1202] and later  ✅ Windows 11, version 21H2 [10.0.22000] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/ADMX_SoundRec/Soundrec_DiableApplication_TitleText_2
```

Specifies whether Sound Recorder can run.

Sound Recorder is a feature of Microsoft Windows Vista that can be used to record sound from an audio input device where the recorded sound is encoded and saved as an audio file.

- If you enable this policy setting, Sound Recorder won't run.
- If you disable or don't configure this policy setting, Sound Recorder can be run.

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `chr` (string) |
| Access Type | Add, Delete, Get, Replace |

Tip

This is an ADMX-backed policy and requires SyncML format for configuration. For an example of SyncML format, refer to [Enabling a policy](../understanding-admx-backed-policies#enabling-a-policy).

**ADMX mapping**:

| Name | Value |
| --- | --- |
| Name | Soundrec\_DiableApplication\_TitleText\_2 |
| Friendly Name | Do not allow Sound Recorder to run |
| Location | Computer Configuration |
| Path | Windows Components &gt; Sound Recorder |
| Registry Key Name | SOFTWARE\Policies\Microsoft\SoundRecorder |
| Registry Value Name | Soundrec |
| ADMX File Name | SoundRec.admx |
