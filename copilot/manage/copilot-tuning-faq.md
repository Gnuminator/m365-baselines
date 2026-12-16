---
source: https://learn.microsoft.com/copilot/manage/copilot-tuning-faq
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "G53mxHBvxFNkbJAmPNl1tn2QVwQ="
last_modified: Fri, 04 Dec 2026 04:21:40 GMT
learn_updated_at: 2026-12-03T06:53:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/manage/copilot-tuning-faq
sha256: 0ed138dc58041c297beb1cc74452461046d7f1b9b2035e1d80738fadabc90d11
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Frontier Tuning FAQ

Frontier Tuning helps your organization build and improve agents using enterprise knowledge, tools, workflows, and evaluation criteria. These answers help makers, subject-matter experts, and administrators understand participation, improvement choices, and governance before choosing a workflow.

## General

### What is Frontier Tuning?

Frontier Tuning helps your organization build and improve task-specific agents using enterprise knowledge, tools, workflows, and success criteria. You aren't relying on a general-purpose model alone. Improvement depends on evaluating results and choosing changes; don't assume that the agent learns automatically.

For an introduction, see the [Frontier Tuning overview](copilot-tuning-overview).

### What is a tuning environment?

A tuning environment, also called a reinforcement learning environment (RLE), groups the resources used to attempt business tasks and evaluate results. It holds skills, evaluation criteria, samples, knowledge sources, tools, and model settings. An AI system attempts tasks, uses configured tools, and is scored against the criteria you define.

Grouping resources in an environment doesn't confirm where every model, client interaction, or data type is stored. See [Frontier Tuning concepts](copilot-tuning-process#concepts-and-terminology).

### Who can build tuning environments?

Ask your administrator to confirm private-preview eligibility for the experience you plan to use. Service eligibility and permission to act in a particular environment are separate requirements.

See the [Frontier Tuning admin guide](copilot-tuning-admin-guide) for current requirements and administrative enablement steps.

### Which experiences can you use to build a tuning environment?

Makers use the tuning CLI directly or through a coding agent, such as GitHub Copilot with the tuning plugin. Subject-matter experts capture expertise or give feedback through the Share Your Expertise plugin in Microsoft 365 Copilot Cowork.

Building an environment, contributing expertise, and using a published asset are different tasks with different experiences.

### What do you need before creating your first tuning environment?

Confirm eligibility with your administrator, and sign in to the tuning CLI with your Microsoft 365 account to confirm access. Identify a clearly scoped business task, an expert who can describe good output, and representative samples. Confirm the permissions for the work you plan to run.

The [sample tuning environment tutorial](copilot-tuning-sample-rle) lets you try a sample scenario. It doesn't provide a general procedure for onboarding your business data.

## Experts and content

### Do subject-matter experts need to write code?

No. Experts contribute recordings, instructions, evaluation criteria, and samples, and review results in plain language. Makers use the tooling to build and improve the environment.

Experts can start proactively or respond to a maker's invitation. They can share captured expertise with the maker or save it directly to the environment. Feedback returns to the maker in a message the expert reviews and approves. Experts can also capture a reusable skill for their own work.

See [Share your expertise for Frontier Tuning](copilot-tuning-share-expertise).

### Does inviting an expert give them access to the tuning environment?

In the invitation workflow, the maker adds you as a contributor to their tuning environment and sends an invitation in Teams. The invitation identifies the requester, requested expertise, target environment, and who can see your contributions.

Use the invitation's link to start in Cowork. If this is your first use, follow the setup link to install the Share Your Expertise plugin.

### Can experts contribute a recording of how they do the work?

Yes, where recording capture is available. Draft service guidance describes extracting a reusable workflow description from a screen recording and its transcript. Video transcription can provide a transcript when that feature is enabled.

The expert contribution experience accepts a OneDrive or SharePoint recording link and helps draft skills or evaluation criteria for review. Recording contribution isn't itself model training.

See [Capture expertise](copilot-tuning-share-expertise#capture-expertise).

### How many samples do you need?

The number depends on the operation and flow. A smoke test with one sample can check that evaluation runs, but it doesn't establish agent quality. Use representative samples and a separate held-out Evaluation set to compare results.

See [Samples and held-out evaluation](copilot-tuning-process#sample-prompts-and-held-out-evaluation) and [Deep model adaptation](copilot-tuning-flows#deep-model-adaptation).

### What's the difference between Training and Evaluation samples?

Training samples support model fine-tuning and eligible skill or evaluation-criteria refinement. Evaluation samples support scoring and comparisons.

Keep held-out Evaluation samples, and any inputs derived from them, out of refinement, generation, and training. Sample labels alone don't enforce that separation. Confirm which samples each operation selects instead of assuming that the same default applies to every operation.

### Can Frontier Tuning generate samples for you?

Yes, where sample generation is enabled. Draft service guidance describes `samples suggest` proposing samples from Microsoft 365 work patterns. It describes `samples generations` creating synthetic candidates from seed samples. Prebuilt templates can include samples, depending on the template.

Review generated sample proposals and save the ones you approve. Keep held-out evaluation data out of the generation inputs. Don't assume from this sample-review behavior that every generation or refinement operation waits for you to save its results separately.

### Which knowledge sources are supported?

Draft service guidance lists SharePoint sites and files, OneDrive and SharePoint folders, Teams threads, and meetings. Knowledge sources are distinct from tools that retrieve information or act on a service.

See [Knowledge sources](copilot-tuning-process#knowledge-sources).

### How can you limit real-world tool side effects during evaluation and training?

Choose tools with behavior appropriate to the operation. Virtualized tools use real reads while intercepting supported writes during evaluation and training. Mock tools use their own data; their results don't establish performance on your business data.

Read-only restrictions can limit which custom-plugin tools run. However, an operation described as a read can still have effects, such as marking a message as read. Real reads also involve data access and service load. Don't assume that every connector is virtualized or that a stage label isolates all tool behavior.

See [Frontier Tuning tools](copilot-tuning-tools).

## Evaluating and tuning

### How do you know whether a tuning environment is good enough?

Evaluate on held-out Evaluation samples and review actual outputs alongside the scores. Keep prompts, instructions, criteria and graders, source and tool state, and samples fixed except for the change you're testing. Also hold the model and its version, inference strategy, and repeat conditions fixed. Record drift or controls you can't hold fixed.

If criteria change, establish a new baseline under the revised criteria. Review failed results and responses that weren't graded, as well as reported scores. Decide whether the environment is ready by comparing results with your task's standards. A successful job alone doesn't make it ready.

See [Evaluate before and after tuning](copilot-tuning-process#evaluate-before-and-after-tuning).

### What are the Quick, Light, and Deep tuning flows?

They're optional workflows, not stages you must complete in order. Quick improves inference through search strategies. Light refines skills and evaluation criteria. Deep adapts model weights through fine-tuning.

Choose a workflow based on evaluation results. You can keep the baseline unchanged or stop at Quick when the current behavior meets your needs.

See [Choose a Frontier Tuning flow](copilot-tuning-flows).

### When should you fine-tune a model?

Consider model fine-tuning when evaluation evidence shows a gap that model adaptation could address. Skill refinement or inference changes might be enough. You don't have to complete those alternatives in a fixed order before fine-tuning.

Before training, confirm stable evaluation criteria, suitable Training samples, the exact base model, and approval to run the job. Evaluate the resulting model before adopting it. Measure any gains in quality or token efficiency rather than assuming they're guaranteed.

See [Deep model adaptation](copilot-tuning-flows#deep-model-adaptation).

### Can you undo changes?

Recovery depends on the operation. A refinement you review before applying differs from criteria generation, which can save results immediately after authorization. Don't assume that every change waits for approval or can be rolled back.

Where skill versioning is enabled, version history can support inspecting earlier versions. Confirm which changes can be restored and whether evaluation criteria are included before relying on rollback.

Draft service guidance names `models delete` for stopping model serving and `tune delete` for removing a job's training data. The commands serve different purposes. Don't treat them as interchangeable recovery actions.

## Publishing and use

### How do people use a finished tuning environment?

A maker publishes an environment as a Microsoft 365 agent or an individual skill as a Microsoft 365 skill or Copilot Cowork plugin. Publication, administrative deployment or approval, and consumer access are separate decisions. Finishing tuning doesn't perform those actions automatically.

Developers can also use supported interfaces to connect an environment to GitHub Copilot or other Model Context Protocol (MCP) clients. Those connections aren't interchangeable with a published Microsoft 365 asset.

The [Frontier Tuning admin guide](copilot-tuning-admin-guide) covers administrative considerations, not a publication procedure.

### Who can use a published agent or skill?

Review the publication audience and applicable Microsoft 365 agent governance, including Microsoft Agent 365 where supported. Consumers also need authorization for the live content and tools they use.

The people whose data informed tuning aren't automatically the publication audience. Authorization for live sources alone doesn't confirm how access controls apply to information learned by the model.

### Can agents outside Microsoft 365 use your tuning environment?

Draft service guidance describes external agents and applications sending requests through supported interfaces, such as a local MCP server. Confirm which client and connection method are supported before relying on that integration.

An environment being scoped to your tenant doesn't confirm that every external-client prompt, payload, report, or log remains within that boundary.

## Governance, data, and availability

### Where is tuning environment data stored?

Draft service guidance describes each environment as backed by a SharePoint Embedded container in your Microsoft 365 tenant. Administrators govern supported container content with SharePoint and Microsoft Purview controls.

That container description doesn't confirm where every model, client interaction, or system-generated log is stored or which controls apply. Review storage and governance for each data type and experience.

For container governance, see the [Frontier Tuning admin guide](copilot-tuning-admin-guide).

### Are end users' prompts stored in the tuning environment?

Draft service guidance says inference prompts and files uploaded only for an inference session aren't persisted in the environment's governed container. The guidance separately describes execution history for operations and diagnostics.

Excluding that data from the container doesn't confirm whether prompts, uploads, chats, or system-generated logs are retained elsewhere. Check the relevant service and host policies.

For security and privacy considerations, see the [Frontier Tuning admin guide](copilot-tuning-admin-guide).

### Can you take a tuned model elsewhere?

Draft service guidance describes preview tuned models as hosted by the service and not exportable. The guidance separately proposes exporting skills, evaluation criteria, knowledge definitions, and samples into another environment.

Exporting artifacts isn't the same as exporting model weights, copying source content, creating working connections, or transferring access grants.

### What about data residency, sovereign clouds, and certifications?

Confirm release-specific commitments with your Microsoft account team before onboarding regulated data. Draft service guidance defers residency, sovereign-cloud availability, and certifications to launch documentation. The draft doesn't establish those commitments.

### Is there a charge during the private preview?

There's no charge for Frontier Tuning during the private preview. Pricing details will be shared before it becomes more broadly available.

See the [Frontier Tuning private-preview announcement](https://devblogs.microsoft.com/microsoft365dev/frontier-tuning-opens-to-more-customers-with-new-tools-for-your-teams/).
