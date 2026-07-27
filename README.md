# Site Institucional — Instituto Silveira (IS Odontologia)

Site estático (HTML5 + CSS3 + JavaScript puro), responsivo, otimizado para SEO e sem dependências de build. Basta abrir os arquivos ou publicar em qualquer hospedagem.

## Estrutura

```
IOS/
├── index.html                     Página inicial
├── quem-somos.html                História, docentes e infraestrutura
├── cursos.html                    Lista de cursos
├── atendimento-clinico.html       Clínica-escola + formulário de triagem
├── contato.html                   Contato, mapa e formulário
├── cursos/                        Landing pages (tráfego pago)
│   ├── implantodontia.html
│   ├── facetas-resinas.html
│   ├── protese-sobre-implante.html
│   └── cirurgia-oral-periodontal.html
├── assets/
│   ├── css/style.css              Design system (cores, tipografia, componentes)
│   ├── js/main.js                 Menu, formulários, WhatsApp, animações
│   └── img/                       Imagens otimizadas (.jpg + .webp) e logo.svg
├── midia/                         Materiais originais (posts e vídeos do WhatsApp)
├── sitemap.xml  ·  robots.txt     SEO
└── README.md
```

## Como editar (sem mexer no código)

Abra `assets/js/main.js` e edite o bloco `CONFIG` no topo:

```js
const CONFIG = {
  whatsapp: '5579999964519',      // número da secretaria (com 55 + DDD, só dígitos)
  formspreeEndpoint: ''           // cole aqui o endpoint do Formspree para receber por e-mail
};
```

### Ativar o envio por e-mail (Formspree)
1. Crie uma conta gratuita em https://formspree.io e um novo formulário.
2. Copie o endpoint (ex.: `https://formspree.io/f/abcdwxyz`).
3. Cole em `formspreeEndpoint` no `CONFIG`.

Com isso, ao enviar qualquer formulário o site **envia por e-mail (Formspree)** e **também abre o WhatsApp** com a mensagem preenchida. Sem o endpoint, funciona só o WhatsApp.

### Trocar textos, turmas e ofertas
Edite diretamente o HTML da página correspondente. As datas das turmas e as ofertas ficam no `index.html`, `cursos.html` e nas páginas dentro de `cursos/`.

### Trocar imagens
Substitua os arquivos em `assets/img/` mantendo o mesmo nome, ou aponte o `src` da imagem para o novo arquivo. Recomenda-se largura máxima de ~1000px e formato `.webp`/`.jpg` para carregamento rápido.

## Identidade visual
- Azul-marinho `#0A1A2B` · Dourado `#C9A84C` · Azul-médio `#1E3A5F` · Cinza-claro `#F5F5F5`
- Títulos em **Playfair Display**, texto em **Inter** (via Google Fonts).
- Todas as variáveis ficam em `:root` no topo de `assets/css/style.css`.

## Publicação (hospedagem)
Por ser estático, funciona em qualquer serviço:
- **Netlify / Vercel / GitHub Pages**: arraste a pasta ou conecte o repositório.
- **Hospedagem tradicional (cPanel)**: envie todos os arquivos por FTP para a pasta pública.

Antes de publicar, ajuste o domínio nas tags `canonical`, `og:image`, no `sitemap.xml` e no `robots.txt` caso o endereço final seja diferente de `www.institutosilveira.com.br`.

## Google Analytics (futuro)
Cole o snippet do GA antes de `</head>` em cada página (ou peça para automatizar).

## Dados institucionais
IS Odontologia Ltda · CNPJ 59.838.352/0001-63 · Av. Anízio Azevedo, 610, Salgado Filho, Aracaju/SE, CEP 49020-235 · (79) 99996-4519 · cemanoel@hotmail.com
