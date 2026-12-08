# Aspília · Siga o Instinto: site e estratégia de lançamento

## 1. Diagnóstico rápido

| Ponto | Situação hoje | O que fazer |
|---|---|---|
| Domínio `macacodelico.com.br` | Sem site | Colocar a landing Aspília (pasta `site/`) no domínio principal |
| Loja Nuvemshop | Tema padrão (Amazonas), sem narrativa de marca | Usar só como **checkout**, apontada para `loja.macacodelico.com.br` |
| Coleção Aspília na loja | Ainda não aparece. A loja só tem coleções antigas (Abrindo Caminhos, Kombidèlica) | Cadastrar as peças e colocar os links em `site/produtos.js` |
| Links sociais da loja | **Quebrados**: Instagram e TikTok apontam para `instagram.com/https://www.youtube.com/...` | Corrigir no painel da Nuvemshop (Configurações › Redes sociais) |
| Logo | Só existe JPG 640px com fundo branco | Pedir o arquivo vetorial (SVG/AI). Usei uma versão recortada provisória |

## 2. A grande ideia: o site que desintoxica

A história da aspília é a de um animal que **sabe por instinto** o que tirar do corpo. O site faz o visitante viver isso.

1. **Intoxicado.** Abre em neon rosa e azul, com ruído, palavras tóxicas flutuando ("notificação", "pressa", "boleto") e um medidor de toxinas em 100%. Usa o ensaio rosa com o macaco mascarado.
2. **Ritual.** Ao rolar, a flor aspília se desenha, as toxinas caem e o fundo vira papel e terra. A história do chimpanzé é contada em 4 passos: sentir → buscar → limpar → seguir. O medidor chega a 0%.
3. **Medicina silenciosa.** Manifesto: *"Desintoxicar não é ficar sem cor. É escolher o que fica."*
4. **Herbário.** O catálogo vira uma coleção botânica, com cada peça como "espécime nº", cor e propriedade. Os botões levam ao WhatsApp com a mensagem pronta e à loja.
5. **A tribo.** A cor volta, agora escolhida: o ensaio rosa com o grupo.
6. **Lookbook** com rolagem horizontal.
7. **Siga o instinto.** Fechamento com chamada para comprar.

Os dois ensaios contam a história sozinhos. O **rosa** é o mundo intoxicado e a tribo. O **estúdio neutro** é a peça limpa, depois do ritual.

## 3. Estratégia de divulgação

**Conteúdo (Instagram e TikTok)**
- **Reels "detox"**: a mesma pessoa começa no fundo rosa caótico e um corte seco a leva ao estúdio neutro vestindo Aspília. O texto na tela é "O mundo te intoxica. Faça como o macaco." É o formato do próprio site.
- **Carrossel "Você sabia que chimpanzés se automedicam?"**: conteúdo de curiosidade científica, que é muito compartilhável. Termina em "por isso a coleção se chama Aspília" e manda para o link na bio.
- **Série "Medicina silenciosa"**: um post por elemento das estampas (flor, cogumelo, raiz, folha, estrela), explicando o significado.
- **O macaco mascarado como personagem fixo.** Aparece em eventos e pela cidade ("o macaco tá solto"), e as pessoas tiram foto com ele. Isso gera conteúdo dos próprios clientes.
- **Recap do lançamento no Skullashu (06/12)**: fotos e vídeo do evento com a tribo real.

**Conversão**
- Enquanto as peças não estiverem na loja, o **WhatsApp é o checkout**. Cada botão do site já envia a mensagem "quero a peça Nº 05: Camiseta Siga o Instinto".
- **Lista VIP "Clube do Instinto"** no WhatsApp, com acesso antecipado às próximas coleções.
- **QR code na tag das roupas** levando à história da aspília no site.

**Mídia paga e medição**
- Instalar o Meta Pixel e o GA4 no site e usar UTM em todo link da bio e dos anúncios.
- Criativos de anúncio com o contraste neon → natureza. Começar com público de interesse (moda autoral, tatuagem, cerveja artesanal, festivais, surf e yoga) na região e depois montar lookalike de compradores.

**Parcerias locais** (o casting já aponta para esse público): estúdios de tatuagem, cervejarias artesanais (como o Skullashu), festivais e festas psicodélicas, escolas de surf e yoga.

## 4. Checklist para publicar

- [ ] Confirmar nomes, cores e **preços** das peças em `site/produtos.js` (os nomes atuais são provisórios, tirados das fotos)
- [ ] Cadastrar a Aspília na Nuvemshop e preencher o campo `loja` de cada peça
- [ ] Logo vetorial
- [ ] Hospedar `site/` (Vercel, Netlify ou Cloudflare Pages são gratuitos) e apontar `macacodelico.com.br`
- [ ] Apontar a Nuvemshop para `loja.macacodelico.com.br`
- [ ] Corrigir os links do Instagram e do TikTok na loja
- [ ] Meta Pixel + GA4
- [ ] Autorização de uso de imagem dos modelos para o site e os anúncios

*Base científica citada no site: Wrangham & Nishida (1983) descreveram chimpanzés engolindo folhas de Aspilia na Tanzânia. Huffman (1997) mostrou que as folhas ásperas, engolidas inteiras, ajudam a expelir parasitas intestinais.*
