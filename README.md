# Detector de Repetições

Identifique pares de textos quase repetidos antes de separar os dados de treino e avaliação.

[**Abrir demonstração**](https://danielbosco5.github.io/detector-de-repeticoes/) · [Ver dados fictícios](exemplo.json) · [Ver algoritmo](analise.js)

## Experimente

Escolha o tamanho dos grupos de palavras e o limiar de similaridade entre 0 e 1. Use **Analisar** para recalcular e **Baixar resultado** para salvar o relatório completo em JSON.

### Resultado do exemplo

Indicador | Valor
---|---:
Revisar | 4
Pares | 15
Textos | 6

## Como funciona

Cada texto vira um conjunto de grupos consecutivos de palavras após normalização de acentos, caixa e pontuação. A semelhança de Jaccard é a razão entre interseção e união desses conjuntos. IDs correspondem às posições dos textos, começando em 1. São aceitos de 2 a 200 textos.

A comparação usa palavras consecutivas. O relatório indica candidatos para revisão e preserva os textos originais na entrada.

## Executar localmente

Baixe o repositório e abra `index.html` no navegador. A página lê arquivos JSON de até 2 MB e exibe até 150 linhas na tabela. O cálculo roda no seu dispositivo, sem chaves de API ou dependências externas.

Para rodar os testes e reproduzir o exemplo pelo terminal, use Node.js 20 ou superior.

```sh
node --test teste.cjs
node -e "console.table(require('./analise.js')(require('./exemplo.json')).linhas)"
```

[Outros projetos de IA de Daniel Bosco](https://github.com/Danielbosco5#ferramentas-de-ia)
