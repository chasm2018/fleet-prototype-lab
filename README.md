# fleet-prototype-lab

Fleet rapid-prototyping trial lane (set up Dec 6, 2026, operator-directed dual track).

- Code lives here (GitHub). Cloudflare Pages deploys every push automatically;
  every branch gets its own preview URL. Production = main branch.
- Trials only: inert commands, fake data. NO case data, NO credentials in code,
  NO production fleet traffic. Secrets go in platform settings, never in the repo.
- A trial that earns a real life gets reviewed before it carries anything real.

## First trial
`public/` holds the gate-screen prototype (one command through
submitted -> claimed -> in progress -> receipt -> verified/closed).
`functions/api/` is the same-origin API stub it talks to; a D1 (SQLite)
binding named DB can be attached in the Cloudflare dashboard when a trial
needs durable state.
