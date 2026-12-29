# Portfólio Martinelli

Portfólio profissional de Gabriel Martinelli. A página apresenta a transição da análise de negócios para tecnologia, a trajetória profissional, as ferramentas em estudo e os projetos em desenvolvimento.

## Experiência e conteúdo

A página usa navegação por âncoras, atalho para o conteúdo, foco visível, layout responsivo e ilustrações SVG próprias. A assinatura, o farol e o ícone da aba são vetoriais. O site funciona sem servidor de aplicação, banco de dados, formulários, analytics ou fontes externas.

O **Manato** é um sistema de gestão de chamados em desenvolvimento. A arquitetura prevista combina Java e Spring Boot, React e Vite, PostgreSQL e Docker. O cartão não inclui endereço de demonstração. O código do Manato é mantido separadamente.

## Tecnologias

| Camada | Ferramentas e finalidade |
| --- | --- |
| Interface | React e React DOM 19.3.1, HTML semântico, CSS responsivo e SVG |
| Tipos | TypeScript 7.1.2 em modo estrito, @types/react 19.3.4 e @types/react-dom 19.3.0 |
| Desenvolvimento e build | Node.js 24, npm 11 e Vite 8.4.6 |
| Análise estática | Oxlint 1.100.0 com avisos tratados como erros |
| Testes | node:assert/strict, playwright-core 1.66.1 com Microsoft Edge e axe-core 4.14.1 |
| Versionamento | Git e versões de dependências fixadas em package-lock.json |

## Arquitetura do projeto-fonte

- `index.html` define idioma, metadados, título e referência a `sol.svg`.
- `src/main.tsx` monta a página, a navegação, a apresentação, a trajetória e as competências. O contato opcional fica oculto enquanto vazio.
- `src/Projetos.tsx` transforma uma lista tipada em cartões. Cada título pode receber uma URL HTTPS pública aprovada.
- `src/style.css` reúne cores, tipografia, grade e regras responsivas.
- `tsconfig.json`, `package.json` e `package-lock.json` definem compilação, comandos e dependências.
- `check.mjs` executa verificações locais sobre o build de produção.

## Reprodução a partir dos fontes

No Windows, use Node.js 24 e npm 11. Os testes exigem o Microsoft Edge instalado. Execute na raiz do projeto. No PowerShell, use `npm.cmd` se necessário.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run dev
```

Abra o endereço local indicado pelo Vite. Encerre o servidor com Ctrl+C. Para validar uma alteração, gere um novo build antes de executar os testes.

```sh
npm run typecheck
npm run lint
npm run build
npm test
npm run preview
```

O build verifica os tipos e gera `dist/` com caminhos relativos. A prévia usa http://127.0.0.1:4173/. Os testes usam a porta 4174 e cobrem larguras de 320, 390, 768 e 1440 px, conteúdo, links, teclado, foco, rolagem horizontal, erros de execução e verificações automatizadas do axe. Capturas em `test-results/` ficam locais. A avaliação com tecnologias assistivas reais continua necessária para uma auditoria completa.

## Implantação no GitHub Pages

Destino proposto para o projeto `portfolio-martinelli` em `https://manatocode.github.io/portfolio-martinelli/`. A opção `--base ./` mantém CSS, JavaScript e favicon relativos ao HTML. A página única usa fragmentos para navegar entre seções.

### GitHub Actions

Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**. O fluxo em `.github/workflows/pages.yml` roda a cada envio para `main` ou por acionamento manual. Ele instala as versões do lockfile com Node.js 24, verifica lint e tipos, gera o build e envia apenas `dist/` ao Pages. O deploy usa o ambiente `github-pages`. Execute os testes com Edge localmente antes de enviar alterações.

Na primeira implantação, confira o endereço informado pelo job de deploy, o título, o favicon, os estilos e a navegação por âncoras.

### Alternativa por branch

Como alternativa, publique apenas os arquivos de `dist/` na raiz de uma branch de distribuição, junto de um arquivo vazio `.nojekyll`. Em Pages, selecione **Deploy from a branch** e a raiz dessa branch. Desative o fluxo de implantação anterior antes de mudar a origem.

Consulte [caminhos relativos do Vite](https://vite.dev/guide/build.html), [implantação com Vite](https://vite.dev/guide/static-deploy.html), [fontes de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) e [privacidade do e-mail de commit](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address).
