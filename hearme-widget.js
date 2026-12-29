/* Hear Me chat widget. Embed: <script src="hearme-widget.js"></script>
   Plug in AI later:  HearMeWidget.onMessage = async (text) => "reply";            */
(function () {
  "use strict";
  var uid = 0;
  /* Original illustrated avatar. Pose arms with the class on the <svg>: pose-rest|hello|you|thank|yes|help */
  function avatar(pose) {
    var g = "hm" + (++uid);
    var hand = '<g class="hand"><path d="M-13 4 Q-16 -14 -11 -20 L-11 -42 Q-8 -48 -4 -42 L-3 -24 L-2 -50 Q2 -56 6 -50 L6 -24 L8 -45 Q12 -50 15 -44 L14 -16 L20 -27 Q26 -30 26 -23 L17 0 Q12 16 0 16 Q-11 16 -13 4Z" fill="#f0bd9b" stroke="#cf8f6e" stroke-width="1.5"/></g>';
    function arm(side, x) {
      return '<g class="arm ' + side + '" style="transform-origin:' + x + 'px 250px">' +
        '<path d="M' + x + ' 250 L' + x + ' 330" stroke="#141b2b" stroke-width="42" stroke-linecap="round" fill="none"/>' +
        '<g class="fore" style="transform-origin:' + x + 'px 330px"><path d="M' + x + ' 330 L' + x + ' 378" stroke="#1b2438" stroke-width="34" stroke-linecap="round"/>' +
        '<g transform="translate(' + x + ' 382) scale(' + (side === "l" ? 1 : -1) + ' -1) translate(0 -16)">' + hand + '</g></g></g>';
    }
    return '<svg class="hm-av pose-' + (pose || "rest") + '" viewBox="0 0 400 460" role="img" aria-label="Hear Me digital avatar">' +
      '<defs><radialGradient id="' + g + 's" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#ffd9bd"/><stop offset="1" stop-color="#e5a882"/></radialGradient>' +
      '<linearGradient id="' + g + 'h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6b4030"/><stop offset="1" stop-color="#2a1712"/></linearGradient>' +
      '<linearGradient id="' + g + 't" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#27324a"/><stop offset="1" stop-color="#0b101c"/></linearGradient></defs>' +
      '<g class="body"><path d="M112 118 Q108 34 200 30 Q292 34 288 118 Q286 180 312 262 Q270 288 236 250 L164 250 Q130 288 88 262 Q114 180 112 118Z" fill="url(#' + g + 'h)"/>' +
      '<path d="M178 178 h44 v52 q-22 18 -44 0Z" fill="#dc9e79"/>' +
      '<path d="M110 460 L118 280 Q122 232 176 222 Q200 244 224 222 Q278 232 282 280 L290 460Z" fill="url(#' + g + 't)"/>' +
      '<g class="head"><ellipse cx="200" cy="126" rx="62" ry="74" fill="url(#' + g + 's)"/>' +
      '<path d="M136 124 Q126 46 204 46 Q272 48 266 130 Q250 86 222 70 Q196 112 140 118Z" fill="url(#' + g + 'h)"/>' +
      '<g fill="none" stroke="#4a2a1f" stroke-width="4" stroke-linecap="round"><path d="M162 112 q13 -8 26 -1"/><path d="M212 111 q13 -7 26 1"/></g>' +
      '<g class="eyes"><ellipse cx="175" cy="129" rx="9" ry="7" fill="#fff"/><ellipse cx="225" cy="129" rx="9" ry="7" fill="#fff"/><circle cx="176" cy="130" r="5" fill="#3b2117"/><circle cx="224" cy="130" r="5" fill="#3b2117"/><circle cx="178" cy="128" r="1.6" fill="#fff"/><circle cx="226" cy="128" r="1.6" fill="#fff"/></g>' +
      '<path d="M201 136 q-6 20 2 22" fill="none" stroke="#cf8f6e" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="mouth" d="M180 172 q20 16 40 0 q-20 5 -40 0Z" fill="#b8505a"/></g></g>' +
      arm("l", 132) + arm("r", 268) + '</svg>';
  }

  var css = ".hm-av{width:100%;height:100%;display:block}.hm-av .arm,.hm-av .fore{transition:transform .55s cubic-bezier(.4,1.4,.5,1)}" +
    ".hm-av .l{transform:rotate(8deg)}.hm-av .r{transform:rotate(-8deg)}.hm-av .fore{transform:rotate(0)}" +
    ".pose-hello .r{transform:rotate(-35deg)}.pose-hello .r .fore{transform:rotate(-145deg)}.pose-hello .r .hand{animation:hmw .5s infinite alternate}" +
    ".pose-you .r{transform:rotate(12deg)}.pose-you .r .fore{transform:rotate(108deg)}" +
    ".pose-thank .r{transform:rotate(-5deg)}.pose-thank .r .fore{transform:rotate(160deg)}" +
    ".pose-yes .r{transform:rotate(-30deg)}.pose-yes .r .fore{transform:rotate(-110deg)}.pose-yes .l{transform:rotate(30deg)}.pose-yes .l .fore{transform:rotate(110deg)}" +
    ".pose-help .r{transform:rotate(5deg)}.pose-help .r .fore{transform:rotate(105deg)}.pose-help .l{transform:rotate(-5deg)}.pose-help .l .fore{transform:rotate(-105deg)}" +
    ".hm-av .eyes{transform-origin:200px 129px;animation:hmb 4.2s infinite}.hm-av .body{animation:hmf 4s ease-in-out infinite}" +
    "@keyframes hmb{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}@keyframes hmf{50%{transform:translateY(-4px)}}@keyframes hmw{to{transform:rotate(22deg)}}" +
    "@media(prefers-reduced-motion:reduce){.hm-av *{animation:none!important;transition:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var api = window.HearMeWidget = { avatar: avatar, lang: "en", onMessage: function () { return "Hi"; } };

  function mount() {
    var host = document.createElement("div"); host.id = "hearme-widget"; document.body.appendChild(host);
    var root = host.attachShadow({ mode: "open" });
    root.innerHTML = "<style>" + css +
      "*{box-sizing:border-box;font-family:system-ui,Segoe UI,Tahoma,sans-serif}.w{position:fixed;bottom:18px;inset-inline-end:18px;z-index:9999;display:flex;flex-direction:column;align-items:flex-end;gap:10px}" +
      "button{cursor:pointer;border:0;font-weight:600}button:focus-visible,input:focus-visible{outline:3px solid #00E5FF;outline-offset:2px}" +
      ".fab{width:64px;height:64px;border-radius:50%;background:#0B1F3A;overflow:hidden;box-shadow:0 0 0 3px #00E5FF,0 8px 28px #00e5ff66;padding:0}.fab .hm-av{transform:scale(1.7) translateY(17%)}" +
      ".p{width:min(330px,calc(100vw - 36px));max-height:calc(100vh - 110px);display:flex;flex-direction:column;background:#fff;color:#081426;border-radius:20px;overflow:hidden;box-shadow:0 20px 60px #0008;border:1px solid #22D3EE}" +
      "[hidden]{display:none!important}header{display:flex;gap:10px;align-items:center;padding:10px 12px;background:linear-gradient(120deg,#081426,#2563EB);color:#fff}" +
      ".a{width:48px;height:48px;border-radius:50%;background:#e8f6ff;overflow:hidden;flex:none}.a .hm-av{transform:scale(1.5) translateY(13%)}header b{flex:1}header small{display:block;font-weight:400;opacity:.85}" +
      ".x{background:none;color:#fff;font-size:20px}video{width:100%;max-height:200px;background:#081426;transform:scaleX(-1)}" +
      ".log{flex:1;min-height:110px;overflow:auto;padding:12px;background:#F3FAFF;display:flex;flex-direction:column;gap:8px}.m{padding:8px 12px;border-radius:14px;max-width:85%;font-size:14px;overflow-wrap:anywhere}.b{background:#fff;border:1px solid #cfe7f7;align-self:flex-start}.u{background:#2563EB;color:#fff;align-self:flex-end}" +
      ".cam,.ask{padding:8px 12px;font-size:13px}.cam{background:#e3f8fb;color:#0B1F3A}.ask{background:#fff8e1}.ask button,.s{background:#2563EB;color:#fff;border-radius:10px;padding:8px 14px;margin-inline-end:6px}" +
      "form{display:flex;gap:8px;padding:10px}input{flex:1;min-width:0;border:1px solid #bcd6ea;border-radius:10px;padding:8px 10px;font-size:14px}</style>" +
      '<div class="w" part="wrap"><section class="p" hidden aria-label="Hear Me assistant"><header><div class="a">' + avatar() + '</div><b>Hear Me<small></small></b><button class="x" aria-label="Close">×</button></header>' +
      '<video hidden autoplay playsinline muted></video><div class="log" role="log" aria-live="polite"></div>' +
      '<button class="cam" type="button"></button><div class="ask" hidden><p></p><button class="yes" type="button"></button><button class="no" type="button"></button></div>' +
      '<form><input autocomplete="off"><button class="s"></button></form></section><button class="fab" aria-label="Open Hear Me assistant">' + avatar() + "</button></div>";
    function $(s) { return root.querySelector(s); }
    var panel = $(".p"), log = $(".log"), video = $("video"), cam = $(".cam"), ask = $(".ask"), input = $("input"), stream = null, pending = false;
    function t(en, ar) { return api.lang === "ar" ? ar : en; }
    function add(text, who) { var d = document.createElement("div"); d.className = "m " + who; d.textContent = text; log.appendChild(d); log.scrollTop = log.scrollHeight; }
    function labels() {
      host.dir = api.lang === "ar" ? "rtl" : "ltr"; panel.dir = host.dir;
      $("small").textContent = t("Demo assistant", "مساعد تجريبي");
      cam.textContent = stream ? t("⏹ Turn camera off", "⏹ إيقاف الكاميرا") : t("📷 Open camera", "📷 فتح الكاميرا");
      $(".ask p").textContent = t("Allow Hear Me to open your camera? Video stays on this device.", "هل تسمح لـ Hear Me بفتح الكاميرا؟ يبقى الفيديو على جهازك.");
      $(".yes").textContent = t("Allow", "سماح"); $(".no").textContent = t("Not now", "ليس الآن");
      input.placeholder = t("Type a message…", "اكتب رسالة…"); $(".s").textContent = t("Send", "إرسال");
    }
    function stop() { if (stream) stream.getTracks().forEach(function (x) { x.stop(); }); stream = null; video.srcObject = null; video.hidden = true; labels(); }
    function toggle(open) {
      panel.hidden = !open; $(".fab").hidden = open;
      if (open) { labels(); if (!log.children.length) add("Hi", "b"); input.focus(); } else { pending = false; ask.hidden = true; stop(); }
    }
    $(".fab").onclick = function () { toggle(true); };
    $(".x").onclick = function () { toggle(false); };
    cam.onclick = function () { if (stream) stop(); else ask.hidden = false; };
    $(".no").onclick = function () { ask.hidden = true; };
    $(".yes").onclick = function () {
      ask.hidden = true; if (pending) return; pending = true;
      var fail = function () { pending = false; add(t("I couldn't open the camera here. Allow it in your browser, or open this page directly over https or localhost.", "تعذر فتح الكاميرا هنا. اسمح بها من المتصفح أو افتح الصفحة مباشرة عبر https أو localhost."), "b"); };
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return fail();
      navigator.mediaDevices.getUserMedia({ video: true, audio: false }).then(function (s) {
        if (!pending || panel.hidden) { s.getTracks().forEach(function (x) { x.stop(); }); return; }
        pending = false; stream = s; video.srcObject = s; video.hidden = false; labels();
      }, fail);
    };
    $("form").onsubmit = function (e) {
      e.preventDefault(); var v = input.value.trim(); if (!v) return; add(v, "u"); input.value = "";
      Promise.resolve().then(function () { return api.onMessage(v); }).then(function (r) { add(String(r), "b"); }, function () { add(t("Something went wrong.", "حدث خطأ ما."), "b"); });
    };
    api.open = function () { toggle(true); };
    api.setLang = function (l) { api.lang = l; labels(); };
    labels();
  }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
