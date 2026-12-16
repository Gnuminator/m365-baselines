---
source: https://learn.microsoft.com/copilot/security/agents-error-messages
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "Ga/hqGes6diaS5MrKj1LcNWOIME="
last_modified: Fri, 04 Dec 2026 08:24:40 GMT
learn_updated_at: 2026-04-28T17:34:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/agents-error-messages
sha256: 027c4621d2d2580f862ab5449c9c2663dc920e477798a328f8da00aebebbd377
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Microsoft Security Copilot agent error messages

Learn about the error messages that you might encounter when using agents.

| Error message | Messages returned | Issue | Resolution |
| --- | --- | --- | --- |
| CapacityNotFound | Capacity not found. Check your capacity configuration. | Possible causes of this could include: 1. Disassociating capacity from the active workspace. 2. Not attaching a capacity to the workspace. | Ensure capacity is provisioned correctly. For more information, see [Manage usage](manage-usage). |
| CapacityNotValid | Capacity isn't valid. Check your capacity configuration. | Possible causes of this could include: 1. Disassociating capacity from the active workspace. 2. Not attaching a capacity to the workspace. | Ensure capacity has been provisioned correctly. For more information, see [Manage usage](manage-usage). |
| FailedToCompleteInAllottedTime | Run failed to complete in allotted time. | Agents might have gone over the maximum time required to complete the run. The current maximum time is set to 30 minutes in the system. This issue can happen in situations such as a high load or where certain processes within the agent are taking longer than expected. | Try again and if it persists, contact the agent owner. |
| FailedToParseFetchSkillResult | Failed to parse fetch skill result. Fetch skill must return valid JSON. | Agent returns an unexpected invalid output. | Contact the agent owner. |
| FailedToRetrieveFetchSkillResult | Failed to get results of fetch skill. | Agent returns an unexpected invalid output. | Contact the agent owner. |
| FailedToStartExecution | Failed to start fetch skill. | Transient failure due to interprocess communication. | Try again and if it persists, [contact support](support). |
| FailedToStartRun | Run failed to start. | Transient failure due to interprocess communication. | Try again and if it persists, [contact support](support). |
| FetchSkillEvaluationFailed | Fetch skill evaluation resulted in error. | Agent underlying skill had an issue. | Contact the agent owner. |
| ForbiddenIdentityConfiguration | Received 403 Forbidden invoking skill. Update your identity configuration. | An internal error occurred during an interprocess communication during a prompt/evaluation using the identity associated with the agent. It wasn't able to communicate with the service due to insufficient permissions. Each tenant/service logs should be able to identify if an identity was blocked from accessing the service. | Check with your sign-in logs administrator whether any access is preventing the agent from using the identity. Other steps: 1. Go to the agent. 2. Edit the agent. 3. Try to sign in with the identity into the services that the permissions identified in the agent manifest. OR  4. Try choosing another identity that has full access to all the permissions listed in the manifest. |
| InternalServerError | An error occurred while processing your request. | Transient failure due to interprocess communication or a service outage. | Try again and if it persists, [contact support](support). |
| InvalidIdentityConfiguration | The identity configuration is invalid. | Failed to get a token from underlying services in Security Copilot. While rare, this issue can occur when one of the identity services doesn't complete the request or when it is under high load. | Try again and if it persists, [contact support](support). |
| MissingIdentityConfiguration | IdentityId is missing. | A required identity wasn't configured for the agent to run. | Steps: 1. Go to the agent.  2. Edit the agent. 3. Set up an identity that has full access to all the permissions listed in the manifest. |
| ProcessSkillEvaluationFailed | Process skill evaluation resulted in error. | Agent underlying skill had an issue. | Contact the agent owner. |
| SecurityCopilotEvaluationError | An error occurred in a child evaluation. | Agent underlying skill had an issue. | Contact the agent owner. |
| Throttled | Skill invocation is throttled due to capacity limits. Try again later. | Possible causes of this error could include: 1. Provisioned capacity exceeded. 2. During a high load situation, the system might be throttling the process. | Review your provisioned capacity and its current usage and adjust if needed. For more information, see [Manage usage](manage-usage).  If the provisioned capacity and usage are looking normal, retry again. If the issues persists, [contact support](support). |
| TriggerNotEnabled | N/A | An agent won't run because a trigger is misconfigured. | Try to have the workspace owner reinstall the agent or get help from the agent owner |
| TriggerNotFound | N/A | An agent won't run because a trigger is missing. | Try to have the workspace owner reinstall the agent or get help from the agent owner. |
| UnauthorizedIdentityConfiguration | Unauthorized identity configuration. Update your identity configuration. | An internal error happened during an interprocess communication during a prompt/evaluation using the identity associated with the agent. It wasn't able to communicate with the service due to an invalid token. Each tenant/service logs should be able to identify if an identity was blocked from accessing the service. | Check with your sign-in logs administrator whether any access is preventing the agent from using the identity. Other steps: 1. Go to the agent. 2. Edit the agent. 3. Try to sign in with the identity into the services that the permissions identified in the agent manifest. OR 4. Try choosing another identity that has full access to all the permissions listed in the manifest. |
