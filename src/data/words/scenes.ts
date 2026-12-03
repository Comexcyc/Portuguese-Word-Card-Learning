import type { SceneId } from '../../types/word';

export type SceneDef = {
  id: SceneId;
  emoji: string;
  /** Chinese label (primary UI label). */
  zh: string;
  /** European Portuguese label. */
  pt: string;
  /** Pastel background for the deck tile. */
  tint: string;
  /** Border / accent colour for the deck tile. */
  accent: string;
};

/** Display order on the home screen. */
export const SCENES: SceneDef[] = [
  { id: 'greetings', emoji: '👋', zh: '问候寒暄', pt: 'Cumprimentos', tint: '#FFF1C9', accent: '#E6B93C' },
  { id: 'family', emoji: '👨‍👩‍👧', zh: '家人朋友', pt: 'Família e amigos', tint: '#FFE3DC', accent: '#F0674F' },
  { id: 'home', emoji: '🏠', zh: '家居生活', pt: 'Em casa', tint: '#E6F0FB', accent: '#4F86C6' },
  { id: 'supermarket', emoji: '🛒', zh: '超市', pt: 'Supermercado', tint: '#DDF3E4', accent: '#3FA66B' },
  { id: 'restaurant', emoji: '🍽️', zh: '饭店/餐厅', pt: 'Restaurante e café', tint: '#FFE9D2', accent: '#E08A3C' },
  { id: 'shopping', emoji: '🛍️', zh: '逛街购物', pt: 'Compras', tint: '#F6E4F3', accent: '#B96BB0' },
  { id: 'city', emoji: '🧭', zh: '城市问路', pt: 'Na cidade', tint: '#DFF1F6', accent: '#3C9DB8' },
  { id: 'travel', emoji: '🚆', zh: '出行旅行', pt: 'Viagens', tint: '#E3E9FA', accent: '#5B73C9' },
  { id: 'work', emoji: '💼', zh: '职场工作', pt: 'Trabalho', tint: '#E9EDF2', accent: '#6B7F99' },
  { id: 'school', emoji: '📚', zh: '学习语言', pt: 'Escola e línguas', tint: '#FFF4D6', accent: '#D9A21E' },
  { id: 'health', emoji: '🩺', zh: '身体健康', pt: 'Saúde e corpo', tint: '#FDE4E8', accent: '#D9546B' },
  { id: 'nature', emoji: '🌊', zh: '自然天气', pt: 'Natureza e tempo', tint: '#D9F3EE', accent: '#17A08C' },
  { id: 'time', emoji: '🗓️', zh: '时间日期', pt: 'Tempo e datas', tint: '#EEE8FA', accent: '#8267C9' },
  { id: 'numbers', emoji: '🔢', zh: '数字颜色', pt: 'Números e cores', tint: '#E1EFFC', accent: '#2F7CC4' },
  { id: 'leisure', emoji: '🎶', zh: '休闲娱乐', pt: 'Lazer e fado', tint: '#FBE6EF', accent: '#D1568D' },
  { id: 'tech', emoji: '📱', zh: '手机网络', pt: 'Telemóvel e net', tint: '#E4ECF3', accent: '#4A7BA6' },
  { id: 'feelings', emoji: '💛', zh: '情绪性格', pt: 'Emoções e carácter', tint: '#FFF0D9', accent: '#E39A2E' },
];

/** Word ids per scene; each word belongs to at most one scene (primary scene). */
const SCENE_WORD_IDS: Record<SceneId, string> = {
  greetings: `
    ola-other adeus-other bom-dia-other boa-tarde-other boa-noite-other obrigado-other de-nada-other
    por-favor-other desculpe-other com-licenca-other sim-other nao-other tudo-bem-other ate-logo-other
    ate-amanha-other chamar-se-verb nome simpatico-adjective educado-adjective agradecer-verb
    conversar-verb encontrar-se-verb conhecer-verb convidar-verb conhecer-se-verb`,
  family: `
    familia pai mae irmao irma filho filha avo-grandfather avo-grandmother marido mulher homem amigo
    amiga rapaz rapariga crianca bebe senhor senhora pessoa colega casado-adjective solteiro-adjective
    casar-verb nascer-verb morrer-verb jovem-adjective`,
  home: `
    casa quarto cozinha sala casa-de-banho porta janela mesa cadeira cama chave sofa espelho luz parede
    andar predio elevador escada frigorifico res-do-chao renda vizinho televisao morar-verb dormir-verb
    acordar-verb levantar-se-verb deitar-se-verb sentar-se-verb lavar-verb limpar-verb cozinhar-verb
    mudar-se-verb alugar-verb abrir-verb fechar-verb limpo-adjective sujo-adjective receita`,
  supermarket: `
    supermercado mercado talho padaria comida agua pao leite carne peixe arroz fruta maca laranja
    banana queijo ovo batata acucar sal frango legume tomate cebola azeite chocolate garrafa
    fresco-adjective`,
  restaurant: `
    restaurante cafe cha sumo vinho cerveja sopa salada pequeno-almoco almoco jantar gelado bolo ementa
    conta prato copo chavena faca garfo colher bife bacalhau sobremesa refeicao pastel-de-nata
    pastelaria empregado pedir-verb comer-verb beber-verb tomar-verb doce-adjective salgado-adjective`,
  shopping: `
    loja comprar-verb pagar-verb vender-verb custar-verb gastar-verb preco caro-adjective
    barato-adjective dinheiro euro cartao cliente roupa casaco camisola camisa calcas vestido sapato
    vestir-verb gratuito-adjective rico-adjective pobre-adjective grande-adjective pequeno-adjective
    escolher-verb aberto-adjective fechado-adjective`,
  city: `
    cidade rua centro morada semaforo bairro aldeia banco mapa ponte parque a-direita-other
    a-esquerda-other em-frente-other ao-lado-de-other em-frente-de-other atras-de-other perto-adverb
    longe-adverb aqui-adverb ali-adverb la-adverb onde-other virar-verb atravessar-verb seguir-verb
    ficar-verb transito regiao`,
  travel: `
    carro autocarro comboio aviao taxi estacao aeroporto bilhete hotel viagem ferias passaporte reserva
    turista bagagem mala paragem atraso transporte barco horario viajar-verb visitar-verb chegar-verb
    sair-verb apanhar-verb conduzir-verb estacionar-verb reservar-verb cancelar-verb ir-verb vir-verb
    voltar-verb regressar-verb estrangeiro-adjective internacional-adjective`,
  work: `
    trabalho empresa emprego escritorio reuniao chefe equipa tarefa salario contrato entrevista carreira
    imposto projeto trabalhar-verb trabalhador-adjective ocupado-adjective responsavel-adjective
    organizar-verb planear-verb participar-verb marcar-verb plano objetivo`,
  school: `
    escola professor professora aluno aluna aula licao exame caderno caneta universidade estudante curso
    biblioteca texto frase gramatica lingua palavra pergunta resposta livro escritor sotaque conhecimento
    educacao estudar-verb aprender-verb ler-verb escrever-verb perguntar-verb responder-verb
    explicar-verb falar-verb portugues-adjective espanhol-adjective ingles-adjective chines-adjective
    frances-adjective alemao-adjective`,
  health: `
    corpo cabeca olho mao braco perna pe boca nariz orelha dente cabelo barriga costas coracao medico
    saude dor febre medicamento doenca gripe consulta seguro urgencia perigo ajuda farmacia hospital
    doente-adjective saudavel-adjective cansado-adjective grave-adjective perigoso-adjective
    magoar-verb tratar-verb cuidar-verb`,
  nature: `
    sol chuva vento neve calor frio quente-adjective frio-adjective rio mar montanha campo arvore flor
    jardim ceu animal passaro cao gato praia ilha costa terra pedra fogo natureza clima temperatura
    ambiente primavera verao outono inverno seco-adjective molhado-adjective`,
  time: `
    dia noite manha tarde semana mes ano hora minuto tempo segunda-feira terca-feira quarta-feira
    quinta-feira sexta-feira sabado domingo fim-de-semana data vez momento hoje-adverb amanha-adverb
    ontem-adverb agora-adverb cedo-adverb tarde-adverb de-manha-other a-noite-other
    todos-os-dias-adverb`,
  numbers: `
    um-other dois-other tres-other quatro-other cinco-other seis-other sete-other oito-other nove-other
    dez-other vinte-other trinta-other quarenta-other cinquenta-other cem-other mil-other numero cor
    branco-adjective preto-adjective vermelho-adjective azul-adjective verde-adjective
    amarelo-adjective castanho-adjective cinzento-adjective`,
  leisure: `
    musica filme cinema jornal noticia desporto futebol bola jogo festa presente aniversario museu
    espetaculo concerto fado ginasio jogar-verb passear-verb nadar-verb cantar-verb dancar-verb
    brincar-verb correr-verb divertir-se-verb divertido-adjective interessante-adjective
    famoso-adjective`,
  tech: `
    telemovel computador ecra mensagem email internet site palavra-passe ficheiro aplicacao ligacao foto
    ligar-verb desligar-verb carregar-verb descarregar-verb enviar-verb receber-verb usar-verb
    funcionar-verb estragar-verb`,
  feelings: `
    feliz-adjective triste-adjective contente-adjective zangado-adjective nervoso-adjective
    preocupado-adjective calmo-adjective tranquilo-adjective alegre-adjective timido-adjective
    corajoso-adjective generoso-adjective honesto-adjective orgulhoso-adjective satisfeito-adjective
    inteligente-adjective amor medo saudade alegria tristeza esperanca confianca paciencia sonho sorte
    vontade rir-verb chorar-verb sentir-verb sentir-se-verb preocupar-se-verb gostar-verb
    gostar-de-verb adorar-verb preferir-verb`,
};

/** word id -> primary scene id. Words absent from the map form the general pool. */
export const sceneByWordId: ReadonlyMap<string, SceneId> = new Map(
  (Object.entries(SCENE_WORD_IDS) as [SceneId, string][]).flatMap(([scene, ids]) =>
    ids
      .split(/\s+/)
      .filter(Boolean)
      .map((id) => [id, scene] as const),
  ),
);

/** Raw per-scene id lists, exposed so validation can detect unknown or duplicated ids. */
export const sceneWordIdLists: Record<SceneId, string[]> = Object.fromEntries(
  Object.entries(SCENE_WORD_IDS).map(([scene, ids]) => [scene, ids.split(/\s+/).filter(Boolean)]),
) as Record<SceneId, string[]>;
