## Paul Brown

I build small, sharp software for messy real-world decisions.

My projects usually start with a person staring at a spreadsheet, a dense PDF, a half-manual workflow, or a "we should probably automate this" moment. I turn that into a focused web app with a clear next step.

React, TypeScript, Supabase, Stripe, Vercel, data pipelines, product judgment. Usually solo. Usually fast. Built to ship, not to decorate a backlog.

[Golden Data](https://goldendata.app) is the public home for the consulting/business side of that work.

### Start Here

| Project | What it proves | Stack / shape |
|---|---|---|
| [economic-dashboard](https://github.com/browningtons/economic-dashboard) | A macro dashboard can refresh itself from FRED, validate its own data, and publish decision-ready charts without a spreadsheet babysitter. [Live](https://goldendata.app/work/economic-dashboard/) | React, TypeScript, Vite, FRED, GitHub Actions |
| [appkit](https://github.com/browningtons/appkit) | The paywall, entitlement, restore, admin, analytics, and Stripe plumbing under my paid apps can be extracted into a reusable starter. | React, Stripe, Supabase, Vercel Functions |
| [high-school-planner](https://github.com/browningtons/high-school-planner) | A dense course catalog can become a visual associate-degree roadmap for families choosing classes. [Live](https://high-school-pathways.vercel.app) | React, TypeScript, PDF export |
| [youth-aptitude-survey](https://github.com/browningtons/youth-aptitude-survey) | A kid-friendly RIASEC-inspired career quiz can explain aptitudes, careers, and aggregate results in a privacy-light demo. | React, TypeScript, Tailwind, Google Sheets |
| [gif-maker](https://github.com/browningtons/gif-maker) | Browser-only media tooling can feel polished: FFmpeg WebAssembly, target-size retries, platform presets, and no backend. [Live](https://goldendata.app/tools/gif-maker/) | React, TypeScript, FFmpeg WASM |
| [life-pathing](https://github.com/browningtons/life-pathing) | Even playful self-reflection tools can be built with care: fast, polished, and clear about what they are. [Live](https://life-pathing.vercel.app) | React, TypeScript, Vercel |

### The Pattern

- Find a confusing decision surface.
- Make the important state visible.
- Remove the manual loop.
- Ship the smallest useful version.
- Keep the code understandable enough that the next version is easy.

### Repo Health

This profile repo also carries a small local command center for keeping the public repos tidy:

```sh
node scripts/repo-health.mjs
```

That writes `repo-health.md` with branch state, dirty-file counts, CI presence, npm scripts, README/license coverage, and the last commit across sibling repos in the workspace. `mission-control` is excluded by default until it is time to work on it again.

```sh
node scripts/repo-health.mjs --include-mission-control
```

The companion [release contract](docs/release-contract.md) keeps PR, merge, deploy, and weekly sweep expectations in one place.

### What You Will See Here

Some repos are polished public demos. Some are family tools. Some are product experiments that became reusable infrastructure. A lot of the most useful things I build are private, but the public projects show the pattern: practical apps, real constraints, clean handoffs, and a strong bias toward shipping.

Data background, product instinct, operator patience, ultramarathon habit.

I ship more than I talk about it.
