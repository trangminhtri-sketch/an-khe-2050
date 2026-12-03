# An Khe 2050

Interactive 3D studio hypothesis for Smart Mobility and Smart Living around Phan Lang Lake, Da Nang. Five scenarios, a responsive phone interface, and English / Vietnamese language controls (English by default).

## Open the website

https://trangminhtri-sketch.github.io/an-khe-2050/?v=20

The QR base address remains https://trangminhtri-sketch.github.io/an-khe-2050/ .

## Current source

The only current website source is main/index.html in this repository. Baseline v20 (2026-12-04) corrects the traffic-signal directions, refines the fixed CCTV assemblies, and frames the full emergency team and ambulance on phones.

Fetch the latest main/index.html before each edit. Do not restore old HTML attachments or rebuild from historical patch scripts. Older exports have been retired. Use Git commit history for recovery and follow AGENTS.md.

## Controls

- Begin the tour, then scroll or swipe up to fast-forward the current event. The next scene starts after the event finishes.
- Use the numbered scene buttons to jump directly, or Replay to restart.
- Switch EN / VI for the interface language.
- The phone arrow hides or shows the information and scene panels.
- Camera transitions remain animated; reduced-motion mode uses a short crossfade.

## Files and requirements

index.html contains the model, interface, and animation code. An internet connection is needed for Three.js from esm.sh and the Google Maps opening. A browser with WebGL 2 support is required.

## Scope

This is a design studio illustration for 2050, not a real emergency-dispatch or autonomous-traffic system. Site placement is illustrative; geographic CRS and imagery date remain unverified. Solar coverage in this detailed scene is a visual design scenario and is not a measured adoption rate for the entire ward.
