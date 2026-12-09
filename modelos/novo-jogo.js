'use strict'

// ══════════════════════════════════════════════════════════════════════════
// MODELO DE JOGO NOVO — copie este arquivo para dados/guias/<id>.js
// 1) Troque ID-DO-JOGO (na linha JOGOS[...]) pelo id do jogo, o MESMO usado em dados/jogos-lista.js (ex.: 'god-of-war').
// 2) Troque a data em "atualizado" e escreva a abertura (o texto do topo do guia).
// 3) Toda aba já traz 1 item de exemplo (mesmo formato nos três guias): troque o texto e copie o bloco para ter mais. Aba sem nada fica [] e mostra "em preparo".
// 4) Para preencher uma seção, copie o formato dela do guia do Abiotic Factor ou do GTA VI
//    (dados/guias/abiotic-factor.js e gta-vi.js, onde cada seção tem comentários explicando os campos).
// Receita completa dos 6 passos para publicar o jogo: no começo de dados/guias/base-jogos.js.
// ══════════════════════════════════════════════════════════════════════════
JOGOS['ID-DO-JOGO'] = {
  atualizado: 'AAAA-MM-DD',
  img: '',                       // capa: 'imagens/arquivo.jpg'. Vazio = capa colorida com a primeira letra
  abertura: [                    // 1–2 parágrafos no topo do guia
    { pt: 'Escreva aqui o resumo da platina deste jogo.', en: 'Write the summary of this game\'s platinum here.' }
  ],
  visaoGeral: [],                // aba Visão geral (texto corrido com imagens)
  // Cada aba abaixo já traz UM item de exemplo, no formato do GTA VI / Abiotic Factor. Troque o texto "Exemplo..." pelo real
  // e copie o bloco para acrescentar mais. Aba que o jogo não tem: deixe [] (mostra "em preparo") ou esconda em ocultas: [ ... ].
  jogabilidade: [
    { h: { pt: 'Exemplo: título', en: 'Example: title' } },
    { p: { pt: 'Escreva aqui um parágrafo. Use <strong>negrito</strong> para destacar.', en: 'Write a paragraph here. Use <strong>bold</strong> to highlight.' } },
    { ul: [ { pt: 'Item de lista de exemplo.', en: 'Example list item.' } ] }
  ],
  modos: [                       // aba "Modos de jogo": MESMA estrutura da jogabilidade (texto corrido). Para cada modo repita o trio: título, imagem, texto leve
    { h: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' } },
    { img: '', razao: '21 / 9', alt: { pt: 'Exemplo: nome do modo', en: 'Example: mode name' }, leg: { pt: 'Exemplo: legenda da imagem do modo.', en: 'Example: caption for the mode image.' } },
    { p: { pt: 'Exemplo: um ou dois parágrafos curtos dizendo o que muda neste modo. Use <strong>negrito</strong> só no essencial.', en: 'Example: one or two short paragraphs saying what changes in this mode. Use <strong>bold</strong> only for what matters.' } }
  ],
  roteiro: [                     // aba "Guia" (passo a passo); status 'base' = rascunho
    { id: 'roteiro-exemplo', setor: 'Exemplo', status: 'base', img: '',
      t: { pt: 'Exemplo: primeira parte do roteiro', en: 'Example: first part of the walkthrough' },
      d: { pt: 'Resumo curto desta parte.', en: 'Short summary of this part.' },
      legCapa: { pt: 'Legenda da imagem de capa.', en: 'Cover image caption.' },
      corpo: [ { h: { pt: 'Título do passo', en: 'Step title' } }, { p: { pt: 'Descreva o passo aqui.', en: 'Describe the step here.' } } ] }
  ],
  mapas: [                       // t = nome, d = descrição, href = link do mapa
    { t: { pt: 'Exemplo: nome do mapa', en: 'Example: map name' }, d: { pt: 'Descrição curta.', en: 'Short description.' }, href: '#jogo/ID-DO-JOGO/mapas' }
  ],
  bestiario: [                   // tipo = criatura | humano | robo
    { id: 'inimigo-exemplo', tipo: 'criatura', nome: 'Exemplo: inimigo', img: '',
      resumo: { pt: 'Resumo do inimigo.', en: 'Enemy summary.' }, locais: ['Exemplo: local'],
      stats: [ { rot: { pt: 'Vida', en: 'Health' }, v: { pt: 'a preencher', en: 'to fill in' } } ],
      info: [ { k: 'comportamento', gif: '', itens: [ { pt: 'Exemplo: como o inimigo se move.', en: 'Example: how the enemy moves.' } ] },
              { k: 'ataques', gif: ['', ''], itens: [ { pt: 'Exemplo: primeiro ataque.', en: 'Example: first attack.' }, { pt: 'Exemplo: segundo ataque.', en: 'Example: second attack.' } ] } ],
      // Botões: onde | comportamento | ataques | poderes | formas | fracos | enfrentar | detalhes. gif: '' = uma moldura; gif: [ 'a.gif', 'b.gif' ] = galeria rolável (botão com mais de uma coisa).
    }
  ],
  personagens: [
    { id: 'personagem-exemplo', nome: 'Exemplo: personagem', funcao: { pt: 'Função', en: 'Role' }, img: '',
      resumo: { pt: 'Resumo curto.', en: 'Short summary.' }, tags: [ { pt: 'Exemplo', en: 'Example' } ],
      // Ficha universal: voz (nome de quem dubla; se vazio, procura em vozes[].papel = nome do personagem), tags (traços), destaques (o que marca o personagem), demais (destaque dele frente aos outros), frase (fala provável), historia (enredo; se vazio, usa descricao)
      voz: '', destaques: [ { pt: 'Exemplo', en: 'Example' } ], demais: [], frase: { pt: '', en: '' },
      dados: [ { rot: { pt: 'Idade', en: 'Age' }, v: { pt: 'a preencher', en: 'to fill in' } } ],
      historia: { pt: 'História do personagem.', en: 'Character story.' },
      jogo: [ { rot: { pt: 'Papel', en: 'Role' }, v: { pt: 'a preencher', en: 'to fill in' } } ] }
  ],
  equipamentos: [                // cat = categoria (corpo a corpo: melee, distância: ranged...; outro texto vira o título do grupo)
    { cat: 'ranged', nome: 'Exemplo: equipamento' }
  ],
  armaduras: [                   // slot = onde se veste (head, chest, arms...; outro texto vira o título do grupo)
    { slot: 'head', nome: 'Exemplo: armadura' }
  ],
  trofeus: [],                   // a lista de troféus; formato nos comentários do guia do Abiotic Factor
  perdiveis: [],
  novidades: [
    { id: 'guia-criado', badge: 'novo', data: 'AAAA-MM-DD', img: '',
      t: { pt: 'Guia criado', en: 'Guide created' }, d: { pt: 'Resumo da novidade.', en: 'News summary.' }, legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'O que já existe', en: 'What already exists' } }, { p: { pt: 'Texto da novidade.', en: 'News text.' } } ] }
  ],
  trilha: [                      // youtube = código do vídeo
    { por: 'Exemplo: artista', t: 'Exemplo: faixa', youtube: '', onde: { pt: 'Exemplo: onde toca', en: 'Example: where it plays' }, d: { pt: 'Descrição curta.', en: 'Short description.' } }
  ],
  detalhes: [                    // mural de imagens: img: 'imagens/arquivo.jpg'
    { t: { pt: 'Exemplo: imagem', en: 'Example: image' }, larg: 2, prop: '2 / 1', img: '', alt: { pt: 'Descrição da imagem', en: 'Image description' } }
  ],
  curiosidades: [
    { t: { pt: 'Exemplo: curiosidade', en: 'Example: curiosity' }, d: { pt: 'Texto curto.', en: 'Short text.' } }
  ],
  desenvolvedores: [
    { nome: 'Exemplo: estúdio ou pessoa', cargo: { pt: 'Função', en: 'Role' }, neste: { pt: 'O que fez neste jogo.', en: 'What they did on this game.' } }
  ],
  // Páginas do grupo "O jogo" (sem porcentagem): História, Segredos e Teorias. Só aparecem nos jogos que as listam em secoesExtra.
  historia: [],                  // enredo do jogo, texto corrido (mesmo formato da jogabilidade); [] = "em preparo"
  segredos: [                    // UM exemplo: cada item vira um card; clicando, abre a página com o corpo
    { id: 'segredo-exemplo', setor: 'Exemplo', img: '',
      t: { pt: 'Exemplo: nome do segredo', en: 'Example: secret name' },
      d: { pt: 'Exemplo: resumo curto do segredo, que aparece no card.', en: 'Example: short summary of the secret, shown on the card.' },
      legCapa: { pt: '', en: '' },
      corpo: [ { h: { pt: 'Exemplo: o que é', en: 'Example: what it is' } }, { p: { pt: 'Exemplo: texto corrido explicando o segredo.', en: 'Example: running text explaining the secret.' } } ] }
  ],
  teorias: [                     // UM exemplo de dossiê: cada teoria vira um card com imagem, categoria, registro e indicadores; clicando, abre a página. Troque o texto "Exemplo" pelo real
    { id: 'teoria-exemplo', cat: { pt: 'Mistério', en: 'Mystery' }, reg: 'TEO-001', img: '',
      t: { pt: 'Exemplo: nome da teoria', en: 'Example: theory name' },
      d: { pt: 'Exemplo: resumo curto da teoria, que aparece no card.', en: 'Example: short summary of the theory, shown on the card.' },
      legCapa: { pt: '', en: '' },
      personagens: [ { pt: 'Exemplo: personagem', en: 'Example: character' } ],   // quantos nomes, quantos personagens no indicador
      fonte: 'Exemplo: nome da fonte',     // só o NOME do local, sem link
      corpo: [   // o tempo de leitura é calculado do texto; cada bloco { img: 'imagens/x.jpg' } preenchido conta como uma evidência (ou escreva evidencias: 3 acima)
        { destaque: { pt: '<strong>Teorias não são fatos.</strong> São explicações possíveis para o que o jogo deixa em aberto.', en: '<strong>Theories are not facts.</strong> They are possible explanations for what the game leaves open.' } },
        { h: { pt: 'Exemplo: o que a teoria diz', en: 'Example: what the theory says' } },
        { p: { pt: 'Exemplo: o que a teoria diz e em que ela se apoia.', en: 'Example: what the theory says and what it rests on.' } },
        { img: '', leg: { pt: 'Exemplo: legenda da evidência', en: 'Example: evidence caption' } },
        { h: { pt: 'Exemplo: pontos a favor e contra', en: 'Example: points for and against' } },
        { ul: [ { pt: 'Exemplo: um ponto a favor.', en: 'Example: a point in favor.' }, { pt: 'Exemplo: um ponto contra ou o que o jogo não confirma.', en: 'Example: a point against, or what the game does not confirm.' } ] },
        { ir: 'segredos', t: { pt: 'Ver Segredos →', en: 'See Secrets →' } }
      ] }
  ],
  secoesExtra: ['historia', 'segredos', 'teorias'],   // liga as três páginas acima neste jogo
  refs: {}
}
