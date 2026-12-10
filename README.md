# Divina Nails & Beauty

*“Sua beleza merece um cuidado especial.”*

Site do estúdio Divina Nails & Beauty, no Jardim Paulista, em São Paulo. A cliente pode explorar os serviços, comparar valores e levar sua escolha direto para uma conversa com a equipe.

![Página inicial da Divina Nails & Beauty, com a identidade em rosé, a fotografia de manicure e os botões de agendamento e serviços](docs/previa.jpg)

## Do catálogo ao agendamento

1. **Explore os serviços.** O catálogo reúne 22 opções de unhas, depilação e estética. Cada cartão apresenta o valor e a duração. A galeria permite filtrar inspirações e ampliar as fotos.
2. **Escolha um horário.** O botão **Agendar** abre o formulário com o serviço selecionado. A cliente informa nome, data, horário e preferência de profissional. As opções consideram a duração do serviço e o expediente do estúdio, de terça a sábado, das 9h às 19h.
3. **Converse com a equipe.** O site prepara a mensagem no WhatsApp. A cliente revisa e envia o pedido, e a equipe verifica a disponibilidade e confirma a reserva.

## Executar localmente

O projeto usa HTML, CSS e JavaScript e pode ser aberto diretamente pelo arquivo `index.html`. Para navegar com um servidor local, execute os comandos abaixo com o Git e o Python 3 instalados.

```sh
git clone https://github.com/Mlluiz39/divina-nails.git
cd divina-nails
python3 -m http.server 8000
```

Abra [localhost:8000](http://localhost:8000) no navegador.

## Guia de edição

| Para atualizar | Edite |
| --- | --- |
| Apresentação do estúdio, galeria, tabela de preços e contato | [index.html](index.html) |
| Nomes, preços e duração dos serviços no catálogo e no agendamento | [catalogo.js](catalogo.js) |
| Campos do formulário e lista de profissionais | [agendar.html](agendar.html) |
| Horários oferecidos e mensagem de solicitação pelo WhatsApp | [reserva.js](reserva.js) |
| Estilos de base e ajustes visuais da marca | [estilos.css](estilos.css) e [marca.css](marca.css) |
| Fotografias usadas no site | [assets/](assets/) |

Ao alterar um preço, atualize também a tabela da página inicial se o serviço estiver listado nela.

## Publicar no Netlify

Importe o repositório `Mlluiz39/divina-nails` no Netlify e selecione a branch `main`. Deixe o comando de build em branco. O [netlify.toml](netlify.toml) define a raiz do repositório (`.`) como diretório de publicação, onde está o `index.html`.

Com o deploy contínuo habilitado, cada push para a `main` inicia uma nova publicação.
