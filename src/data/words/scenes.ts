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
  { id: 'road-signs', emoji: '🛑', zh: '交通标志', pt: 'Sinalização', tint: '#FFE8E0', accent: '#E05A3C' },
  { id: 'vehicle', emoji: '🚙', zh: '车辆操控', pt: 'Veículo e comandos', tint: '#E8EEF5', accent: '#3D5A80' },
  { id: 'traffic', emoji: '🔃', zh: '交规操作', pt: 'Regras e manobras', tint: '#FFF3D6', accent: '#C9922A' },
  { id: 'licence', emoji: '🪪', zh: '驾照考试', pt: 'Exame e documentos', tint: '#E4F2EC', accent: '#2E8B6A' },
];

/** Word ids per scene; each word belongs to at most one scene (primary scene). */
const SCENE_WORD_IDS: Record<SceneId, string> = {
  greetings: `
    ola-other adeus-other bom-dia-other boa-tarde-other boa-noite-other obrigado-other de-nada-other
    por-favor-other desculpe-other com-licenca-other sim-other nao-other tudo-bem-other ate-logo-other
    ate-amanha-other chamar-se-verb nome simpatico-adjective educado-adjective agradecer-verb
    conversar-verb encontrar-se-verb conhecer-verb convidar-verb conhecer-se-verb
    abraco beijo aperto-de-mao prazer parabens boa-sorte-other bom-fim-de-semana-other boa-viagem-other
    bom-proveito-other saude-other feliz-natal-other feliz-ano-novo-other como-se-chama-other
    muito-gosto-other como-esta-other como-estas-other estou-bem-other mais-ou-menos-other
    nao-faz-mal-other com-certeza-other ate-ja-other ate-breve-other bem-vindo-other`,
  family: `
    familia pai mae irmao irma filho filha avo-grandfather avo-grandmother marido mulher homem amigo
    amiga rapaz rapariga crianca bebe senhor senhora pessoa colega casado-adjective solteiro-adjective
    casar-verb nascer-verb morrer-verb jovem-adjective
    tio tia primo sobrinho neto namorado namorada casal pais-parents avos adulto adolescente idoso
    idade casamento criar-verb namorar-verb apaixonar-se-verb divorciar-se-verb abracar-verb
    beijar-verb educar-verb cuidar-de-verb divorciado-adjective mais-velho-adjective
    mais-novo-adjective unico-adjective gravida-adjective`,
  home: `
    casa quarto cozinha sala casa-de-banho porta janela mesa cadeira cama chave sofa espelho luz parede
    andar predio elevador escada frigorifico res-do-chao renda vizinho televisao morar-verb dormir-verb
    acordar-verb levantar-se-verb deitar-se-verb sentar-se-verb lavar-verb limpar-verb cozinhar-verb
    mudar-se-verb alugar-verb abrir-verb fechar-verb limpo-adjective sujo-adjective receita
    candeeiro tapete cortina armario gaveta duche toalha sabonete almofada cobertor lencol colchao
    panela frigideira forno fogao micro-ondas aspirador vassoura lixo caixote-do-lixo torneira varanda
    garagem quintal campainha aquecimento ar-condicionado maquina-de-lavar-roupa escova-de-dentes
    pasta-de-dentes papel-higienico champo relogio despertador varrer-verb arrumar-verb
    passar-a-ferro-verb reparar-verb acender-verb apagar-verb decorar-verb obras condominio senhorio
    inquilino movel eletricidade fatura`,
  supermarket: `
    supermercado mercado talho padaria comida agua pao leite carne peixe arroz fruta maca laranja
    banana queijo ovo batata acucar sal frango legume tomate cebola azeite chocolate garrafa
    fresco-adjective
    manteiga farinha massa pimenta mel fiambre sardinha camarao polvo porco vaca couve cenoura alface
    limao morango uva pera pessego melancia ananas iogurte refrigerante bolacha cereal torrada sandes
    atum alho feijao grao-de-bico quilo litro promocao carrinho validade lanche fazer-compras-verb
    poupar-verb desperdicar-verb maduro-adjective podre-adjective congelado-adjective azedo-adjective
    amargo-adjective picante-adjective saboroso-adjective vegetariano-adjective`,
  restaurant: `
    restaurante cafe cha sumo vinho cerveja sopa salada pequeno-almoco almoco jantar gelado bolo ementa
    conta prato copo chavena faca garfo colher bife bacalhau sobremesa refeicao pastel-de-nata
    pastelaria empregado pedir-verb comer-verb beber-verb tomar-verb doce-adjective salgado-adjective
    gorjeta bica galao meia-de-leite prato-do-dia entrada prato-principal petisco dose caldo-verde
    francesinha marisco vinho-tinto vinho-branco vinho-verde imperial couvert batata-frita pudim
    provar-verb jantar-verb almocar-verb lanchar-verb fritar-verb cozer-verb assar-verb grelhar-verb
    cortar-verb misturar-verb temperar-verb cru-adjective grelhado-adjective assado-adjective
    delicioso-adjective`,
  shopping: `
    loja comprar-verb pagar-verb vender-verb custar-verb gastar-verb preco caro-adjective
    barato-adjective dinheiro euro cartao cliente roupa casaco camisola camisa calcas vestido sapato
    vestir-verb gratuito-adjective rico-adjective pobre-adjective grande-adjective pequeno-adjective
    escolher-verb aberto-adjective fechado-adjective
    centro-comercial montra tamanho provador desconto saldos troco moeda nota multibanco
    cartao-de-credito livraria cabeleireiro lavandaria correio carta encomenda guarda-chuva chapeu
    cachecol meias fato saia sandalias tenis oculos carteira garantia devolucao reclamacao
    experimentar-verb trocar-verb embrulhar-verb levantar-verb reclamar-verb encomendar-verb
    justo-adjective`,
  city: `
    cidade rua centro morada semaforo bairro aldeia banco mapa ponte parque a-direita-other
    a-esquerda-other em-frente-other ao-lado-de-other em-frente-de-other atras-de-other perto-adverb
    longe-adverb aqui-adverb ali-adverb la-adverb onde-other virar-verb atravessar-verb seguir-verb
    ficar-verb transito regiao
    praca avenida passeio esquina cruzamento passadeira rotunda estrada autoestrada portagem policia
    bombeiros igreja castelo miradouro teatro estadio eletrico metro bicicleta estacionamento
    bomba-de-gasolina gasolina quilometro orientar-se-verb perder-se-verb dobrar-verb passar-verb
    demorar-verb`,
  travel: `
    carro autocarro comboio aviao taxi estacao aeroporto bilhete hotel viagem ferias passaporte reserva
    turista bagagem mala paragem atraso transporte barco horario viajar-verb visitar-verb chegar-verb
    sair-verb apanhar-verb conduzir-verb estacionar-verb reservar-verb cancelar-verb ir-verb vir-verb
    voltar-verb regressar-verb estrangeiro-adjective internacional-adjective
    bilheteira passageiro plataforma linha ida-e-volta partida chegada voo cartao-de-embarque alfandega
    visto fronteira destino guia rececao quarto-duplo cinto-de-seguranca carta-de-conducao acidente
    greve embarcar-verb aterrar-verb descolar-verb fazer-as-malas-verb alojar-se-verb atrasar-se-verb
    direto-adjective atrasado-adjective disponivel-adjective`,
  work: `
    trabalho empresa emprego escritorio reuniao chefe equipa tarefa salario contrato entrevista carreira
    imposto projeto trabalhar-verb trabalhador-adjective ocupado-adjective responsavel-adjective
    organizar-verb planear-verb participar-verb marcar-verb plano objetivo
    folga curriculo desempregado aumento reforma reformado advogado engenheiro enfermeiro cozinheiro
    motorista eletricista jornalista programador dentista profissao formacao competencia prazo proposta
    orcamento estagio entrevista-de-emprego candidatar-se-verb contratar-verb despedir-verb
    despedir-se-verb reformar-se-verb faltar-verb atender-verb preencher-verb imprimir-verb
    apresentar-verb desempregado-adjective reformado-adjective profissional-adjective
    eficiente-adjective exigente-adjective flexivel-adjective`,
  school: `
    escola professor professora aluno aluna aula licao exame caderno caneta universidade estudante curso
    biblioteca texto frase gramatica lingua palavra pergunta resposta livro escritor sotaque conhecimento
    educacao estudar-verb aprender-verb ler-verb escrever-verb perguntar-verb responder-verb
    explicar-verb falar-verb portugues-adjective espanhol-adjective ingles-adjective chines-adjective
    frances-adjective alemao-adjective
    sala-de-aula lapis mochila dicionario trabalho-de-casa intervalo turma diploma erro pronuncia
    vocabulario significado faculdade teste matematica praticar-verb repetir-verb corrigir-verb
    soletrar-verb traduzir-verb pronunciar-verb rever-verb reprovar-verb passar-no-exame-verb
    inscrever-se-verb resumir-verb`,
  health: `
    corpo cabeca olho mao braco perna pe boca nariz orelha dente cabelo barriga costas coracao medico
    saude dor febre medicamento doenca gripe consulta seguro urgencia perigo ajuda farmacia hospital
    doente-adjective saudavel-adjective cansado-adjective grave-adjective perigoso-adjective
    magoar-verb tratar-verb cuidar-verb
    dedo pescoco ombro joelho cara garganta pele sangue tosse constipacao dor-de-cabeca alergia
    comprimido receita-medica penso termometro analise vacina ambulancia marcacao dieta sono sede fome
    exercicio ferida sintoma tratamento estilo-de-vida stress ansiedade bem-estar doer-verb tossir-verb
    espirrar-verb respirar-verb descansar-verb sarar-verb recuperar-verb ferido-adjective
    constipado-adjective alergico-adjective com-fome-other com-sede-other com-sono-other
    mental-adjective fisico-adjective`,
  nature: `
    sol chuva vento neve calor frio quente-adjective frio-adjective rio mar montanha campo arvore flor
    jardim ceu animal passaro cao gato praia ilha costa terra pedra fogo natureza clima temperatura
    ambiente primavera verao outono inverno seco-adjective molhado-adjective
    nuvem estrela lua tempestade nevoeiro arco-iris onda areia lago floresta folha serra
    previsao-do-tempo grau poluicao reciclagem energia aquecimento-global recurso chover-verb
    nevar-verb pescar-verb reciclar-verb proteger-verb nublado-adjective chuvoso-adjective
    ensolarado-adjective sustentavel-adjective`,
  time: `
    dia noite manha tarde semana mes ano hora minuto tempo segunda-feira terca-feira quarta-feira
    quinta-feira sexta-feira sabado domingo fim-de-semana data vez momento hoje-adverb amanha-adverb
    ontem-adverb agora-adverb cedo-adverb tarde-adverb de-manha-other a-noite-other
    todos-os-dias-adverb
    meio-dia meia-noite quarto-de-hora madrugada por-do-sol nascer-do-sol calendario agenda seculo
    feriado natal pascoa ano-novo rotina de-tarde-other ao-fim-de-semana-other uma-vez-por-semana-other
    ha-muito-tempo-other daqui-a-pouco-other ha-pouco-other de-vez-em-quando-other este-ano-other
    no-ano-passado-other adiar-verb`,
  numbers: `
    um-other dois-other tres-other quatro-other cinco-other seis-other sete-other oito-other nove-other
    dez-other vinte-other trinta-other quarenta-other cinquenta-other cem-other mil-other numero cor
    branco-adjective preto-adjective vermelho-adjective azul-adjective verde-adjective
    amarelo-adjective castanho-adjective cinzento-adjective
    zero-other onze-other doze-other treze-other catorze-other quinze-other dezasseis-other
    dezassete-other dezoito-other dezanove-other sessenta-other setenta-other oitenta-other
    noventa-other metade-other percentagem media duzia primeiro-other milhao-other
    cor-de-rosa-adjective laranja-adjective roxo-adjective`,
  leisure: `
    musica filme cinema jornal noticia desporto futebol bola jogo festa presente aniversario museu
    espetaculo concerto fado ginasio jogar-verb passear-verb nadar-verb cantar-verb dancar-verb
    brincar-verb correr-verb divertir-se-verb divertido-adjective interessante-adjective
    famoso-adjective
    passatempo romance exposicao fotografia guitarra piano cancao cantor serie piquenique caminhada
    treino jogador bar fogo-de-artificio pintar-verb desenhar-verb assistir-verb caminhar-verb
    treinar-verb desportivo-adjective aborrecido-adjective emocionante-adjective engracado-adjective`,
  tech: `
    telemovel computador ecra mensagem email internet site palavra-passe ficheiro aplicacao ligacao foto
    ligar-verb desligar-verb carregar-verb descarregar-verb enviar-verb receber-verb usar-verb
    funcionar-verb estragar-verb
    telefone carregador bateria teclado rato portatil impressora camara rede wi-fi contacto
    numero-de-telefone chamada rede-social pesquisa tecnologia programa clicar-verb navegar-verb
    instalar-verb atualizar-verb fotografar-verb partilhar-verb registar-se-verb iniciar-sessao-verb
    pesquisar-verb reiniciar-verb digital-adjective online-adjective`,
  feelings: `
    feliz-adjective triste-adjective contente-adjective zangado-adjective nervoso-adjective
    preocupado-adjective calmo-adjective tranquilo-adjective alegre-adjective timido-adjective
    corajoso-adjective generoso-adjective honesto-adjective orgulhoso-adjective satisfeito-adjective
    inteligente-adjective amor medo saudade alegria tristeza esperanca confianca paciencia sonho sorte
    vontade rir-verb chorar-verb sentir-verb sentir-se-verb preocupar-se-verb gostar-verb
    gostar-de-verb adorar-verb preferir-verb
    raiva ciume vergonha susto surpresa amizade solidao tranquilidade humor amar-verb odiar-verb
    desejar-verb ter-medo-verb ter-saudades-verb acalmar-verb zangar-se-verb queixar-se-verb
    sorrir-verb confiar-verb lamentar-verb arrepender-se-verb entusiasmado-adjective
    preguicoso-adjective curioso-adjective sensivel-adjective ansioso-adjective frustrado-adjective
    aliviado-adjective grato-adjective confiante-adjective sensato-adjective determinado-adjective`,
  'road-signs': `
    sinal sinalizacao sinal-de-stop cedencia-de-passagem prioridade limite-de-velocidade
    faixa-continua faixa-descontinua sentido-proibido proibicao obrigacao berma via seta
    sentido-obrigatorio-other obrigatorio-adjective proibido-adjective ceda-a-passagem-other
    cruzamento-perigoso`,
  vehicle: `
    volante travao acelerador embraiagem caixa-de-velocidades travao-de-mao pisca farol
    espelho-retrovisor para-brisas limpa-para-brisas pneu buzina motor gasoleo matricula airbag
    ao-volante-other`,
  traffic: `
    manobra marcha-atras peao ultrapassar-verb abrandar-verb travar-verb acelerar-verb
    sinalizar-verb circular-verb distancia-de-seguranca excesso-de-velocidade faixa-de-rodagem
    preferencia mudanca-de-direcao ceder-verb estacionar-em-bateria-verb fazer-marcha-atras-verb
    avancar-o-sinal-verb embate localidade atento-adjective em-excesso-de-velocidade-other`,
  licence: `
    escola-de-conducao instrutor exame-teorico exame-pratico codigo-da-estrada imt
    seguro-automovel inspecao-periodica via-verde categoria-b candidato carta-provisoria
    documento-unico condutor multa contraordenacao imprudente-adjective`,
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
