---
source: https://learn.microsoft.com/windows/deployment/usmt/usmt-conflicts-and-precedence
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "UhtpM07arfyy9SOu6e9Y+LjkaVQ="
last_modified: Sat, 05 Dec 2026 09:00:21 GMT
learn_updated_at: 2025-06-04T22:40:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/windows/deployment/usmt/usmt-conflicts-and-precedence
sha256: ed596cfe22afb8d39a261112ce9795846657f58d5024369c2d9ae21c380706df
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Conflicts and Precedence

When including, excluding, and rerouting files and settings, it's important to know how User State Migration Tool (USMT) deals with conflicts and precedence. The following are the most important conflicts and precedence guidelines to keep in mind when working with USMT.

- **If there are conflicting rules within a component, the most specific rule is applied.** However, the **&lt;unconditionalExclude&gt;** rule is an exception because it takes precedence over all others. Directory names take precedence over file extensions. For examples, see What happens when there are conflicting &lt;include&gt; and &lt;exclude&gt; rules? and the first example in &lt;include&gt; and &lt;exclude&gt; rules precedence examples later in this article.
- **Only rules inside the same component can affect each other, depending on specificity.** Rules that are in different components don't affect each other, except for the **&lt;unconditionalExclude&gt;** rule.
- **If the rules are equally specific, &lt;exclude&gt; takes precedence over &lt;include&gt;.** For example, if the **&lt;exclude&gt;** rule is used to exclude a file and use the **&lt;include&gt;** rule to include the same file, the file is excluded.
- **The ordering of components does not matter.** It doesn't matter which components are listed in which **.xml** file, because each component is processed independently of the other components across all of the **.xml** files.
- **The ordering of the &lt;include&gt; and &lt;exclude&gt; rules within a component does not matter.**
- **The &lt;unconditionalExclude&gt; element can be used to globally exclude data.** This element excludes objects, regardless of any other **&lt;include&gt;** rules that are in the **.xml** files. For example, the **&lt;unconditionalExclude&gt;** element can be used to exclude all MP3 files on the computer or to exclude all files from `C:\UserData`.

## General

### What is the relationship between rules that are located within different components?

Only rules inside the same component can affect each other, depending on specificity, except for the **&lt;unconditionalExclude&gt;** rule. Rules that are in different components don't affect each other. If there's an **&lt;include&gt;** rule in one component and an identical **&lt;exclude&gt;** rule in another component, the data is migrated because the two rules are independent of each other.

If an **&lt;include&gt;** rule is in one component and a **&lt;locationModify&gt;** rule is in another component for the same file, the file is migrated in both places. That is, the file is included based on the **&lt;include&gt;** rule, and the file is migrated based on the **&lt;locationModify&gt;** rule.

The following **.xml** file migrates all files from C:\Userdocs, including **.mp3** files, because the **&lt;exclude&gt;** rule is specified in a separate component.

```xml
<migration urlid="http://www.microsoft.com/migration/1.0/migxmlext/UserDocs">
<component type="Documents" context="System">
<displayName>User Documents</displayName>
        <role role="Data">
            <rules>
                <exclude>
                    <objectSet>
                        <pattern type="File">C:\Userdocs\* [*.mp3]</pattern>
                    </objectSet>
                </exclude>
          </rules>
        </role>
</component>

<component type="Documents" context="System">
<displayName> User documents to include </displayName>
        <role role="Data">
            <rules>
                <include>
                    <objectSet>
                        <pattern type="File"> C:\Userdocs\ [*]</pattern>
                    </objectSet>
                </include>
          </rules>
        </role>
</component>
</migration>
```

### How does precedence work with the Config.xml file?

Specifying `migrate="no"` in the `Config.xml` file is the same as deleting the corresponding component from the migration **.xml** file. However, if `migrate="no"` is set for the **Documents** folder, but a rule similar to the following rule exists in a migration **.xml** file (which includes all of the **.doc** files from the **Documents** folder), then only the **.doc** files is migrated, and all other files are excluded:

```xml
<include>
   <objectSet>
      <pattern type="File">%CSIDL_PERSONAL%\* [*.doc] </pattern>
   </objectSet>
</include>
```

### How does USMT process each component in an .xml file with multiple components?

The ordering of components doesn't matter. Each component is processed independently of other components. For example, if an **&lt;include&gt;** rule is in one component and a **&lt;locationModify&gt;** rule is in another component for the same file, the file is migrated in both places. That is, the file is included based on the **&lt;include&gt;** rule, and the file is migrated based on the **&lt;locationModify&gt;** rule.

### How are rules processed?

There are two broad categories of rules.

- **Rules that affect the behavior of both the ScanState and LoadState tools**. For example, the **&lt;include&gt;**, **&lt;exclude&gt;**, and **&lt;unconditionalExclude&gt;** rules are processed for each component in the **.xml** files. For each component, USMT creates an include list and an exclude list. Some of the rules in the component might be discarded due to specificity, but all of the remaining rules are processed. For each **&lt;include&gt;** rule, USMT iterates through the elements to see if any of the locations need to be excluded. USMT enumerates all of the objects and creates a list of objects it's going to collect for each user. Once the list is complete, each of the objects is stored or migrated to the destination computer.
- **Rules that affect the behavior of only the LoadState tool**. For example, the **&lt;locationModify&gt;**, **&lt;contentModify&gt;**, and **&lt;destinationCleanup&gt;** rules don't affect ScanState. They're processed only with LoadState. First, the **LoadState** tool determines the content and location of each component based on the **&lt;locationModify&gt;** and **&lt;contentModify&gt;** rules. Then, **LoadState** processes all of the **&lt;destinationCleanup&gt;** rules and deletes data from the destination computer. Lastly, **LoadState** applies the components to the computer.

### How does USMT combine all of the .xml files that I specify on the command line?

USMT doesn't distinguish the **.xml** files based on their name or content. It processes each component within the files separately. USMT supports multiple **.xml** files only to make it easier to maintain and organize the components within them. Because USMT uses a urlid to distinguish each component from the others, be sure that each **.xml** file that is specified on the command line has a unique migration urlid.

## The &lt;include&gt; and &lt;exclude&gt; rules

### What happens when there are conflicting &lt;include&gt; and &lt;exclude&gt; rules?

If there are conflicting rules within a component, the most specific rule is applied, except with the **&lt;unconditionalExclude&gt;** rule, which takes precedence over all other rules. If the rules are equally specific, then the data isn't migrated. For example if the same file is both excluded and included, the file isn't migrated. If there are conflicting rules within different components, the rules don't affect each other because each component is processed independently.

In the following example, mp3 files aren't excluded from the migration. The mp3 files aren't excluded because directory names take precedence over the file extensions.

```xml
<include>
     <objectSet>
          <pattern type="File">C:\Data\* [*]</pattern>
     </objectSet>
</include>
<exclude>
     <objectSet>
          <pattern type="File"> C:\* [*.mp3]</pattern>
     </objectSet>
</exclude>
```

### &lt;include&gt; and &lt;exclude&gt; rules precedence examples

These examples explain how USMT deals with **&lt;include&gt;** and **&lt;exclude&gt;** rules. When the rules are in different components, the resulting behavior is the same regardless of whether the components are in the same or in different migration **.xml** files.

- Including and excluding files
- Including and excluding registry objects

### Including and excluding files

| If the following code exists in the same component | Resulting behavior | Explanation |
| --- | --- | --- |
| - Include rule: &lt;pattern type="File"&gt;C:\Dir1\* []&lt;/pattern&gt;<br>- Exclude rule: &lt;pattern type="File"&gt;C:\* [.txt]&lt;/pattern&gt; | Migrates all files and subfolders in Dir1 (including all **.txt** files in C:). | The **&lt;exclude&gt;** rule doesn't affect the migration because the **&lt;include&gt;** rule is more specific. |
| - Include rule: &lt;pattern type="File"&gt;C:\Dir1\* []&lt;/pattern&gt;<br>- Exclude rule: &lt;pattern type="File"&gt;C:\Dir1\Dir2\* [.txt]&lt;/pattern&gt; | Migrates all files and subfolders in C:\Dir1, except the **.txt** files in C:\Dir1\Dir2 and its subfolders. | Both rules are processed as intended. |
| - Include rule: &lt;pattern type="File"&gt;C:\Dir1\* []&lt;/pattern&gt;<br>- Exclude rule: &lt;pattern type="File"&gt;C:\Dir1\ \* [.txt]&lt;/pattern&gt; | Migrates all files and subfolders in C:\Dir1, except the **.txt** files in C:\Dir1 and its subfolders. | Both rules are processed as intended. |
| - Include rule: &lt;pattern type="File"&gt;C:\Dir1\Dir2\* [.txt]&lt;/pattern&gt;<br>- Exclude rule: &lt;pattern type="File"&gt;C:\Dir1\Dir2\* [.txt]&lt;/pattern&gt; | Nothing is migrated. | The rules are equally specific, so the **&lt;exclude&gt;** rule takes precedence over the **&lt;include&gt;** rule. |
| - Include rule: C:\Dir1\* [.txt]<br>- Exclude rule: C:\Dir1\Dir2\* [] | Migrates the **.txt** files in Dir1 and the **.txt** files from subfolders other than Dir2. No files are migrated from Dir2 or its subfolders. | Both rules are processed as intended. |
| - Include rule: C:\Dir1\Dir2\* []<br>- Exclude rule: C:\Dir1\* [.txt] | Migrates all files and subfolders of Dir2, except the **.txt** files from Dir1 and any subfolders of Dir1 (including Dir2). | Both rules are processed as intended. |

| If the following code exists in different components | Resulting behavior | Explanation |
| --- | --- | --- |
| Component 1:<br>- Include rule: &lt;pattern type="File"&gt;C:\Dir1\* []&lt;/pattern&gt;<br>- Exclude rule: &lt;pattern type="File"&gt;C:\Dir1\Dir2\* [.txt]&lt;/pattern&gt;<br><br>Component 2:<br>- Include rule: &lt;pattern type="File"&gt;C:\Dir1\Dir2\* [.txt]&lt;/pattern&gt;<br>- Exclude rule: &lt;pattern type="File"&gt;C:\Dir1\* []&lt;/pattern&gt; | Migrates all files and subfolders of C:\Dir1\ (including C:\Dir1\Dir2). | Rules that are in different components don't affect each other, except for the **&lt;unconditionalExclude&gt;** rule. Therefore, in this example, although some **.txt** files were excluded when Component 1 was processed, they were included when Component 2 was processed. |
| Component 1:<br>- Include rule: C:\Dir1\Dir2\* []<br><br>Component 2:<br>- Exclude rule: C:\Dir1\* [.txt] | Migrates all files and subfolders from Dir2 except the **.txt** files in C:\Dir1 and its subfolders. | Both rules are processed as intended. |
| Component 1:<br>- Exclude rule: C:\Dir1\Dir2\* []<br><br>Component 2:<br>- Include rule: C:\Dir1\* [.txt] | Migrates all **.txt** files in Dir1 and any subfolders. | Component 1 doesn't contain an **&lt;include&gt;** rule, so the **&lt;exclude&gt;** rule isn't processed. |

### Including and excluding registry objects

| If the following code exists in the same component | Resulting behavior | Explanation |
| --- | --- | --- |
| - Include rule: HKLM\Software\Microsoft\Command Processor\* []<br>- Exclude Rule: HKLM\Software\Microsoft\Command Processor [DefaultColor] | Migrates all keys in HKLM\Software\Microsoft\Command Processor except DefaultColor. | Both rules are processed as intended. |
| - Include rule: HKLM\Software\Microsoft\Command Processor [DefaultColor]<br>- Exclude Rule: HKLM\Software\Microsoft\Command Processor\* [] | Migrates only DefaultColor in HKLM\Software\Microsoft\Command Processor. | DefaultColor is migrated because the **&lt;include&gt;** rule is more specific than the **&lt;exclude&gt;** rule. |
| - Include rule: HKLM\Software\Microsoft\Command Processor [DefaultColor]<br>- Exclude rule: HKLM\Software\Microsoft\Command Processor [DefaultColor] | Doesn't migrate DefaultColor. | The rules are equally specific, so the **&lt;exclude&gt;** rule takes precedence over the &lt;include&gt; rule. |

| If the following code exists in different components | Resulting behavior | Explanation |
| --- | --- | --- |
| Component 1:<br>- Include rule: HKLM\Software\Microsoft\Command Processor [DefaultColor]<br>- Exclude rule: HKLM\Software\Microsoft\Command Processor\* []<br><br>Component 2:<br>- Include rule: HKLM\Software\Microsoft\Command Processor\* []<br>- Exclude rule: HKLM\Software\Microsoft\Command Processor [DefaultColor] | Migrates all the keys/values under HKLM\Software\Microsoft\Command Processor. | Rules that are in different components don't affect each other, except for the **&lt;unconditionalExclude&gt;** rule. In this example, the objects that were excluded when Component 1 was processed were included when Component 2 was processed. |

## File collisions

### What is the default behavior when there are file collisions?

If there isn't a **&lt;merge&gt;** rule, the default behavior for the registry is for the source to overwrite the destination. The default behavior for files is for the source to be renamed incrementally: for example, OriginalFileName(1).OriginalExtension, OriginalFileName(2).OriginalExtension, and so on.

### How does the &lt;merge&gt; rule work when there are file collisions?

When a collision is detected, USMT selects the most specific **&lt;merge&gt;** rule and apply it to resolve the conflict. For example, if a **&lt;merge&gt;** rule exists for **C:\\* [\*]** set to **sourcePriority()** and another **&lt;merge&gt;** rule for **C:\subfolder\\* [\*]** set to **destinationPriority()** , then USMT uses the **destinationPriority()** rule because it's the most specific.

### Example scenario

The source computer contains the following files:

- `C:\Data\SampleA.txt`
- `C:\Data\SampleB.txt`
- `C:\Data\Folder\SampleB.txt`

The destination computer contains the following files:

- `C:\Data\SampleB.txt`
- `C:\Data\SampleB.txt`

A custom **.xml** file contains the following code:

```xml
<include>
   <objectSet>
      <pattern type="File">c:\data\* [*]</pattern>
   </objectSet>
</include>
```

For this example, the following information describes the resulting behavior if the code is added to the custom **.xml** file.

#### Example 1

```xml
<merge script="MigXmlHelper.DestinationPriority()">
        <objectSet>
                <pattern type="File">c:\data* []</pattern>
        </objectSet>
</merge>
```

**Result**: During ScanState, all the files are added to the store. During LoadState, only `C:\Data\SampleA.txt` is restored.

#### Example 2

```xml
<merge script="MigXmlHelper.SourcePriority()">
        <objectSet>
                <pattern type="File">c:\data* []</pattern>
        </objectSet>
</merge>
```

**Result**: During ScanState, all the files are added to the store. During LoadState, all the files are restored, overwriting the existing files on the destination computer.

#### Example 3

```xml
<merge script="MigXmlHelper.SourcePriority()">
        <objectSet>
                <pattern type="File">c:\data\ [*]</pattern>
        </objectSet>
</merge>
```

**Result**: During ScanState, all the files are added to the store. During LoadState, the following actions occur:

- `C:\Data\SampleA.txt` is restored.
- `C:\Data\SampleB.txt` is restored, overwriting the existing file on the destination computer.
- `C:\Data\Folder\SampleB.txt` aren't restored.
