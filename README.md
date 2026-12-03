# Axon Experience

Experiência digital institucional e interativa da Axon.

## Posicionamento

**Uma estrutura completa de crescimento empresarial.**

A experiência apresenta como estratégia, marketing, tecnologia e operação se conectam para apoiar o crescimento das empresas.

## Primeira versão

A branch `development` contém a primeira versão visual e funcional do front-end:

- Abertura e navegação por capítulos.
- Seção interativa de desafios empresariais.
- Exploração dos quatro pilares da Axon.
- Navegação pelo método T3D.
- Etapas de trabalho da estratégia à otimização.
- AXON LAB com simulador de cenários.
- Apresentação conceitual do ecossistema.
- Formulário demonstrativo de diagnóstico.
- Layout desktop e experiência mobile dedicada, criada para toque e navegação por capítulos.
- No mobile: mapa de capítulos, progresso fixo, desafios selecionáveis, pilares expansíveis, navegação T3D, simulador com controles táteis e formulário demonstrativo.

## Tecnologias

- Next.js 16.4.6
- React 19.3.1
- TypeScript
- CSS responsivo

## Publicação na Vercel

- Branch `main`: ambiente de produção.
- Branch `development`: ambiente de preview para revisão.
- O arquivo `vercel.json` declara `framework: nextjs` para garantir a detecção do framework e evitar uma saída estática `public` indevida.
- Com a integração GitHub da Vercel conectada, novos pushes em `development` geram deployments de preview automaticamente.
- O merge do Pull Request aprovado para `main` publica a versão de produção.

## Executar localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Para validar a compilação:

```bash
npm run build
```

## Importante sobre a primeira versão

O AXON LAB realiza cálculos no navegador com as premissas informadas pelo visitante. Os valores são simulações ilustrativas, não previsões nem garantias de desempenho.

O formulário de diagnóstico é apenas demonstrativo nesta versão: ele não envia, armazena ou transmite dados. A integração com Supabase e Axon CRM deve ser implementada após definir o fluxo, as credenciais e as regras de consentimento.

A área do ecossistema apresenta o conceito do Axon CRM; não representa uma integração ativa com o produto.

Não foram incluídos resultados, depoimentos ou métricas de clientes sem validação e autorização.

## Próximas entregas sugeridas

1. Revisão visual e de conteúdo com a equipe Axon.
2. Inserção de logotipo oficial, fotografias e cases autorizados.
3. Integração segura do diagnóstico com Supabase e Axon CRM.
4. Analytics, eventos de conversão e UTMs.
5. Testes de acessibilidade, performance e SEO.
6. Configuração de preview/deploy na Vercel.

## Identidade inicial

- Grafite: `#101A14`
- Verde: `#174C34`
- Verde claro: `#A9D9B9`
- Off-white: `#F1F2ED`

Os tokens de identidade ficam no início de `app/globals.css` para facilitar ajustes após a revisão.