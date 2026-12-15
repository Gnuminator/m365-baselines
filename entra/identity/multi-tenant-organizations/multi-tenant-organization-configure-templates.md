---
source: https://learn.microsoft.com/entra/identity/multi-tenant-organizations/multi-tenant-organization-configure-templates
read_on: 2026-12-12
checked_on: 2026-12-12
etag: "BwKd7sMZZo3ZVN5XrI/ilo6iBzo="
last_modified: Sat, 05 Dec 2026 09:54:42 GMT
learn_updated_at: 2026-03-27T17:14:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/multi-tenant-organization-configure-templates
sha256: 6065a8c81fd55d80e0da854cd8c4d373bb074748549d288f466e1f14f5e4e028
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Configure multitenant organization policy templates using Microsoft Graph API - Microsoft Entra ID

## Overview

This article describes how to configure a policy template for your multitenant organization.

## Prerequisites

- For license information, see [License requirements](multi-tenant-organization-overview#license-requirements).
- [Security Administrator](../role-based-access-control/permissions-reference#security-administrator) role to configure cross-tenant access settings and templates for the multitenant organization.
- [Privileged Role Administrator](../role-based-access-control/permissions-reference#privileged-role-administrator) role to consent to required permissions.

## Cross-tenant access policy partner template

The [cross-tenant access partner configuration](../../external-id/cross-tenant-access-settings-b2b-collaboration) handles trust settings and automatic user consent settings between partner tenants. For example, you can use these settings to trust multifactor authentication claims for inbound users from the target partner tenant. With the template in an unconfigured state, partner configurations for partner tenants in the multitenant organization won't be amended, with all trust settings passed through from default settings. However, if you configure the template, then partner configurations will be amended corresponding to the policy template.

### Configure inbound and outbound automatic redemption

To specify which trust settings and automatic user consent settings to apply to your policy template, use the [Update multiTenantOrganizationPartnerConfigurationTemplate](/en-us/graph/api/multitenantorganizationpartnerconfigurationtemplate-update) API. If you create or join a multitenant organization using the Microsoft 365 admin center, this configuration is handled automatically.

**Request**

```http
PATCH https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationPartnerConfiguration

{
    "inboundTrust": {
        "isMfaAccepted": true,
        "isCompliantDeviceAccepted": true,
        "isHybridAzureADJoinedDeviceAccepted": true
    },
    "automaticUserConsentSettings": {
        "inboundAllowed": true,
        "outboundAllowed": true
    },
    "templateApplicationLevel": "newPartners,existingPartners"
}
```

### Disable the partner configuration template for existing partners

To apply this template only to new multitenant organization members and exclude existing partners, set the `templateApplicationLevel` parameter to new partners only.

**Request**

```http
PATCH https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationPartnerConfiguration

{
    "inboundTrust": {
        "isMfaAccepted": true,
        "isCompliantDeviceAccepted": true,
        "isHybridAzureADJoinedDeviceAccepted": true
    },
    "automaticUserConsentSettings": {
        "inboundAllowed": true,
        "outboundAllowed": true
    },
    "templateApplicationLevel": "newPartners"
}
```

### Disable the partner configuration template completely

To disable the template completely, set the `templateApplicationLevel` parameter to null.

**Request**

```http
PATCH https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationPartnerConfiguration

{
    "inboundTrust": {
        "isMfaAccepted": true,
        "isCompliantDeviceAccepted": true,
        "isHybridAzureADJoinedDeviceAccepted": true
    },
    "automaticUserConsentSettings": {
        "inboundAllowed": true,
        "outboundAllowed": true
    },
    "templateApplicationLevel": ""
}
```

### Reset the partner configuration template

To reset the template to its default state (decline all trust and automatic user consent), use the [multiTenantOrganizationPartnerConfigurationTemplate: resetToDefaultSettings](/en-us/graph/api/multitenantorganizationpartnerconfigurationtemplate-resettodefaultsettings) API.

```http
POST https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationPartnerConfiguration/resetToDefaultSettings
```

## Cross-tenant synchronization template

The identity synchronization policy governs [cross-tenant synchronization](cross-tenant-synchronization-overview), which allows you to share users and groups across tenants in your organization. You can use these settings to allow inbound user synchronization. With the template in an unconfigured state, the identity synchronization policy for partner tenants in the multitenant organization won't be amended. However, if you configure the template, then the identity synchronization policy will be amended corresponding to the policy template.

### Configure inbound user synchronization

To allow inbound user synchronization in the policy template, use the [Update multiTenantOrganizationIdentitySyncPolicyTemplate](/en-us/graph/api/multitenantorganizationidentitysyncpolicytemplate-update) API. If you create or join a multitenant organization using the Microsoft 365 admin center, this configuration is handled automatically.

**Request**

```http
PATCH https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationIdentitySynchronization

{
    "userSyncInbound": {
        "isSyncAllowed": true
    },
    "templateApplicationLevel": "newPartners,existingPartners"
}
```

### Disable the synchronization template for existing partners

To apply this template only to new multitenant organization members and exclude existing partners, set the `templateApplicationLevel` parameter to new partners only.

**Request**

```http
PATCH https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationIdentitySynchronization

{
    "userSyncInbound": {
        "isSyncAllowed": true
    },
    "templateApplicationLevel": "newPartners"
}
```

### Disable the synchronization template completely

To disable the template completely, set the `templateApplicationLevel` parameter to null.

**Request**

```http
PATCH https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationIdentitySynchronization

{
    "userSyncInbound": {
        "isSyncAllowed": true
    },
    "templateApplicationLevel": ""
}
```

### Reset the synchronization template

To reset the template to its default state (decline inbound synchronization), use the [multiTenantOrganizationIdentitySyncPolicyTemplate: resetToDefaultSettings](/en-us/graph/api/multitenantorganizationidentitysyncpolicytemplate-resettodefaultsettings) API.

**Request**

```http
POST https://graph.microsoft.com/v1.0/policies/crossTenantAccessPolicy/templates/multiTenantOrganizationIdentitySynchronization/resetToDefaultSettings
```
