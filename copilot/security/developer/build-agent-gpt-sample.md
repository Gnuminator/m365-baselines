---
source: https://learn.microsoft.com/copilot/security/developer/build-agent-gpt-sample
read_on: 2026-12-16
checked_on: 2026-12-16
etag: "nx8UsG7srywjKkvaei1+CjToxZ8="
last_modified: Sat, 05 Dec 2026 12:00:48 GMT
learn_updated_at: 2026-06-04T22:33:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/copilot/security/developer/build-agent-gpt-sample
sha256: 3ac7d025b90fa903fa8762d03f836388d5e77e483eb69f6ee073b7e8c0157a8f
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Add a GPT Tool to Your Agent

Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, express or implied, with respect to the information provided here.

In this example, you're guided in creating a GPT tool (skill) for your agent that defangs a URL.

## Create and upload a GPT tool to Security Copilot

The GPT tool is defined as follows:

```yaml
Descriptor:
  Name: DCA_SampleGPT
  DisplayName: DCA_My Sample GPT Skillset
  Description: Skills for defanging URLs

SkillGroups:
  - Format: GPT
    Skills:
      - Name: DefangUrls
        DisplayName: Defang URLs
        Description: Defangs URLs in the given text
        Inputs:
          - Name: text
            Description: The text containing URLs to be defanged
        Settings:
          ModelName: gpt-4.1
          Template: |-
            To 'defang' a URL means to change the scheme to either hxxp or hxxps and replace '.' with '[.]' in the domain so that the URL is still easily readable by a human but doesn't automatically render as a hyperlink if rendered in a rich client such as Outlook. This is often done when sharing potentially malicious links to prevent the reader accidentally clicking on them and visiting a malicious website.

            Some examples of defanging URLs:
            1. https://example.com --> hxxps://example[.]com
            2. http://subdomain.example.com/path.with.dots/ --> hxxp://subdomain[.]example[.]com/path.with.dots/

            Defang any URLs in the following text and return the new text:
            {{text}}
```

For instructions on how to upload and enable the plugin, see [Build agent manifest](build-agent-manifest).

The end results after the plugin is run:

[![Image of the GPT tool results in Security Copilot](../media/gpt-tool-result.png)](../media/gpt-tool-result.png#lightbox)
