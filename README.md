# Morgenstern & Passos

**Duas trajetórias, um propósito.**

Landing page editorial para reunir as trajetórias acadêmicas, áreas de pesquisa e contatos profissionais de Daiane Morgenstern e Gabriel Passos.

## Tecnologias
- HTML5 semântico
- CSS3 responsivo
- JavaScript vanilla
- Google Fonts (Playfair Display + DM Sans)
- GitHub Pages

## Estrutura
```text
assets/
  icons/favicon.svg
  images/daiane.webp
  images/gabriel.webp
css/style.css
js/main.js
index.html
```

## Executar localmente
Abra `index.html` no navegador ou inicie um servidor estático na raiz:
```bash
python -m http.server 8000
```
Acesse `http://localhost:8000`.

## Publicar no GitHub Pages
1. Crie um repositório público chamado `morgenstern-passos` na conta/organização desejada.
2. Envie todo o conteúdo deste projeto para a raiz do repositório.
3. Em **Settings → Pages**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/ (root)`, depois salve.
5. O endereço inicial será `https://SEU-USUARIO.github.io/morgenstern-passos/`.

## Domínio próprio
Para usar um domínio próprio, configure-o em **Settings → Pages → Custom domain**. Depois, configure no provedor DNS os registros indicados pelo GitHub Pages. Mantenha o domínio como configuração do repositório; não é necessário alterar os caminhos relativos desta página.

## Atualizações
Edite os textos e links diretamente em `index.html`. As fotografias estão em `assets/images/`. Para atualizar os contatos, procure a seção correspondente ao perfil e substitua os links.

## Observações
- Os links de ORCID, Lattes, Instagram e e-mail foram inseridos conforme as informações fornecidas.
- O site não possui backend nem coleta dados.
- As fontes são carregadas do Google Fonts; se indisponíveis, há fontes alternativas locais.
