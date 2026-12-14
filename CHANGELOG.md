# Changelog

## 0.2.0 (unreleased)

- Source (Get Many): `GET /brands/{brand}/sources`, the sites the answers cite, one item per site. **Include Your Channels** sends `channels=true` and outputs the whole document with the `channels` block: the answers citing the brand's own profiles, listings and posts. For a brand whose channels are not counted the document is as without it.
- The README names the cadence `every_3_days` (daily, every 3 days, weekly or monthly). The node reads the cadence from the run log and does not set it.
- Market option on Result, Prompt (both sources), Run, Answer, Digital PR, Change, Gap, Source Gap, Competitor and Engine, sent as `market`: a market ID like `GB-en`, or `all` for All markets. Left out, the brand's primary market. A value that is not a market ID or `all` is refused before the request. Brand → Get Many has none: `GET /brands` takes no market.
- Change → Get with a Market and Since Run left empty takes the run before the latest from that market's run log.
- `test/openapi.json` updated to the R2 published spec (adds `channels` on Sources).

## 0.1.1

- Published from GitHub Actions with an npm provenance statement. Publication versions are encoded in request paths.

## 0.1.0

- First release, read-only, with the Firemark API credential: Brand (Get Many), Result (Get), Prompt (Get), Run (Get Many), Answer (Get Many) and Digital PR (Get).
- Change (Get): what changed since a run that passed Firemark's rules, with its sentences. Since Run from a list of the brand's published runs or by ID; by default the run before the latest.
- Gap (Get Many), Source Gap (Get Many), Competitor (Get Many) and Engine (Get Many), one item per row with a Split Into Items switch, by prompt group, period or unbranded answers (and, for gaps, kind, engine, stages, competitor, run, runs, limit and cursor).
- Firemark Trigger: On New Run Published, polling a brand's run log, with Include Changes.
