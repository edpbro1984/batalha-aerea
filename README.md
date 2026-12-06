# ✈️ Batalha Aérea — TikTok LIVE

Guerra de aviões na vertical (9:16) para TikTok LIVE. Duas bases aéreas — **🔴 Águias** no norte e **🔵 Falcões** no sul, cada uma a 15% da borda do mapa — e um céu inteiro de combate entre elas. Cada espectador que entra **decola na hora com o próprio caça a jato**, que leva o nome e a foto dele e evolui até o Nv.10.

Tudo fica num único `index.html`: a arte é desenhada no canvas e os sons são sintetizados com WebAudio. Não há imagens nem arquivos de som externos.

## Como jogar na LIVE

| Ação | O que acontece |
|---|---|
| Comentar **1** (ou "águias", "vermelho", "norte") | Entra nas 🔴 Águias e decola com o seu caça |
| Comentar **2** (ou "falcões", "azul", "sul") | Entra nos 🔵 Falcões e decola com o seu caça |
| ❤️ Curtidas | XP: +1 nível a cada 67 curtidas |
| 🌹 Rosa / GG | Reabastece e conserta o avião (sem avião no ar, conserta as baterias da base) |
| 🎁 2–19 moedas | Drones de escolta |
| 🧴 Perfume / 🌶️ Pimenta (e 20–99 moedas) | 💣 Bombardeiro, com câmera do piloto em 3ª pessoa |
| 🚀 100–499 moedas | Rajada de mísseis teleguiados |
| ☢️ 500+ moedas | Míssil supremo, com sirene, câmera do piloto e impacto devastador |

Combos do TikTok contam cada toque na hora e multiplicam o efeito, com limites para não travar.

## Evolução (igual à Guerra Moderna / Guerra pelo Trono)

- Todo mundo começa no **Nv.1**, já voando. O máximo é **Nv.10**.
- **+1 nível a cada 67 curtidas suas**, no máximo 1 nível a cada 25 s pelas curtidas. O banco guarda até 2×67 curtidas.
- Anti-autoclicker: contam no máximo 300 curtidas por jogador por minuto.
- **Presente leve** (até 14 moedas, menos a Rosa) = **+0,75 nível**.
- Comentários e abates não dão nível (os abates entram no placar e no MVP).
- Marcos de curtidas: 100 curtidas suas dão +2 drones (ou tiro rápido nas baterias, se você estiver esperando para renascer). 250 curtidas do time deixam as baterias em sobrecarga e mandam um transporte extra com paraquedistas.
- Cada subida mostra "⬆️ Fulano subiu para Nv.X" e toca um som. Ao trocar de modelo de avião aparece um anúncio grande.
- Avião abatido: o jogador renasce na base depois de alguns segundos, com o mesmo nível.

| Nível | Avião | Armas |
|---|---|---|
| 1–2 | ✈️ Caça a jato | Metralhadora dupla (o dano sobe com o nível) |
| 3 | Caça a jato | Canhão + metralhadora |
| 4–5 | Caça a jato | Canhão + mísseis |
| 6 | 🚀 Caça de mísseis | Canhão + mísseis |
| 7 | Caça de mísseis | + laser |
| 8–9 | Caça de mísseis | Mísseis duplos + laser |
| 10 | 🛸 Supercaça | Raio contínuo + laser + mísseis + 2 drones de combate permanentes (renascem em 30 s) |

### Bots: só teco-tecos

Os bots voam apenas **teco-tecos** (aviõezinhos a hélice, lentos e frágeis, só com metralhadora) — nunca caças. Eles saem no mesmo ritmo dos soldados da Guerra Moderna: cada base solta 1 teco-teco a cada 3,6 s (até 8 por time, 5 no modo leve) e, a cada 22–40 s, sai um reforço de 2. Com jogadores na live o ritmo cai (×1,6, ou ×3 com mais de 3 jogadores) para o palco ficar com quem está participando. Liga e desliga em ⚙️ → "Bots teco-tecos".

### Baterias antiaéreas

Cada base tem 6 baterias antiaéreas fixas, sem jogador e sem nome: são só a defesa da base. Elas derrubam aviões, bombardeiros e até o míssil supremo que chegam perto, e podem ser destruídas (voltam em 22 s).

### Transportes e paraquedistas

A cada ~12–16 s decola um avião de transporte, alternando um lado e o outro. Ele solta paraquedistas perto do meio do mapa, que pousam e lutam no chão contra os paraquedistas do outro time; se ninguém os parar, avançam e atiram na base inimiga (dano pequeno). Quem tem menos paraquedistas no chão recebe mais soldados no próximo voo.

### Equilíbrio

- **Só bots (sem jogadores reais):** os dois times recebem exatamente o mesmo ritmo de teco-tecos. Se uma base ficar mais de 2% abaixo da outra, ela é reparada até empatar, e os reforços vão para o lado que está perdendo.
- **Com jogadores:** os bots reforçam o lado mais fraco (vida da base ou força dos jogadores no ar). Acima de 25% de diferença entra um reparo leve na base que está perdendo e as baterias dela ficam em sobrecarga.

### 🕊️ Tempo de paz

A cada **3 minutos** de batalha começa um **tempo de paz de 40 s**: todos os aviões, drones e paraquedistas voltam para a própria base e ficam lá, sem combate e sem dano nas bases. Curtidas e presentes continuam contando e evoluindo os aviões. Na tela aparece "🕊️ TEMPO DE PAZ — 40s" com contagem regressiva e, no fim, "⚔️ BATALHA!". Ataques de presente feitos durante a paz (bombardeiro, rajada, míssil supremo) ficam guardados e saem assim que a batalha recomeça. Liga e desliga no botão 🕊️ ao lado da ⚙️ (fica apagado quando está desligado) ou em ⚙️ → "Tempo de paz (a cada 3 min)"; os dois ficam sempre sincronizados.

## Espetáculo

- **Diretor de câmera (igual à Guerra Moderna / Guerra pelo Trono)**: a câmera abre até o máximo e mostra o **mapa inteiro com as duas bases** por 7–9 s, depois mergulha no combate mais quente (ou num sobrevoo de uma base à outra), mostra uma base, depois a outra, e volta para o mapa inteiro. A base mostrada primeiro alterna a cada ciclo, então a câmera nunca fica parada numa base só. Quando os paraquedistas pousam e começa o combate em terra, ele ganha um close de ~7 s; jogador novo decolando ganha um close curto. No tempo de paz e no fim da rodada a câmera fica no mapa inteiro.
- **Câmera do piloto (3ª pessoa)**: no bombardeiro e no míssil supremo a câmera vai para trás do atacante, com chão em perspectiva (estilo "mode 7"), horizonte, montanhas, névoa, linhas de velocidade, inclinação nas curvas, faixas de cinema e HUD de cockpit. Depois volta ao drone com uma transição. Pode ser desligada nos ajustes.
- **Placar e card de comandos aparecem e somem**: o placar vermelho/azul do topo aparece por 7 s a cada 30 s e desliza para fora, para não cobrir a batalha (também aparece em momentos importantes: base a 50/25/10%, tempo de paz, fim de rodada). O card da direita alterna "✈️ Como jogar" e "🎁 Presentes": fica 6 s na tela e some por 24 s (e se esconde quando aparece um cartão de presente).
- Avião abatido cai girando, em chamas e soltando fumaça, e explode no chão (fica uma cratera no mapa). Muitas vezes o piloto ejeta de paraquedas com o nome à mostra. Às vezes acontece algo surreal: um pato gigante, um guarda-chuva, balões, a carcaça quicando "BOING!" ou a explosão virando queima de fogos.
- Mapa pintado com contorno grosso: rio, ponte, lagos, montanhas, lavouras, vilarejos e florestas com luz e sombra. Bases com pista, hangares, torre, tanques, heliponto, emblema e bandeira. Nuvens em duas camadas (com paralaxe e sombra), partículas, fumaça, clarões, ondas de choque e tremor de tela.

## Sons (WebAudio, sem arquivos)

Compressor e limitador no master, e reverb com resposta ao impulso gerada (ConvolverNode). Inclui motores em camadas por modelo de avião com **efeito Doppler**, metralhadora, canhão, flak, chiado de míssil, laser, zumbido do raio, explosões com sub-grave, ronco do bombardeiro, sirene + impacto do míssil supremo, paraquedas, torcida, alarme da base, fanfarra de vitória e vento na câmera do piloto. O som é liberado no primeiro toque. Som ligado/desligado e volume ficam em ⚙️.

## Configuração

1. Abra `index.html` (de preferência hospedado, por exemplo no GitHub Pages, para funcionar como app instalável).
2. Na tela inicial, preencha o **@ do TikTok** e a **chave da API do Euler Stream** (conexão `wss://ws.eulerstream.com`, a mesma do Duas Tribos / Ilhas do Céu). A chave fica salva só no aparelho.
3. Sem @ e chave, o jogo roda offline. Com os **bots teco-tecos** ligados, o céu nunca fica vazio: sem jogadores, só os bots voam, sempre equilibrados, com pequenas batalhas o tempo todo.
4. **▶ Só testar (sem live)**: abre o modo teste, o único em que existe o painel **🧪 Teste** (abre sozinho; para reabrir, ⚙️ → "🧪 Painel de teste"). No jogo conectado à LIVE (ou offline pelo ▶ Decolar) não aparece nenhum controle de teste, e conectar à LIVE sai do modo teste. O painel simula comentários, curtidas, presentes, combo, Nv.10, abate, transporte com paraquedistas, teco-tecos, tempo de paz e destruição da base pelo mesmo caminho dos eventos reais.
   Atalhos de teclado (só no modo teste): `1` `2` (entrar), `L` (67 curtidas), `R` (rosa), `D` (drones), `P` (perfume → bombardeiro), `B` (bombardeiro, 30 moedas), `X` (rajada de mísseis, 299 moedas), `S` (míssil supremo), `M` (Nv.10), `K` (abater), `T` (transporte + paraquedistas), `Z` (tempo de paz liga/desliga).
5. **Botões do canto (⚙️ e 🕊️)**: ficam escondidos durante a transmissão; toque na tela para eles aparecerem e eles somem sozinhos depois de 4 s (igual ao Luna vs Bolt). Só existem esses dois: ⚙️ Ajustes e 🕊️ tempo de paz liga/desliga.
6. **⚙️ Ajustes**: 🔊 som ligado/desligado, ⛶ tela cheia, 🧪 painel de teste (só no modo teste), LIVE, outros jogos, bots teco-tecos, sons e volume, câmera do piloto, tempo de paz (a cada 3 min), vida da base (5000 / 9000 / 16000 / 30000), qualidade gráfica (automática / máxima / leve), zerar placar e **🚪 Sair do jogo**. No modo automático, o modo leve liga sozinho se o aparelho cair abaixo de ~30 quadros por segundo.

## Arquivos

- `index.html`: o jogo inteiro (HTML + CSS + JS inline).
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`: PWA instalável que abre mesmo sem internet (o cache muda de versão a cada atualização).

## Outros jogos

🪖 [Guerra Moderna](https://edpbro1984.github.io/guerra-moderna/) · ☁️ [Ilhas do Céu](https://edpbro1984.github.io/ilhas-do-ceu/) · 🏹 [Duas Tribos](https://edpbro1984.github.io/duas-tribos/) · 👑 [Guerra pelo Trono](https://edpbro1984.github.io/guerra-pelo-trono/) · 🤖 [Luna vs Bolt](https://edpbro1984.github.io/luna-vs-bolt/)
