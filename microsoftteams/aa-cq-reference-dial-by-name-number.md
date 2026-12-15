---
source: https://learn.microsoft.com/microsoftteams/aa-cq-reference-dial-by-name-number
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "zcARfDCjVAgCdA43279p7fW0v/w="
last_modified: Fri, 04 Dec 2026 08:58:03 GMT
learn_updated_at: 2026-11-24T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-reference-dial-by-name-number
sha256: d611c69c43ee94f48c368cebc9cc93fab830bb48ff203fb1a47431a35630a434
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Reference - Dial by Name and Dial by Number - Microsoft Teams

Important

**Teams Phone Agent is now generally available.**

Submit a brief [Teams Phone & Voice AI Interest](https://go.microsoft.com/fwlink/?LinkId=2375305) intake form to indicate your interest in exploring Teams Phone Agent & Voice AI capabilities for your business.

**We want your feedback**

Help us improve Teams Phone Agent. [Share your feedback](https://go.microsoft.com/fwlink/?LinkId=2375134) on our planning and setup documentation, the Teams admin center experience, Teams Phone Agent features, or tell us about features and improvements you'd like to see.

Dial by Name or Number (Extension) is a Teams Phone Agent and Auto Attendant feature that enables callers to reach Teams users in your organization. Callers can use their voice or phone keypad to say or enter the full or partial name or extension of the person they would like to reach. The system searches the company directory, locates the person, and then transfers the caller to them. As an admin, Dial by Name and Dial by Extension are options you set up when you [set up a Teams Phone Agent](aa-cq-setup-teams-phone-agent) or [set up an Auto Attendant](aa-cq-setup-auto-attendant).

## Searching for users

Teams users who can be reached by using Dial by Name or Dial by Extension **aren't required to have a phone number or have Calling Plans assigned to them**. For multi-national organizations, Dial by Name and Dial by Extension transfer callers to Microsoft Teams users who are in different regions. To enable search for users, you also need to have an [appropriately configured dial plan](dial-plans-routing-overview) for your users.

The Teams assigned phone number (LineURI) isn't supported for Auto Attendant Dial by Extension.

Dial by Name is enabled by default when configuring a Teams Phone Agent or Auto Attendant.

### Maximum directory size

There's no limit on the number of Active Directory users that search can support when a caller searches for a specific person. A caller can enter partial or full names (FirstName + LastName or LastName + FirstName), but they must enter a full extension number.

| Input type | Search format | Maximum number of users in an organization |
| --- | --- | --- |
| DTMF (keypad entry) | Partial  FirstName + LastName  LastName + FirstName | No limit |
| Speech (voice input) | FirstName  LastName  FirstName + LastName  LastName + FirstName | No limit |

### Search considerations

Teams Phone Agent and Auto Attendant search is a part of the main Address Book search of Microsoft. Exchange Address Book settings affect searches performed via this service. For example, if some users in your Address Book settings have the property `-HiddenFromAddressListsEnabled = $true`, the search doesn't return these users. This is similar to the Address Book search experience in Exchange, Teams, and other products. For more information about hiding users from the Address Book, see [Manage address lists in Exchange Online](/en-us/exchange/address-books/address-lists/manage-address-lists#hide-recipients-from-address-lists).

Once the main Address Book settings are verified, the search then proceeds to apply any configured [Teams Phone Agent Dial scope](aa-cq-setup-teams-phone-agent#step-7-dial-scope-optional) or [Auto Attendant Dial scope](aa-cq-setup-auto-attendant#step-6-dial-scope-optional) include or exclude lists.

Note

You can use the **Dial scope** feature to narrow down the names that are reachable by changing the scope for a particular Teams Phone Agent or Auto Attendant.

If more than five names remain after applying include or exclude lists, the search fails and the caller is told there are too many results.

It might take up to 24 hours for Active Directory Address Book updates to be reflected in the Auto attendant search results. This timeframe also applies to the addition of new users or the removal of existing ones.

## Dial by Name

People calling in can use Dial by Name to reach users by specifying either the full or partial name of the person they're trying to reach. There are various formats that can be used when the name is entered.

### Keypad (DTMF) entry

When people search your organization's directory, they can use the '0' (zero) key to indicate a space between the first name and last name or last name and first name. When they enter a name, they're asked to terminate their keypad entry with the # key. For example, "After you enter the name of the person you're trying to reach, press #." If multiple names are found, the person calling is given a list of names to select from.

People can search for names in your organization using the following search formats on their phone keypad:

| Name format | Search type | Example | Search result |
| --- | --- | --- | --- |
| FirstName + LastName | Full | Amos0Marble# | Amos Marble |
| LastName + FirstName | Full | Marble0Amos# | Amos Marble |
| FirstName | Full | Amos# | Press 1 for Amos Marble  Press 2 for Amos Marcus |
| LastName | Full | Marble# | Press 1 for Amos Marble  Press 2 for Mary Marble |
| FirstName or LastName | Partial | Mar# | Press 1 for Mary Marble  Press 2 for Mary Jones  Press 3 for Amos Marcus |
| FirstName + LastName | Partial | Amos0Mar# | Press 1 for Amos Marble  Press 2 for Amos Marcus |
| LastName + FirstName | Partial | Mar0Am# | Press 1 for Amos Marble  Press 2 for Amos Marcus |

There are several special characters that are used when searching for people using a phone keypad. For example, the person is asked to use the pound key (#), while the zero (0) key is used for a space between names. Pressing the star key (\*) repeats the list of matching names to the person.

| Special phone keypad character | What it means |
| --- | --- |
| # | End character when entering a name. |
| 0 | Space between names. |
| \* | Repeat the list of matching names. |

### Name recognition with speech

People can search for others in their organization with their voice (speech recognition). They can also reach anyone in Active Directory by saying the full or partial name of the person they're trying to locate. Using voice inputs can recognize names in various formats, including FirstName, LastName, FirstName + LastName, or LastName + FirstName.

Speech recognition is automatically enabled for Teams Phone Agent. You can enable speech recognition for an Auto Attendant, but phone keypad entry (DTMF) isn't disabled. Phone keypad entry can be used at any time even if speech recognition is enabled on the Auto Attendant.

As with phone keypad entry, if multiple names are found, the person calling hears a list of names to select from.

Callers can say names in the following formats:

| Name with speech | Search type | Example | Search result |
| --- | --- | --- | --- |
| FirstName + LastName | Full | Amos Marble | Amos Marble |
| LastName + FirstName | Full | Marble Amos | Amos Marble |
| FirstName | Full | Amos | Press or say 1 for Amos Marble  Press or say 2 for Amos Jones |
| LastName | Full | Marble | Press or say 1 for Amos Marble  Press or say 2 for Ben Marble |
| FirstName or LastName | Partial | Mar | Press or say 1 for Mary Marble  Press or say 2 for Mary Jones  Press or say 3 for Amos Marcus |
| FirstName + LastName | Partial | Amos Mar | Press or say 1 for Amos Marble  Press or say 2 for Amos Marcus |

### Multiple users with the same name

If there are multiple users with the same name, the default behavior is to say each name followed by the option to select.

For example, if the caller searches for John Smith and there are three people with that name in the organization, the caller hears:

For John Smith, press 1. For John Smith, press 2. For John Smith, press 3.

In these situations, you can extend the information the caller hears by configuring the **Enhanced search context** option.

This option adds the user's department or office location information, making it easier for the caller to determine which John Smith they want.

Possible values are:

- None: The username is pronounced as is. This is the default value.
- Office: Adds office information from the user profile.
- Department: Adds department information from the user profile.

If the **Enhanced search context** is configured with Department, the caller hears:

For John Smith in accounting, press 1. For John Smith in sales, press 2. For John Smith in support, press 3.

## Dial by Extension

Users you want to make available for **Dial by Extension** need to have an extension specified as part of one of the following phone attributes defined in Active Directory (and synchronized via Microsoft Entra Connect) or Microsoft Entra ID. For more information, see [Add users individually or in bulk](/en-us/microsoft-365/admin/add-users/add-users).

- TelephoneNumber (AD) or BusinessPhone (Microsoft Entra ID)
- Mobile (AD and Microsoft Entra ID)
- HomePhone (AD) - legacy field
- OtherTelephone (AD) - legacy field

We don't recommend using the *HomePhone* and *OtherTelephone* fields due to their legacy status. While both fields are currently supported, there might be long-term implications.

The extension in the user phone number field can be entered in one of the following formats:

- `+<phone number>;ext=<extension>`
- `+<phone number>x<extension>`
- `x<extension>`

Example 1:

```powershell
Update-MgUser -UserId 'usern@domain.com' -MobilePhone '15555555678;ext=5678'
```

Example 2:

```powershell
Update-MgUser -UserId 'usern@domain.com' -MobilePhone '+15555555678x5678'
```

Example 3:

```powershell
Update-MgUser -UserId 'usern@domain.com' -MobilePhone 'x5678'
```

You can set the extension in the [Microsoft 365 admin center](https://go.microsoft.com/fwlink/p/?linkid=2024339) or the [Microsoft Entra admin center](https://aad.portal.azure.com). For more information on the Update-MgUser cmdlet, see [Update-MgUser](/en-us/powershell/module/microsoft.graph.users/update-mguser).

Note

If you use the TelephoneNumber field to define the extension, Microsoft recommends that you use the format `+<phone number>;ext=<extension>`. If the user is also assigned a Teams phone number, you should define both numbers the same way.

## Language support

Language support for text-to-speech and speech recognition is available in these [supported languages](aa-cq-setup-auto-attendant-languages).

The following voice commands are available for speech recognition:

| Voice command | Corresponds to |
| --- | --- |
| Yes | Press 1 for Yes. |
| No | Press 2 for No. |
| Repeat | Repeats the list of options. Press \* on the keypad to repeat the list of options. |
| Operator | Press 0 for "Operator". |
| Main Menu | Brings the caller to the main menu of the Auto Attendant. |
| Zero | Press 0 (by default, same as "Operator"). |
| One | Press 1. |
| Two | Press 2. |
| Three | Press 3. |
| Four | Press 4. |
| Five | Press 5. |
| Six | Press 6. |
| Seven | Press 7. |
| Eight | Press 8. |
| Nine | Press 9. |

## Related Teams Phone Agent and Auto Attendant configuration articles

- [Teams Phone Agent](aa-cq-setup-teams-phone-agent)
- [Auto Attendant](aa-cq-setup-auto-attendant)
