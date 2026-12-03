/**
 * Memory-cue emoji per word id: one line per word, `id emoji [emoji [emoji]]`.
 * Each word gets a small emoji scene (1-3 symbols) shown on the back of its flashcard; see `lib/word-visual.ts`.
 * Emoji are Unicode 13 or older so they render on Android 11+ and iOS 14+ without extra assets or network.
 */
const WORD_EMOJI_SOURCE = `
ola-other 👋
adeus-other 👋 😊
bom-dia-other 🌅 ☀️
boa-tarde-other 🌤️ 👋
boa-noite-other 🌙 😴
obrigado-other 🙏
de-nada-other 🤝 😊
por-favor-other 🙏 ✨
desculpe-other 🙇
com-licenca-other 🚶 🙏
sim-other ✅
nao-other ❌
tudo-bem-other 👌 😊
ate-logo-other 👋 ⏰
ate-amanha-other 👋 📅
eu-other 🙋
tu-other 👉 🙂
ele-other 👨
ela-other 👩
nos-other 👫
eles-other 👬
elas-other 👭
voces-other 👥
este-other 👇
esse-other 👉
aquele-other 🔭
isto-other 👇 📦
isso-other 👉 📦
meu-other 🙋 🎒
teu-other 👉 🎒
nosso-other 👫 🏠
quem-other 🕵️ ❓
o-que-other ❓ 📦
onde-other 📍 ❓
quando-other ⏰ ❓
como-other 🤷 ❓
qual-other 🤔 👆
quanto-other 🔢 ❓
porque-why 🤔 ❓
e-other ➕
ou-other 🔀
mas-other ✋
porque-other ➡️ 💡
com-other 🤝
sem-other 🚫
em-other 📍
de-other 🏠 ➡️
para-other 🎯
por-other 🛤️
ate-other 🔚
sobre-other ☁️
entre-other ↔️
um-other 1️⃣
dois-other 2️⃣
tres-other 3️⃣
quatro-other 4️⃣
cinco-other 5️⃣
seis-other 6️⃣
sete-other 7️⃣
oito-other 8️⃣
nove-other 9️⃣
dez-other 🔟
vinte-other 2️⃣ 0️⃣
trinta-other 3️⃣ 0️⃣
quarenta-other 4️⃣ 0️⃣
cinquenta-other 5️⃣ 0️⃣
cem-other 💯
mil-other 🔢
familia 👨‍👩‍👧‍👦
pai 👨
mae 👩
irmao 👦 👦
irma 👧 👧
filho 👦
filha 👧
avo-grandfather 👴
avo-grandmother 👵
marido 🤵 💍
mulher 👩‍🦰
homem 🧔
amigo 👬
amiga 👭
rapaz 👦
rapariga 👧
crianca 🧒
bebe 👶
senhor 👨‍🦳
senhora 👩‍🦳
pessoa 🧑
nome 🏷️
casa 🏠
quarto 🛏️
cozinha 🍳
sala 🛋️
casa-de-banho 🚽 🛁
porta 🚪
janela 🪟
mesa 🍽️
cadeira 💺
cama 🛌
chave 🔑
telemovel 📱
computador 💻
livro 📖
comida 🍱
agua 💧
pao 🍞
leite 🥛
cafe ☕
cha 🍵
sumo 🧃
vinho 🍷
cerveja 🍺
carne 🥩
peixe 🐟
arroz 🍚
fruta 🍇 🍎
maca 🍎
laranja 🍊
banana 🍌
queijo 🧀
ovo 🥚
sopa 🍲
salada 🥗
batata 🥔
acucar 🍬
sal 🧂
pequeno-almoco 🥐 ☕
almoco 🍝 ☀️
jantar 🍽️ 🌙
gelado 🍦
bolo 🍰
ementa 📜 🍽️
conta 🧾
cidade 🏙️
rua 🛣️
carro 🚗
autocarro 🚌
comboio 🚆
aviao ✈️
taxi 🚕
estacao 🚉
aeroporto ✈️ 🛄
bilhete 🎫
loja 🏪
supermercado 🛒
restaurante 🍴
banco 🏦
hotel 🏨
farmacia 💊
hospital 🏥
escola 🏫
praia 🏖️
pais 🌍
dia ☀️
noite 🌙 ⭐
manha 🌅
tarde 🌇
semana 📆
mes 🗓️
ano 🎆
hora 🕐
minuto ⏱️
tempo ⏳
sol ☀️
chuva 🌧️ ☔
segunda-feira 🗓️ 2️⃣
terca-feira 🗓️ 3️⃣
quarta-feira 🗓️ 4️⃣
quinta-feira 🗓️ 5️⃣
sexta-feira 🗓️ 6️⃣
sabado 🎉
domingo ☀️ 🛌
primavera 🌸
verao 🌞 🍦
outono 🍂
inverno ⛄
trabalho 💼
dinheiro 💶
coisa 📦
vida 🌱
mundo 🌍
preco 🏷️ 💶
lingua 🗣️ 🌐
palavra 🔤
pergunta ❓
cor 🎨
cao 🐕
gato 🐈
mao ✋
cabeca 🧠
olho 👁️
corpo 🧍
ser-verb 🧍
estar-verb 🧍 📍
ter-verb 🤲
ir-verb 🚶 ➡️
vir-verb 🏃 ⬅️
fazer-verb 🔨
dizer-verb 💬
ver-verb 👀
dar-verb 🤲 🎁
saber-verb 🧠 💡
poder-verb 💪 ✅
querer-verb 🤞
falar-verb 🗣️
comer-verb 🍴
beber-verb 🥤
gostar-verb 👍
viver-verb 🌱 🏠
morar-verb 🏘️
trabalhar-verb 💼 💻
estudar-verb 📚 ✏️
aprender-verb 🎓
ler-verb 📖
escrever-verb ✍️
ouvir-verb 👂
comprar-verb 🛍️
pagar-verb 💳
abrir-verb 🔓
fechar-verb 🔒
chegar-verb 🛬
sair-verb 🚶 🚪
entrar-verb ➡️ 🚪
levar-verb 🎒
trazer-verb 🎁 ⬅️
precisar-verb 🆘
chamar-se-verb 🙋 🏷️
esperar-verb ⌛
conhecer-verb 🤝
pedir-verb 🙋 🍽️
dormir-verb 😴
acordar-verb ⏰
andar-verb 🚶
correr-verb 🏃
jogar-verb ⚽ 🎮
ajudar-verb 🆘 🤝
cozinhar-verb 👩‍🍳
parar-verb 🛑
ficar-verb 📍
usar-verb 🛠️
ligar-verb 📞
bom-adjective 👍
mau-adjective 👎
grande-adjective 🐘
pequeno-adjective 🐜
novo-adjective 🆕 ✨
velho-adjective 🏚️
bonito-adjective 🌸 ✨
feio-adjective 🐸
alto-adjective 🦒
baixo-adjective ⬇️
quente-adjective 🔥
frio-adjective 🥶
caro-adjective 💎
barato-adjective 🏷️
facil-adjective 🍰 ✅
dificil-adjective 🧗
rapido-adjective 🐇
feliz-adjective 😄
triste-adjective 😢
cansado-adjective 😪
doente-adjective 🤒
contente-adjective 😊
cheio-adjective 🔋
vazio-adjective 🕳️
aberto-adjective 🟢 🚪
fechado-adjective 🔴 🚪
limpo-adjective 🧼
sujo-adjective 🐷
jovem-adjective 🧒
simpatico-adjective 🤗
portugues-adjective 🇵🇹
primeiro-adjective 🥇
branco-adjective ⬜ ☁️
preto-adjective ⬛ 🎩
vermelho-adjective 🟥 🍓
azul-adjective 🟦 🌊
verde-adjective 🟩 🌿
amarelo-adjective 🟨 🌻
castanho-adjective 🟫 🌰
cinzento-adjective ⬜ 🐘
aqui-adverb 📍
ali-adverb 👉
la-adverb 🏝️
agora-adverb ▶️
hoje-adverb 📅 ✅
amanha-adverb 📅 ➡️
ontem-adverb ⬅️ 📅
sempre-adverb ♾️
nunca-adverb 🙅
ja-adverb ✔️ ⏱️
ainda-adverb ⏳
tambem-adverb ➕ 🙂
muito-adverb 💯
pouco-adverb 🤏
mais-adverb ⬆️
menos-adverb ⬇️
bem-adverb 👌
mal-adverb 😖
depressa-adverb 💨
devagar-adverb 🐌
talvez-adverb 🤷
so-adverb ☝️
perto-adverb 🤏 📍
longe-adverb 🔭
cedo-adverb 🐓
tarde-adverb 🦉
nada-other 0️⃣
tudo-other 🌍
alguem-other 🧑 ❓
ninguem-other 🚷
algum-other 🤔 ☝️
outro-other ↪️
todo-other 🧺
cada-other 📦 📦
mesmo-other 🟰
ao-lado-de-other 🧍 🧍
em-frente-de-other 🆚
atras-de-other 🔙
debaixo-de-other ⬇️ 📦
em-cima-de-other 🔝
dentro-de-other 📥
fora-de-other 📤
depois-de-other ⏭️
antes-de-other ⏮️
durante-other ⏱️
desde-other 📅
contra-other ⚔️
segundo-other 🥈
se-other 🤔
entao-other 👉
por-isso-other ➡️
por-exemplo-other 💡
de-manha-other 🌅
a-noite-other 🌃
a-direita-other ➡️
a-esquerda-other ⬅️
em-frente-other ⬆️
braco 💪
perna 🦵
pe 🦶
boca 👄
nariz 👃
orelha 👂
dente 🦷
cabelo 💇
barriga 🤰
costas 🔙 🧍
coracao ❤️
medico 🧑‍⚕️
saude 🍎 ❤️
dor 🤕
febre 🌡️
medicamento 💊
roupa 👕
casaco 🧥
camisola 🧶
camisa 👔
calcas 👖
vestido 👗
sapato 👞
mala 🧳
viagem 🧳 ✈️
ferias 🏖️ 🕶️
passaporte 🛂
reserva 📞 🏨
turista 📸 🧢
mapa 🗺️
ponte 🌉
rio 🏞️
mar 🌊
montanha ⛰️
campo 🌾
arvore 🌳
flor 🌷
jardim 🌻
parque 🌳 🛝
ceu 🌌
vento 🌬️
neve ❄️
calor 🥵
frio 🧊
animal 🐾
passaro 🐦
frango 🍗
bife 🥩 🍳
legume 🥕
tomate 🍅
cebola 🧅
azeite 🫒
chocolate 🍫
prato 🍽️
copo 🥛
chavena ☕
garrafa 🍾
faca 🔪
garfo 🍴
colher 🥄
sofa 🛋️
espelho 🪞
luz 💡
parede 🧱
andar 🏢 ⬆️
predio 🏢
elevador 🛗
escada 🪜
ecra 🖥️
mensagem 💬 📱
email 📧
internet 🌐
televisao 📺
musica 🎵
filme 🎬
cinema 🍿
jornal 📰
foto 📷
desporto 🏅
futebol ⚽
bola 🏀
jogo 🎲
festa 🎉
presente 🎁
aniversario 🎂
fim-de-semana 🎉 🛌
data 📅
horario 🕒
vez 🔢
momento ⏱️
professor 👨‍🏫
professora 👩‍🏫
aluno 🧑‍🎓
aluna 👩‍🎓
aula 🏫 📚
licao 📓
exame 📝
caderno 📒
caneta 🖊️
universidade 🎓
empresa 🏢
emprego 💼
escritorio 🖥️ 🗂️
reuniao 👥 💬
colega 🤝 👔
vizinho 🏘️ 👋
cliente 🛍️ 🙂
empregado 🤵 🍽️
cartao 💳
euro 💶
mercado 🧺
padaria 🥖
pastelaria 🥐
pastel-de-nata 🥧
semaforo 🚦
centro 🎯 🏙️
morada 📮
numero 🔢
resposta ✅ 💬
ideia 💡
problema 🧩 ❗
razao 🤔
exemplo 📌
historia 📚
noticia 📰
amor ❤️
sonho 💭 😴
medo 😨
sorte 🍀
verdade ✔️
gostar-de-verb 👍
adorar-verb 😍
preferir-verb 💞
pensar-verb 🤔 💭
acreditar-verb ✨ 🙏
achar-verb 💭
perceber-verb 💡
lembrar-verb 🔔
esquecer-verb 🤦
responder-verb ↩️ 💬
perguntar-verb 🙋 ❓
explicar-verb 🧑‍🏫
contar-verb 🧮
mostrar-verb 👉 🖼️
procurar-verb 🔍
encontrar-verb 🎯
perder-verb 🙈
ganhar-verb 🏆
gastar-verb 💸
custar-verb 🏷️
vender-verb 📣 🏷️
escolher-verb 🤔 👈
mudar-verb 🔄
comecar-verb ▶️
acabar-verb 🏁
terminar-verb ⏹️
continuar-verb ⏩
voltar-verb ↩️
regressar-verb 🛬 🏠
subir-verb 📈
descer-verb 📉
viajar-verb 🧳
visitar-verb 🏛️
passear-verb 🚶 🌳
nadar-verb 🏊
cantar-verb 🎤
dancar-verb 💃
brincar-verb 🧸
rir-verb 😂
chorar-verb 😭
sentir-verb 💓
sentar-se-verb 🪑 🙂
levantar-se-verb 🧍 ⬆️
deitar-se-verb 🛏️ ⬇️
lavar-verb 🧼 🙌
vestir-verb 👚
tomar-verb 🍵 🤲
preparar-verb 🥣
limpar-verb 🧹
guardar-verb 🗄️
tirar-verb 📸
por-verb ⬇️ 📦
deixar-verb ✋ 🆗
receber-verb 📩
enviar-verb ✉️ ➡️
convidar-verb 💌
encontrar-se-verb 🤝 📍
conversar-verb 💬 💬
agradecer-verb 🙏 💐
parecer-verb 👀 🤔
existir-verb 🌟
costumar-verb 🔁
tentar-verb 🥅
conseguir-verb 🏅
dever-verb ⚖️
ter-de-verb ❗
importante-adjective ❗
diferente-adjective 🧩
igual-adjective 🟰
certo-adjective ✅
errado-adjective ❌
possivel-adjective 👍 ✨
impossivel-adjective 🚫
livre-adjective 🕊️
ocupado-adjective 🔴 📅
pronto-adjective 🏁 ✅
seguinte-adjective ⏭️
ultimo-adjective 🔚
proximo-adjective 👉
sozinho-adjective 🧍
doce-adjective 🍭
salgado-adjective 🧂
fresco-adjective 🍃
magro-adjective 🥒
forte-adjective 💪
fraco-adjective 🥀
pesado-adjective 🏋️
leve-adjective 🪶
largo-adjective ↔️ 👖
estreito-adjective 🤏
comprido-adjective 📏
curto-adjective ✂️
seco-adjective 🏜️
molhado-adjective 💦
escuro-adjective 🌑
simples-adjective ✌️
famoso-adjective 🌟
interessante-adjective 🧐
divertido-adjective 🤣
perigoso-adjective ⚠️
tranquilo-adjective 🧘
calmo-adjective 🌊
nervoso-adjective 😬
preocupado-adjective 😟
zangado-adjective 😠
inteligente-adjective 🧠
educado-adjective 🎩
casado-adjective 💍
solteiro-adjective 🙋
espanhol-adjective 🇪🇸
ingles-adjective 🇬🇧
chines-adjective 🇨🇳
frances-adjective 🇫🇷
alemao-adjective 🇩🇪
europeu-adjective 🇪🇺
local-adjective 📍 🏘️
tipico-adjective 🐓 🏺
publico-adjective 🏛️
serio-adjective 😐
rico-adjective 🤑
pobre-adjective 🪙
gratuito-adjective 🆓
logo-adverb 🔜
antes-adverb ⏮️
depois-adverb ⏭️
as-vezes-adverb 🌓
muitas-vezes-adverb 🔁
normalmente-adverb 📆
de-repente-adverb ⚡
rapidamente-adverb 🚀
finalmente-adverb 🎉
apenas-adverb ☝️
quase-adverb 🤏
demasiado-adverb 🚨
bastante-adverb 🆗
junto-adverb 🤝
ainda-nao-adverb ⏳ 🚫
outra-vez-adverb 🔂
todos-os-dias-adverb 📅 🔁
embora-other 🌧️ ☀️
enquanto-other ⏳ 🔄
assim-other 👌
alem-disso-other ➕
no-entanto-other ↩️
ou-seja-other 🟰
apesar-de-other 🌧️ 🚶
gracas-a-other 🙏
em-vez-de-other 🔁
de-facto-other ✔️
por-causa-de-other 🔗
pelo-menos-other 🔽
de-qualquer-forma-other 🤷
em-geral-other 🌐
sobretudo-other ⭐
varios-other 🔢
muitos-other 👥 👥
opiniao 💭
experiencia 🎒
oportunidade 🚪 ✨
decisao 🔀
objetivo 🎯
projeto 📐
plano 🗺️
diferenca 🆚
mudanca 🔄
resultado 📊
solucao 🔑 💡
duvida ❓
motivo ❔
consequencia ➡️ 💥
situacao 🧩
forma 🔷
parte 🍕
sentido 🧭
cultura 🎭
tradicao 🏺
sociedade 👥
governo 🏛️
politica 🗳️
economia 📈
lei ⚖️
liberdade 🕊️
paz ☮️
guerra ⚔️
regiao 🗺️
aldeia 🏘️
bairro 🏙️ 🏘️
populacao 👥
transito 🚗 🚗
transporte 🚌
paragem 🚏
bagagem 🧳
atraso ⏳
ambiente 🌱
natureza 🌿
clima 🌡️
temperatura 🌡️
ilha 🏝️
costa ⛵
terra 🌍
pedra 🪨
fogo 🔥
barco ⛵
bacalhau 🐟 🧂
sobremesa 🍮
receita 📖 🍳
talho 🥩 🔪
refeicao 🍽️
salario 💶
contrato 📝
entrevista 🎙️
carreira 📈
chefe 👔
equipa 🤝 👥
tarefa ☑️
imposto 🧾
conhecimento 🎓
educacao 🎓
curso 📜
estudante 🎒
biblioteca 📚
texto 📄
frase 💬
gramatica ✏️
sotaque 🗣️
escritor ✍️
museu 🏛️
espetaculo 🎭
concerto 🎻
fado 🎸
ginasio 🏋️
doenca 🤒
gripe 🤧
consulta 🩺
seguro 📃
urgencia 🚑
perigo ⚠️
seguranca 🛡️
ajuda 🆘
conselho 💡
favor 🙏
confianca 🤝
esperanca 🌈
saudade 🌊 💙
alegria 🎉
tristeza 🌧️
vontade ✨
pressa 🏃 💨
paciencia 🐢
silencio 🤫
ligacao 🔗
site 🌐
palavra-passe 🔐
ficheiro 📁
aplicacao 📲
frigorifico 🧊
res-do-chao 🏢
renda 🏠 💶
decidir-verb 🔀
resolver-verb 🧩
depender-verb 🎈
organizar-verb 🗂️
planear-verb 📝
participar-verb 🙋
aceitar-verb 🤝
recusar-verb 🙅
prometer-verb 🤞
sugerir-verb 💡
recomendar-verb ⭐
aconselhar-verb 🧑‍🏫
concordar-verb 👍
discutir-verb 🗣️ 💢
descrever-verb 🖍️
comparar-verb ⚖️
notar-verb 👁️
imaginar-verb 🌈
esperar-que-verb 🤞
lembrar-se-verb 🧠
preocupar-se-verb 😟
divertir-se-verb 🎉
sentir-se-verb 💓
conhecer-se-verb 🤝
acontecer-verb 💥
significar-verb ❓ ➡️
servir-verb 🍽️ 🙋
funcionar-verb ⚙️
estragar-verb 💔
partir-verb 🔨
cair-verb 🍎 ⬇️
magoar-verb 🤕
cuidar-verb 🩹
tratar-verb 💊
melhorar-verb 📈
crescer-verb 🌱
aumentar-verb ⏫
diminuir-verb ⏬
evitar-verb 🚧
proibir-verb 🚫
permitir-verb ✅
obrigar-verb ⛓️
pertencer-verb 🏷️
incluir-verb ➕ 📦
oferecer-verb 🎁
emprestar-verb 🤲
devolver-verb ↩️ 🎁
reservar-verb 📞 🏨
marcar-verb 📍 📅
cancelar-verb ❌ 📅
apanhar-verb 🚌 🏃
atravessar-verb 🚸
seguir-verb 👣
virar-verb ↪️
conduzir-verb 🚘
estacionar-verb 🅿️
mudar-se-verb 📦 🚚
alugar-verb 🔑
nascer-verb 🍼
morrer-verb 🕯️
casar-verb 💒
tocar-verb 🎹
descarregar-verb ⬇️ 📱
carregar-verb 🔌
desligar-verb 📴
necessario-adjective ❗
suficiente-adjective 👌
provavel-adjective 🎲
seguro-adjective 🛡️
habitual-adjective 🔁
estranho-adjective 👽
normal-adjective 🙂
especial-adjective 🎁
principal-adjective 🥇
geral-adjective 🌐
completo-adjective 🧩 ✅
inteiro-adjective 🍕
verdadeiro-adjective ✔️
util-adjective 🧰
alegre-adjective 😃
timido-adjective 🙈
corajoso-adjective 🦁
generoso-adjective 🎁 🤲
honesto-adjective 😇
trabalhador-adjective 🐝
responsavel-adjective 📋
satisfeito-adjective 😌
orgulhoso-adjective 🦚
confortavel-adjective 🛋️ 😌
moderno-adjective 🏙️
antigo-adjective 🏺
popular-adjective 🌟 👥
nacional-adjective 🇵🇹
internacional-adjective 🌍
estrangeiro-adjective 🛂
saudavel-adjective 🥗
grave-adjective 🚨
pessoal-adjective 🙋
diario-adjective 📆
recente-adjective 🆕
futuro-adjective 🔮
atual-adjective 📍 ⏱️
realmente-adverb 💯
certamente-adverb ✔️
provavelmente-adverb 🎲
principalmente-adverb 🥇
especialmente-adverb ⭐
geralmente-adverb 🌐
raramente-adverb 🌑
imediatamente-adverb ⚡
recentemente-adverb 🆕
entretanto-adverb ⏳
claramente-adverb 🔍
completamente-adverb 💯
exatamente-adverb 🎯
felizmente-adverb 🍀
infelizmente-adverb 😞
sinceramente-adverb 💛
de-novo-adverb 🔂
em-breve-adverb 🔜
por-vezes-adverb 🌓
mesmo-assim-adverb 🤷
cada-vez-mais-adverb 📈
`;

export const WORD_EMOJI: ReadonlyMap<string, readonly string[]> = new Map(
  WORD_EMOJI_SOURCE.split('\n')
    .map((line) => line.trim().split(/\s+/))
    .filter((tokens) => tokens.length >= 2)
    .map(([id, ...emoji]) => [id, emoji] as const),
);
