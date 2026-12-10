# Espaço Lucianna Sabino

*Cuide de você, porque você merece.*

Site de manicure, pedicure, spa dos pés e depilação. As fotografias, o rosa das flores e os detalhes dourados vêm das artes do Espaço Lucianna Sabino que fez toda arte.

![Página inicial do Espaço Lucianna Sabino com francesinha, rosas e pérolas](docs/previa.jpg)

## Da escolha ao agendamento

A cliente consulta o preço, escolhe um serviço e sugere data e horário. O formulário prepara a mensagem para o WhatsApp e Lucianna confirma a disponibilidade. Os valores de depilação são informados na conversa.

## Executar localmente

Na raiz do repositório, execute:

```sh
python3 -m http.server 8000
```

Abra [localhost:8000](http://localhost:8000) no navegador.

## Guia de edição

| Para atualizar | Arquivo |
| --- | --- |
| Serviços e preços exibidos nas duas páginas | [catalogo.js](catalogo.js) |
| Página inicial, fotos, pagamentos e contatos | [index.html](index.html) |
| Lista de serviços e ampliação da galeria | [inicio.js](inicio.js) |
| Formulário e mensagem para o WhatsApp | [agendar.html](agendar.html) e [reserva.js](reserva.js) |
| Paleta, tipografia e layout responsivo | [marca.css](marca.css) |
| SEO/GEO (Google e respostas de IA) | Seção abaixo; preços também em `index.html`, `llms.txt`, `llms-full.txt` e no JSON-LD |

## Netlify

O [netlify.toml](netlify.toml) publica a raiz do repositório. Para deploy contínuo, conecte a branch `main` e deixe o comando de build em branco.

## Ser encontrado no Google e citado pelas IAs (SEO + GEO)

O endereço público é <https://espaco-lucianna-sabino.netlify.app/>. Ele é a URL canônica usada em `canonical`, Open Graph, `sitemap.xml`, `robots.txt`, `llms.txt`/`llms-full.txt` e nos dados estruturados (JSON-LD). Se um dia houver domínio próprio, troque essa URL nos mesmos arquivos (busque por `espaco-lucianna-sabino.netlify.app`).

O que já está no site:

| Para Google (SEO) | Para ChatGPT, Claude, Gemini, Perplexity e AI Overviews (GEO) |
| --- | --- |
| Título e descrição com "manicure e pedicure em Diadema", URL canônica, `sitemap.xml` e `robots.txt` | `robots.txt` libera explicitamente GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, Google-Extended, PerplexityBot/User, Applebot-Extended e outros |
| Open Graph/Twitter com `og-image.jpg` (1200×630) para prévia ao compartilhar | [llms.txt](llms.txt) e [llms-full.txt](llms-full.txt): resumo estruturado com nome, serviços, preços, contato e localização, ligados por `<link rel="alternate">` nas duas páginas |
| JSON-LD `NailSalon` com serviços/preços, endereço (Diadema/Canhema, CEP 09941-250), telefones, `sameAs` do Instagram e ação de agendamento | JSON-LD `FAQPage` (perguntas e respostas iguais às visíveis na página) e `HowTo` de agendamento em `agendar.html` |
| Serviços e preços fixos no HTML de `index.html`/`agendar.html` (lidos mesmo sem JavaScript) e seções `#servicos`, `#galeria`, `#perguntas`, `#contato` com âncoras | Respostas curtas e diretas ("Onde fica?", "Quanto custa?"), parágrafo definindo o negócio e passo a passo de agendamento — trechos fáceis de extrair e citar |

Ao mudar preço ou serviço, atualize **todos** juntos: [catalogo.js](catalogo.js), a lista fixa em [index.html](index.html), o JSON-LD, [llms.txt](llms.txt), [llms-full.txt](llms-full.txt) e, se mudar a data, `lastmod` no [sitemap.xml](sitemap.xml).

Passos manuais (fora do código, indispensáveis para ser encontrado e citado):

1. **Google Search Console** (<https://search.google.com/search-console>): cadastre o site, envie o `sitemap.xml` e peça a indexação da página inicial. O arquivo de verificação `google1d1ed808b7097421.html` já está na raiz e publicado — não apague; depois do deploy, clique em "Verificar" no Search Console.
2. **Bing Webmaster Tools** (<https://www.bing.com/webmasters>): envie o mesmo `sitemap.xml`. O Bing alimenta a busca do ChatGPT.
3. **Perfil da Empresa no Google** (<https://www.google.com/business/>): crie/reivindique a ficha "Espaço Lucianna Sabino" como salão de manicure em Diadema, com categoria, serviços e preços, fotos, WhatsApp e Instagram. É o fator mais importante para aparecer no Google Maps e nas AI Overviews locais; nas IAs, nome, cidade e telefone precisam ser **iguais** em todos os lugares (site, ficha, Instagram).
4. Publique com frequência no Instagram (@cristinalucianna) marcando Diadema/Canhema — posts são fontes que buscadores e IAs consultam.

SEO/GEO aumenta muito a chance de aparecer e ser citado, mas nenhum site garante posição ou citação: a indexação leva dias e as respostas das IAs mudam conforme a pergunta.
