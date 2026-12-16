---
source: https://learn.microsoft.com/copilot/security/build-promptbooks
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "WlZ7Q4LP7vVLrnhELQCNRjZSPuo="
last_modified: Sat, 05 Dec 2026 01:36:29 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/build-promptbooks
sha256: 49efbd33fd22ba1e4263bd1af7ade74c0438444e82c6c8370810ca18db0ae884
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Build your own promptbooks

[Promptbooks](using-promptbooks) in Microsoft Security Copilot contain one or more prompts that work together to accomplish specific security-related tasks. The prompts run one after another, building on previous responses.

In newer onboarding experiences, you typically begin working in Security Copilot with **agents** or from a **chat session**. Promptbooks extend the Security Copilot workflow experiences by allowing you to reuse a sequence of prompts.

You can create your own promptbook with the promptbook builder to automate investigation flows and optimize repetitive steps in Copilot that are customized to your needs and requirements. Check if you have appropriate [access and permissions](authentication) to create promptbooks.

You can also share the promptbooks you’ve created with other users so they can reuse and benefit from your workflows.

## Start from a session with relevant prompts

To build a promptbook, you first need an active or previous session that contains prompts you want to reuse.

You can start a new session with relevant prompts as follows:

1. Select **History**.
2. Select **New session**.
3. Run one or more prompts that you want to include in your promptbook.

Once you have a session with relevant prompts, you can convert it into a promptbook.

Watch the following video to learn more about building your own promptbooks:

## When to use promptbooks

Promptbooks are useful when you:

- Run the same sequence of prompts repeatedly
- Need a structured investigation flow
- Want to standardize workflows across your team

Use promptbooks together with:

- **Agents** for automated or repeatable workflows
- **Prompts** for ad-hoc investigation and exploration

## Create a promptbook from an existing session

In the course of interacting with Security Copilot, you might realize that you regularly run the same set of prompts for different entities. This is a good opportunity to build a promptbook.

### Create your promptbook

You can create your promptbook as follows:

- Start with an existing session that contains the prompts you want to include.
- Select the checkboxes beside the prompts or select the top box to include all prompts in the session.
- Selecting prompts enables the **Create promptbook** button.

    [![Screenshot of a session with prompts selected for a new promptbook](media/build-promptbooks-updated-tb.png)](media/build-promptbooks-updated.png#lightbox)

Select **Create promptbook** to begin building the promptbook. Provide:

- A **Name**
- **Tags** (press *Enter* to separate keywords)
- A **Description**

    [![Screenshot of create promptbook dialog box](media/build-promptbooks-updated-2-tb.png)](media/build-promptbooks-updated-2.png#lightbox)

### Create or edit your prompts

You can modify prompt text and reorder prompts, but be aware that changes can affect results.

#### Specify any required input

Review your prompts and determine which elements should be reusable inputs.

For example, replace a threat actor name with:

- `ThreatActor`

Use angle brackets and no spaces. You can define multiple parameters.

[![Screenshot of prompt parameter fields showing reusable prompt inputs](media/build-books-prompt-inputs.png)](media/build-books-prompt-inputs.png#lightbox)

Verify inputs under **Inputs you’ll need**.

#### Set prompts to continue on failure

You can configure prompts to continue execution if a step fails.

Select the pencil icon, enable **Continue on failure**, and save.

[![Screenshot of continue on fail toggle](media/build-promptbooks-continue-on-fail.png)](media/build-promptbooks-continue-on-fail.png#lightbox)

You can only set a prompt to continue on failure in promptbooks that you can edit.

#### Call system capabilities in the prompt (preview)

You can call a system capability directly from a prompt:

Select the prompts icon to view available capabilities.

[![Screenshot of the Prompts button used to insert a system capability into a prompt.](media/build-books-direct-skill.png)](media/build-books-direct-skill.png#lightbox)

Choose a capability, optionally add text, and save.

[![Screenshot of the prompt editor showing a selected system capability ready to save](media/build-books-direct-skill-save.png)](media/build-books-direct-skill-save.png#lightbox)

Saved prompts display required and optional inputs:

[![Screenshot of required and optional inputs for a saved system capability prompt](media/build-books-prompt-inputs-direct-skill.png)](media/build-books-prompt-inputs-direct-skill.png#lightbox)

### Set who can use your promptbook

- Choose who can use the promptbook:

    - **Just me**
    - **Anyone in my organization**

    [![Screenshot of promptbook sharing options](media/build-books-sharing-status.png)](media/build-books-sharing-status.png#lightbox)
- Select **Create** and wait for the confirmation message.

## Test the promptbook

You can test the promptbook as follows:

Select **View** after creation.

[![Screenshot of the success message](media/build-promptbooks-updated-3-tb.png)](media/build-promptbooks-updated-3-tb.png#lightbox)

You can also:

1. Start or open a session.
2. Select the prompts icon ![Screenshot of the Prompts icon in the prompt bar.](media/sparkle-button.png) in the prompt bar.
3. Search for your promptbook.

    [![Screenshot of promptbook list for selecting and testing.](media/build-promptbooks-updated-4-tb.png)](media/build-promptbooks-updated-4.png#lightbox)
4. Provide required inputs and select **Submit**.

    [![Screenshot of promptbook submit dialog box.](media/build-promptbooks-updated-5-tb.png)](media/build-promptbooks-updated-5.png#lightbox)

## Edit the promptbook

Important

Changing prompt order or content might affect results, since promptbooks run sequentially.

You can edit the promptbook as follows:

1. Go to the **Promptbook library**.
2. Select the ellipses (![Screenshot of the More options icon for a promptbook.](media/promptbook-ellipses.png)).
3. Select **Edit**.

    [![Screenshot of promptbook library showing the list of saved promptbooks.](media/build-promptbooks-updated-6-tb.png)](media/build-promptbooks-updated-6.png#lightbox)
4. You can update name, tags, description, prompts, and parameters.
5. Select **Save** when finished.

## Duplicate the promptbook

You can duplicate the promptbook as follows:

1. Open the **Promptbook library**.
2. Select the ellipses ![Screenshot of the More options icon for a promptbook.](media/promptbook-ellipses.png).
3. Choose **Duplicate**.

    ![Screenshot of promptbook dialog box to make a copy of an existing promptbook.](media/build-books-duplicate.png)
4. Edit the details as needed, then select **Duplicate**.

## Share an existing promptbook

Important

Results may vary depending on the permissions and data available to the user running the promptbook.

You can share an existing promptbook as follows:

1. Go to the promptbook.
2. Select **Details**.
3. Select **Share**.

## Run the promptbook

You can run the promptbook as follows:

1. From the promptbook list, hover and select the run icon.
2. Or open details and select **Start new session**.
3. Fill in the required inputs, then select **Run**.

    [![Screenshot of sample promptbook to start a new session.](media/build-promptbooks-updated-7-tb.png)](media/build-promptbooks-updated-7.png#lightbox)

## Delete the promptbook

You can delete the promptbook as follows:

1. Select the ellipses ![Screenshot of the More options icon for a promptbook.](media/promptbook-ellipses.png).
2. Select **Delete**.

    [![Screenshot of delete confirmation](media/build-books-delete.png)](media/build-books-delete.png#lightbox)

## Best practices and concepts to consider

Promptbooks help automate investigation workflows. Consider:

- Use [effective prompts](prompting-tips)
- Balance number and complexity of prompts
- Reordering prompts can affect output and SCU usage
- You can cancel long-running promptbooks
- Session edits don’t affect the original promptbook unless saved
- Output can vary due to AI response variability
