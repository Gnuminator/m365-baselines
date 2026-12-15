---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-speech
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "P3gsN+HbQyUzT1f36NGbDfufRlU="
last_modified: Fri, 04 Dec 2026 05:48:50 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-speech
sha256: cebd5d3e22bf2aff9b2c93310490d87a100f5b3a16c7d3e686c7385fcd4494f3
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Speech Policy CSP

## AllowSpeechModelUpdate

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ✅ Device  ❌ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 10, version 1607 [10.0.14393] and later |

```Device
./Device/Vendor/MSFT/Policy/Config/Speech/AllowSpeechModelUpdate
```

Specifies whether the device will receive updates to the speech recognition and speech synthesis models.

A speech model contains data used by the speech engine to convert audio to text (or vice-versa). The models are periodically updated to improve accuracy and performance. Models are non-executable data files.

If enabled (default), the device will periodically check for updated speech models and then download them from a Microsoft service using the Background Internet Transfer Service (BITS).

**Description framework properties**:

| Property name | Property value |
| --- | --- |
| Format | `int` |
| Access Type | Add, Delete, Get, Replace |
| Default Value | 1 |

**Allowed values**:

| Value | Description |
| --- | --- |
| 0 | Not allowed. |
| 1 (Default) | Allowed. |

**Group policy mapping**:

| Name | Value |
| --- | --- |
| Name | AllowSpeechModelUpdate |
| Friendly Name | Allow Automatic Update of Speech Data |
| Location | Computer Configuration |
| Path | Windows Components &gt; Speech |
| Registry Key Name | Software\Policies\Microsoft\Speech |
| Registry Value Name | AllowSpeechModelUpdate |
| ADMX File Name | Speech.admx |
