# Priscilla Sousa Fotografia

Site do estúdio Priscilla Sousa Fotografia, de Divinópolis – MG.

## Rodando no computador

```bash
npm install
npm run dev
```

Para gerar a versão final, `npm run build`. Os arquivos ficam em `dist/`.

## Onde mexer

- **Textos, ensaios, depoimentos e contatos:** `src/data.ts`
- **Fotos:** `public/fotos/`
- **Seções do site:** `src/App.tsx`
- **Cores e fontes:** `src/index.css`
- **Aviso de privacidade:** `privacidade.html`

## Publicação

Cada envio para a branch `main` publica o site no GitHub Pages automaticamente
(`.github/workflows/deploy.yml`).

Antes de usar no domínio oficial:

- tirar a linha `robots noindex` de `index.html` e `privacidade.html`;
- trocar o endereço da `og:image` em `index.html`;
- preencher o CNPJ/CPF em `privacidade.html`.

## Privacidade e segurança

- O site não tem formulários, cookies, estatísticas nem pixels de publicidade.
- As fontes ficam no próprio site, sem chamadas ao Google Fonts.
- A versão final sai com Content-Security-Policy (definida em `vite.config.ts`).
- Se um dia entrar Google Analytics, Meta Pixel ou formulário, atualizar o aviso de privacidade
  e avaliar a necessidade de um aviso de cookies antes de publicar.

## Autoria

Desenvolvido por [Raphael Muro](https://github.com/RaphaelMuro).

Fotografias e textos: Priscilla Sousa Fotografia. Todos os direitos reservados.
