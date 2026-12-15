---
source: https://learn.microsoft.com/microsoft-agent-365/third-party-agents
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "4uLt6SfrDcyD7fnf2p/fY/t1vA0="
last_modified: Fri, 04 Dec 2026 07:19:43 GMT
learn_updated_at: 2026-10-02T01:03:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoft-agent-365/third-party-agents
sha256: 8565f80a12016d0bf7d58661165dffdbf5806a32929eba49cc26c9f23893f212
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Ecosystem partner agents available in Agent 365

Agent 365 launches with a set of preintegrated partner integrations. These integrations fall into two categories:

- **Ready-to-deploy agents**: These integrations are fully built partner agents that support Agent 365. Admins can discover, deploy, and manage these agents directly from the Microsoft 365 admin center with no custom development required.
- **Agent factories**: Platforms that let your organization build and deploy your own agents on top of Agent 365. By integrating with Agent 365, every agent these platforms create automatically gets a governed Microsoft Entra Agent ID, appears in the admin center, and inherits the same identity, compliance, and observability controls.

Note

If your organization already has agents built on **Google Vertex AI** or **Amazon Bedrock**, Agent 365 can make them visible in the Microsoft 365 admin center automatically—no development work required. For setup instructions, see [Registering Google Vertex AI and Amazon Bedrock agents](https://go.microsoft.com/fwlink/?linkid=2357317).

## Available integrations

For an explanation of each capability column (Registered, Observable, Work IQ), see the [Agent 365 SDK overview](developer/agent-365-sdk#how-agent-365-capabilities-fit-together).

| Partner | Type | Category | Registered | Observable | Work IQ | Showcase |
| --- | --- | --- | --- | --- | --- | --- |
| Achievers | Agent | Employee recognition & engagement | ✓ | ✓ | - | - |
| Adobe^1^ | Agent | Creative & marketing workflows | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseAdobeMarketing) |
| Box | Agent | Content & file management | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseBox) |
| Canva | Agent | Design & creative workflows | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseCanva) |
| Celonis^1^ | Agent | Process intelligence & automation | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseCelonis) |
| Cornerstone | Agent | Learning & talent management | ✓ | ✓ | - | - |
| Coursera | Agent | Learning & development | ✓ | ✓ | - | - |
| Egnyte^1^ | AI teammate ^2^ | Content governance | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseEgnyte) |
| Figma | Agent | Design & creative workflows | ✓ | ✓ | - | - |
| Genspark | AI teammate ^2^ | Research & productivity | ✓ | ✓ | ✓ | [Learn more](https://aka.ms/AgentShowcaseGenspark) |
| Gloat | Agent | HR & talent management | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseGloat) |
| Kasisto | Agent factory | Financial services | ✓ | ✓ | ✓ | [Learn more](https://aka.ms/AgentShowcaseKasisto) |
| Kore | Agent factory | Conversational AI | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseKore.ai) |
| Lucid | Agent | Diagramming & visual collaboration | ✓ | ✓ | - | - |
| Manus^1^ | AI teammate ^2^ | Task automation | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseManus) |
| Miro | Agent | Collaboration & whiteboarding | ✓ | ✓ | ✓ | - |
| n8n | Agent factory | Workflow automation | ✓ | ✓ | ✓ | [Learn more](https://aka.ms/AgentShowcasen8n) |
| Nvidia^1^ | Agent factory | AI & ML infrastructure | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseNvidia) |
| Rox | Agent | Sales & revenue intelligence | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseRox) |
| Sophos | Agent | Security | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseSophos) |
| Zendesk | AI teammate ^2^ | Customer support | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseZendesk) |
| Zensai | AI teammate ^2^ | HR & learning | ✓ | ✓ | - | [Learn more](https://aka.ms/AgentShowcaseZensai) |
| Zoho | Agent | CRM & business productivity | ✓ | ✓ | - | - |

^1 Coming soon.^

^2 AI teammate is available to [Frontier program](https://adoption.microsoft.com/copilot/frontier-program/) participants only.^

## Achievers

Achievers is an employee recognition and engagement platform that helps organizations build a culture of appreciation and belonging. The Agent 365 integration brings Achievers' recognition workflows into Microsoft Teams, making it easy for employees and managers to recognize peers and celebrate achievements in the flow of work.

### What you can do

- Send and receive employee recognition directly from Teams.
- Surface recognition moments and engagement insights in the flow of work.
- Track all Achievers agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Achievers agent from the Microsoft 365 admin center agent registry.

## Adobe

Adobe Marketing Agent brings Adobe Experience Platform data directly into Microsoft Copilot, so marketing teams can query campaign performance, audience health, and journey analytics without switching between applications. By using the Agent 365 integration, IT gets a complete audit trail alongside existing compliance data in Microsoft Purview, and every interaction the agent performs is observable and traceable through Agent 365's governance framework.

### What you can do

- Query campaign performance, page views, and conversion data from Adobe Experience Platform directly in Microsoft Copilot.
- Analyze audience trends, journey fallout, and campaign conflicts without leaving your Microsoft 365 workflow.
- Monitor every agent query, dataset access, and tool call in the Microsoft 365 admin center with full end-to-end traceability.

### Example scenarios

- A marketing director preparing for a leadership review asks the Adobe Marketing Agent to surface page views for the top 10 pages, orders by category, and audience size trends—all from Microsoft Copilot, without logging into Adobe directly.
- She runs a fallout analysis on a loyalty campaign journey and reviews conflict analysis to understand where customers are dropping off and why conversion rates declined.
- An IT admin opens Agent 365 observability and sees every query the marketing director ran, every dataset the agent accessed, and the full telemetry—all flowing into Microsoft Purview alongside existing compliance data.

Adobe Marketing Agent integration with Agent 365 is coming soon.

## Box

Box is a cloud content management platform that secures and manages files across your organization. The Box Agent 365 integration surfaces file management and collaboration capabilities directly in Teams and Outlook. Users can access, share, and collaborate on Box content without leaving Microsoft 365.

### What you can do

- Access and share Box files directly from Teams and Outlook.
- Receive file activity notifications and collaboration requests in Teams.
- Track all Box agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Box agent from the Microsoft 365 admin center agent registry.

## Canva

Canva is a design platform that helps teams create visual content at scale. The Canva Agent 365 integration brings design workflows into Microsoft 365—letting users create, share, and collaborate on Canva designs directly from Teams and Outlook.

### What you can do

- Create and share Canva designs directly from Teams and Outlook.
- Receive design collaboration requests and feedback notifications in Teams.
- Track all Canva agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Canva agent from the Microsoft 365 admin center agent registry.

## Celonis

Celonis is a process intelligence platform that gives Agent 365 a real-time view of how AI agents perform across your business operations. When you connect Agent 365 with Celonis, Agent 365 activity flows into Celonis to create a digital twin of your entire operation. You can see not just that a task was completed, but how agents interact with systems, processes, and people, and what impact they have on outcomes.

### Example insurance claims operations scenarios

Consider a process owner managing AI agents across claim triage, fraud detection, and customer service. Agent 365 governs who the agents are, what they're authorized to do, and enforces security and compliance policies. Celonis maps those agent activities to process context, revealing the *why* behind every agent decision.

Examples:

- A **Triage Agent** shows a security block where a malicious file uploaded by a customer was stopped by Agent 365 via Microsoft Defender.
- A **Fraud Agent** is blocked from connecting to an unencrypted database because of compliance rules configured in Agent 365.

By combining Agent 365 governance logs with Celonis process intelligence, organizations can:

- **Link agents to business impact**: Tie specific agent actions to measurable business outcomes, such as lower cost per claim, faster processing, and better customer outcomes.
- **Track ROI in real time**: See measurable results tied to specific agents, such as cost savings in reporting.
- **Identify the next agentic opportunity**: Use process data to find where adding or adjusting an agent delivers the most value.

For more information, see the [Celonis blog post](https://www.celonis.com/blog/scaling-the-agentic-enterprise-with-microsoft-agent-365-and-celonis).

Celonis integration with Agent 365 is coming soon.

## Cornerstone

Cornerstone is a talent management and learning platform that helps organizations develop, upskill, and retain their workforce. The Agent 365 integration brings Cornerstone's learning and performance capabilities into Microsoft Teams, enabling employees and managers to access training, development plans, and performance insights without leaving Microsoft 365.

### What you can do

- Access and complete Cornerstone learning content and development plans directly from Teams.
- Surface skill gap recommendations and training assignments in the flow of work.
- Track all Cornerstone agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Cornerstone agent from the Microsoft 365 admin center agent registry.

## Coursera

Coursera is an online learning platform that gives organizations access to courses, professional certificates, and degree programs from leading universities and companies. The Agent 365 integration brings Coursera's learning capabilities into Microsoft Teams, helping employees discover and engage with learning content in the flow of work.

### What you can do

- Discover and access Coursera courses and learning paths directly from Teams.
- Surface personalized learning recommendations based on role and skills.
- Track all Coursera agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Coursera agent from the Microsoft 365 admin center agent registry.

## Egnyte

Egnyte is a secure content cloud and data governance platform for enterprises. The Agent 365 integration brings AI-driven insights from Egnyte directly into Microsoft Teams. The agent scans files in the customer's Egnyte storage to summarize content, generate new content, and support collaboration in 1:1 and group conversations. In the background, Egnyte logs observability data to Agent 365, giving admins full governance visibility over AI activity across enterprise content.

### What you can do

- Summarize and generate content from files in your Egnyte storage directly in Teams conversations.
- Collaborate on Egnyte content in 1:1 and group chats without leaving Microsoft 365.
- Monitor all Egnyte agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Egnyte integration with Agent 365 is coming soon.

## Figma

Figma is a collaborative design platform used for creating user interfaces, prototypes, and design systems. The Agent 365 integration brings Figma design workflows into Microsoft Teams, enabling teams to review designs, share feedback, and collaborate on creative projects without leaving Microsoft 365.

### What you can do

- Access and share Figma designs and prototypes directly in Teams conversations.
- Collaborate on design feedback and approvals in the flow of work.
- Track all Figma agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Figma agent from the Microsoft 365 admin center agent registry.

## Genspark

Genspark is an AI workspace that orchestrates multiple AI models in parallel to produce comprehensive outputs. The Agent 365 integration adds Genspark as an agent with its own access in Microsoft Teams. It's available in 1:1 and group conversations for research and task execution. Genspark supports human-in-the-loop authorization so users stay in control, and all activity flows through Agent 365's governance and observability framework. Genspark is a *super agent* — it internally calls one or more sub-agents to complete tasks.

### What you can do

- Add Genspark to Teams chats and group conversations for research, summarization, and task execution.
- Create and collaborate on documents in Word directly from a Genspark conversation.
- Approve or reject actions before Genspark proceeds, with full activity tracking in the Microsoft 365 admin center.

### How to get started

Deploy the Genspark agent from the Microsoft 365 admin center agent registry.

## Gloat

Gloat is a talent marketplace platform that connects employees with internal opportunities, projects, and career development paths. The Gloat Agent 365 integration surfaces talent and opportunity recommendations directly in Teams, making internal mobility part of everyday work.

### What you can do

- Receive personalized career and project opportunity recommendations in Teams.
- Explore internal talent opportunities without leaving Microsoft 365.
- Track all Gloat agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Gloat agent from the Microsoft 365 admin center agent registry.

## Kasisto

Kasisto's KAI platform is an agent factory purpose-built for building line-of-business AI agents for banking and financial services, handling regulated workflows for banks and credit unions. Currently, agents built on KAI are deployed as AI teammates in Agent 365. By using the Agent 365 integration, every KAI-built agent is automatically provisioned with a Microsoft Entra Agent ID. KAI agents participate in Teams 1:1 and group conversations, with Agent 365 governance and observability providing the compliance controls financial institutions require.

### What you can do

- Build and deploy financial services line-of-business agents on KAI that automatically run as governed Agent 365 agents.
- Enable KAI agents to collaborate with employees in Teams 1:1 and group conversations.
- Manage all KAI-built agent instances and monitor their activity from the Microsoft 365 admin center.

### How to get started

Connect your KAI environment to Agent 365 from the Microsoft 365 admin center. For platform and configuration documentation, see the [Kasisto documentation](https://kaigentic-demo.kitsys.net/documentation/user-guides/docs:deployment:channels/microsoft-teams-integration).

## Kore

Kore is an enterprise agent factory for building line-of-business AI agents for customer and employee workflows. Currently, agents built on Kore are deployed as AI teammates in Agent 365. By using the Agent 365 integration, every agent built on the Kore platform is automatically provisioned with a Microsoft Entra Agent ID, making it a fully governed Agent 365 agent from creation. Kore-built agents participate in Teams 1:1 and group conversations, with Agent 365 governance and observability applied across the entire fleet.

### What you can do

- Build and deploy line-of-business agents on Kore that automatically run as governed Agent 365 agents.
- Enable Kore agents to collaborate in Teams 1:1 and group conversations.
- Manage all Kore-built agent instances and monitor their activity from the Microsoft 365 admin center.

### How to get started

Connect your Kore environment to Agent 365 from the Microsoft 365 admin center agent registry.

## Lucid

Lucid is a visual collaboration platform for diagramming, process mapping, and team planning. The Agent 365 integration brings Lucid's visual intelligence into Microsoft Teams, enabling teams to create and collaborate on diagrams and flowcharts in the flow of work.

### What you can do

- Create and update Lucid diagrams and flowcharts directly from Teams.
- Collaborate on process maps and visual plans without leaving Microsoft 365.
- Track all Lucid agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Lucid agent from the Microsoft 365 admin center agent registry.

## Manus

Manus is an autonomous AI agent that automates complex workflows, integrates tools, and scales operations without adding headcount. The Agent 365 integration brings enterprise-grade observability and governance to Manus, so every action Manus takes on behalf of users is visible, auditable, and subject to your organization's policies.

### What you can do

- Automate complex, multistep business workflows by using Manus from within Microsoft 365.
- Integrate Manus with your existing tools and services under governed agent identity.
- Track all Manus agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Manus agent from the Microsoft 365 admin center agent registry.

## Miro

Miro is a visual collaboration platform used for whiteboarding, diagramming, and team brainstorming. The Agent 365 integration brings Miro boards and collaboration tools into Microsoft Teams, enabling teams to create, update, and collaborate on visual content without leaving Microsoft 365. Miro supports Work IQ tool access, letting the agent interact with Microsoft 365 data on behalf of users.

### What you can do

- Create and collaborate on Miro boards directly from Teams conversations.
- Surface relevant boards and content in the flow of work.
- Use Work IQ tool access to connect Miro workflows with Microsoft 365 data.
- Track all Miro agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Miro agent from the Microsoft 365 admin center agent registry.

## n8n

n8n is a low-code workflow automation platform for building line-of-business agents that connect business apps like Slack, Salesforce, and Google Sheets into automated AI-driven processes. Currently, agents built on n8n are deployed as AI teammates in Agent 365. By using the Agent 365 integration, n8n workflow agents participate in Teams 1:1 and group conversations, create and collaborate on Word documents, and run under full Agent 365 governance and observability—giving IT visibility into every automated workflow without restricting what teams can build.

### What you can do

- Build workflow agents on n8n that automatically run as governed Agent 365 agents in Teams conversations.
- Create and collaborate on Word documents as part of n8n automated workflows.
- Monitor all n8n workflow agent activity from the Microsoft 365 admin center.

### How to get started

Connect your n8n environment to Agent 365 from the Microsoft 365 admin center. For platform and configuration documentation, see the [n8n documentation](https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.microsoftagent365trigger/).

## Nvidia

NVIDIA NeMo is an enterprise-grade framework for building, customizing, and deploying AI agents at scale using large language models. Currently, agents built on NVIDIA NeMo are deployed as AI teammates in Agent 365. By integrating NVIDIA NeMo with the Agent 365 SDK, every agent built and deployed on NeMo is automatically provisioned with a Microsoft Entra Agent ID, appears in the Microsoft 365 admin center, and inherits Agent 365 governance, observability, and compliance controls. Organizations building AI agents on GPU-accelerated infrastructure can connect them to Microsoft 365 without any additional identity or governance work.

### What you can do

- Build and deploy line-of-business AI agents on NVIDIA NeMo that automatically run as governed Agent 365 agents.
- Provision each NeMo-built agent with a Microsoft Entra Agent ID for full identity, access, and lifecycle management.
- Monitor all NeMo agent activity from the Microsoft 365 admin center observability dashboard.

Nvidia integration with Agent 365 is coming soon.

## Rox

Rox is a revenue intelligence platform that helps sales teams track deal health, forecast accurately, and act on pipeline insights. The Agent 365 integration brings Rox's revenue data into Microsoft Teams, enabling sales teams to monitor deals and take action on revenue insights without leaving Microsoft 365.

### What you can do

- Access deal health, pipeline status, and revenue forecasts directly from Teams.
- Act on Rox revenue insights and recommendations in the flow of work.
- Track all Rox agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Rox agent from the Microsoft 365 admin center agent registry.

## Sophos

Sophos is a cybersecurity platform that protects organizations from threats across endpoints, networks, and cloud environments. The Sophos Agent 365 integration brings security alerts and response actions into Microsoft 365, letting security teams act on threats directly from Teams without switching to a separate console.

### What you can do

- Receive Sophos security alerts and threat notifications in Teams.
- Triage and respond to security incidents directly from Microsoft 365.
- Track all Sophos agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Sophos agent from the Microsoft 365 admin center agent registry.

## Zendesk

Zendesk is a customer service and experience platform. The Agent 365 integration enables service engineers to identify and manage all tickets related to a customer directly from Microsoft Teams. They can communicate with customers and internal teams without switching between apps. Agent 365 observability ensures all activity operates within enterprise trust boundaries.

### What you can do

- View and manage all Zendesk tickets for a customer in context, directly from Teams.
- Communicate with customers and internal teams from within Microsoft 365 without context-switching.
- Track all Zendesk agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Zendesk agent from the Microsoft 365 admin center agent registry. For setup and configuration documentation, see the [Zendesk documentation](https://support.zendesk.com/hc/en-us/articles/10588328067738).

## Zensai

Zensai is a human success platform that helps organizations train, upskill, and manage employee performance. The Agent 365 integration brings Zensai's Learn 365 capabilities into Microsoft Teams, giving managers and HR teams organizational insights across learning, engagement, and performance — with actionable data surfaced directly in their flow of work. Agent 365 observability provides the governance guardrails enterprise admins require.

### What you can do

- Access learning, engagement, and performance insights for your team directly from Teams.
- Act on Zensai recommendations and data without leaving Microsoft 365.
- Track all Zensai agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Zensai agent from the Microsoft 365 admin center agent registry. For setup and configuration documentation, see the [Zensai documentation](https://helpcenter.zensai.com/hc/en-us/articles/35680217902621-The-Human-Success-Agent).

## Zoho

Zoho is a comprehensive business productivity and CRM platform that helps organizations manage sales, marketing, customer support, and operations. The Agent 365 integration brings Zoho's business data and workflows into Microsoft Teams, letting teams access CRM records, manage deals, and act on customer insights without leaving Microsoft 365.

### What you can do

- Access and update Zoho CRM records, deals, and contacts directly from Teams.
- Act on sales and customer service data in the flow of work without switching applications.
- Track all Zoho agent activity through the Microsoft 365 admin center observability dashboard.

### How to get started

Deploy the Zoho agent from the Microsoft 365 admin center agent registry.

## Request an integration

Don't see an agent or agent factory you'd like to use with Agent 365? Use the feedback button at the end of this article to let us know which ecosystem partner agents or platforms you'd like to see integrated. Your input directly helps us prioritize future integrations.
