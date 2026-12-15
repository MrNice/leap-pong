/****************************************
Input, 2026 revival.
Replaces KeyboardJS and the 2014 Leap hookup.
Paddle can be driven by keyboard, mouse, touch, or a Leap Motion.
Whichever was used last is in charge.
****************************************/

var Input = (function() {
  var held = {};
  var mode = 'keys';           // 'keys' | 'pointer' | 'leap'
  var pointerY = 0;            // in game units, -4..4
  var leapY = null;            // in game units, -4..4
  var leapStarted = false;
  var leapSeen = false;
  var onToggle = {};

  var KEY_UP = { w: 1, arrowup: 1 };
  var KEY_DOWN = { s: 1, arrowdown: 1 };

  document.addEventListener('keydown', function(e) {
    var k = (e.key || '').toLowerCase();
    if (KEY_UP[k] || KEY_DOWN[k]) {
      held[k] = true;
      mode = 'keys';
      e.preventDefault();
      return;
    }
    if (e.repeat) return;
    if (k === 'k') { mode = 'keys'; status(); }
    if (k === 'l') { startLeap(); }
    if (onToggle[k]) onToggle[k]();
  });

  document.addEventListener('keyup', function(e) {
    held[(e.key || '').toLowerCase()] = false;
  });

  window.addEventListener('blur', function() { held = {}; });

  // Mouse and touch: paddle follows the pointer's height over the play field.
  function bindPointer(el) {
    function track(e) {
      var r = el.getBoundingClientRect();
      if (!r.height) return;
      var frac = (e.clientY - r.top) / r.height; // 0 top, 1 bottom
      pointerY = clamp((0.5 - frac) * 10, -4, 4);
      mode = 'pointer';
    }
    el.addEventListener('pointermove', track);
    el.addEventListener('pointerdown', function(e) {
      track(e);
      if (el.setPointerCapture) el.setPointerCapture(e.pointerId);
    });
    el.style.touchAction = 'none';
  }

  // Leap Motion. Needs the Leap / Ultraleap service running locally with its
  // WebSocket server on 127.0.0.1:6437. Only tried when the player presses L,
  // so nobody else gets a console full of failed sockets.
  function startLeap() {
    mode = 'leap';
    status();
    if (leapStarted || typeof Leap === 'undefined') return;
    leapStarted = true;
    try {
      var controller = new Leap.Controller();
      controller.on('frame', function(frame) {
        if (!frame || !frame.valid || !frame.pointables.length) return;
        var ib = frame.interactionBox;
        var tip = frame.pointables[0].stabilizedTipPosition;
        // Original 2014 mapping: finger height over the device, 0 .. 2x box height.
        var top = ib.height * 2;
        var pct = 1 - (tip[1] - top) / (0 - top);
        leapY = clamp((pct - 0.7) * 6, -4, 4);
        if (!leapSeen) { leapSeen = true; status(); }
      });
      controller.on('deviceStreaming', function() { leapSeen = true; status(); });
      controller.on('deviceStopped', function() { leapSeen = false; status(); });
      controller.connect();
    } catch (err) {
      leapStarted = false;
    }
  }

  function status() {
    var el = document.getElementById('mode');
    if (!el) return;
    if (mode === 'leap') {
      el.textContent = leapSeen ? 'Leap Motion' : 'Leap Motion (waiting for device)';
    } else if (mode === 'pointer') {
      el.textContent = 'Mouse / touch';
    } else {
      el.textContent = 'Keyboard';
    }
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  return {
    bindPointer: bindPointer,
    on: function(key, fn) { onToggle[key] = fn; },
    // Returns either {target: y} for absolute inputs or {axis: -1|0|1} for keys.
    read: function() {
      var lastMode = this._last;
      if (mode !== lastMode) { this._last = mode; status(); }
      if (mode === 'pointer') return { target: pointerY };
      if (mode === 'leap') return leapY === null ? { axis: 0 } : { target: leapY };
      var up = held.w || held.arrowup;
      var down = held.s || held.arrowdown;
      return { axis: (up ? 1 : 0) - (down ? 1 : 0) };
    }
  };
})();
