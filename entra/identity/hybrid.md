---
source: https://learn.microsoft.com/entra/identity/hybrid
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "02yVGU0CK0XEDWuRzksu8rA/EHM="
last_modified: Tue, 08 Dec 2026 12:12:42 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/
sha256: b9b6755b6e8953b44631292e0c6e8c1e2ef2bb012b89364affaf61844a3e5812
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Hybrid identity documentation

Microsoft’s identity solutions span on-premises and cloud-based capabilities, creating a single user identity for authentication and authorization to all resources, regardless of location. We call this hybrid identity.

## About Hybrid Identity

### Overview

- [What is hybrid identity?](whatis-hybrid-identity)
- [What is provisioning?](what-is-provisioning)
- [What is inter-directory provisioning?](what-is-inter-directory-provisioning)

## Getting started

### Get started

- [Common scenarios](common-scenarios)
- [Choose the right sync client](common-scenarios)
- [Steps to start](get-started)

## Manage your deployment

### Get started

- [Install your sync tool](install)
- [Configure synchronization](configure)
- [Configure account settings](accounts)
- [Migrate your sync tool](cloud-sync/migrate-azure-ad-connect-to-cloud-sync)

## Manage users and groups

### Get started

- [Provision users on-demand](on-demand-provision)
- [Scheduling imports](connect/how-to-connect-sync-feature-scheduler)
- [Prevent accidental deletions](accidental-deletes)

## Provision - Active Directory to Microsoft Entra ID

### Get started

- [Integrate a single AD forest with a single Microsoft Entra tenant](cloud-sync/tutorial-single-forest)
- [Integrate an existing forest and a new forest with a single Microsoft Entra tenant](cloud-sync/tutorial-existing-forest)
- [Configuration - AD to Microsoft Entra ID](cloud-sync/how-to-configure)
- [Attribute mapping - AD to Microsoft Entra ID](cloud-sync/how-to-attribute-mapping)
- [Directory extensions and custom attributes - AD to Microsoft Entra ID](cloud-sync/custom-attribute-mapping)
- [Supported topologies - AD to Microsoft Entra ID](cloud-sync/plan-cloud-sync-topologies)

## Provision - Microsoft Entra ID to Active Directory

### Get started

- [Provision groups to Active Directory using Microsoft Entra Cloud Sync](group-writeback-cloud-sync)
- [Govern on-premises Active Directory based apps (Kerberos) using Microsoft Entra ID Governance](cloud-sync/govern-on-premises-groups)
- [Supported topologies - Microsoft Entra ID to AD](cloud-sync/plan-cloud-sync-topologies)
- [Configuration - Microsoft Entra ID to AD (preview)](cloud-sync/how-to-configure-entra-to-active-directory)
- [Scenario - Provisioning users and groups to AD (preview)](cloud-sync/tutorial-users-groups-provisioning-walkthrough)
- [Using directory extensions when provisioning to AD](cloud-sync/tutorial-directory-extension-group-provisioning)
- [Provisioning to Active Directory FAQ](cloud-sync/reference-provision-to-active-directory-faq)

## Migrations

### Get started

- [Migrate to Microsoft Entra Cloud Sync from Connect sync](cloud-sync/migrate-azure-ad-connect-to-cloud-sync)
- [Migrate Microsoft Entra Connect Sync group writeback V2 to Microsoft Entra Cloud Sync](cloud-sync/migrate-group-writeback)
