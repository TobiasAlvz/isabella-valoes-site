import {createServer} from 'vite';
import React from 'react';
import {renderToString} from 'react-dom/server';
import {MemoryRouter} from 'react-router-dom';
import {HelmetProvider} from 'react-helmet-async';
import assert from 'node:assert/strict';

const routes = ['/', '/escritorio', '/equipe', '/atuacao', '/como-funciona', '/conteudos', '/duvidas-frequentes', '/contato', '/politica-de-privacidade', '/rota-inexistente', ...['aposentadorias','bpc-loas','auxilio-doenca','pensao-por-morte','salario-maternidade','auxilio-acidente','beneficio-negado','planejamento-previdenciario','inexistente'].map(s => '/atuacao/' + s)];
const server = await createServer({server: {middlewareMode: true}, appType: 'custom'});
try {
  const {default: App} = await server.ssrLoadModule('/src/App.tsx');
  for (const path of routes) {
    const html = renderToString(React.createElement(HelmetProvider, null, React.createElement(MemoryRouter, {initialEntries: [path]}, React.createElement(App))));
    assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, path + ': H1');
    assert.ok(!html.includes('href="#"'), path + ': placeholder link');
    assert.ok(html.includes('OAB/PE 61.641'), path + ': identificação profissional');
    assert.ok(html.includes('Atendimento online em todo o Brasil'), path + ': atendimento nacional');
    assert.ok(html.includes('iv-floating-whatsapp') && html.includes('https://wa.me/5587991388383'), path + ': WhatsApp flutuante');
    if (path === '/' || path === '/contato') {
      assert.equal((html.match(/class="iv-review-card"/g) ?? []).length, 3, path + ': três trechos sem chave');
      assert.equal(new Set(html.match(/https:\/\/maps\.app\.goo\.gl\/\w+/g)).size, 3, 'originais');
      assert.ok(html.includes('16/12/2026') && html.includes('291') && html.includes('5,0'), 'resumo datado');
      assert.ok(!html.includes('<iframe') && !html.includes('Perfil oficial do escritório'), 'mapa recolhido');
    }
    if (path === '/') {
      assert.ok(/iv-hero-coverage[^>]*>[\s\S]*?<strong>Atendimento online em todo o Brasil<\/strong>/.test(html), 'Atendimento nacional destacado no hero');
      assert.ok(html.includes('https://www.instagram.com/isabellavaloes.adv/') && html.includes('18072152815945815'), 'Instagram');
      assert.ok(html.includes('ChIJZX01w4MXpwcR6JYsUhNvr4g'), 'Perfil Google');
    }
    if (path === '/contato') assert.ok(html.includes('https://wa.me/5587991388383') && html.includes('Rua do Caroá') && html.includes('Rua Padre José de Anchieta'));
    if (path === '/rota-inexistente') assert.ok(html.includes('Página não encontrada'));
    console.log(path, 'OK');
  }
} finally {
  await server.close();
}
