# Hacker Pong (leap-pong), revived

Pong for the Leap Motion, built in two days at the Hack Reactor cohort 11 hackathon (April 2014).
Original: https://github.com/MrNice/leap-pong

Play: https://pixelicious.com/leap-pong/

## What changed in the 2026 revival

- Music removed (Howler and focus.mp3 are gone).
- Libraries vendored over HTTPS: three.js r66 (unminified; the npm r66 min build no longer parses), jQuery 2.1.4, leapjs 1.1.1.
- Fixed 60 Hz timestep, so 120/144 Hz screens don't double the speed.
- Mouse and touch: the paddle follows the pointer over the court. Arrow keys work alongside W/S.
- Leap Motion still works if the Leap / Ultraleap service exposes its WebSocket on 127.0.0.1:6437. Press L.
- Ball no longer sticks to a wall when it overshoots.
- Canvas scales to fit the window.
- Unused three.js extras, bower_components, server and Azure deploy files dropped.

## Run and deploy

    npx wrangler dev       # local
    npx wrangler deploy    # pixelicious.com/leap-pong* route + workers.dev
