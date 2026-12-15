---
source: https://learn.microsoft.com/sharepoint/file-type-version-limits
read_on: 2026-12-15
checked_on: 2026-12-15
etag: "P1z1t1OVKc6OFj/XJwOc4wlAfuY="
last_modified: Fri, 04 Dec 2026 19:27:14 GMT
learn_updated_at: 2026-06-25T03:41:00.0000000Z
learn_canonical: https://learn.microsoft.com/en-us/sharepoint/file-type-version-limits
sha256: 220fe83b8c0e6edba5c3bf3c03450747e02e09881eaad802d58dbb2ac7e0ae45
fetcher: baseline_fetch/2
licence: Microsoft Learn text, CC BY 4.0, copied as Learn gave it except that spaces its markdown dropped at bold, link and line-break boundaries are put back, attribution: Microsoft. Read on the date above.
---
# File Type Version Limits - SharePoint in Microsoft 365

SharePoint supports file-type–specific version history limits. It gives organizations finer control over how versions are retained by allowing certain file types to use different version limits than the default library settings.

The extension of a file determines its file type. Today, the following file-type categories are supported:

| Name (case-insensitive) | Description | Extensions |
| --- | --- | --- |
| **audio** | Audio files | au, flac, m4a, mp3, ogg, wav, wma, aac, m4b, m4p |
| **video** | Video files | mts, m2ts, ts, 3g2, 3gp, 3gp2, 3gpp, asf, wmv, avi, m4v, mov, mp4, mp4v, webm, movie, mkv, mpg, flv, mpeg |
| **outlookpst** | Outlook Data File | pst |

When you configure a file‑type–specific version history limit on a document library, that limit replaces the library’s default version history settings for that file type. Versions of the specified file type follow only the file-type version history limit.

## Example

Suppose your document library uses an automatic version history limit that applies to all files. You notice that audio files are consuming more storage than expected. To address the storage issue, you want a stricter version limits for audio files and keep the existing automatic limit for all other files.

To implement the version limits, you configure a file-type override that sets a 30‑day manual expiration period and a maximum of 100 major versions for audio files. After this change:

- New versions of **audio** files follow the file-type–specific manual limits.
- New versions of **other** file types continue using the library’s automatic limit unchanged.

Note

Today, OutlookPST files use a manual limit that keeps 30 major versions and no expiration by default.

## Learn More

For more information, check out the following resources:

- [Modify and view organization-level version limits](set-default-org-version-limits)
- [Modify and view site-level version limits](site-version-limits)
- [Modify and view library-level version limits](library-version-limits)
- [Trimming existing versions](trim-versions)
