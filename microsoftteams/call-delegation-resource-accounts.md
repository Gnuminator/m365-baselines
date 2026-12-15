---
source: https://learn.microsoft.com/microsoftteams/call-delegation-resource-accounts
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "1zTP7VOoj9vHRBjKpw0VQjK0zyY="
last_modified: Mon, 07 Dec 2026 15:56:04 GMT
learn_updated_at: 2026-12-07T15:31:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/microsoftteams/call-delegation-resource-accounts
sha256: 757eef64d54d6eb7f5489dde2126dae6c0340388ecde86a0cad0902ec9909c44
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# Call delegation for resource accounts - Microsoft Teams

Note

Call delegation on resource accounts is available only for customers participating in the private preview. A general availability date hasn't been set.

Shared line appearance on resource accounts, also known as call delegation for resource accounts or office shared line, lets you share a resource account's phone number across several delegates. It's designed for locations where staff share responsibility for a phone number, such as retail stores, service centers, warehouses, and branch offices. This article is for administrators and IT professionals.

Unlike [call delegation for users](user-call-settings), the resource account owns the shared number. Assign delegates to the resource account and choose which calling tasks they can perform.

## Example: Share a store's main number

A store wants its main number to appear on every front desk phone. An incoming call appears on a numbered shared line so staff can answer it from a delegate phone. Staff can put the call on hold, pick it up, or join it, depending on their permissions. If no one answers, the call can go to a configured destination, such as shared voicemail or a person in the organization.

## How it works

Choose how callers reach delegates:

- Use a **standalone resource account** when you want incoming calls to ring delegates directly, without a menu or schedule.
- Use a **Teams Phone Agent or auto attendant** when you want to decide which call flows ring the delegates. Turn on **Ring delegates first** for business hours, after hours, or holidays as needed. You can also use a menu option to send callers to delegates on a standalone resource account.

Assign a phone number and delegates to the resource account, configure unanswered settings, and set the maximum number of concurrent calls that can be presented to delegates. On Teams phones configured with shared line keys, staff can see shared calls and use the keys to manage them. See [Use shared line keys on Teams phones](phones/shared-line-keys-resource-accounts).

## What delegates can do

Depending on the permissions you assign, delegates can:

- Receive calls on behalf of the resource account. Phones for eligible delegates ring at the same time.
- Answer a call on a delegate phone. The other delegate phones stop ringing for that call. On phones with a key for that line, the call appears active on the same numbered line.
- Put a call on hold and let another delegate pick it up.
- Join an active call on the shared line to help a colleague.
- Make calls on behalf of the resource account. The call uses the resource account's number as caller ID, and other delegates with a key for that line can see that it's in use.

## Supported limits

| Item | Limit |
| --- | --- |
| Delegates per resource account | 25 |
| Configurable range for maximum concurrent calls presented to delegates | 0–50 |
| Scope of the concurrent call limit | Per resource account |

When the concurrent call limit is reached, new incoming calls aren't presented to delegates. For the relationship between this limit and unanswered settings, see [How calls are routed with call delegation for resource accounts](call-delegation-resource-accounts-routing).

## Licensing and phone number requirements

Before you configure call delegation for a resource account, make sure the resource account and its delegates meet the following requirements:

- **Resource account:** Assign a Microsoft Teams Phone Resource Account license. This license is available at no cost. The resource account must also have a phone number assigned.
- **Common area phone delegates:** Assign a Teams Shared Space license to common area phones that are configured as delegates and use the shared line key experience.
- **Regular Teams user delegates:** Assign a Teams Phone license to Teams users who are configured as delegates and use the shared line key experience. The users must also be voice enabled.

## Client and device support

Numbered shared line keys on Teams phones let delegates see call status and handle calls from the assigned keys.
