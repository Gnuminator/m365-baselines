---
source: https://learn.microsoft.com/security/agentic-security/web-app-pen-test-agent-setup
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "8ErSYMhI2hXK3kqyxNU1HF77FBU="
last_modified: Tue, 15 Dec 2026 23:51:39 GMT
learn_updated_at: 2026-12-15T23:32:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/web-app-pen-test-agent-setup
sha256: 2533c6254550dcf64d334ecfeb7d779bce25b23e5e8aa31395c56d68a7e77127
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Set up the Web App Pen Test Agent in Microsoft Perception (preview)

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

Set up the Web App Pen Test Agent to make approved web applications available for authorized penetration testing. An administrator enables the agent and adds target domains. A DNS administrator publishes a verification record to demonstrate control of each domain.

This article covers administrative setup, permissions, domain ownership verification, target preparation, and optional setup for **Protect web app**. To choose a scenario, run **Run web pen test** or **Protect web app**, and review findings, see [Use the Web App Pen Test Agent](web-app-pen-test-agent).

Warning

The agent performs active security testing. Testing can affect application availability, data, and user workflows. Test only applications you own or are explicitly authorized to assess. Domain ownership verification doesn't replace authorization, change management, or operational monitoring.

## Before you begin

You need:

- A tenant with Perception set up and access to the Web App Pen Test Agent preview. See [Get started with Perception](agentic-security-get-started).
- The permissions listed in **Required permissions** below.
- An internet-reachable web application that your organization owns or is explicitly authorized to test.
- Access to DNS administration for each domain you need to verify, or a DNS administrator who can publish a TXT record.
- An application owner or security contact who can approve the assessment scope, test accounts, testing window, monitoring, and stop procedure.

For your first assessment, use a controlled nonproduction or quality-assurance application. Use test data and least-privileged test accounts rather than real-user accounts and workflows.

### Required permissions

The preview setup and operating roles are separate from ownership verification:

| Activity | Required access |
| --- | --- |
| Set up the agent, configure it, and manage approved targets | **Security Administrator** |
| Run sessions or review results | **Security Reader** or higher, with access to the agent |
| Publish the domain verification record | Permission to create TXT records in the target domain's DNS zone |
| Configure an optional Azure Web Application Firewall exception | Administrative access to the relevant firewall or Web Application Firewall |
| Inspect Azure resources for **Protect web app** | Azure **Reader** on each subscription to inspect, assigned to the **Web App Risk Reduction Agent runtime identity**, not the user running the playbook |
| Grant the agent's Azure role assignments | Permission to create Azure role assignments at each target subscription scope |

## Step 1: Set up the agent

**Who performs this step:** A Security Administrator.

1. Sign in to the [Microsoft Defender portal](https://security.microsoft.com).
2. Go to **Perception** &gt; **Agents**.
3. Find **Web App Pen Test Agent**, then select **Set up**.
4. Follow the setup flow to create the Microsoft Entra agent identity and review the required permissions.
5. Complete setup.
6. Confirm that the agent is **Active**.

Stay on the Web App Pen Test Agent page to continue configuring approved targets. Before adding a target, define the testing boundary in Step 2. An active agent isn't sufficient to start testing: you must also add and verify the target domain.

## Step 2: Define the approved testing boundary

Before adding a domain, agree with the application owner on what the assessment may access and test. Record the approved hosts, any application areas that must not be accessed, the testing window, and the test accounts.

DNS verification demonstrates control of a domain. The saved target configuration defines which hosts and subdomains are approved for testing. When starting a session, an operator uses **Inclusions** and **Exclusions** to narrow that approval for one assessment.

Verifying `contoso.com` doesn't by itself approve `www.contoso.com` or every other subdomain. Configure the intended subdomain scope in Step 3. Redirects and discovered links don't expand the approved boundary, and session settings can't authorize additional hosts.

Important

Don't rely on free-text exclusions or agent instructions as enforced URL-level access controls. If an application area must not be accessed, use application-side access controls or an isolated test environment. Don't start a session if you can't keep testing within the authorized boundary.

## Step 3: Add target domains

**Who performs this step:** A Security Administrator.

1. Go to **Perception** &gt; **Agents** &gt; **Web App Pen Test Agent**.
2. Open **Approved targets**.
3. Add the domain names you intend to test, without `https://` or a URL path. You can enter domains individually or upload a CSV file with one domain per row.
4. Review and configure the approved subdomain scope for each target:

    | Subdomain choice | Configuration |
    | --- | --- |
    | **No subdomains** | The entered hostname without its child hosts. |
    | **Include all with exclusions** | Select all subdomains except those you explicitly exclude. |
    | **Include specific subdomains** | Select the individual subdomains needed for the assessment. |
5. Select **Save**.
6. Locate the verification token generated for each domain.

New targets require ownership verification before they're available for testing. Review the saved target's scope summary to confirm which hostnames are approved, including whether the parent hostname is included. Check verification status as well. Operators can select an approved subdomain without testing its parent, but they can't expand the approval through session inputs or instructions.

## Step 4: Verify domain ownership through DNS

**Who performs this step:** A DNS administrator publishes the record. A Security Administrator verifies the target in Perception.

1. Copy the generated verification token for the domain from **Approved targets**.
2. Ask your DNS administrator to create the following record in the DNS zone for that domain:

    | DNS field | Value |
    | --- | --- |
    | Type | `TXT` |
    | Full DNS record name | `_msft-verify.<target-hostname>` |
    | Record value | The verification token generated for this target |

    Replace `<target-hostname>` with the exact hostname being verified, without `https://` or a URL path. Some DNS providers append the DNS zone name to the **Name** or **Host** field. Enter only the part relative to that zone when the provider does this, and check the resulting full DNS record name.

    | Target hostname | DNS zone in this example | Name entered when the provider appends the zone | Resulting full DNS record name |
    | --- | --- | --- | --- |
    | `contoso.com` | `contoso.com` | `_msft-verify` | `_msft-verify.contoso.com` |
    | `shop.contoso.com` | `contoso.com` | `_msft-verify.shop` | `_msft-verify.shop.contoso.com` |

    For a separately delegated `shop.contoso.com` DNS zone, enter `_msft-verify` when the provider appends that zone. The resulting full name is still `_msft-verify.shop.contoso.com`.

    Use the token generated for the matching target. Don't add the zone name twice or reuse another target's token.
3. Allow the DNS change to become publicly resolvable.
4. Return to **Perception** &gt; **Agents** &gt; **Web App Pen Test Agent** &gt; **Approved targets**.
5. Select the target showing **Pending verification**, then select **Verify**.
6. Confirm that verification succeeds before starting a session.

Use the token for the matching domain. Don't reuse another domain's token or substitute an application sign-in credential.

## Step 5: Prepare network access and test accounts

The agent assesses the application from outside your organization's network. Domain verification doesn't make a private application reachable or bypass application authentication.

### Application access

- Confirm that the approved application is reachable from the internet.
- Review redirects and sign-in dependencies. Don't assume another host becomes approved because the application links or redirects to it.
- If authenticated testing is required, prepare a dedicated, least-privileged test account or an authorized session cookie. Supported sign-in scenarios include Microsoft Entra ID and Okta, subject to the application's flow, identity-provider policies, and enabled preview configuration. Confirm support for any required multifactor authentication before testing.
- Follow [Authenticated testing](web-app-pen-test-agent#authenticated-testing) to configure sign-in guidance and a protected verification page, and to confirm that authentication succeeds. Don't put credentials in general instructions.
- Agree on how the application owner will monitor application health and respond if testing affects the application.

### Optional WAF exception for assessment traffic

A Web Application Firewall (WAF) can block assessment traffic. If an exception is necessary, coordinate with the firewall administrator rather than disabling the WAF.

1. Agree on a custom HTTP header name and value for the assessment. The session can generate defaults using the header name `X-MSFT-Verify`.
2. Configure any approved exception to match that exact header name and value.
3. Limit the exception to the approved application and testing period.
4. Give the operator the matching name and value to enter in the session's **Header** input.
5. Arrange for the temporary exception to end when the testing window closes.

Treat the header value as sensitive. Don't use it as an authentication credential or broaden the rule to other applications.

After configuring an exception, confirm that the approved assessment can reach the application. Don't assume that configuring the header alone resolves every network-access issue.

## Step 6: Set up Protect web app (optional)

To use **Protect web app**, also set up the **Web App Risk Reduction Agent** in Perception. The playbook runs the Web App Pen Test Agent first, then uses the Web App Risk Reduction Agent to plan remediation for validated findings.

### Grant Azure Reader access to the runtime identity

The Web App Risk Reduction Agent's runtime identity requires the Azure **Reader** role on each subscription it needs to inspect through Azure Resource Manager. Assign this role to the agent's runtime identity, not to the user running the playbook.

**Who performs this step:** An administrator with permission to create Azure role assignments at the target subscription scope.

1. Set up the Web App Risk Reduction Agent and identify its runtime identity. For general agent setup, see [Work with agents](agentic-security-agents).
2. Sign in to the [Azure portal](https://portal.azure.com).
3. Go to **Subscriptions** and select the subscription the agent needs to inspect.
4. Select **Access control (IAM)** &gt; **Add** &gt; **Add role assignment**.
5. On the **Role** tab, select **Reader**, then select **Next**.
6. On the **Members** tab, for **Assign access to**, select **User, group, or service principal**.
7. Choose **Select members**, find the Web App Risk Reduction Agent runtime identity, and select it. Verify that it's the intended identity.
8. Select **Review + assign** and complete the role assignment.
9. Repeat the role-assignment steps for each additional subscription the agent needs to inspect.
10. Confirm that **Protect web app** is available in **Perception** &gt; **Playbooks**.

### Confirm permissions for WAF policy changes

**Reader** permits resource inspection; it doesn't grant permission to modify Azure Front Door WAF policies. Before approving or manually applying a policy change, have the Azure administrator confirm that the identity performing the change has the required write permissions on the target WAF policy. Session access and a response to a planning question don't grant those permissions or approve execution.

Keep protective WAF policy changes separate from the temporary assessment-traffic exception. Review each proposed change under your organization's authorization and change-management process.

## Maintain approved targets

Use **Approved targets** on the agent page to review configured domains, approved subdomains, administrator exclusions, and verification state before approving new assessments.

Recheck authorization when application ownership, hosting, redirects, or test-account permissions change. Verification and agent activation don't establish that an application remains reachable or suitable for a new test.

Keep administrative target changes separate from session instructions. An operator's request to test another host isn't a substitute for reviewing the saved target approval and required verification.

### Change subdomains for an existing target

**Who performs this step:** A Security Administrator.

You can change a saved target's approved subdomains without adding a separate target entry. This changes the administrator-approved scope; operators still use session **Inclusions** and **Exclusions** to narrow an assessment.

1. Go to **Perception** &gt; **Agents** &gt; **Web App Pen Test Agent** &gt; **Approved targets**.
2. Open the existing target's details.
3. In **Included subdomains**, select the edit (pencil) icon beside the current value.

    [![Screenshot of Included subdomains showing Includes subdomains: None and the edit pencil icon.](media/web-app-pen-test-agent-edit-subdomains-entry.png)](media/web-app-pen-test-agent-edit-subdomains-entry.png#lightbox)
4. In **Edit subdomains**, under **Subdomain scope**, select **Include all with exclusions** to approve all subdomains except those you exclude. The dialog also provides **None** and **Include specific** for other subdomain scopes.

    [![Screenshot of Edit subdomains with Include all with exclusions selected, an Excluded subdomains input, and Add exclusion and Save controls. The example hostname is contoso.com.](media/web-app-pen-test-agent-edit-subdomains.png)](media/web-app-pen-test-agent-edit-subdomains.png#lightbox)

    The hostname in this screenshot is replaced with the fictitious example `contoso.com`.
5. To omit a subdomain, enter its label under **Excluded subdomains**, then select **Add exclusion**. For example, enter `internal` to exclude `internal.contoso.com` from the example target.
6. Select **Save**.
7. Review the updated **Included subdomains** summary and the target's verification status before starting another assessment.

## Troubleshoot setup and verification

| Issue | What to check |
| --- | --- |
| The agent or playbook isn't available | Confirm preview access, Perception setup, agent activation, and your permissions with the administrator. |
| **Set up** is unavailable | Ask a Security Administrator to complete agent setup. |
| DNS verification fails | Check the TXT record type, `_msft-verify` record name, matching token, correct DNS zone, and public DNS propagation. Check whether the provider appended the zone name twice. |
| A verified domain isn't available for a session | Confirm that you're using the intended domain and that agent setup and target verification have completed. Ask the administrator to review access and target configuration. |
| An expected subdomain isn't selectable | Review the target's subdomain choice and any administrator exclusions. If needed, change the subdomains for the existing target. Session inclusions can't expand the approved configuration. |
| The application redirects to a different host | Review the destination with the application owner. Don't treat the redirect as authorization or assume the destination is supported. |
| The target is verified but the application can't be reached | Check public reachability, firewall rules, WAF behavior, and application availability. DNS verification proves control, not connectivity. |
| **Protect web app** can't inspect Azure resources | Confirm that the Web App Risk Reduction Agent is set up and that **Reader** is assigned to its runtime identity on the required subscription, not just to the operator. |
| A WAF policy change can't be applied | Ask the Azure administrator to check the write permissions of the identity performing the change. **Reader** alone isn't sufficient. |
