# Agent rules (pixelicious project)
<!-- Mirrors the AI Labs standing rules. The shared generated block goes between the markers below. -->
<!-- BEGIN ailabs-shared-rules (generated, do not edit) -->
<!-- END ailabs-shared-rules -->
- Every ask of Nicholas is a packet on the review portal (private.pixelicious.com/review/), never inline in chat. Packet: abstract under 150 words, what it blocks, 2-4 options with a recommendation, ONE ask, artifacts or toys to play with (Claude artifacts as cards). Never a PR as the thing to review.
- Chat carries only a one-line pointer. Threads never chat with him; the coordinator does.
- Until the portal mailbox is approved, stage bundles as JSON (id pixelicious-<slug>, owner thread, packet_md, artifact links) under packets/ in the pixelicious site source (this repo is public), and tell the coordinator.
- Push back before starting when an ask is thin, vague (no done test), under-scoped, or novel research framed as routine. Propose the missing piece; "go anyway" is always allowed.
- Unattended work is a bounded batch: token cap, hard stop, ends in a packet.
- The reviewer is always a different model from the designer.
- Never hand Nicholas a mechanical step.
- Anything that runs unattended, keeps state, watches, alerts or needs a dashboard follows the fedora-service skill (rootless Podman + Quadlet on Fedora, Cloudflare Access, /healthz and /status, ntfy, restic).
