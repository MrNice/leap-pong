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
- Keep work moving (Nicholas, 12-17): end every turn with one line `WAITING-ON:` and exactly one of `next-step <step>`/`nothing` (idle: do the step now), `Nicholas <packet link>`, `PR/CI <link>`, `thread <link>`, `machine <name> online`, `time <ISO>`. Questions for him go in packets; medium and large blockers also page him (email + ntfy, one link, the one next step). A loose end he had to hunt is a logged bug. See the keep-work-moving skill.
