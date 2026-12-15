---
source: https://learn.microsoft.com/entra/id-governance/tenant-governance/resource-policy-supported-resources
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "CuR0Kf+4l43GQi09h+O5GsQlWBw="
last_modified: Sat, 05 Dec 2026 08:48:51 GMT
learn_updated_at: 2026-11-12T23:46:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/resource-policy-supported-resources
sha256: 7506e5b3546227dfb62d598089f89ba3b2cbf9f40acfd014c9cf598838b73067
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Supported Microsoft Entra resource policy resources and actions (preview) - Microsoft Entra ID Governance

A custom policy's `__metadata__.selector` identifies its target resource type or action and operations. Use supported targets rather than assuming that every Microsoft Graph endpoint participates in resource policy evaluation.

This reference lists policy targets, not the available built-in policies. Use the linked Microsoft Graph references to review resource properties, methods, request formats, and API versions.

## Resource types

Policies can target the following resource types. Resource selectors include supported derived types by default. Set `includeDerivedTypes` to `false` to target only the named type.

| Resource type | Resource |
| --- | --- |
| [`microsoft.graph.user`](/en-us/graph/api/resources/user?view=graph-rest-beta&amp;preserve-view=true) | Users. |
| [`microsoft.graph.group`](/en-us/graph/api/resources/group?view=graph-rest-beta&amp;preserve-view=true) | Groups. |
| [`microsoft.graph.application`](/en-us/graph/api/resources/application?view=graph-rest-beta&amp;preserve-view=true) | Application registrations. |
| [`microsoft.graph.federatedIdentityCredential`](/en-us/graph/api/resources/federatedidentitycredential?view=graph-rest-beta&amp;preserve-view=true) | Federated identity credentials. |
| [`microsoft.graph.servicePrincipal`](/en-us/graph/api/resources/serviceprincipal?view=graph-rest-beta&amp;preserve-view=true) | Service principals. |
| [`microsoft.graph.appRoleAssignment`](/en-us/graph/api/resources/approleassignment?view=graph-rest-beta&amp;preserve-view=true) | App role assignments. |
| [`microsoft.graph.oAuth2PermissionGrant`](/en-us/graph/api/resources/oauth2permissiongrant?view=graph-rest-beta&amp;preserve-view=true) | Delegated permission grants. |
| [`microsoft.graph.administrativeUnit`](/en-us/graph/api/resources/administrativeunit?view=graph-rest-beta&amp;preserve-view=true) | Administrative units. |
| [`microsoft.graph.scopedRoleMembership`](/en-us/graph/api/resources/scopedrolemembership?view=graph-rest-beta&amp;preserve-view=true) | Scoped role memberships. |
| [`microsoft.graph.device`](/en-us/graph/api/resources/device?view=graph-rest-beta&amp;preserve-view=true) | Devices. |
| [`microsoft.graph.directoryRole`](/en-us/graph/api/resources/directoryrole?view=graph-rest-beta&amp;preserve-view=true) | Directory roles. |
| [`microsoft.graph.unifiedRoleDefinition`](/en-us/graph/api/resources/unifiedroledefinition?view=graph-rest-beta&amp;preserve-view=true) | Unified role definitions. |
| [`microsoft.graph.unifiedRoleAssignment`](/en-us/graph/api/resources/unifiedroleassignment?view=graph-rest-beta&amp;preserve-view=true) | Unified role assignments. |
| [`microsoft.graph.invitation`](/en-us/graph/api/resources/invitation?view=graph-rest-beta&amp;preserve-view=true) | Invitations. |
| [`microsoft.graph.authorizationPolicy`](/en-us/graph/api/resources/authorizationpolicy?view=graph-rest-beta&amp;preserve-view=true) | Authorization policies. |
| [`microsoft.graph.crossTenantAccessPolicy`](/en-us/graph/api/resources/crosstenantaccesspolicy?view=graph-rest-beta&amp;preserve-view=true) | Cross-tenant access policies. |
| [`microsoft.graph.crossTenantAccessPolicyConfigurationDefault`](/en-us/graph/api/resources/crosstenantaccesspolicyconfigurationdefault?view=graph-rest-beta&amp;preserve-view=true) | Cross-tenant access default configurations. |
| [`microsoft.graph.crossTenantAccessPolicyConfigurationPartner`](/en-us/graph/api/resources/crosstenantaccesspolicyconfigurationpartner?view=graph-rest-beta&amp;preserve-view=true) | Cross-tenant access partner configurations. |
| [`microsoft.graph.crossTenantIdentitySyncPolicyPartner`](/en-us/graph/api/resources/crosstenantidentitysyncpolicypartner?view=graph-rest-beta&amp;preserve-view=true) | Cross-tenant identity synchronization partner policies. |
| [`microsoft.graph.conditionalAccessPolicy`](/en-us/graph/api/resources/conditionalaccesspolicy?view=graph-rest-beta&amp;preserve-view=true) | Conditional Access policies. |
| [`microsoft.graph.countryNamedLocation`](/en-us/graph/api/resources/countrynamedlocation?view=graph-rest-beta&amp;preserve-view=true) | Country/region named locations. |
| [`microsoft.graph.ipNamedLocation`](/en-us/graph/api/resources/ipnamedlocation?view=graph-rest-beta&amp;preserve-view=true) | IP named locations. |
| [`microsoft.graph.privilegedAccessGroupAssignmentScheduleRequest`](/en-us/graph/api/resources/privilegedaccessgroupassignmentschedulerequest?view=graph-rest-beta&amp;preserve-view=true) | Privileged access group assignment schedule requests. |
| [`microsoft.graph.privilegedAccessGroupEligibilityScheduleRequest`](/en-us/graph/api/resources/privilegedaccessgroupeligibilityschedulerequest?view=graph-rest-beta&amp;preserve-view=true) | Privileged access group eligibility schedule requests. |
| [`microsoft.graph.agentUser`](/en-us/graph/api/resources/agentuser?view=graph-rest-beta&amp;preserve-view=true) | Agent users. |
| [`microsoft.graph.agentIdentity`](/en-us/graph/api/resources/agentidentity?view=graph-rest-beta&amp;preserve-view=true) | Agent identities. |
| [`microsoft.graph.agentIdentityBlueprint`](/en-us/graph/api/resources/agentidentityblueprint?view=graph-rest-beta&amp;preserve-view=true) | Agent identity blueprints. |
| [`microsoft.graph.agentIdentityBlueprintPrincipal`](/en-us/graph/api/resources/agentidentityblueprintprincipal?view=graph-rest-beta&amp;preserve-view=true) | Agent identity blueprint principals. |

## Actions

Specify an action target as the binding type followed by its fully qualified action name.

| Target | Binding types |
| --- | --- |
| [`microsoft.graph.addPassword`](/en-us/graph/api/application-addpassword?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.application`](/en-us/graph/api/resources/application?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.addPassword`](/en-us/graph/api/serviceprincipal-addpassword?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.servicePrincipal`](/en-us/graph/api/resources/serviceprincipal?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.removePassword`](/en-us/graph/api/application-removepassword?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.application`](/en-us/graph/api/resources/application?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.removePassword`](/en-us/graph/api/serviceprincipal-removepassword?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.servicePrincipal`](/en-us/graph/api/resources/serviceprincipal?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.addKey`](/en-us/graph/api/application-addkey?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.application`](/en-us/graph/api/resources/application?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.addKey`](/en-us/graph/api/serviceprincipal-addkey?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.servicePrincipal`](/en-us/graph/api/resources/serviceprincipal?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.removeKey`](/en-us/graph/api/application-removekey?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.application`](/en-us/graph/api/resources/application?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.removeKey`](/en-us/graph/api/serviceprincipal-removekey?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.servicePrincipal`](/en-us/graph/api/resources/serviceprincipal?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.addTokenSigningCertificate`](/en-us/graph/api/serviceprincipal-addtokensigningcertificate?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.servicePrincipal`](/en-us/graph/api/resources/serviceprincipal?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.assignLicense`](/en-us/graph/api/user-assignlicense?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.user`](/en-us/graph/api/resources/user?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.assignLicense`](/en-us/graph/api/group-assignlicense?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.group`](/en-us/graph/api/resources/group?view=graph-rest-beta&amp;preserve-view=true). |
| [`microsoft.graph.instantiate`](/en-us/graph/api/applicationtemplate-instantiate?view=graph-rest-beta&amp;preserve-view=true) | [`microsoft.graph.applicationTemplate`](/en-us/graph/api/resources/applicationtemplate?view=graph-rest-beta&amp;preserve-view=true). |

For example, the application key action uses the target [`microsoft.graph.application/microsoft.graph.addKey`](/en-us/graph/api/application-addkey?view=graph-rest-beta&amp;preserve-view=true).

Action selectors use the operation `invokeAction` and omit `includeDerivedTypes`.

## Operations

The policy contract uses `create`, `updateOrUpsert`, `delete`, and `invokeAction`. Listing a resource type doesn't establish that every operation or endpoint shape for that type is supported.

Use explicit operation metadata and test the intended request shape, including alternate keys, reference requests, or partial updates where relevant.
