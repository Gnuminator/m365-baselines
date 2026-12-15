---
source: https://learn.microsoft.com/entra/agent-id/sidecar-local-development
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "pfhm0zBACSd2jf2n9fkBxzK1I3s="
last_modified: Tue, 08 Dec 2026 12:18:48 GMT
learn_updated_at: 2026-12-08T08:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/entra/agent-id/sidecar-local-development
sha256: 1eb668b32bd6683ddbcb9368f43002d7d20822db3cb247c159bcda3730c2aee6
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run the Microsoft Entra ID Auth SDK sidecar locally - Microsoft Entra Agent ID

Use the official sidecar sample to test Agent ID authentication without placing Microsoft Entra credentials in the agent process. The sample includes an agent, the Auth SDK sidecar, and a protected weather API.

## Prerequisites

- Docker Desktop or another Docker Compose environment.
- A Microsoft Entra tenant.
- Completion of [Create an identity for your agent](create-single-instance-agent), including tenant enablement, administrator approvals, and the recorded client and object IDs.
- A development credential on the blueprint.

Use a client secret only for local testing. Use managed identity federation for hosted deployments.

## Get the sample

Clone the [Microsoft Entra Agent ID samples](https://github.com/microsoft/entra-agentid-samples) repository and open the `sidecar/dev` directory.

Use the sample's container layout with the [cloud-agent sidecar configuration](microsoft-entra-sdk-for-agent-identities). Set the client ID recorded during setup and the blueprint credential, and keep identity overrides disabled. Don't use sample flows with `AgentIdentity` or `AgentUserId` overrides. Don't commit the environment file or client secret.

## Start the sample

Start the containers by following the [`sidecar/dev` sample instructions](https://github.com/microsoft/entra-agentid-samples/tree/dev/sidecar/dev).

The agent must call the sidecar through `localhost` in a shared network namespace. Use the [Docker Compose configuration](microsoft-entra-sdk-for-agent-identities#add-the-sidecar-container), not separate containers communicating through a `sidecar` DNS name. Don't expose the sidecar port publicly.

Before testing, verify the sidecar with the [health check](microsoft-entra-sdk-for-agent-identities#verify-the-sidecar). It confirms the sidecar is accepting requests, not that credentials, consent, or API access are configured correctly.

## Understand the token flow

For app-only calls, the sidecar uses the configured Agent ID and API profile to acquire a token for the downstream resource. For delegated calls, the agent sends the signed-in user's access token to the sidecar, which exchanges it for a downstream token by using the OAuth on-behalf-of flow. The agent can request an authorization header or have the sidecar proxy the downstream API call.

## Test API access

Test these operations separately:

- **App-only:** The agent calls `AuthorizationHeaderUnauthenticated` for a named API without an `AgentIdentity` query parameter.
- **User-delegated:** The sample client signs in a user and passes the access token to the agent. The agent forwards it to the authenticated sidecar endpoint for OBO.
- **Token validation:** The protected API validates the access token's signature, issuer, audience, expiry, and Agent ID claims.

Verify that app-only tokens have application permissions and delegated tokens contain the expected user and scope claims.

## Move to a hosted environment

Before deployment:

- Replace the development secret with a managed identity federated credential.
- Keep sidecar traffic on loopback in the shared network namespace.
- Configure production redirect URIs and API audiences.
- Remove development-only ports and sample credentials.
