const questions = [
  {category:'ЭЛЕКТРИЧЕСТВО',icon:'⚡',text:'Какой чайник расходует меньше энергии?',answers:['Чайник с водой ровно на одну чашку','Чайник, налитый до краёв','Любой, это не зависит от количества воды'],correct:0,tip:'Нагревай ровно столько воды, сколько тебе нужно.'},
  {category:'ДОМ',icon:'⌂',text:'На улице холодно. Как сберечь тепло дома?',answers:['Открыть окно настежь и включить отопление','Закрыть окна и плотно зашторить на ночь','Держать входную дверь открытой'],correct:1,tip:'Закрытые окна и шторы помогают сохранить тепло.'},
  {category:'ЭЛЕКТРИЧЕСТВО',icon:'⚡',text:'Телевизор выключен пультом и показывает красную точку. Что это значит?',answers:['Он полностью отключён от электричества','Он находится в режиме ожидания','Он заряжает пульт'],correct:1,tip:'Режим ожидания тоже потребляет немного электричества.'},
  {category:'ДОМ',icon:'⌂',text:'Какая привычка помогает холодильнику тратить меньше энергии?',answers:['Часто и надолго открывать дверцу','Ставить горячую кастрюлю внутрь','Не оставлять дверцу открытой'],correct:2,tip:'Планируй, что достать, чтобы меньше держать дверцу открытой.'},
  {category:'ЭНЕРГОПРИВЫЧКИ',icon:'☀',text:'Ты чистишь зубы. Что делать с водой?',answers:['Выключить кран, пока чистишь','Оставить воду течь','Набрать полную ванну'],correct:0,tip:'Закрывая кран, мы бережём воду и энергию на её подогрев.'},
  {category:'ЭЛЕКТРИЧЕСТВО',icon:'⚡',text:'Днём в комнате светло от солнца. Что лучше?',answers:['Использовать дневной свет','Закрыть шторы и включить лампы','Включить все лампы'],correct:0,tip:'Естественный свет бесплатный — открывай шторы днём.'},
  {category:'ДОМ',icon:'⌂',text:'Как быстрее проветрить комнату зимой?',answers:['Немного приоткрыть окно на весь день','Открыть окно широко на несколько минут','Держать окно открытым всю ночь'],correct:1,tip:'Короткое проветривание помогает освежить воздух и не выхолодить стены.'},
  {category:'ТЕХНИКА',icon:'▣',text:'Что сделать, когда ноутбук больше не нужен?',answers:['Оставить включённым на всю ночь','Выключить или перевести в сон','Поставить ещё одну игру'],correct:1,tip:'Выключай технику, если не пользуешься ею долго.'},
  {category:'ЭКОЛОГИЯ',icon:'♧',text:'Что помогает экономить ресурсы при стирке?',answers:['Запускать полную загрузку подходящим режимом','Стирать одну футболку отдельно каждый раз','Стирать всё в самой горячей воде'],correct:0,tip:'Полная загрузка и подходящий режим помогают расходовать меньше воды и энергии.'},
  {category:'ЭНЕРГОПРИВЫЧКИ',icon:'☀',text:'Почему полезно накрыть кастрюлю крышкой?',answers:['Еда готовится быстрее, уходит меньше тепла','Плита начинает работать громче','Крышка охлаждает еду'],correct:0,tip:'Под крышкой тепло сохраняется, и плите нужно меньше работать.'},
  {category:'ДОМ',icon:'⌂',text:'Где лучше поставить холодильник?',answers:['Рядом с горячей плитой или батареей','В прохладном месте подальше от плиты','Под прямым солнцем'],correct:1,tip:'В прохладном месте холодильнику проще сохранять нужную температуру.'},
  {category:'ЭЛЕКТРИЧЕСТВО',icon:'⚡',text:'Какой способ сушить вещи экономит электричество?',answers:['Использовать сушилку каждый раз','Развесить вещи и дать им высохнуть на воздухе','Включить отопление на максимум'],correct:1,tip:'Если позволяет погода, воздух и солнце высушат вещи без электроприбора.'},
  {category:'ТЕХНИКА',icon:'▣',text:'Посудомоечная машина загружена. Как действовать?',answers:['Запустить подходящий полный цикл','Открыть её во время мойки','Запустить несколько циклов с одной тарелкой'],correct:0,tip:'Полная загрузка и экономичный цикл помогают расходовать меньше ресурсов.'},
  {category:'ЭНЕРГОПРИВЫЧКИ',icon:'☀',text:'На улице солнечный летний день. Как высушить футболку?',answers:['На солнце и свежем воздухе','Включить электрический обогреватель','Не сушить и купить новую'],correct:0,tip:'Солнце и воздух — простые помощники без лишнего электричества.'},
  {category:'ДОМ',icon:'⌂',text:'Как сохранить прохладу летом?',answers:['Задёрнуть шторы от жаркого солнца','Всегда держать окно открытым на солнце','Оставить холодильник открытым'],correct:0,tip:'Шторы со стороны солнца помогают помещению меньше нагреваться.'},
  {category:'ЭЛЕКТРИЧЕСТВО',icon:'⚡',text:'Сколько вещей стоит подключать к розетке?',answers:['Столько, сколько нужно сейчас','Все приборы, которые найдёшь','Любые сломанные приборы'],correct:0,tip:'Используй технику по необходимости и выключай после работы.'},
  {category:'ЭКОЛОГИЯ',icon:'♧',text:'Зачем сажают деревья?',answers:['Они помогают природе, животным и людям','Чтобы было больше упаковки','Чтобы расходовать больше электричества'],correct:0,tip:'Деревья поддерживают жизнь, дают тень и создают среду обитания.'},
  {category:'ДОМ',icon:'⌂',text:'На кухне нужен свет. Что лучше сделать?',answers:['Включить только нужный свет','Включить свет во всём доме','Не выключать свет до утра'],correct:0,tip:'Включай свет там и тогда, где он действительно нужен.'},
  {category:'ВОДА',icon:'≈',text:'Зачем чинить капающий горячий кран?',answers:['Чтобы не терять воду и энергию на её нагрев','Чтобы вода капала быстрее','Это только для красоты'],correct:0,tip:'Даже небольшая утечка со временем превращается в большой расход.'},
  {category:'ЭНЕРГОПРИВЫЧКИ',icon:'☀',text:'Что сделать со светом, уходя из дома?',answers:['Выключить ненужные лампы и технику','Включить свет во всех комнатах','Оставить открытыми все окна'],correct:0,tip:'Проверь свет и приборы перед выходом.'},
  {category:'ВОДА',icon:'≈',text:'Почему важно сообщить взрослым о протекающей трубе?',answers:['Чтобы вовремя починить утечку','Чтобы стало мокрее','Чтобы открыть все краны'],correct:0,tip:'Найденная и исправленная утечка помогает сохранить воду.'},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Экономим ли мы энергию, когда в холодильнике ледяная «шуба»?",answers:["да, она охлаждает холодильник дополнительно","это никак не влияет","нет, это повышает энергопотребление"],correct:2,tip:"Ледяная «шуба» мешает холодильнику работать эффективно."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Что оказывает большее влияние на энергопотребление при просмотре телевизора?",answers:["место расположения","телевизионная программа","размер экрана"],correct:2,tip:"Чем больше экран, тем больше энергии обычно требуется."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Что в основном производит лампа накаливания?",answers:["свет","энергия","тепло"],correct:2,tip:"Большая часть энергии лампы накаливания превращается в тепло."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Во сколько раз энергосберегающие лампы могут снизить энергопотребление в квартире?",answers:["в 1,5 раза","в 2 раза","в 5 раз"],correct:2,tip:"Энергосберегающие лампы могут заметно снизить расход электричества."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Какая из ламп наиболее эффективна?",answers:["лампа накаливания","люминесцентная лампа","светодиодная лампа","ртутная лампа"],correct:2,tip:"Светодиодные лампы дают больше света при меньшем расходе энергии."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Какой из показателей обозначает самый высокий класс энергоэффективности бытового прибора?",answers:["класс A","класс B","класс C","класс D"],correct:0,tip:"Класс A обозначает самый высокий класс среди предложенных."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Какой из этих источников энергии является возобновляемым?",answers:["уголь","газ","ветер","нефть"],correct:2,tip:"Ветер — возобновляемый источник энергии."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Английская аббревиатура, которая используется для обозначения термина «светодиод»?",answers:["LED","ABC","USA","BBC"],correct:0,tip:"LED — сокращение от light-emitting diode."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Что происходит с электроэнергией, если оставить зарядное устройство в розетке после того, как телефон отключён?",answers:["Потребление полностью прекращается","Энергия продолжает тратиться вхолостую на работу блока","Блок начинает отдавать энергию обратно в сеть"],correct:1,tip:"Даже без телефона подключённое зарядное устройство продолжает понемногу расходовать электричество."},
  {category:'ЭНЕРГИЯ',icon:'☀',text:"Сколько процентов солнечного света поглощают грязные окна?",answers:["30%","50%","5%"],correct:0,tip:"Грязные окна могут поглощать около 30% солнечного света."},
];;

const playerConfig = [
  {name:'Игрок 1',token:'☀',avatar:'av\n'+
      '  {category:\'ЭНЕРГИЯ\',icon:\'☀\',text:"Какая лампочка служит дольше всего?",answers:["светодиодная лампа","люминесцентная лампа","лампа накаливания"],correct:0,tip:"Светодиодные лампы обычно служат дольше других."},atar-one'
  },
  {name: 'Игрок 2', token: '☾', avatar: 'avatar-two'},
];
const totalSteps = 29;
const state = {
  positions: [0, 0],
  currentPlayer: 0,
  turnOrigin: 0,
  lastQuestion: -1,
  busy: false,
  finished: false,
  pendingQuestion: null,
  pendingLanding:null,answerCorrect:null};
const usedQuestions = new Set();
const board = document.querySelector('#board');
const dice = document.querySelector('#rollButton');
const dieFace = document.querySelector('#dieFace');
const dialog = document.querySelector('#questionDialog');
const resultDialog = document.querySelector('#resultDialog');

function buildBoard(){
  board.replaceChildren();
  for(let index=0;index<=totalSteps;index++){
    const row=Math.floor(index/6);
    const offset=index%6;
    const column=row%2===0?offset:5-offset;
    const cell=document.createElement('div');
    cell.className='cell'+(index===0?' cell-start':'')+(index===totalSteps?' cell-finish':'');
    cell.dataset.cell=String(index);
    cell.style.gridRow=String(row+1);
    cell.style.gridColumn=String(column+1);
    const number=document.createElement('span');number.className='cell-number';number.textContent=String(index===0?'':index);
    const symbol=document.createElement('span');symbol.className='cell-symbol';symbol.textContent=index===0?'⚑':index===totalSteps?'✿':['✦','♧','☀','≈','↗','✧'][(index*7)%6];
    const tokens=document.createElement('span');tokens.className='tokens';tokens.dataset.tokens=String(index);
    cell.append(number,symbol,tokens);board.append(cell);
  }
}

function render(){
  document.querySelectorAll('.tokens').forEach(container=>container.replaceChildren());
  state.positions.forEach((position,player)=>{
    const token=document.createElement('span');token.className=`token token-${player===0?'one':'two'}`;token.textContent=playerConfig[player].token;token.title=playerConfig[player].name;
    board.querySelector(`[data-tokens="${position}"]`)?.append(token);
  });
  board.querySelectorAll('.cell').forEach(cell=>{
    const occupied=state.positions.includes(Number(cell.dataset.cell));
    cell.classList.toggle('cell-player',occupied);
  });
  state.positions.forEach((position,player)=>{
    const score=document.querySelector(`#score${player+1}`);
    const label=document.querySelector(`#position${player+1}`);
    score.textContent=String(position);
    label.textContent=position===0?'Старт':position===totalSteps?'Финиш':`Клетка ${position}`;
    document.querySelector(`#playerRow${player+1}`).classList.toggle('active-player',!state.finished&&player===state.currentPlayer);
  });
  const player=playerConfig[state.currentPlayer];
  document.querySelector('#turnLabel').textContent=`ХОД ИГРОКА ${state.currentPlayer+1}`;
  document.querySelector('#turnAvatar').className=`player-avatar ${player.avatar}`;
  document.querySelector('#turnAvatar').textContent=player.token;
  document.querySelector('#turnName').textContent=player.name;
  document.querySelector('#turnHint').textContent=state.busy?'Выбери ответ на вопрос':state.finished?'Партия завершена':'Твоя очередь — бросай кубик';
  document.querySelector('#progressFill').style.width=`${Math.round(state.positions[state.currentPlayer]/totalSteps*100)}%`;
  document.querySelector('#progressText').textContent=`${state.positions[state.currentPlayer]} из ${totalSteps} шагов`;
  dice.disabled=state.busy||state.finished;
  document.querySelector('#diceTitle').textContent=state.busy?'Твой вопрос!':state.finished?'Финиш!':'Твой ход!';
  document.querySelector('#diceDescription').textContent=state.busy?'Выбери правильный ответ.':state.finished?'Выбери победителя!':'Нажми на кубик и отправляйся в путь.';
  document.querySelector('#rollText').textContent=state.finished?'Партия завершена':'Бросить кубик';
}

function pickQuestion(){
  if(usedQuestions.size===questions.length)usedQuestions.clear();
  const candidates=questions.map((_,i)=>i).filter(i=>!usedQuestions.has(i));
  const selected=candidates[Math.floor(Math.random()*candidates.length)];
  usedQuestions.add(selected);
  return selected;
}

function roll(){
  if(state.busy||state.finished)return;
  const player=state.currentPlayer;
  state.turnOrigin=state.positions[player];
  const steps=Math.floor(Math.random()*6)+1;
  state.busy=true;
  dice.disabled=true;
  dieFace.classList.add('token-bounce');
  dieFace.dataset.value=String(steps);
  document.querySelector('#announcement').textContent=`Появилось число ${steps}. ${playerConfig[player].name} передвигается на ${steps} шагов.`;
  window.setTimeout(()=>{
    dieFace.classList.remove('token-bounce');
    state.pendingLanding=Math.min(totalSteps,state.turnOrigin+steps);
    state.pendingQuestion=pickQuestion();
    state.lastQuestion=state.pendingQuestion;
    openQuestion(steps);
  },520);
}

function openQuestion(steps){
  const question=questions[state.pendingQuestion];
  const player=playerConfig[state.currentPlayer];
  document.querySelector('#questionIcon').textContent=question.icon;
  document.querySelector('#questionCategory').textContent=question.category;
  document.querySelector('#questionStep').textContent=`КЛЕТКА ${state.pendingLanding}`;
  document.querySelector('#questionDie').dataset.value=String(steps);
  document.querySelector('#questionDie').setAttribute('aria-label',`На кубике выпало ${steps}`);
  document.querySelector('#questionRoll').textContent=String(steps);
  document.querySelector('#questionAvatar').className=`player-avatar ${player.avatar}`;
  document.querySelector('#questionAvatar').textContent=player.token;
  document.querySelector('#questionPlayer').textContent=player.name;
  document.querySelector('#questionTitle').textContent=question.text;
  const list=document.querySelector('#answerList');list.replaceChildren();
  document.querySelector('#answerFeedback').textContent='';
  document.querySelector('#answerFeedback').className='answer-feedback';
  const continueButton=document.querySelector('#continueButton');continueButton.classList.add('hidden');
  question.answers.forEach((answer,index)=>{
    const button=document.createElement('button');button.type='button';button.className='answer-option';
    const letter=document.createElement('span');letter.className='answer-letter';letter.textContent=String.fromCharCode(65+index);
    const text=document.createElement('span');text.textContent=answer;
    button.append(letter,text);button.addEventListener('click',()=>chooseAnswer(index));list.append(button);
  });
  state.pendingSteps=steps;
  dialog.showModal();
  list.querySelector('button')?.focus();
}

function chooseAnswer(selected){
  if(!state.busy)return;
  const question=questions[state.pendingQuestion];
  const correct=selected===question.correct;
  state.answerCorrect=correct;
  const buttons=[...document.querySelectorAll('.answer-option')];
  buttons.forEach((button,index)=>{button.disabled=true;if(index===question.correct)button.classList.add('correct');if(index===selected&&!correct)button.classList.add('wrong');});
  const feedback=document.querySelector('#answerFeedback');
  const continueButton=document.querySelector('#continueButton');
  if(correct){
    state.positions[state.currentPlayer]=state.pendingLanding;
    render();
    feedback.textContent=state.pendingLanding===totalSteps
      ? `Верно! ${question.tip} Ты дошёл до финиша!`
      : `Верно! ${question.tip} Теперь бросает соперник.`;
    feedback.className='answer-feedback';
    continueButton.innerHTML=state.pendingLanding===totalSteps
      ? 'Завершить игру <span aria-hidden="true">→</span>'
      : 'Передать ход <span aria-hidden="true">→</span>';
  }else{
    state.positions[state.currentPlayer]=state.turnOrigin;
    render();
    feedback.textContent='Не совсем! Фишка остаётся на месте, теперь ход соперника.';
    feedback.className='answer-feedback incorrect';
    continueButton.innerHTML='Передать ход <span aria-hidden="true">→</span>';
  }
  continueButton.classList.remove('hidden');
  document.querySelector('#announcement').textContent=correct
    ? (state.pendingLanding===totalSteps?'Правильно! Игрок дошёл до финиша.':'Правильно! Ход переходит сопернику.')
    : 'Неверно. Фишка осталась на прежнем месте, ход переходит сопернику.';
}

function continueTurn(){
  if(!state.busy)return;
  dialog.close();
  if(state.answerCorrect&&state.pendingLanding===totalSteps){
    const winner=playerConfig[state.currentPlayer];
    state.busy=false;state.finished=true;state.pendingQuestion=null;state.pendingLanding=null;state.answerCorrect=null;
    render();
    document.querySelector('#resultTitle').textContent=`${winner.name} победил!`;
    document.querySelector('#resultText').textContent=`${winner.name} правильно ответил на вопрос финиша и стал другом энергии!`;
    resultDialog.showModal();
    return;
  }
  state.currentPlayer=1-state.currentPlayer;
  state.busy=false;state.pendingQuestion=null;state.pendingLanding=null;state.answerCorrect=null;render();
  dice.focus();
}

function restart(){
  dialog.close();resultDialog.close();
  state.positions=[0,0];state.currentPlayer=0;state.turnOrigin=0;state.lastQuestion=-1;usedQuestions.clear();state.busy=false;state.finished=false;state.pendingQuestion=null;state.pendingLanding=null;state.answerCorrect=null;
  dieFace.dataset.value='1';render();dice.focus();
  document.querySelector('#announcement').textContent='Новая игра. Начинает игрок 1.';
}

document.querySelector('#continueButton').addEventListener('click',continueTurn);
document.querySelector('#closeDialog').addEventListener('click',()=>{if(state.busy){state.positions[state.currentPlayer]=state.turnOrigin;state.currentPlayer=1-state.currentPlayer;state.busy=false;state.pendingQuestion=null;state.pendingLanding=null;state.answerCorrect=null;render();}dialog.close();});
document.querySelector('#playAgainButton').addEventListener('click',restart);
document.querySelector('#restartTop').addEventListener('click',restart);
dice.addEventListener('click',roll);
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&dialog.open)document.querySelector('#closeDialog').click();});
buildBoard();render();
