const HTML = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>How to verify Your Photokeep Photos?</title>
  <link rel="icon" type="image/png" href="data:image/png;base64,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">
  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" defer></script>
  <style>
    :root {
      color-scheme: light;
      --bg: #f5f7fb;
      --panel: #ffffff;
      --panel-soft: #f9fafb;
      --ink: #18202c;
      --muted: #667085;
      --line: #d9dee7;
      --accent: #1f7a5a;
      --accent-dark: #166045;
      --accent-soft: #e7f4ee;
      --danger: #b42318;
      --shadow: 0 18px 52px rgba(18, 27, 38, 0.08);
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      min-height: 100vh;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: var(--bg);
      color: var(--ink);
    }

    main {
      width: min(980px, calc(100vw - 32px));
      margin: 0 auto;
      padding: 52px 0;
    }

    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 24px;
      align-items: end;
      margin-bottom: 26px;
    }

    .eyebrow {
      margin: 0 0 8px;
      color: var(--accent);
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    h1 {
      margin: 0 0 10px;
      max-width: 760px;
      font-size: clamp(30px, 5vw, 48px);
      line-height: 1.08;
      font-weight: 780;
      letter-spacing: 0;
    }

    .subtitle {
      margin: 0;
      max-width: 720px;
      color: var(--muted);
      font-size: 16px;
      line-height: 1.65;
    }

    .trust {
      display: grid;
      gap: 8px;
      min-width: 230px;
      color: #344054;
      font-size: 13px;
    }

    .trust span {
      display: block;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: #fff;
      padding: 10px 12px;
    }

    .steps {
      display: grid;
      grid-template-columns: minmax(0, 1.25fr) minmax(300px, 0.75fr);
      gap: 18px;
      align-items: start;
    }

    .panel {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      box-shadow: var(--shadow);
    }

    .panel-header {
      display: flex;
      gap: 12px;
      align-items: flex-start;
      border-bottom: 1px solid var(--line);
      padding: 20px 22px;
    }

    .step-number {
      display: inline-grid;
      place-items: center;
      width: 30px;
      height: 30px;
      flex: 0 0 30px;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent-dark);
      font-weight: 800;
    }

    h2 {
      margin: 0;
      font-size: 18px;
      line-height: 1.35;
      letter-spacing: 0;
    }

    .panel-note {
      margin: 4px 0 0;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.55;
    }

    .panel-body {
      padding: 22px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      font-size: 14px;
      font-weight: 700;
    }

    .row {
      display: flex;
      gap: 10px;
      align-items: stretch;
    }

    input {
      width: 100%;
      min-height: 46px;
      border: 1px solid #c8d0dc;
      border-radius: 6px;
      padding: 0 13px;
      font-size: 15px;
      color: var(--ink);
      outline: none;
      background: #fff;
    }

    input:focus {
      border-color: var(--accent);
      box-shadow: 0 0 0 3px rgba(31, 122, 90, 0.14);
    }

    button,
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 46px;
      border: 0;
      border-radius: 6px;
      padding: 0 18px;
      font-size: 15px;
      font-weight: 750;
      color: #fff;
      background: var(--accent);
      cursor: pointer;
      text-decoration: none;
      white-space: nowrap;
    }

    button:hover,
    .button:hover {
      background: var(--accent-dark);
    }

    button:disabled {
      cursor: wait;
      opacity: 0.62;
    }

    .button.secondary {
      width: 100%;
      color: var(--accent-dark);
      background: var(--accent-soft);
    }

    .button.secondary:hover {
      background: #d9ede4;
    }

    .turnstile {
      min-height: 65px;
      margin: 16px 0 0;
    }

    .message {
      min-height: 22px;
      margin-top: 14px;
      color: var(--muted);
      font-size: 14px;
      line-height: 1.55;
    }

    .message.error {
      color: var(--danger);
    }

    .result {
      display: none;
      margin-top: 18px;
      border-top: 1px solid var(--line);
      padding-top: 18px;
    }

    .result.visible {
      display: block;
    }

    dl {
      display: grid;
      grid-template-columns: minmax(110px, 170px) 1fr;
      gap: 10px 14px;
      margin: 0 0 18px;
      font-size: 14px;
    }

    dt {
      color: var(--muted);
    }

    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }

    .download-warning {
      margin: 16px 0;
      border: 1px solid #f1d1a6;
      border-radius: 8px;
      background: #fff8ed;
      color: #7a4a12;
      padding: 12px 14px;
      font-size: 13px;
      line-height: 1.55;
    }

    .guide {
      display: grid;
      gap: 14px;
      margin: 0 0 18px;
      padding: 0;
      list-style: none;
      color: #344054;
      font-size: 14px;
      line-height: 1.55;
    }

    .guide li {
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--panel-soft);
      padding: 12px 13px;
    }

    .privacy {
      border-top: 1px solid var(--line);
      margin-top: 18px;
      padding-top: 18px;
      color: var(--muted);
      font-size: 13px;
      line-height: 1.55;
    }

    @media (max-width: 820px) {
      main {
        width: min(100vw - 24px, 760px);
        padding: 28px 0;
      }

      .hero,
      .steps {
        grid-template-columns: 1fr;
      }

      .trust {
        min-width: 0;
      }
    }

    @media (max-width: 560px) {
      .panel-header,
      .panel-body {
        padding: 18px;
      }

      .row {
        flex-direction: column;
      }

      button {
        width: 100%;
      }

      dl {
        grid-template-columns: 1fr;
        gap: 4px;
      }

      dd {
        margin-bottom: 8px;
      }
    }
  </style>
</head>
<body>
  <main>
    <section class="hero">
      <div>
        <p class="eyebrow">Photokeep encrypted originals</p>
        <h1>How to verify Your Photokeep Photos?</h1>
        <p class="subtitle">Enter a Photo ID to download the encrypted original file. Use Photokeep Verifier with your personal key to decrypt and preview it on your own device.</p>
      </div>
      <div class="trust" aria-label="Privacy notes">
        <span>Encrypted file download</span>
        <span>Local verification workflow</span>
        <span>Your key is never entered here</span>
      </div>
    </section>

    <section class="steps">
      <section class="panel">
        <div class="panel-header">
          <span class="step-number">1</span>
          <div>
            <h2>Download the encrypted file</h2>
            <p class="panel-note">Paste the Photo ID from Photokeep and complete verification to create a short-lived download link.</p>
          </div>
        </div>
        <div class="panel-body">
          <form id="lookup-form">
            <label for="photo-id">Photo ID</label>
            <div class="row">
              <input id="photo-id" name="photo_id" autocomplete="off" placeholder="For example: 8f3a...">
              <button id="lookup-button" type="submit">Find File</button>
            </div>
            <div id="lookup-turnstile" class="turnstile"></div>
            <div id="message" class="message"></div>
          </form>

          <section id="result" class="result" aria-live="polite">
            <dl>
              <dt>Photo ID</dt><dd id="r-photo-id"></dd>
              <dt>Media type</dt><dd id="r-media-type"></dd>
              <dt>File name</dt><dd id="r-file-name"></dd>
              <dt>Live Photo</dt><dd id="r-live"></dd>
              <dt>Encrypted size</dt><dd id="r-size"></dd>
              <dt>Created</dt><dd id="r-created"></dd>
              <dt>Duration</dt><dd id="r-duration"></dd>
            </dl>

            <div class="download-warning">This download is still encrypted. Keep it private and use Photokeep Verifier plus your personal key to view the original.</div>
            <button id="download-button" type="button">Download Encrypted File</button>
          </section>
        </div>
      </section>

      <aside class="panel">
        <div class="panel-header">
          <span class="step-number">2</span>
          <div>
            <h2>Verify with Photokeep Verifier</h2>
            <p class="panel-note">After downloading the encrypted file, use the desktop verifier released on GitHub.</p>
          </div>
        </div>
        <div class="panel-body">
          <ul class="guide">
            <li>Download and install Photokeep Verifier for macOS or Windows.</li>
            <li>Open Photokeep app -> Account -> My Key, tap Copy, then paste it into the verifier.</li>
            <li>Select the encrypted file you downloaded here and preview or save the decrypted result locally.</li>
          </ul>
          <a class="button secondary" href="__VERIFIER_RELEASE_URL__" target="_blank" rel="noopener">Download Photokeep Verifier</a>
          <p class="privacy">This page only helps retrieve the encrypted original. Decryption happens in Photokeep Verifier on your device.</p>
        </div>
      </aside>
    </section>
  </main>

  <script>
    const siteKey = "__TURNSTILE_SITE_KEY__";
    const form = document.querySelector("#lookup-form");
    const input = document.querySelector("#photo-id");
    const lookupButton = document.querySelector("#lookup-button");
    const downloadButton = document.querySelector("#download-button");
    const result = document.querySelector("#result");
    const message = document.querySelector("#message");
    const lookupTurnstile = document.querySelector("#lookup-turnstile");
    let lookupWidget;
    let currentPhotoId = "";
    let currentDownloadToken = "";

    window.onloadTurnstileCallback = () => {};

    function renderTurnstile() {
      if (!window.turnstile) {
        setTimeout(renderTurnstile, 80);
        return;
      }

      lookupWidget = turnstile.render("#lookup-turnstile", { sitekey: siteKey });
    }

    window.addEventListener("load", renderTurnstile);

    function setMessage(text, isError = false) {
      message.textContent = text;
      message.classList.toggle("error", isError);
    }

    function setBusy(button, busy, text) {
      button.disabled = busy;
      if (text) button.textContent = text;
    }

    function getToken(widget) {
      const token = turnstile.getResponse(widget);
      if (!token) throw new Error("Please complete the verification first.");
      return token;
    }

    function formatBytes(bytes) {
      const size = Number(bytes || 0);
      if (!Number.isFinite(size) || size <= 0) return "0 B";
      const units = ["B", "KB", "MB", "GB", "TB"];
      let value = size;
      let unit = 0;
      while (value >= 1024 && unit < units.length - 1) {
        value /= 1024;
        unit += 1;
      }
      return value.toFixed(value >= 10 || unit === 0 ? 0 : 1) + " " + units[unit];
    }

    function formatDuration(duration) {
      const seconds = Number(duration || 0);
      if (!Number.isFinite(seconds) || seconds <= 0) return "0 seconds";
      return seconds === 1 ? "1 second" : seconds + " seconds";
    }

    function fillResult(photo) {
      document.querySelector("#r-photo-id").textContent = photo.photo_id;
      document.querySelector("#r-media-type").textContent = photo.media_type;
      document.querySelector("#r-file-name").textContent = photo.file_name;
      document.querySelector("#r-live").textContent = photo.is_live_photo === 1 ? "Yes" : "No";
      document.querySelector("#r-size").textContent = formatBytes(photo.encrypted_original_size);
      document.querySelector("#r-created").textContent = photo.creation_date || "-";
      document.querySelector("#r-duration").textContent = formatDuration(photo.duration);
      result.classList.add("visible");
    }

    function showLookupTurnstile(show) {
      lookupTurnstile.style.display = show ? "block" : "none";
    }

    input.addEventListener("input", () => {
      if (result.classList.contains("visible")) {
        result.classList.remove("visible");
        currentPhotoId = "";
        currentDownloadToken = "";
        showLookupTurnstile(true);
        setMessage("Photo ID changed. Please verify and search again.");
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const photoId = input.value.trim();
      if (!photoId) {
        setMessage("Please enter a Photo ID.", true);
        return;
      }

      let token;
      try {
        token = getToken(lookupWidget);
      } catch (err) {
        setMessage(err.message, true);
        return;
      }

      setBusy(lookupButton, true, "Searching");
      setMessage("Looking up encrypted file information...");
      result.classList.remove("visible");
      currentDownloadToken = "";

      try {
        const resp = await fetch("/api/photos/" + encodeURIComponent(photoId) + "/info", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ turnstile_token: token })
        });
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) throw new Error(data.error || "File lookup failed.");
        currentPhotoId = data.photo_id;
        currentDownloadToken = resp.headers.get("x-download-token") || "";
        fillResult(data);
        showLookupTurnstile(false);
        setMessage("File found. You can download it for the next 10 minutes without another verification.");
      } catch (err) {
        setMessage(err.message, true);
        showLookupTurnstile(true);
      } finally {
        if (!currentDownloadToken) turnstile.reset(lookupWidget);
        setBusy(lookupButton, false, "Find File");
      }
    });

    downloadButton.addEventListener("click", async () => {
      if (!currentPhotoId) return;
      if (!currentDownloadToken) {
        setMessage("The download token has expired. Please search again.", true);
        return;
      }

      const link = document.createElement("a");
      link.href = "/api/photos/" + encodeURIComponent(currentPhotoId) + "/download?download_token=" + encodeURIComponent(currentDownloadToken);
      link.target = "_blank";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();

      setMessage("Download request started.");
    });
  </script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/healthz") {
      return Response.json({ status: "ok" });
    }

    if (url.pathname.startsWith("/api/photos/")) {
      return proxyAPI(request, env);
    }

    if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
      const html = HTML
        .replaceAll("__TURNSTILE_SITE_KEY__", env.TURNSTILE_SITE_KEY || "")
        .replaceAll("__VERIFIER_RELEASE_URL__", env.VERIFIER_RELEASE_URL || "https://github.com/Photokeep/photokeep-verifier/releases/latest");

      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store"
        }
      });
    }

    return new Response("Not Found", { status: 404 });
  }
};

async function proxyAPI(request, env) {
  if (request.method !== "POST" && request.method !== "GET") {
    return Response.json({ error: "method not allowed" }, { status: 405 });
  }

  const incoming = new URL(request.url);
  if (!env.API_BASE_URL) {
    return Response.json({ error: "API_BASE_URL is not configured" }, { status: 500 });
  }

  const targetBase = new URL(env.API_BASE_URL);
  const target = new URL(incoming.pathname + incoming.search, targetBase);
  const headers = new Headers(request.headers);
  headers.delete("Host");

  return fetch(target, {
    method: request.method,
    headers,
    body: request.method === "GET" ? undefined : request.body,
    redirect: "manual"
  });
}
