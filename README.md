# m365-baselines

Fresh text copies of the Microsoft Learn pages cited by the knowledge base in [Gnuminator/m365](https://github.com/Gnuminator/m365). Each file is one page, with a header that says where it came from and when it was read.

Not affiliated with or endorsed by Microsoft. The page text is copied from Microsoft Learn as it was served, except that spaces which Learn's markdown form drops at bold, link and line-break boundaries are put back from the HTML form of the same page (no other character changes; see `NOTICE`). See `NOTICE` for credit and licence.

## What is here

- `<service>/<path>.md` mirrors the Learn address. `intune/device-management/actions/delete.md` is `https://learn.microsoft.com/intune/device-management/actions/delete`.
- Each file starts with a header between two `---` lines: `source`, `read_on`, `checked_on`, `etag`, `last_modified`, `learn_updated_at`, `learn_canonical`, `sha256`, `fetcher`, `licence`. The page text follows.
- `_state/checked.json` is the date each page was last checked. `_state/gone.json` lists pages that returned 404 or 410 (the old file is kept, as history).

## How it is kept fresh

The `Refresh` workflow runs the fetcher from the m365 repo (`scripts/kb/baseline_fetch.py`, taken at a fixed commit named in the workflow): one connection, at most one request per second, stops at the first 429 or 503. It is started by hand only for now, there is no schedule yet. A daily-mode run sends the stored ETag, so an unchanged page answers 304 and costs almost nothing. A full-mode run reads every page again and compares the text by hash. A change is a different hash of the text, never just a new ETag or date. The fetch job has no write access; a second job only commits the result. The git history of this repo is the change log.

## Rules

- Only Microsoft Learn text, read on the date in each header. A file can be out of date between runs.
- Nothing is ever deleted silently. A page that disappears is listed in `_state/gone.json`.
- Records in m365 cite a commit of this repo as a pin and keep the old frozen citation as labelled history.

## Capture lists and merging

A capture list is a file in `_lists/` with one Learn address per line. It tells a manual `Refresh` run which extra pages to read. Pull requests that change only capture lists are merged by the merge bot after CI is green and an independent review pass at the same commit (label `ready-to-merge`). CI (`.github/workflows/ci.yml`) fails a PR unless every changed file is a plain list directly in `_lists/` and every line is a plain `https://learn.microsoft.com/` address. Anything else, including the workflows, `scripts/`, `LICENSE`, `NOTICE`, page files and `_state/`, is merged by the owner by hand. Page files and `_state/` are written only by the `Refresh` workflow.
