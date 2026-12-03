---
name: sigpik-growth-teardown
description: >
  Orchestrates a Sigpik MCP growth teardown (“抄作业”): discover targets via search_products,
  get_product_overview, or compare_products (2–5 rivals side by side), pull pure composable
  Evidence Pack data with get_product_evidence_pack (and built-in MCP Prompts
  competitor_growth_teardown / paid_acquisition_audit / seo_and_backlink_playbook /
  watchlist_weekly_brief / market_entry_advisor / indie_opportunity_hunter /
  competitor_battlecard / geo_expansion_scout plus native MCP Resources sigpik://reports/* and sigpik://guides/*),
  scan market movers with list_market_signals or tracked rivals with manage_watchlist /
  get_watchlist_brief, inspect macro context via get_category_market_summary, turn link insights
  into submission shortlists via list_outreach_channels, inspect proof packs via
  get_signal_evidence, branch by lead acquisition channel into keywords or signals, place products
  in category rankings, recover async tasks via list_my_research_jobs, and ask before spending
  research credits. Use when the user wants competitor teardown, growth breakdown, acquisition
  playbook, 抄作业, 增长拆解, how a product gets traffic, or similar research with Sigpik MCP tools.
---

# Sigpik growth teardown

Teach an Agent how to reverse-engineer an AI product’s growth with **Sigpik Remote MCP** (`https://sigpik.com/api/mcp`) or built-in MCP Prompts (`competitor_growth_teardown`, `paid_acquisition_audit`, `seo_and_backlink_playbook`, `watchlist_weekly_brief`). Facts come from Sigpik pure-data tools; narrative and synthesis come from your AI. Do not invent metrics.

> Need another workflow? Sigpik also publishes specialized companion skills for macro go/no-go assessment ([`sigpik-market-entry-advisor`](https://sigpik.com/skills/sigpik-market-entry-advisor/SKILL.md)), indie blue-ocean hunting ([`sigpik-indie-opportunity-hunter`](https://sigpik.com/skills/sigpik-indie-opportunity-hunter/SKILL.md)), multi-competitor comparisons ([`sigpik-competitor-battlecard`](https://sigpik.com/skills/sigpik-competitor-battlecard/SKILL.md)), regional expansion scouting ([`sigpik-geo-expansion-scout`](https://sigpik.com/skills/sigpik-geo-expansion-scout/SKILL.md)), and recurring weekly radar briefs ([`sigpik-weekly-radar`](https://sigpik.com/skills/sigpik-weekly-radar/SKILL.md)).

Requires MCP tools from the Sigpik server. Prefer tool names exactly as registered.

## Hard rules

1. **Discover before guessing.** If you only have a topic, category, or partial name, call `search_products` first to get exact canonical slugs and domains. Once you have a domain or slug, use `get_product_evidence_pack` or `get_product_overview`.
2. **Evidence Pack first (check 14-day cache before spending credits).** Call `get_product_evidence_pack` with `cache_only: true` first to retrieve `internal_dossier` plus any already-cached external modules (`google_ads`, `x_timeline`, `backlinks_and_keywords`) at zero promotion-research credit cost.
3. **Facts ≠ causation.** Traffic and channel shares are third-party estimates. Never claim an observed change *caused* growth.
4. **Cite.** Include product page URL from tool `links` (or `https://sigpik.com/tools/{slug}`) and observation timestamps/months when quoting traffic, ads, keywords, or backlinks.
5. **Live external collection & managed investigations need consent.** Monthly plan allowances are consumed first; when exhausted (or on Free plans with purchased credits), permanent Research Credits apply cleanly (`start_backlink_research`: 1 credit; uncached live `get_product_evidence_pack`: 2 credits, 0 on 14-day cache hits; managed `start_promotion_investigation`: 10 credits). Before triggering any paid step, check `get_account_quota`, ask for explicit user consent, **and** pass `confirm_usage: true`. Never invent `confirm_usage`.
6. **No fake polling.** When using async `get_promotion_investigation` or `get_backlink_research`, respect `poll_after_seconds` / `poll_hint` and never tight-loop.
7. **Backlinks are async and paid.** Use `start_backlink_research` only after explicit user consent with `confirm_usage: true`. Passing `domain` or `slug` works even without a prior backlink signal (auto-binds latest applicable backlink signal or falls back to UTC-day `domain_window`, default `window_days: 30` or custom `7–90`). Use `get_backlink_research({ job_key } | { domain }, exclude_noise?)`.
8. **Entitlement failures are expected.** `list_product_keywords` needs `product.search_intelligence` (Starter+). External Evidence Pack modules need `promotion.research` (Starter+, Pro, Enterprise, or single-product purchase), while `internal_dossier` is available on all plans. Backlinks need `backlinks.research`. `rank_ai_products` gives Free keys a Top 30 preview and unlocks full filtering/pagination on Starter+. Explain gates cleanly; never fabricate rows.
9. **Recover async work cleanly.** Use free `list_my_research_jobs` whenever picking up a prior session or locating `task_id` / `job_key` before re-submitting paid research.

## Workflow

### 1. Resolve the product

- Topic / fuzzy idea → `search_products({ q, category_slug?, has_api?, has_mcp?, verified_only?, limit?, locale? })` to obtain candidates and canonical slugs/domains.
- Known domain or canonical slug → proceed directly to Step 2. Normalize pasted URLs to hostname first.

- `not_found` → show up to 3 `suggestions`; ask which product; **do not** silently pick a fuzzy match.
- domain+slug conflict → report conflict; do not guess.

### 2. Pull the composable Evidence Pack

Call `get_product_evidence_pack` (pure structured facts returned directly for your AI to synthesize):

```text
get_product_evidence_pack({
  domain, // or slug
  modules: ["internal_dossier", "google_ads", "x_timeline", "backlinks_and_keywords"],
  cache_only: true,
  locale: "en"
})
```

- On Free plans, pass `modules: ["internal_dossier"]` (or call `get_product_overview` for lightweight identity/mix).
- On Starter+/Pro/Enterprise, any cached external module from the 14-day site-wide domain cache returns immediately with `credit_charged: false`. If any external module returns `status: "not_cached"` or `CONFIRM_USAGE_REQUIRED`, check `get_account_quota` and ask the user before retrying with `confirm_usage: true` and `cache_only: false`.
- Inspect detailed proof on specific sitemap/keyword/backlink signals with `get_signal_evidence({ signal_key, domain?, exclude_noise: true })` (passing `signal_key` alone works directly).

### 3. Deepen by lead acquisition channel (as needed)

Use `acquisition.lead_channel` (fallback: largest share in `channels`):

| Lead channel | Next tool | Notes |
|---|---|---|
| `search_organic` | `list_product_keywords` + `get_signal_evidence` | Prefer `brand_scope: "non_brand"`, `limit: 10–20`. Compare observed keywords against `sitemap_insights` template/programmatic rollouts. |
| `referrals` / `paid_referrals` | `list_product_signals` → `get_signal_evidence` → optional `start_backlink_research` | Check `backlinks_and_keywords` in the Evidence Pack first; only run `start_backlink_research` if the user wants up to 1,000 denoised rows and consents (`confirm_usage: true`). |
| `search_paid` / `social_paid` / `display_ads` / `mail` | Evidence Pack `google_ads` + `acquisition.history` | Cite Transparency creative formats/dates strictly as observed; note advertiser name is not ad copy and no spend/ROI data exists. |
| `social_organic` | Evidence Pack `x_timeline` + `list_product_signals` | Cite official X timeline posts (`query_mode: "official_timeline"`) or domain mentions clearly. |
| `direct` / unknown / `coverage: none` | `internal_dossier` signals + `sitemap_insights` | Note thin third-party channel coverage explicitly. |

For market-wide scanning ("who is growing or launching programmatic SEO pages right now?"): call `list_market_signals({ family?, type?, market?, importance?, window? })`, then inspect movers with `get_signal_evidence` or `get_product_evidence_pack`.

For multi-competitor benchmarking (2–5 products in one aligned matrix): call `compare_products({ targets, locale?, trend_months? })` (2 targets on Free; up to 5 on Starter+).

For recurring tracking loops: offer to save key competitors with `manage_watchlist({ action: "add", domain })` (or `slug`; uses no monthly MCP calls), then summarize recent movement (`movers` + `traffic_movers`) anytime with `get_watchlist_brief({ window: "7d" | "30d" | "90d" })` or the `watchlist_weekly_brief` prompt.

For turning competitor link/distribution insights into immediate action: call `list_outreach_channels({ channel_type?, price_model?, min_dr?, verified_only? })` to surface directories, launch platforms, and community/media channels (`verified_only` defaults to `false`).

For published industry benchmarks and taxonomy references without web scraping: read native MCP Resources `sigpik://reports/catalog`, `sigpik://reports/{locale}/{slug}`, `sigpik://taxonomy/categories`, or `sigpik://guides/growth-teardown`.

### 4. Optional market context & managed reports

1. Macro category & rank context: call free `list_market_categories` → copy canonical `slug` → call `get_category_market_summary({ category: "<canonical-slug>", locale: "en" })` (`locale` is `"en"` or `"zh"`) for market scale, CR3/CR5/CR10 concentration, and rising vs declining breadth, then drill down with `rank_ai_products` (Starter+ supports `categories`, `hide_giants`, `max_traffic`, `driver`, `min_country_share`, and `max_domain_age_months`).
2. Managed server-authored report (optional legacy path when the user specifically wants Sigpik’s async server-compiled investigation):

```text
get_account_quota({})
start_promotion_investigation({
  slug,
  locale,
  idempotency_key,
  confirm_usage: true
})
get_promotion_investigation({ task_id })
```

Respect `poll_after_seconds` and any `poll_hint` cleanly.

## Output shape (suggested)

1. **Snapshot** — identity, observation month, visits, MoM growth, Domain Rating, lead acquisition channel, top competitors
2. **Evidence Breakdown** — sitemap product launches, keyword clusters, Ads Transparency creatives, official X moves, and clean backlinks grounded in tool fields + `analysis_hints`
3. **Copyable Playbook (“抄作业” Checklist)** — concrete hypotheses and first experiments separated clearly from observed facts
4. **Data Gaps & Next Steps** — note redacted/uncached modules and ask before spending credits
