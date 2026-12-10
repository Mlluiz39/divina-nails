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

## Netlify

O [netlify.toml](netlify.toml) publica a raiz do repositório. Para deploy contínuo, conecte a branch `main` e deixe o comando de build em branco.
