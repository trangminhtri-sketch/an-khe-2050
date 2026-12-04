# An Khe 2050 checks

Run from the workspace root with Node.js:

- node tests/ankhe-2050/fixtures.mjs
- node tests/ankhe-2050/actions.mjs
- node tests/ankhe-2050/night-visibility.mjs
- node tests/ankhe-2050/scenarios.mjs
- node tests/ankhe-2050/transitions.mjs
- In PowerShell: $env:REDUCED='1'; node tests/ankhe-2050/transitions.mjs

These checks always load the current root index.html. They do not generate or restore any website source. Fixtures check the four signals against approaching lanes, the CCTV optical axes, and inward street lights. Other checks cover visibility, medical care, vehicle arrival, lamps dimming after pedestrians pass, and transition continuity. Three.js under ak2050-web/dist/assets is a test dependency, not an alternate website.

Actions checks cover state-dependent bounding box labels in EN and VI across all five scenes, including immediate translation while paused.
