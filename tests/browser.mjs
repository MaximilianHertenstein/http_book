// Prüft die nachgebauten Server, Links, Formulare und eigene Anfragen: mdbook build && node tests/browser.mjs
import assert from 'node:assert/strict';
import { testBook } from './firefox.mjs';

await testBook(async ({ open, inPage, until, setCode, clickButton, visit, messages, tab }) => {
  const PAGE = 'code.http-page';
  const click = (selector) => inPage((selector) => document.querySelector('.http-window iframe').contentDocument.querySelector(selector).click(), selector);
  const loaded = (selector) => until(/true/, (selector) => Boolean(document.querySelector('.http-window iframe').contentDocument?.querySelector(selector)), selector);

  await open('statuscodes.html');
  await visit('http://localhost:8080/login');
  await until(/HTTP\/1\.1 200 OK/, messages);
  await until(/^Login$/, tab);
  await visit('http://localhost:8080/gibtsnicht');
  await until(/HTTP\/1\.1 404 Not Found/, messages);
  await until(/^localhost:8080\/gibtsnicht$/, tab);
  await visit('http://localhost:8080/fehler');
  await until(/HTTP\/1\.1 500 Internal Server Error/, messages);
  await visit('gibtsnicht.de');
  await until(/Der Server gibtsnicht\.de wurde nicht gefunden/, messages);

  await open('links.html');
  await loaded('a');
  await click('a');
  await until(/GET \/login HTTP\/2\nHost: github\.com[^]*HTTP\/2 200/, messages);

  // Sprungmarken lösen keine Anfrage aus.
  await setCode(PAGE, '<a href="#unten">Nach unten</a><div style="height: 900px"></div><p id="unten">Unten</p><div style="height: 900px"></div>');
  await clickButton(PAGE, 'Seite im Browser laden');
  await loaded('#unten');
  await click('a');
  assert.equal(await inPage(() => Math.round(document.querySelector('.http-window iframe').contentDocument.getElementById('unten').getBoundingClientRect().top)), 0);
  assert.equal(await inPage(() => document.querySelector('.http-messages').hidden), true);

  await open('formulare.html');
  await loaded('input');
  await inPage(() => { document.querySelector('.http-window iframe').contentDocument.querySelector('input').value = 'joe@example.com'; });
  await click('button');
  await until(/POST \/signUpForNewsletter[^]*\n\nemail=joe%40example\.com[^]*HTTP\/2 201/, messages);

  await open('methoden.html');
  await clickButton('code.http-request', 'Anfrage abschicken');
  await until(/HTTP\/2 200\n[^]*Sign in to GitHub/, () => document.querySelector('.http-response-only').querySelectorAll('.http-text')[1].textContent);
  await setCode('code.http-request', 'GET /login HTTP/2');
  await clickButton('code.http-request', 'Anfrage abschicken');
  await until(/Es fehlt der Header Host/, () => document.querySelector('.http-response-only').textContent);
});
