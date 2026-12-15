import type { Word } from '../../types/word';
import { adjectives, nouns, others, verbs } from './helpers';

/**
 * Portugal driving-licence study vocabulary (Código da Estrada / IMT exam language).
 * Split across four home scenes; CEFR tags are approximate for deck grouping.
 */
export const drivingA2Words: Word[] = [
  ...nouns('A2', [
    ['o', 'sinal', '标志；信号', 'road sign; signal', 'Respeite o sinal de STOP.', '请遵守停车让行标志。', 'Obey the STOP sign.'],
    ['a', 'sinalização', '交通标志；标线', 'road signing; traffic signs', 'A sinalização nesta estrada é clara.', '这条路上的交通标志很清楚。', 'The signing on this road is clear.'],
    ['o', 'sinal de stop', '停车标志', 'STOP sign', 'Há um sinal de stop no cruzamento.', '十字路口有停车标志。', 'There is a STOP sign at the junction.'],
    ['a', 'cedência de passagem', '让行；减速让行', 'give way; yield', 'O triângulo significa cedência de passagem.', '三角标志表示让行。', 'The triangle means give way.'],
    ['a', 'prioridade', '优先通行权', 'priority; right of way', 'Neste cruzamento, a prioridade é da direita.', '在这个路口，右侧车辆有优先权。', 'At this junction, priority is from the right.'],
    ['o', 'limite de velocidade', '限速', 'speed limit', 'O limite de velocidade é 50 km/h.', '限速是每小时50公里。', 'The speed limit is 50 km/h.'],
    ['a', 'faixa contínua', '实线', 'solid line', 'Não pode ultrapassar com faixa contínua.', '有实线时不能超车。', 'You must not overtake across a solid line.'],
    ['a', 'faixa descontínua', '虚线', 'broken line', 'A faixa descontínua permite ultrapassar.', '虚线允许超车。', 'A broken line allows overtaking.'],
    ['o', 'sentido proibido', '禁止驶入', 'no entry', 'Esta rua tem sentido proibido.', '这条街禁止驶入。', 'This street has a no-entry sign.'],
    ['a', 'proibição', '禁止', 'prohibition', 'Há uma proibição de estacionar aqui.', '这里禁止停车。', 'There is a parking prohibition here.'],
    ['a', 'obrigação', '义务；强制', 'obligation; mandatory rule', 'O cinto é uma obrigação legal.', '安全带是法定义务。', 'The seat belt is a legal obligation.'],
    ['a', 'berma', '路肩', 'hard shoulder; verge', 'Não pare na berma da autoestrada.', '不要停在高速公路路肩上。', 'Do not stop on the motorway hard shoulder.'],
    ['a', 'via', '车道；道路', 'lane; roadway', 'Mantenha-se na via da direita.', '请靠右车道行驶。', 'Keep to the right-hand lane.'],
    ['a', 'seta', '箭头（指示）', 'arrow (direction sign)', 'Siga a seta para a saída.', '按箭头开往出口。', 'Follow the arrow to the exit.'],
    ['o', 'volante', '方向盘', 'steering wheel', 'Segure o volante com as duas mãos.', '请用双手握方向盘。', 'Hold the steering wheel with both hands.'],
    ['o', 'travão', '刹车', 'brake', 'Carregue no travão com suavidade.', '请轻轻踩刹车。', 'Press the brake gently.'],
    ['o', 'acelerador', '油门', 'accelerator', 'Tire o pé do acelerador.', '把脚从油门上拿开。', 'Take your foot off the accelerator.'],
    ['a', 'embraiagem', '离合器', 'clutch', 'Carregue a fundo na embraiagem.', '把离合器踩到底。', 'Press the clutch all the way down.'],
    ['a', 'caixa de velocidades', '变速箱', 'gearbox', 'Esta caixa de velocidades tem seis mudanças.', '这个变速箱有六个挡。', 'This gearbox has six gears.'],
    ['o', 'travão de mão', '手刹', 'handbrake', 'Puxe o travão de mão ao estacionar.', '停车时请拉上手刹。', 'Apply the handbrake when parking.'],
    ['o', 'pisca', '转向灯', 'indicator; turn signal', 'Ligue o pisca antes de virar.', '转弯前请打转向灯。', 'Switch on the indicator before turning.'],
    ['o', 'farol', '车头灯', 'headlight', 'Ligue os faróis à noite.', '晚上请打开车头灯。', 'Switch on the headlights at night.'],
    ['o', 'espelho retrovisor', '后视镜', 'rear-view mirror', 'Olhe para o espelho retrovisor.', '请看后视镜。', 'Look in the rear-view mirror.'],
    ['o', 'para-brisas', '挡风玻璃', 'windscreen', 'O para-brisas está sujo.', '挡风玻璃脏了。', 'The windscreen is dirty.'],
    ['o', 'pneu', '轮胎', 'tyre', 'Verifique a pressão dos pneus.', '请检查轮胎气压。', 'Check the tyre pressure.'],
    ['a', 'buzina', '喇叭', 'horn', 'Só use a buzina em perigo.', '只在有危险时按喇叭。', 'Only use the horn in danger.'],
    ['o', 'motor', '发动机', 'engine', 'O motor ainda está frio.', '发动机还是冷的。', 'The engine is still cold.'],
    ['o', 'gasóleo', '柴油', 'diesel', 'Este carro gasta gasóleo.', '这辆车用柴油。', 'This car runs on diesel.'],
    ['a', 'matrícula', '车牌', 'number plate', 'A matrícula está ilegível.', '车牌看不清。', 'The number plate is illegible.'],
    ['o', 'airbag', '安全气囊', 'airbag', 'O airbag abriu no embate.', '气囊在撞击时打开了。', 'The airbag opened in the impact.'],
    ['a', 'manobra', '驾驶操作；移库', 'manoeuvre', 'A manobra de estacionamento correu bem.', '停车操作很顺利。', 'The parking manoeuvre went well.'],
    ['a', 'marcha atrás', '倒车', 'reverse gear', 'Meta a marcha atrás com cuidado.', '请小心挂倒车挡。', 'Engage reverse carefully.'],
    ['o', 'peão', '行人', 'pedestrian', 'Dê prioridade ao peão na passadeira.', '斑马线上请让行人。', 'Give priority to the pedestrian on the crossing.'],
    ['a', 'multa', '罚款', 'fine', 'Recebi uma multa por excesso de velocidade.', '我因超速收到了罚款。', 'I got a fine for speeding.'],
    ['a', 'escola de condução', '驾校', 'driving school', 'Inscrevi-me numa escola de condução.', '我报名了一家驾校。', 'I enrolled in a driving school.'],
    ['o', 'instrutor', '教练', 'driving instructor', 'O instrutor explicou a rotunda.', '教练讲解了环岛。', 'The instructor explained the roundabout.'],
    ['o', 'exame teórico', '理论考试', 'theory test', 'Passei no exame teórico ontem.', '我昨天通过了理论考试。', 'I passed the theory test yesterday.'],
    ['o', 'exame prático', '路考；实践考试', 'practical driving test', 'O exame prático é na terça-feira.', '路考在星期二。', 'The practical test is on Tuesday.'],
    ['o', 'código da estrada', '道路法典', 'highway code', 'Estudo o código da estrada todas as noites.', '我每天晚上学习道路法典。', 'I study the highway code every night.'],
    ['o', 'IMT', '交通管理局（IMT）', 'IMT (mobility and transport institute)', 'O IMT emite a carta de condução.', 'IMT负责发放驾照。', 'The IMT issues the driving licence.'],
  ]),

  ...verbs('A2', [
    ['ultrapassar', '超车', 'to overtake', 'Só ultrapasse se for seguro.', '只有在安全时才能超车。', 'Only overtake if it is safe.'],
    ['abrandar', '减速', 'to slow down', 'Abrandar antes da curva.', '转弯前请减速。', 'Slow down before the bend.'],
    ['travar', '刹车；制动', 'to brake', 'Trave a tempo no semáforo.', '在红绿灯前及时刹车。', 'Brake in time at the traffic lights.'],
    ['acelerar', '加速', 'to accelerate', 'Não acelere dentro da localidade.', '在市区内不要加速。', 'Do not accelerate inside the built-up area.'],
    ['sinalizar', '打灯示意', 'to signal', 'Sinalize a mudança de direção.', '变道或转弯时请打灯。', 'Signal the change of direction.'],
    ['circular', '行驶；通行', 'to drive; to circulate', 'É proibido circular sem luzes.', '不开灯行驶是禁止的。', 'It is forbidden to drive without lights.'],
  ]),

  ...adjectives('A2', [
    ['obrigatório', '强制的；必须的', 'mandatory; compulsory', 'O uso do cinto é obrigatório.', '使用安全带是强制的。', 'Wearing a seat belt is mandatory.'],
    ['proibido', '禁止的', 'forbidden; prohibited', 'É proibido usar o telemóvel ao volante.', '开车时禁止使用手机。', 'Using a phone at the wheel is forbidden.'],
  ]),

  ...others('A2', [
    ['ceda a passagem', '请让行', 'give way', 'Ceda a passagem aos peões.', '请给行人让行。', 'Give way to pedestrians.'],
    ['sentido obrigatório', '规定行驶方向', 'mandatory direction', 'Siga o sentido obrigatório à direita.', '请按规定方向向右行驶。', 'Follow the mandatory direction to the right.'],
  ]),
];

export const drivingB1Words: Word[] = [
  ...nouns('B1', [
    ['o', 'limpa-para-brisas', '雨刮器', 'windscreen wiper', 'Ligue o limpa-para-brisas.', '请打开雨刮器。', 'Switch on the windscreen wiper.'],
    ['a', 'distância de segurança', '安全车距', 'safety distance', 'Mantenha a distância de segurança.', '请保持安全车距。', 'Keep a safe following distance.'],
    ['o', 'excesso de velocidade', '超速', 'speeding; excess speed', 'O excesso de velocidade é perigoso.', '超速很危险。', 'Speeding is dangerous.'],
    ['a', 'contraordenação', '交通违章', 'traffic offence', 'Avançar o sinal vermelho é contraordenação.', '闯红灯属于交通违章。', 'Running a red light is a traffic offence.'],
    ['a', 'faixa de rodagem', '行车道', 'carriageway', 'Não pare no meio da faixa de rodagem.', '不要停在行车道中间。', 'Do not stop in the middle of the carriageway.'],
    ['a', 'preferência', '先行权', 'right of way', 'Quem vem da direita tem preferência.', '从右侧来的车有先行权。', 'Traffic from the right has the right of way.'],
    ['a', 'mudança de direção', '转向；变道', 'change of direction', 'Faça a mudança de direção com antecipação.', '请提前打灯转向。', 'Change direction with anticipation.'],
    ['o', 'seguro automóvel', '车险', 'car insurance', 'O seguro automóvel está em dia.', '车险是有效的。', 'The car insurance is up to date.'],
    ['a', 'inspeção periódica', '车辆年检（IPO）', 'periodic vehicle inspection', 'O carro precisa de inspeção periódica.', '这辆车需要做年检。', 'The car needs a periodic inspection.'],
    ['a', 'Via Verde', 'Via Verde（电子过路）', 'Via Verde (electronic toll)', 'Passei a portagem com Via Verde.', '我用Via Verde过了收费站。', 'I went through the toll with Via Verde.'],
    ['a', 'categoria B', 'B类驾照', 'category B licence', 'Tirei a carta na categoria B.', '我考的是B类驾照。', 'I got a category B licence.'],
    ['o', 'candidato', '考生；申请人', 'candidate; applicant', 'O candidato está nervoso no exame.', '考生在考试时很紧张。', 'The candidate is nervous in the test.'],
    ['a', 'carta provisória', '临时驾照', 'provisional licence', 'Recebi a carta provisória por email.', '我通过邮件收到了临时驾照。', 'I received the provisional licence by email.'],
    ['o', 'documento único', '车辆登记文件', 'single vehicle document', 'Leve o documento único no carro.', '请把车辆登记文件带在车上。', 'Keep the single vehicle document in the car.'],
    ['o', 'condutor', '驾驶员', 'driver', 'O condutor deve estar atento.', '驾驶员必须保持注意。', 'The driver must stay alert.'],
    ['o', 'embate', '碰撞；撞击', 'collision; impact', 'O embate foi ligeiro, sem feridos.', '碰撞较轻，没有人受伤。', 'The impact was slight, with no injuries.'],
    ['a', 'localidade', '城镇建成区', 'built-up area', 'Dentro da localidade, o limite é 50.', '在建成区内限速50。', 'Inside a built-up area, the limit is 50.'],
    ['o', 'cruzamento perigoso', '危险路口', 'dangerous junction', 'Abrande neste cruzamento perigoso.', '在这个危险路口请减速。', 'Slow down at this dangerous junction.'],
  ]),

  ...verbs('B1', [
    ['ceder', '让行；让出', 'to yield; to give way', 'Deve ceder a passagem à direita.', '必须给右侧车辆让行。', 'You must give way to the right.'],
    ['estacionar em bateria', '斜向停车', 'to park at an angle', 'Estacione em bateria entre as linhas.', '请在标线内斜向停车。', 'Park at an angle between the lines.'],
    ['fazer marcha atrás', '倒车', 'to reverse', 'Faça marcha atrás olhando por cima do ombro.', '倒车时请转头从肩上看。', 'Reverse while looking over your shoulder.'],
    ['avançar o sinal', '闯信号灯', 'to jump a light / run a signal', 'Não avance o sinal vermelho.', '不要闯红灯。', 'Do not jump the red light.'],
  ]),

  ...adjectives('B1', [
    ['imprudente', '鲁莽的', 'reckless', 'A condução imprudente causa acidentes.', '鲁莽驾驶会导致事故。', 'Reckless driving causes accidents.'],
    ['atento', '专心的；留心的', 'attentive; alert', 'O condutor atento antecipa o perigo.', '专心的驾驶员能预判危险。', 'An alert driver anticipates danger.'],
  ]),

  ...others('B1', [
    ['ao volante', '在驾驶中；在方向盘前', 'at the wheel', 'Não fale ao telemóvel ao volante.', '开车时不要打电话。', 'Do not talk on the phone at the wheel.'],
    ['em excesso de velocidade', '超速行驶中', 'while speeding', 'Foi apanhado em excesso de velocidade.', '他因超速被抓。', 'He was caught while speeding.'],
  ]),
];

export const drivingWords: Word[] = [...drivingA2Words, ...drivingB1Words];
