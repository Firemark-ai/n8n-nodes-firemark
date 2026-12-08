# Changelog

## 0.2.0 (unreleased)

- Market option on Result, Prompt (both sources), Run, Answer, Digital PR, Change, Gap, Source Gap, Competitor and Engine, sent as `market`: a market ID like `GB-en`, or `all` for All markets. Left out, the brand's primary market. A value that is not a market ID or `all` is refused before the request. Brand → Get Many has none: `GET /brands` takes no market.
- Change → Get with a Market and Since Run left empty takes the run before the latest from that market's run log.
- `test/openapi.json` updated to the current published spec.

## 0.1.1

- Published from GitHub Actions with an npm provenance statement. Publication versions are encoded in request paths.

## 0.1.0

- First release, read-only, with the Firemark API credential: Brand (Get Many), Result (Get), Prompt (Get), Run (Get Many), Answer (Get Many) and Digital PR (Get).
- Change (Get): what changed since a run that passed Firemark's rules, with its sentences. Since Run from a list of the brand's published runs or by ID; by default the run before the latest.
- Gap (Get Many), Source Gap (Get Many), Competitor (Get Many) and Engine (Get Many), one item per row with a Split Into Items switch, by prompt group, period or unbranded answers (and, for gaps, kind, engine, stages, competitor, run, runs, limit and cursor).
- Firemark Trigger: On New Run Published, polling a brand's run log, with Include Changes.
