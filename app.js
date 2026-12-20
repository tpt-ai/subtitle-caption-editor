(function () {
  // ---- Demo limits & config ----
  var MAX_SECONDS = 60;
  var MAX_CUES = 10;
  var BUY_URL = "https://YOURNAME.gumroad.com/l/caption-editor"; // TODO: replace with real Gumroad link

  var $ = function (id) { return document.getElementById(id); };
  var video = $("video"), caption = $("caption"), seek = $("seek");
  var cues = [
    { s: 1, e: 4, t: "Welcome to the Caption Editor demo." },
    { s: 5, e: 9, t: "Edit the text and timings on the right." }
  ];
  var duration = MAX_SECONDS, now = 0, playing = false, hasMedia = false, last = 0;

  ["buyTop", "buyModal"].forEach(function (id) { $(id).href = BUY_URL; });

  function fmt(x) { return x.toFixed(1); }

  function renderCues() {
    var box = $("cues");
    box.innerHTML = "";
    cues.forEach(function (c, i) {
      var d = document.createElement("div");
      d.className = "cue"; d.dataset.i = i;
      d.innerHTML = '<input type="number" step="0.1" min="0" title="Start (s)">' +
        '<input type="number" step="0.1" min="0" title="End (s)">' +
        '<textarea placeholder="Caption text"></textarea><button class="del" title="Delete">✕</button>';
      var ins = d.querySelectorAll("input"), ta = d.querySelector("textarea");
      ins[0].value = c.s; ins[1].value = c.e; ta.value = c.t;
      ins[0].oninput = function () { c.s = clampT(parseFloat(ins[0].value)); draw(); };
      ins[1].oninput = function () { c.e = clampT(parseFloat(ins[1].value)); draw(); };
      ta.oninput = function () { c.t = ta.value; draw(); };
      d.querySelector(".del").onclick = function () { cues.splice(i, 1); renderCues(); draw(); };
      box.appendChild(d);
    });
    $("count").textContent = "(" + cues.length + "/" + MAX_CUES + " in demo)";
    $("limitMsg").textContent = cues.length >= MAX_CUES ? "Demo limit reached: 10 cues. Full version is unlimited." : "";
  }

  function clampT(v) { return isNaN(v) ? 0 : Math.max(0, Math.min(MAX_SECONDS, v)); }

  function draw() {
    var cur = null;
    cues.forEach(function (c, i) {
      var on = now >= c.s && now < c.e;
      if (on && !cur) cur = c;
      var el = $("cues").children[i];
      if (el) el.classList.toggle("active", on);
    });
    caption.textContent = cur ? cur.t : "";
    seek.value = now;
    $("time").textContent = fmt(now) + " / " + fmt(duration) + "s";
  }

  function setTime(t) {
    now = Math.max(0, Math.min(duration, t));
    if (hasMedia) video.currentTime = now;
    draw();
  }

  function tick(ts) {
    if (playing) {
      if (hasMedia) now = video.currentTime;
      else { now += (ts - last) / 1000; }
      last = ts;
      if (now >= duration) { now = duration; pause(); if (hasMedia) video.pause(); }
      draw();
    }
    requestAnimationFrame(tick);
  }

  function play() {
    if (now >= duration) setTime(0);
    playing = true; last = performance.now();
    if (hasMedia) video.play();
    $("play").textContent = "⏸ Pause";
  }
  function pause() {
    playing = false;
    if (hasMedia) video.pause();
    $("play").textContent = "▶ Play";
  }

  $("play").onclick = function () { playing ? pause() : play(); };
  seek.max = duration;
  seek.oninput = function () { setTime(parseFloat(seek.value)); };

  $("add").onclick = function () {
    if (cues.length >= MAX_CUES) return upsell("More than 10 cues");
    cues.push({ s: +fmt(now), e: +fmt(Math.min(duration, now + 3)), t: "New caption" });
    renderCues(); draw();
  };

  $("file").onchange = function (ev) {
    var f = ev.target.files[0];
    if (!f) return;
    video.src = URL.createObjectURL(f);
    video.onloadedmetadata = function () {
      hasMedia = true;
      duration = Math.min(video.duration, MAX_SECONDS);
      seek.max = duration;
      var cut = video.duration > MAX_SECONDS;
      $("clipInfo").textContent = f.name + (cut ? " – only the first 60 s are editable in the demo." : "");
      pause(); setTime(0);
    };
  };
  // Stop playback at the demo cut-off for long clips
  video.ontimeupdate = function () {
    if (video.currentTime >= duration && playing) { pause(); setTime(duration); upsell("Unlimited length"); }
  };

  $("exportTxt").onclick = function () {
    var out = cues.slice().sort(function (a, b) { return a.s - b.s; }).map(function (c, i) {
      return (i + 1) + ". [" + fmt(c.s) + "s - " + fmt(c.e) + "s] " + c.t;
    }).join("\n");
    out += "\n\n--- Made with Caption Editor FREE DEMO. Get the full version (SRT/VTT, no watermark): " + BUY_URL + " ---\n";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/plain" }));
    a.download = "captions-demo.txt";
    a.click();
  };

  function upsell(name) {
    $("mTitle").textContent = name + " – full version";
    $("modal").hidden = false;
  }
  document.querySelectorAll("button.locked").forEach(function (b) {
    b.onclick = function () { upsell(b.dataset.feature); };
  });
  $("mClose").onclick = function () { $("modal").hidden = true; };

  renderCues(); draw();
  requestAnimationFrame(tick);
})();
