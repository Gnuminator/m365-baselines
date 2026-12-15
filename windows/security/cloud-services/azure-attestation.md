---
source: https://learn.microsoft.com/windows/security/cloud-services/azure-attestation
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "SaTqRqbK7X2Ym0msnQrDpCubgLI="
last_modified: Sat, 05 Dec 2026 17:31:21 GMT
learn_updated_at: 2026-11-17T19:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/security/cloud-services/azure-attestation
sha256: 8e293f2bc9752053aa73f676b89c9c0bd4258df25b6ba4ee71cbdf84da7804fc
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Azure Attestation service

## Azure Attestation service at a glance

Remote attestation helps ensure that devices are compliant with security policies and are operating in a trusted state before they're allowed to access resources. Microsoft Intune^[\[4\]](../overview#references)^ integrates with Azure Attestation service to review Windows device health comprehensively and connect this information with Microsoft Entra ID^[\[3\]](../overview#references)^ Conditional Access.

**Attestation policies are configured in the Azure Attestation service which can then:**

- Verify the integrity of evidence provided by the Windows Attestation component by validating the signature and ensuring the Platform Configuration Registers (PCRs) match the values recomputed by replaying the measured boot log
- Verify that the TPM has a valid Attestation Identity Key issued by the authenticated TPM
- Verify that security features are in the expected states

Once this verification is complete, the attestation service returns a signed report with the security features state to the relying party - such as Microsoft Intune - to assess the trustworthiness of the platform relative to the admin-configured device compliance specifications. Conditional access is then granted or denied based on the device's compliance.

### Learn more

- [Azure Attestation overview](/en-us/azure/attestation/overview)
- [Windows device health compliance settings in Intune](/en-us/intune/device-security/compliance/ref-windows-settings#device-health)
- [Intune attestation network requirements](/en-us/intune/fundamentals/endpoints#migrating-device-health-attestation-compliance-policies-to-microsoft-azure-attestation)
- [Microsoft Intune](microsoft-intune)
- [Microsoft Entra ID](microsoft-entra-id)
