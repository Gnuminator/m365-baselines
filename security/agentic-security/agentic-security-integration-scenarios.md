---
source: https://learn.microsoft.com/security/agentic-security/agentic-security-integration-scenarios
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "ovg/3H0/8/SGo/eXFL3OM6VUm6g="
last_modified: Wed, 16 Dec 2026 00:14:03 GMT
learn_updated_at: 2026-10-29T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/security/agentic-security/agentic-security-integration-scenarios
sha256: 1c9733433f63d6b30d90a9d08ef85649031caeca1c7f6110c8aa829b23cf82c9
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Run playbooks from incidents and threat intelligence

Integration scenarios allow you to start agentic sessions from other areas of the Microsoft Defender portal without navigating to Project Perception first.

## What are integration scenarios?

Integration scenarios are in-context session initiation points that connect specific Microsoft Defender surfaces to Project Perception. When you're viewing an entity, you can immediately start an agentic session on that item without leaving the page using that entity as the input value for available playbooks.

Integration scenarios are available in:

- **Cases**
- **Incidents**
- **Alerts**
- **Threat Intelligence Articles**

## Example: Run an agentic playbook from an incident

To start an agentic session from an incident:

1. In the Microsoft Defender portal, go to **Investigation & response** &gt; **Incidents & alerts** &gt; **Incidents**.
2. Select any incident to open its detail page.
3. On the incident detail page, locate the **Run Agentic Playbook** button. The button appears near the top of the page, typically alongside other incident actions (you may need to click the three dots to view more)
4. Select **Run Agentic Playbook**. A menu appears showing available playbooks.
5. The menu displays only playbooks that:
    - Accept an incident as input
    - Have all required agents set up and enabledSelect a playbook from the menu.
6. Select **Start session**.

The new session will appear in the **Sessions** list in Perception with an "In progress" status.

Equivalent **Run Agentic Playbook** buttons exist as actions on cases, alerts, and threat intelligence articles also.

## Understand agentic playbook scoping

When you use integration scenarios, the agentic playbook menu shows only playbooks compatible with the current input type. This scoping ensures you don't see irrelevant playbooks.

If no playbooks are available for the input type, the **Run Agentic Playbook** button does not appear.

## Benefits of integration scenarios

Integration scenarios provide several advantages:

- **Reduced context switching**: Start agentic sessions without leaving your current investigation.
- **Faster response**: Automate tasks immediately when you identify a relevant incident or threat.
- **Contextual recommendations**: See only playbooks relevant to the item you're investigating.
- **Integrated workflow**: Sessions appear in both Perception and the related incident or article detail page, creating a unified view.

## Limitations

Integration scenarios have some limitations:

- **Input type restrictions**: Playbooks must be designed to accept the specific input type (incident or threat intelligence article). Playbooks that require other inputs (such as IP addresses or file hashes) are not available through integration scenarios.
- **Agent access requirements**: You must have the required role to use the agents in a playbook. If you do not have access, you will not be able to start the session.
