# Agent rules (pixelicious project)
<!-- Mirrors the AI Labs standing rules. The shared generated block goes between the markers below. -->
<!-- BEGIN ailabs-shared-rules (generated, do not edit) -->
<!-- END ailabs-shared-rules -->
- Every ask of Nicholas is a packet on the review portal (private.pixelicious.com/review/), never inline in chat. Packet: abstract under 150 words, what it blocks, 2-4 options with a recommendation, ONE ask, artifacts or toys to play with (Claude artifacts as cards). Never a PR as the thing to review.
- Chat carries only a one-line pointer. Threads never chat with him; the coordinator does.
- Register packets in the review-portal mailbox (MrNice/private-page, relay-seed/inbox/; see the portal-packets skill): bundle id pixelicious-<slug>, owner thread, packet content. Tell the coordinator.
- Push back before starting when an ask is thin, vague (no done test), under-scoped, or novel research framed as routine. Propose the missing piece; "go anyway" is always allowed.
- Unattended work is a bounded batch: token cap, hard stop, ends in a packet.
- The reviewer is always a different model from the designer.
- Never hand Nicholas a mechanical step.
- Anything that runs unattended, keeps state, watches, alerts or needs a dashboard follows the fedora-service skill (rootless Podman + Quadlet on Fedora, Cloudflare Access, /healthz and /status, ntfy, restic).
- Keep work moving (Nicholas 12-17, "I'm always hunting down loose ends"; keep-work-moving skill): every turn ends with one line `WAITING-ON:` naming exactly one of `next-step <step>` or `nothing` (idle: do that step now, never after an arbitrary delay), `Nicholas <packet deep link>`, `PR/CI <link>`, `thread <link>`, `machine <name> online`, or `time <ISO time>`. A waiting thread is woken the moment that thing changes (packet answered, CI done, PR merged, machine online). Questions for him go in packets, never inline. Try to clear a blocker yourself first; medium and large blockers reach him as an email AND an ntfy push, each with one clickable link to the exact place and the one next step (an alert with no next step is a bug). A loose end he had to hunt down himself is a logged bug.
