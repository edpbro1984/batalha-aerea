# ✈️ Batalha Aérea — TikTok LIVE

Guerra de aviões na vertical (9:16) para TikTok LIVE. Duas bases aéreas — **🔴 Águias** no norte e **🔵 Falcões** no sul, cada uma a 15% da borda do mapa — e um céu inteiro de combate entre elas. Cada espectador entra num time, começa como artilheiro antiaéreo da base e, ao chegar no **Nv.5**, decola com o próprio avião, que leva o nome e a foto dele.

Tudo fica num único `index.html`: a arte é desenhada no canvas e os sons são sintetizados com WebAudio. Não há imagens nem arquivos de som externos.

## Como jogar na LIVE

| Ação | O que acontece |
|---|---|
| Comentar **1** (ou "águias", "vermelho", "norte") | Entra nas 🔴 Águias |
| Comentar **2** (ou "falcões", "azul", "sul") | Entra nos 🔵 Falcões |
| ❤️ Curtidas | XP: +1 nível a cada 67 curtidas |
| 🌹 Rosa / GG | Reabastece e conserta o avião (ou as baterias, se ainda for artilheiro) |
| 🎁 2–19 moedas | Drones de escolta |
| 🧴 Perfume / 🌶️ Pimenta (e 20–99 moedas) | Rajada de mísseis teleguiados |
| 💣 100–499 moedas | Bombardeiro, com câmera do piloto em 3ª pessoa |
| ☢️ 500+ moedas | Míssil supremo, com sirene, câmera do piloto e impacto devastador |

Combos do TikTok contam cada toque na hora e multiplicam o efeito, com limites para não travar.

## Evolução (igual à Guerra Moderna / Guerra pelo Trono)

- Todo mundo começa no **Nv.1**. O máximo é **Nv.10**.
- **+1 nível a cada 67 curtidas suas**, no máximo 1 nível a cada 25 s pelas curtidas. O banco guarda até 2×67 curtidas.
- Anti-autoclicker: contam no máximo 300 curtidas por jogador por minuto.
- **Presente leve** (até 14 moedas, menos a Rosa) = **+0,75 nível**.
- Comentários e abates não dão nível (os abates entram no placar e no MVP).
- Marcos de curtidas: 100 curtidas suas dão +2 drones (piloto) ou tiro rápido na bateria (artilheiro). 250 curtidas do time deixam todas as baterias em sobrecarga.
- Cada subida mostra "⬆️ Fulano subiu para Nv.X" e toca um som. Ao trocar de modelo de avião aparece um anúncio grande.

| Nível | Posto | Armas |
|---|---|---|
| 1–4 | 🎯 Artilheiro da bateria antiaérea (nome e foto na torre) | Metralhadora dupla + flak; o dano e a cadência sobem com o nível |
| 5 | 🛫 Decola: avião a hélice | Metralhadora |
| 6 | Hélice | Canhão + metralhadora |
| 7 | Jato | Canhão + mísseis |
| 8–9 | Caça de mísseis | Mísseis (duplos no Nv.9) + laser |
| 10 | Supercaça | Raio contínuo + laser + mísseis + 2 drones de combate permanentes (renascem em 30 s) |

### Baterias antiaéreas

Cada base tem 6 baterias. Quem entra novo ocupa uma bateria livre. Se não houver, toma o lugar de um piloto simulado ou vai para a fila (⏳ no placar). Quando um artilheiro chega ao Nv.5 e decola, o próximo da fila assume. Sem fila, entra um **artilheiro bot sem nome** só para manter a defesa, e ele é substituído assim que chega um jogador novo de verdade. As baterias derrubam aviões, bombardeiros e até o míssil supremo que chegam perto, e podem ser destruídas (voltam em 22 s).

## Espetáculo

- **Câmera de drone**: o mapa tem quase 2× a altura da tela. A câmera acompanha o centro da ação (densidade de aviões + explosões recentes) com zoom e deslocamento suaves e um leve balanço de drone.
- **Câmera do piloto (3ª pessoa)**: no bombardeiro e no míssil supremo a câmera vai para trás do atacante, com chão em perspectiva (estilo "mode 7"), horizonte, montanhas, névoa, linhas de velocidade, inclinação nas curvas, faixas de cinema e HUD de cockpit. Depois volta ao drone com uma transição. Pode ser desligada nos ajustes.
- Avião abatido cai girando, em chamas e soltando fumaça, e explode no chão (fica uma cratera no mapa). Muitas vezes o piloto ejeta de paraquedas com o nome à mostra. Às vezes acontece algo surreal: um pato gigante, um guarda-chuva, balões, a carcaça quicando "BOING!" ou a explosão virando queima de fogos.
- Mapa pintado com contorno grosso: rio, ponte, lagos, montanhas, lavouras, vilarejos e florestas com luz e sombra. Bases com pista, hangares, torre, tanques, heliponto, emblema e bandeira. Nuvens em duas camadas (com paralaxe e sombra), partículas, fumaça, clarões, ondas de choque e tremor de tela.

## Sons (WebAudio, sem arquivos)

Compressor e limitador no master, e reverb com resposta ao impulso gerada (ConvolverNode). Inclui motores em camadas por modelo de avião com **efeito Doppler**, metralhadora, canhão, flak, chiado de míssil, laser, zumbido do raio, explosões com sub-grave, ronco do bombardeiro, sirene + impacto do míssil supremo, paraquedas, torcida, alarme da base, fanfarra de vitória e vento na câmera do piloto. O som é liberado no primeiro toque. Use 🔊 para silenciar e ⚙️ para o volume.

## Configuração

1. Abra `index.html` (de preferência hospedado, por exemplo no GitHub Pages, para funcionar como app instalável).
2. Na tela inicial, preencha o **@ do TikTok** e a **chave da API do Euler Stream** (conexão `wss://ws.eulerstream.com`, a mesma do Duas Tribos / Ilhas do Céu). A chave fica salva só no aparelho.
3. Sem @ e chave, o jogo roda offline. Os **pilotos simulados** (🤖) mantêm o céu vivo quando a live fica parada por 12 s.
4. **🧪 Teste**: simula comentários, curtidas, presentes, combo, Nv.10, abate e destruição da base pelo mesmo caminho dos eventos reais.
   Atalhos de teclado: `1` `2` (entrar), `L` (67 curtidas), `R` (rosa), `D` (drones), `P` (perfume), `B` (bombardeiro), `S` (míssil supremo), `M` (Nv.10), `K` (abater).
5. **⚙️ Ajustes**: LIVE, outros jogos, sons e volume, câmera do piloto, vida da base (5000 / 9000 / 16000 / 30000) e qualidade gráfica (automática / máxima / leve). No modo automático, o modo leve liga sozinho se o aparelho cair abaixo de ~30 quadros por segundo.

## Arquivos

- `index.html`: o jogo inteiro (HTML + CSS + JS inline).
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`: PWA instalável que abre mesmo sem internet.
- `src/` + `build.py`: código-fonte em partes. `python3 build.py` confere a sintaxe com Node e monta o `index.html`.

## Outros jogos

🪖 [Guerra Moderna](https://edpbro1984.github.io/guerra-moderna/) · ☁️ [Ilhas do Céu](https://edpbro1984.github.io/ilhas-do-ceu/) · 🏹 [Duas Tribos](https://edpbro1984.github.io/duas-tribos/) · 👑 [Guerra pelo Trono](https://edpbro1984.github.io/guerra-pelo-trono/) · 🤖 [Luna vs Bolt](https://edpbro1984.github.io/luna-vs-bolt/)
