---
source: https://learn.microsoft.com/windows/client-management/mdm/policy-csp-speakforme
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "TobRmCYUjCkrb2Jwr3pOgqQ3pWk="
last_modified: Fri, 04 Dec 2026 05:48:50 GMT
learn_updated_at: 2026-10-23T02:47:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/client-management/mdm/policy-csp-speakforme
sha256: 3d457db9d5df76507d7f976a62afb582af4b499a26bcc6a04ff4064a755f91f1
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# SpeakForMe Policy CSP

## EnableSpeakForMe

| Scope | Editions | Applicable OS |
| --- | --- | --- |
| ❌ Device  ✅ User | ✅ Pro  ✅ Enterprise  ✅ Education  ✅ IoT Enterprise / IoT Enterprise LTSC | ✅ Windows 11, version 24H2 [10.0.26100] and later |

```User
./User/Vendor/MSFT/Policy/Config/SpeakForMe/EnableSpeakForMe
```

This policy setting controls whether to allow the creation of personal voices with SpeakForMe Accessibility Windows Application.

- If you enable this policy setting, then user can create their personal voice models.
- If you disable this policy setting, then user can't create their personal voice models with SpeakForMe.
- If you don't configure this policy setting (default), then users can launch the training flow and create their personal voice model through SpeakForMe.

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
