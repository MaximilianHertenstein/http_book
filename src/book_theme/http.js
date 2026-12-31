// Nachgebaute Server für den Mini-Browser aus mini-browser.js.
// Die Schreibweisen für Markdown stehen in der README.
(() => {
  const { createBrowser, addPage, addRequest } = window.miniBrowser;
  const escapeHtml = (text) => text.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

  const page = (title, body) => `<!DOCTYPE html>
<html lang="en">
  <title>${title}</title>
  ${body}
</html>`;

  // "METHODE Pfad": (Query-Parameter) => [Statuscode, HTML-Code] oder bei einer Weiterleitung [303, '', Adresse]
  const thanks = () => [201, '<h1>Thank you for signing up</h1>'];
  const github = {
    'GET /': () => [200, page('GitHub', '<h1>GitHub</h1>\n  <a href="/login">Sign in</a>')],
    'GET /login': () => [200, page('Sign in to GitHub', '<h1>Sign in to GitHub</h1>')],
  };
  const servers = {
    'github.com': github,
    'www.github.com': github,
    'hypermedia.systems': {
      'GET /': () => [200, page('Sign up', `<h1>Sign up</h1>
  <form action="/signUpForNewsletter" method="post">
    <input name="email" value="" />
    <button type="submit">Sign up</button>
  </form>`)],
      'POST /': thanks,
      'POST /signUpForNewsletter': thanks,
    },
    'www.google.com': {
      'GET /search': (query) => [200, page('Google', `<h1>Suchergebnisse für ${escapeHtml(query.get('q') ?? '')}</h1>`)],
    },
    'localhost:8080': {
      'GET /': () => [200, page('Mein Server', '<h1>Mein HTTP-Server</h1>\n  <a href="/login">Login</a>')],
      'GET /login': () => [200, page('Login', '<h1>Login</h1>')],
      'POST /order': () => [303, '', '/thanks'],
      'GET /thanks': () => [200, page('Order', '<h1>Thank you for your order</h1>')],
      'GET /fehler': () => { throw new Error('absichtlicher Fehler'); },
    },
  };
  const reasons = { 200: 'OK', 201: 'Created', 303: 'See Other', 404: 'Not Found', 405: 'Method Not Allowed', 500: 'Internal Server Error' };

  const findAnswer = (routes, { method, url }) => {
    const route = routes[`${method} ${url.pathname}`];
    if (!route) {
      const otherMethod = Object.keys(routes).some((key) => key.endsWith(` ${url.pathname}`));
      return otherMethod ? [405, '<h1>405 Method Not Allowed</h1>'] : [404, '<h1>404 Not Found</h1>'];
    }
    try {
      return route(url.searchParams);
    } catch {
      return [500, '<h1>500 Internal Server Error</h1>'];
    }
  };

  const answer = (request) => {
    const routes = servers[request.url.host];
    if (!routes) {
      throw new Error(`Der Server ${request.url.host} wurde nicht gefunden. In diesem Buch gibt es nur: ${Object.keys(servers).join(', ')}.`);
    }
    const [status, text, location] = findAnswer(routes, request);
    const headers = [location ? ['location', location] : ['content-type', 'text/html; charset=utf-8']];
    return { status, reason: reasons[status], headers, text };
  };

  const start = () => {
    for (const place of document.querySelectorAll('.http-browser')) {
      place.append(createBrowser(answer, place.dataset.url).node);
    }

    for (const block of document.querySelectorAll('code.http-page')) {
      const browser = createBrowser(answer);
      const host = Object.keys(servers).find((name) => block.classList.contains(name));
      block.parentElement.after(browser.node);
      addPage(block, browser, host);
    }

    for (const block of document.querySelectorAll('code.http-request')) {
      addRequest(block, createBrowser(answer));
    }
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
