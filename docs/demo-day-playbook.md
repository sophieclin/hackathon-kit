# Demo Day Playbook

## De-risk the live demo

- [ ] Mock or cache anything slow/flaky (third-party APIs, model calls) so the
      demo never waits on a network call live
- [ ] Pre-fill any forms/inputs the demo needs — never type live if you can help it
- [ ] Record a backup video of the full demo working, in case live breaks
- [ ] Run the full demo out loud, on the machine you'll actually present from,
      at least once — time it
- [ ] Charge the laptop, close notifications, kill anything that could pop up
      a Slack/email notification mid-demo
- [ ] Know your fallback: if the live demo breaks, what do you say/show instead?

## Structure the pitch (aim for 3-5 minutes)

1. **Problem** — make the judges feel it before you show anything. One or two
   sentences, concrete, not abstract.
2. **Solution** — what it does, in one sentence, before how it works.
3. **Demo** — show the golden path only. Don't narrate every screen; narrate
   what the judge should be feeling at each step.
4. **How it works** — just enough tech detail to establish credibility, not a
   full architecture walkthrough. Save depth for Q&A.
5. **Impact / what's next** — close on why it matters, not a feature list.

## Know your audience

Different judges listen for different things. If you know who's in the room,
plant a moment for each:

- **Technical judges**: architecture choices, novel use of a tool/API, what was
  genuinely hard
- **Business/VC judges**: market, why now, what happens if this keeps growing
- **Design judges**: the one interaction that makes the product feel obvious

## Common failure modes to avoid

- Trying to show every feature instead of the one that matters
- Explaining implementation before explaining the problem
- Live-typing input during the demo instead of using pre-filled data
- Running over time — judges stop listening the moment you go over
- No one person "driving" the demo — assign one presenter, one operator
