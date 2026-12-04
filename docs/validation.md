# Release validation

Engine tests: 7 passed on Node.js 22, including the full 2,304 base-combination matrix, deterministic share encoding, independent remix behaviour, input normalization, escaping and daily seed. JavaScript entry point and visual renderer syntax checks passed. Four example records and SVGs were generated successfully.

Browser end-to-end validation remains outstanding: the execution environment blocked Chromium navigation with ERR_BLOCKED_BY_ADMINISTRATOR. Confirm generation, archive save/reload, share links, exports, tab navigation, print layout and mobile responsiveness on a local or deployed site before release. GitHub Pages has not been deployed from this environment.

Version 1.1: all seven engine tests passed again (including 2,304 base combinations); example files were regenerated. Chromium navigation remained blocked, including an attempted locally served preview. No browser screenshot or end-to-end verification is claimed.
