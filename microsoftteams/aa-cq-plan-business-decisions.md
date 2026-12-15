---
source: https://learn.microsoft.com/microsoftteams/aa-cq-plan-business-decisions
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "AprO0mv4NrN6BTBhiiRXPMFRZQE="
last_modified: Fri, 04 Dec 2026 08:58:01 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-plan-business-decisions
sha256: 4dc57a2a3a008e526a633f93472556b677b777cd5cdfb0d85647dcd5ce4b8c31
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Planning - Business decisions for voice applications - Microsoft Teams

This article is for IT pros and Teams administrators who want to understand the business decisions to make before you configure Teams Phone Agents, Auto Attendants, and Call Queues.

## Business decisions

### General decisions

Before you set up your Teams Phone Agents, Auto Attendants, and Call Queues, there are some decisions that you should make about how to use these features in your business.

Document your answers to these questions and provide the information to the administrator doing the configuration.

- How do callers reach you? Internally only? Externally? Click-to-call on the web?
- What languages do you need? Where are these languages needed - which department or group?
- Do you want to allow voice inputs from callers or only dialing inputs?
- Do you need separate call routing for off hours or holidays? What are the hours and holidays?
- Do you want to allow representatives (agents) in a call queue to opt out of taking calls?
- Do you want representatives in your call queues or your operator to have a specific caller ID if they dial out?
- For the voice prompts, do you want to record your own or use the system-generated voice? (The system-generated voice is easy to update.)
- Do you want to delegate certain auto attendant and call queue administrative tasks to authorized users?
- Do you want to enable Shared Call History?
- Are there any compliance recording requirements?

### Call queue decisions

#### Call queue representatives

Representatives (agents) can be added to call queues in the following ways:

- Option 1
    - Individual users (maximum 20)
    - Distribution lists
    - Microsoft 365 security groups, including mail-enabled security groups
- Option 2
    - Teams channels
- Option 3
    - [Shifts in Microsoft Teams](https://support.microsoft.com/office/get-started-in-shifts-5f3e30d8-1821-4904-be26-c3cd25a497d6)

Tip

For Option 1, Microsoft 365 security groups are recommended.

We recommend choosing a strategy for adding representatives to queues before you start your configuration.

### Migrating phone numbers

If you have existing voice applications that you're migrating to Teams, you need a plan to transfer your existing phone numbers to the new Teams Phone Agents, Auto Attendants, and Call Queues. You might need to create a [port order](phone-number-calling-plans/port-order-overview) to move your numbers from another provider.

Tip

We recommend that you temporarily acquire one or more new phone numbers and test your call flows in Teams before moving your numbers from another provider.
