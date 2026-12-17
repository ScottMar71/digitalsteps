const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Something went wrong · Digital Steps</title>
  <style>
    :root { color-scheme: light; }
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; display: grid; align-items: center; padding: 3rem 1.25rem; background: #fff; color: #334155; font-family: "Segoe UI", sans-serif; font-size: 1.0625rem; line-height: 1.6; }
    main { width: min(40rem, 100%); margin: 0 auto; }
    .lockup { display: flex; align-items: center; gap: 0.7rem; color: #0f172a; text-decoration: none; }
    svg { width: 2rem; height: auto; display: block; }
    .word { font-weight: 700; letter-spacing: -0.03em; font-size: 1.125rem; }
    .eyebrow { margin: 1.5rem 0 0; color: #0f766e; font-size: 0.75rem; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; }
    h1 { margin: 0.6rem 0 0; color: #0f172a; font-size: clamp(2rem, 5vw, 3rem); letter-spacing: -0.03em; line-height: 1.1; }
    p { max-width: 36rem; }
    a, button { display: inline-flex; align-items: center; min-height: 2.85rem; margin: 0.4rem 0.6rem 0 0; padding: 0 1rem; border-radius: 6px; font: inherit; font-weight: 650; text-decoration: none; cursor: pointer; }
    button { border: 1px solid #0f172a; background: #0f172a; color: #fff; }
    a { border: 1px solid #e2e8f0; color: #0f172a; }
    :focus-visible { outline: 3px solid #0d9488; outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <a class="lockup" href="/">
      <svg viewBox="0 0 222 206" aria-hidden="true">
        <path fill="#0F172A" d="M0 206V153H53V103H107V52H222V206Z"></path>
        <rect fill="#0D9488" x="160" y="0" width="62" height="53"></rect>
      </svg>
      <span class="word">Digital Steps</span>
    </a>
    <p class="eyebrow">Error</p>
    <h1>Something went wrong on our side.</h1>
    <p>Please try again. If it continues, email <a href="mailto:support@digital-steps.co.uk">support@digital-steps.co.uk</a>.</p>
    <p>
      <button type="button" onclick="location.reload()">Try again</button>
      <a href="/">Back to the homepage</a>
    </p>
  </main>
</body>
</html>`;

export function GET() {
  return new Response(html, {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
