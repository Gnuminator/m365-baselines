---
source: https://learn.microsoft.com/entra/identity/hybrid/cloud-sync/plan-cloud-sync-topologies
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "q72eI2BmtNJfst9DKTC4QzFTAEA="
last_modified: Tue, 08 Dec 2026 10:47:05 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/plan-cloud-sync-topologies
sha256: a4b4af527870cff080501dfcda4d50a1266b235b37f817f424321b7e16bed2ad
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Entra Cloud Sync supported topologies and scenarios - Microsoft Entra ID

This article describes various on-premises and Microsoft Entra topologies that use Microsoft Entra Cloud Sync. This article includes only supported configurations and scenarios.

Important

Microsoft doesn't support modifying or operating Microsoft Entra Cloud Sync outside of the configurations or actions that are formally documented. Any of these configurations or actions might result in an inconsistent or unsupported state of Microsoft Entra Cloud Sync. As a result, Microsoft can't provide technical support for such deployments.

## Things to remember about all scenarios and topologies

The following information should be kept in mind, when selecting a solution.

- Users and groups must be uniquely identified across all forests.
- Matching across forests doesn't occur with cloud sync.
- The source anchor for objects is chosen automatically. It uses ms-DS-ConsistencyGuid if present, otherwise ObjectGUID is used.
- You can't change the attribute that is used for source anchor.

## Active Directory to Microsoft Entra ID supported topologies

The following topologies are supported for provisioning from Active Directory to Microsoft Entra ID.

### Single forest, single Microsoft Entra tenant

![Diagram that shows the topology for a single forest and a single tenant.](../../../includes/governance/media/tutorial-single-forest/diagram-2.png)

The simplest topology is a single on-premises forest, with one or multiple domains, and a single Microsoft Entra tenant. For an example of this scenario see [Tutorial: A single forest with a single Microsoft Entra tenant](tutorial-single-forest)

### Multi-forest, single Microsoft Entra tenant

![Diagram that shows a multi-forest topology with a single Microsoft Entra tenant.](media/plan-cloud-provisioning-topologies/multi-forest-2.png)

Multiple AD forests are a common topology, with one or multiple domains, and a single Microsoft Entra tenant.

### Existing forest with Microsoft Entra Connect, new forest with cloud Provisioning

![Diagram that shows the topology for an existing forest and a new forest.](media/tutorial-existing-forest/existing-forest-new-forest-2.png)

This scenario topology is similar to the multi-forest scenario. However, this one involves an existing Microsoft Entra Connect environment and then bringing on a new forest using Microsoft Entra Cloud Sync. For an example of this scenario see [Tutorial: An existing forest with a single Microsoft Entra tenant](tutorial-existing-forest)

### Piloting Microsoft Entra Cloud Sync in an existing hybrid AD forest

![Diagram that shows a single-forest topology with a single Microsoft Entra tenant.](media/tutorial-migrate-aadc-aadccp/diagram-2.png)

The piloting scenario involves Microsoft Entra Connect Sync and Cloud Sync in the same forest. Connect Sync and Cloud Sync must not simultaneously export normal changes for the same object and attribute set. During the documented manual phased-migration process, objects can remain in Connect Sync scope while `cloudNoFlow` and `JoinNoFlow` rules prevent normal Connect Sync exports and preserve required references.

For the documented process, see [Create a custom user inbound rule](tutorial-pilot-aadc-aadccp#create-a-custom-user-inbound-rule) in the manual migration tutorial.

Important

Don't remove objects from Connect Sync scope before migration and reference validation are complete. Early scope removal can result in unintended reference removals. Follow [Plan scope removal from Microsoft Entra Connect Sync](tutorial-pilot-aadc-aadccp#plan-scope-removal-from-microsoft-entra-connect-sync).

### Merging objects from disconnected sources

#### (Public Preview)

![Diagram that shows attributes of a single user being merged from two disconnected Active Directory forests.](media/plan-cloud-provisioning-topologies/attributes-multiple-sources.png)

In this scenario, the attributes of a user are contributed to by two disconnected Active Directory forests.

An example would be:

- One forest (1) contains most of the attributes.
- A second forest (2) contains a few attributes.

Since the second forest doesn't have network connectivity to the Microsoft Entra Connect server, the object can't be merged through Microsoft Entra Connect. Cloud sync in the second forest allows the attribute value to be retrieved from the second forest. Microsoft Entra Connect syncs the object in Microsoft Entra ID, and then the value can be merged with it.

This configuration is advanced and there are a few caveats to this topology:

1. You must use `ms-DS-ConsistencyGuid` as the source anchor in the cloud sync configuration.
2. The `ms-DS-ConsistencyGuid` of the user object in the second forest must match that of the corresponding object in Microsoft Entra ID.
3. You must populate the `UserPrincipalName` attribute and the `Alias` attribute in the second forest and it must match the ones that are synced from the first forest.
4. You must remove all attributes from the attribute mapping in the cloud sync configuration that don't have a value or may have a different value in the second forest – you can't have overlapping attribute mappings between the first forest and the second one.
5. If there's no matching object in the first forest, for an object that is synced from the second forest, then cloud sync still creates the object in Microsoft Entra ID. The object only has the attributes that are defined in the mapping configuration of cloud sync for the second forest.
6. If you delete the object from the second forest, it temporarily soft deletes in Microsoft Entra ID. It automatically restores after the next Microsoft Entra Connect Sync cycle.
7. If you delete the object from the first forest, it is soft deleted from Microsoft Entra ID. The object won't be restored unless a change is made to the object in the second forest. After 30 days, the object is hard deleted from Microsoft Entra ID. If a change is made to the object in the second forest, it's created as a new object in Microsoft Entra ID.

## Microsoft Entra ID to Active Directory supported topologies

The following topologies are supported for provisioning from Microsoft Entra ID to Active Directory.

### Single forest group provisioning to Active Directory

[![Conceptual diagram of single forest writeback.](media/plan-cloud-provisioning-topologies/single-forest-group-writeback.png)](media/plan-cloud-provisioning-topologies/single-forest-group-writeback.png#lightbox)

The simplest group provisioning topology is a single on-premises forest, with one or multiple domains, and a single Microsoft Entra tenant. For an example of this scenario, see [Provision users and groups from Microsoft Entra ID to Active Directory](how-to-configure-entra-to-active-directory).

### Multi-forest group provisioning to Active Directory

[![Conceptual diagram of multi-forest writeback.](media/plan-cloud-provisioning-topologies/multi-forest-group-writeback.png)](media/plan-cloud-provisioning-topologies/multi-forest-group-writeback.png#lightbox)

A more advanced group provisioning topology consists of multiple on-premises AD forests sharing a single Microsoft Entra ID tenant.

This configuration is advanced and there are a few things to remember with this topology:

- Group membership provisioned to AD includes only members that have an AD account. Those members can be on-premises synchronized users, cloud-managed users that Cloud Sync provisions to AD because they're in scope of user provisioning, or other cloud created security groups.
- On-premises synchronized users must have the onPremisesObjectIdentifier attribute set on their account.
- The onPremisesObjectIdentifier must match a corresponding objectGUID in the target AD environment.
- An on-premises users objectGUID attribute to a cloud users onPremisesObjectIdentifier attribute can be synchronized using either Microsoft Entra Cloud Sync ([1.1.1370.0](reference-version-history#1113700)) or Microsoft Entra Connect Sync ([2.2.8.0](../connect/reference-connect-version-history#2280))
- Inside your tenant you may share a common group that contains users from both forests.
- However, users that don't exist in the other forest, aren't provisioned as members of the group when it's provisioned on-premises. So if you have a group in Microsoft Entra ID that contains users from contoso.com and fabrikam.com, only users that exist in the contoso.com forest are members of the group when provisioned to contoso.com. The same is true with fabrikam.
