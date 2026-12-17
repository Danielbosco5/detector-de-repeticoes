const assert = require('node:assert/strict');
const test = require('node:test');
const analisar = require('./analise.js');
const exemplo = require('./exemplo.json');

test('Exemplo reproduzível e validação de entrada', () => {
  const resultado = analisar(exemplo);
  assert.equal(resultado.indicadores.length, 3);
  assert.ok(resultado.linhas.length > 0);
  assert.ok(resultado.linhas.every(linha => linha.length === resultado.colunas.length));
  assert.ok(resultado.barras.every(([, valor]) => Number.isFinite(valor) && valor >= 0));
  assert.throws(() => analisar({}));
});

test('Casos de referência e limites do cálculo', () => {
  const r = analisar({textos:['Café com leite','cafe com leite!','chá'],grupo:1,limiar:1});
  assert.equal(r.indicadores[0][1],1);
  assert.equal(r.barras[0][1],1);
  assert.throws(() => analisar({textos:['a','b'],grupo:2,limiar:0.5}));
});
