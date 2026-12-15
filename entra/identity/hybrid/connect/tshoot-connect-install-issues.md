---
source: https://learn.microsoft.com/entra/identity/hybrid/connect/tshoot-connect-install-issues
read_on: 2026-12-14
checked_on: 2026-12-14
etag: "K+GFRpsDXkZG7hGGFbx+7E3oNrA="
last_modified: Sat, 05 Dec 2026 09:54:19 GMT
learn_updated_at: 2026-02-26T18:16:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/tshoot-connect-install-issues
sha256: d1be5e3c9e50b809d45d2f4c8a3ea9b09494af17b23dd34ab78c38e53c9ea79f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Troubleshoot Microsoft Entra Connect install issues' - Microsoft Entra ID

## **Recommended Steps**

Check which [Microsoft Entra Connect installation type](how-to-connect-install-select-installation) is suitable for you. If you meet the criteria of express installation, then we highly recommend you to go with the express installation. The express installation gives you minimal options needed to finish the installation, and there's less likelihood of any issues.

However, if you don’t meet the express installation criteria and must do the custom installation then here are some best practices you can follow to avoid common issues. For the sake of simplicity only selective options are mentioned here:

- Ensure you're an administrator on the machine on which you're installing Microsoft Entra Connect. Sign-in to the machine with same administrator credentials.
- Let all the options to be default on the following page, except for “Use an existing SQL Server”, if you want to use existing SQL Server. Here are [more details](how-to-connect-install-custom) about how to use custom installation options.

    ![Use Existing SQL Server](media/tshoot-connect-install-issues/tshoot-connect-install-issues/useexistingsqlserver.png)
- On the following page, pick option “Create new AD account", to avoid any permission issues with existing account.

    ![AD Forest Account](media/tshoot-connect-install-issues/tshoot-connect-install-issues/createnewaccount.png)

### **Common Issues**

- [Connectivity issues with on-premises Active Directory](reference-connect-adconnectivitytools).
- [Connectivity issues with online Microsoft Entra ID](tshoot-connect-connectivity).
- [Permission issues with on-premises Active Directory](how-to-connect-configure-ad-ds-connector-account).

## **Recommended Documents**

- [Prerequisites for Microsoft Entra Connect](how-to-connect-install-prerequisites)
- [Select which installation type to use for Microsoft Entra Connect](how-to-connect-install-select-installation)
- [Getting started with Microsoft Entra Connect using express settings](how-to-connect-install-express)
- [Custom installation of Microsoft Entra Connect](how-to-connect-install-custom)
- [Microsoft Entra Connect: Upgrade from a previous version to the latest](how-to-upgrade-previous-version)
- [Microsoft Entra Connect: What is staging server?](plan-connect-topologies#staging-server)
- [What is the `ADConnectivityTool` PowerShell module?](how-to-connect-adconnectivitytools)
