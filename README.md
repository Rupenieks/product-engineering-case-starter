# Product Engineering Case Starter

This is a small starter repo for Arbio's product-engineering case interview. It gives you a working React app with a mocked reservation page and a placeholder create-case panel.

## Goal

Improve the `Create case` interaction for an ops agent who is working from a reservation context.

The starter already includes:

- a reservation page wireframe
- mock reservation, guest, payment, message, and access context
- an `Add case` button
- a placeholder side panel where the create-case flow should live
- plain CSS with no Tailwind setup

## Starter wireframe

The starter app intentionally uses a simple mocked reservation page, not a real Arbio page.

![Starter wireframe](docs/starter-wireframe.png)

## Setup

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## What to build

Create an interaction prototype for the case creation flow. The first slice should show:

1. Reservation context remains visible or recoverable.
2. The create-case surface opens from the `Add case` button.
3. Useful fields are prefilled from the current context.
4. Case type and priority can be suggested or selected.
5. There is a loading state while suggested actions are generated.
6. There is a success state after the case is created.

## What not to build

Do not spend time on:

- real backend calls
- authentication
- real smart-lock lookups
- real task generation logic
- exact Arbio design-system fidelity
- production persistence
- Slack, Booking.com, Airbnb, or Typeform integrations

Mock anything you need.

## Deliverable

At the end of the session, share this repository with your changes and add a short note below.

## Candidate note

Use this section for your short write-up:

1. How to run or open it:

```bash
pnpm install
pnpm dev
```

2. What you built:

I built an increment over the existing UI / UX to provide: - Case creation both manual and automated (human still at the review gate). - Case viewing from the context of the reservation itself. - Ability to generate a case based off the users last message. - Visibility over case generations in progress no matter where the operator is in the app, so they can see when their case is ready and go to it directly via a click on a widget.

3. What tradeoffs you made:

- Main trade off in this feature was visibility over cases. In my implementation, to view a case, you would have to view the reservation first. This could be mitigated by a having a 'cases' page with a table with filters etc. But from my perspective, the cases must be viewed within the context of the client, the unit itself etc. so nesting it here made more sense to me.
- Generating a case then depends on the availablity of the system, and in urgent cases, this could be annoying if you need something done NOW. For this, there's the manual input option by clicking 'Add case' and adding the details yourself manually. This option does not carry over any context injection on its own as I think if the user goes down this route, they have access to all the context on the left to be able to copy and paste, and I do not want to assume what their inputs might be without processing the data by an LLM.

4. What you would improve with 2 more hours:

- 'Latest guest message' would become 'Guest messages', and I could tick which ones I want and then use them as context load to generate a new case input.
- Right now 'last message' is the only way to directly create a case based on context from the screen. We could have more data points that could lead to case creations i.e the message 'A similar access issue was reported for this listing 3 days ago.' indicates that the same issue keeps happening, which could lead to its own case.

5. What would be needed before shipping this in production:

This is a very broad question so I will keep it high level

- client: auth layer, caching layer, some libraries for styling and components i.e tailwind + shadcn. Either polling / websockets for updating state on async jobs (case processing). User tracking tooling / feature flagging for new feature rollout.
- system: full backend system with an authentication layer, authorization, a database (relational). Integration with an LLM, a worker queue service / library depending. In general we want our endpoints secure, a reliable way for the client to find out when a job is done and get that data, CRUD endpoints for interacting with data. Use schemas for data models, payload parsing / Typescript inferrence. Observability / traceability tooling.
- CI / CD pipelines with testing suites, mostly unit tests, but also end to end testing.

Miro Link for system design: https://miro.com/app/board/uXjVGt4HWT4=/?share_link_id=94601292287
