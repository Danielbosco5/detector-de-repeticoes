'use strict';

function exigir(condicao, mensagem) {
  if (!condicao) throw Error(mensagem);
}

function lista(valor, nome, limite = 1000) {
  exigir(Array.isArray(valor) && valor.length > 0 && valor.length <= limite,
    nome + ' deve ter de 1 a ' + limite + ' itens.');
  return valor;
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function porcentagem(valor) {
  return (100 * valor).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) + '%';
}

function analisar({textos,grupo,limiar}) {
  exigir(Number.isInteger(grupo) && grupo >= 1 && grupo <= 10,'Use grupos de 1 a 10 palavras.');
  exigir(Number.isFinite(limiar) && limiar >= 0 && limiar <= 1,'Limiar deve estar entre 0 e 1.');
  exigir(lista(textos,'Textos',200).length >= 2 && textos.every(texto),'Informe pelo menos dois textos.');
  const conjuntos = textos.map((frase,i) => {
    const palavras = frase.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').match(/[\p{L}\p{N}]+/gu) || [];
    exigir(palavras.length >= grupo,'O texto ' + (i + 1) + ' tem poucas palavras. Reduza o grupo.');
    const termos = new Set();
    for (let j = 0; j <= palavras.length - grupo; j++) termos.add(palavras.slice(j,j + grupo).join(' '));
    return termos;
  });
  const pares = [];
  for (let i = 0; i < conjuntos.length; i++) {
    for (let j = i + 1; j < conjuntos.length; j++) {
      const a = conjuntos[i];
      const b = conjuntos[j];
      const menor = a.size <= b.size ? a : b;
      const maior = menor === a ? b : a;
      let comuns = 0;
      for (const termo of menor) if (maior.has(termo)) comuns++;
      const indice = comuns / (a.size + b.size - comuns);
      pares.push({a:i + 1,b:j + 1,indice,comuns});
    }
  }
  pares.sort((a,b) => b.indice - a.indice);
  return {
    indicadores:[['Revisar',pares.filter(p => p.indice >= limiar).length],['Pares',pares.length],['Textos',textos.length]],
    barras:pares.slice(0,5).map(p => [p.a + ' × ' + p.b,p.indice,porcentagem(p.indice)]),
    colunas:['Texto A','Texto B','Jaccard','Em comum','Revisar'],
    linhas:pares.map(p => [p.a,p.b,porcentagem(p.indice),p.comuns,p.indice >= limiar ? 'Sim' : 'Não'])
  };
}

if (typeof module !== 'undefined') module.exports = analisar;
