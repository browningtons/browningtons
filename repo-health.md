# Repo Health

Generated: 2026-07-08T06:30:29.916Z

`mission-control` is intentionally excluded from the default scan. Run `node scripts/repo-health.mjs --include-mission-control` when it is time to bring it back.

## Attention Queue

- appkit: review 1 dirty or untracked file.
- base-layer: review 6 dirty or untracked files.
- browningtons: push 1 local commit.
- browningtons: review 1 dirty or untracked file.
- claude-skills: review 2 dirty or untracked files.
- economic-dashboard: review 1 dirty or untracked file.
- golden-data-astro: review 3 dirty or untracked files.
- high-school-planner: pull 9 remote commits.
- high-school-planner: review 3 dirty or untracked files.
- kids-learning: review 2 dirty or untracked files.
- life-pathing: review 1 dirty or untracked file.
- panglao: review 10 dirty or untracked files.
- youth-aptitude-survey: review 1 dirty or untracked file.

## Repo Dashboard

| Repo | Tier | Branch | Remote state | Local state | CI workflows | npm scripts | README | License | Last commit |
|---|---|---|---|---|---|---|---|---|---|
| appkit | Invest | agent/add-ci | synced | 1 | 1 | build, test, lint, typecheck | yes | yes | 2026-07-07 6313678 Add CI workflow |
| base-layer | Invest | agent/add-readme | synced | 6 | 4 | build, test, lint | yes | no | 2026-07-07 7d90536 Add project README |
| browningtons | Operate | agent/repo-health-command-center | ahead 1 | 1 | none | - | yes | no | 2026-07-08 df9a610 Document release contract |
| claude-skills | Invest | main | synced | 2 | none | - | yes | no | 2026-07-08 673753d meseeks-capture: retire project routing (projects cut from the app) |
| debt-snowball-dolphin | Maintain | claude/amazing-bell-q6y6kl | synced | clean | 1 | build, test, lint | yes | no | 2026-06-16 55777cf test(useAuth): cover admin URL token + logo-tap toggle to clear coverage gate |
| deseret-xeriscaping | Maintain | main | synced | clean | 1 | build, test, lint | yes | no | 2026-06-30 8ad0a53 /measure: optional AI yard-photo overlay ("see it in your yard") |
| economic-dashboard | Maintain | main | synced | 1 | 3 | build, test | yes | no | 2026-07-07 9c209ba Add CI workflow |
| finance-dashboard | Maintain | main | synced | clean | 2 | build, test, typecheck, check | yes | no | 2026-07-07 639de71 Add CI workflow |
| golden-data-astro | Invest | main | synced | 3 | 2 | build, test | yes | yes | 2026-07-04 81eaa05 Tools: shelve by identity, lead with four new RevOps calculators |
| grandpa-time | Maintain | agent/add-ci-and-eslint | synced | clean | 1 | build, lint | yes | no | 2026-07-07 360b27a Add CI and ESLint config |
| high-school-planner | Maintain | main | behind 9 | 3 | 1 | build, lint | yes | no | 2026-06-20 05063b0 Improve public project README |
| kids-learning | Maintain | main | synced | 2 | 1 | - | yes | no | 2026-06-20 6e63f31 Add project README |
| life-pathing | Maintain | main | synced | 1 | 1 | build, test, lint, typecheck | yes | yes | 2026-04-28 583e20e Compress og.png: 1.7MB -> 766KB via pngquant |
| our-family-lizard | Maintain | main | synced | clean | 2 | build, test, lint | yes | no | 2026-07-04 d2f0bc7 Merge PR #19: Case Vault remnants + dead code out, doc truth-fixes, Node 22 CI |
| panglao | Maintain | main | synced | 10 | 1 | build, test, lint | yes | no | 2025-12-26 1f16e40 update icons |
| youth-aptitude-survey | Maintain | main | synced | 1 | 2 | build, lint | yes | no | 2026-07-07 49699ed Add CI and unblock lint |

## How To Refresh

```sh
node scripts/repo-health.mjs
node scripts/repo-health.mjs --include-mission-control
```
