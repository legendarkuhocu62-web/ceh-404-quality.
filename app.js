(()=>{'use strict';
const d=window.CEH_DATA,L=window.CEH_LOGIC,D=window.CEH_DIALOGUE,O=window.CEH_S06_S08_PREP,app=document.getElementById('app'),key='ceh404.quality.mdk0101.20261216';
const INVESTMENT_IMAGE_IDS={"A":"15D-LxpZJ6TM6Okyj9d7hGycq9B5chkGo","B":"1_lGMCZtgH8y3Lw2EJxrkbu4c0Q9a8ZJg","C":"1r6YYWkhtOj0C871WZLDkwFsIr_PS-kow","D":"1zH0Sky2pJbyMk6qbb0WhdErfI_TKE_Jf","E":"1HFI1GHkz1ZqGC7KazXdLOsSGfwDT9JWn","F":"1G_687hAS3B9OstBgMzfI_fX08lMCbpfY","G":"15aIs9zLjd1N0dtG_0IVmjvceBHWICqS4","H":"1xEI2FWSmzXVU-3QDLitoIHr_-i76dSdj","I":"1lCBaS6H9xmzp9wm3KpNfhwFu3aLdCZyc","J":"1Sq7IhrZ8DDjtUOca77Nmm3Oyu8ExJdGb","K":"1iGVXtESXqUWZjuN6I64b1eC5nmvh7WE-","L":"1XKLQSBxwA8L2aLIpIsvyCLJohbYEvC9F","M":"1dM03d_dg35ENzi9ZlUHgJ3rLgG0sDxXl"};
let s;try{s=L.validState(JSON.parse(localStorage.getItem(key)||'null'))}catch(_){s=L.initial()}
// Старые сохранения на eduIntro также проходят сюжетную прелюдию; её продолжение открывает документы.
 const materialsUI=window.CEH_MATERIALS.create({getState:()=>s,data:d,root:app});
 const A={title:'assets/optimized/backgrounds/CH1-IMG-001_Главный-экран.webp',gate:'assets/optimized/backgrounds/CH1-IMG-006_Внешняя проходная.webp',entry:'assets/optimized/backgrounds/CH1-IMG-002_Входная зона и турникеты.webp?v=approved-20261109',office:'assets/optimized/backgrounds/CH1-IMG-005_Технологический отдел.webp',engineer:'assets/optimized/backgrounds/CH1-IMG-014_Инженерный кабинет.webp',group:'assets/backgrounds/CH1-IMG-020_S03_three_characters.jpeg',badge:'assets/optimized/icons/CH404-CH1-S00-001_employee_badge_technician.webp',badgeFemale:'assets/icons/CH404-CH1-S00-002_employee_badge_female_blurred.png',irina:'assets/optimized/characters/CH1-IMG-013_Женский персонаж с планшетом.webp',irina_friendly:'assets/optimized/characters/CH1-IMG-015_irina_friendly.webp',irina_focused:'assets/optimized/characters/CH1-IMG-016_irina_focused.webp',meeting:'assets/backgrounds/CH1-IMG-019_S03_Переговорная_без_персонажей.jpeg',shop:'assets/backgrounds/CH1-IMG-009_Производственный цех.png',andrey:'assets/optimized/characters/CH1-IMG-012_Персонаж Андрей Громов.webp',marina:'assets/optimized/characters/CH1-IMG-011_Персонаж Марина Власова.webp'};
function e(x){return String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function btn(t,act,id='',cls='',disabled=false){return `<button type="button" class="btn ${cls}" data-act="${e(act)}" data-id="${e(id)}"${disabled?' disabled':''}>${e(t)}</button>`}
/* EDU-01 documents: view original image without resetting scene or inputs. */
let eduDocumentDialog=null,eduDocumentReturnFocus=null;
function showEduDocument(src,title){
  if(!eduDocumentDialog){
    const dlg=document.createElement('dialog');
    dlg.className='edu-document-dialog';
    dlg.setAttribute('aria-labelledby','edu-document-dialog-title');
    dlg.innerHTML='<div class="edu-document-dialog__header"><h2 id="edu-document-dialog-title"></h2><button type="button" class="edu-document-dialog__close" aria-label="Закрыть документ">✕</button></div><div class="edu-document-dialog__body"><img alt="" loading="eager"></div><div class="edu-document-dialog__zoom"><button type="button" data-zoom-out aria-label="Уменьшить документ">−</button><output data-zoom-level>100%</output><button type="button" data-zoom-in aria-label="Увеличить документ">+</button></div><a class="edu-document-dialog__original" target="_blank" rel="noopener">Открыть оригинал для увеличения</a>';
    const body=dlg.querySelector('.edu-document-dialog__body');
    const photo=body.querySelector('img');
    let zoom=1;
    // 100% means "fit the WHOLE document". Scrolling is enabled only after zooming.
    const renderDocumentScale=()=>{
      if(!dlg.open||!photo.naturalWidth||!photo.naturalHeight)return;
      const box=body.getBoundingClientRect();
      const computed=getComputedStyle(body);
      const availableW=Math.max(1,box.width-parseFloat(computed.paddingLeft)-parseFloat(computed.paddingRight)-2);
      const availableH=Math.max(1,box.height-parseFloat(computed.paddingTop)-parseFloat(computed.paddingBottom)-2);
      const factor=Math.min(1,availableW/photo.naturalWidth,availableH/photo.naturalHeight);
      const fittedW=photo.naturalWidth*factor;
      const fittedH=photo.naturalHeight*factor;
      photo.style.setProperty('width',Math.round(fittedW*zoom)+'px','important');
      photo.style.setProperty('height',Math.round(fittedH*zoom)+'px','important');
      photo.style.setProperty('max-width','none');
      photo.style.setProperty('max-height','none');
      body.classList.toggle('is-zoomed',zoom>1);
      body.style.overflow=zoom>1?'auto':'hidden';
      dlg.querySelector('[data-zoom-level]').textContent=Math.round(zoom*100)+'%';
    };
    const updateZoom=(value)=>{
      zoom=Math.max(1,Math.min(3,Math.round(value*4)/4));
      renderDocumentScale();
      if(zoom===1){body.scrollTop=0;body.scrollLeft=0;}
    };
    dlg.querySelector('.edu-document-dialog__close').addEventListener('click',()=>dlg.close());
    dlg.querySelector('[data-zoom-in]').addEventListener('click',()=>updateZoom(zoom+.25));
    dlg.querySelector('[data-zoom-out]').addEventListener('click',()=>updateZoom(zoom-.25));
    photo.addEventListener('load',()=>{if(dlg.open)renderDocumentScale();});
    window.addEventListener('resize',()=>{if(dlg.open)requestAnimationFrame(renderDocumentScale);});
    dlg.addEventListener('close',()=>{
      zoom=1;
      body.classList.remove('is-zoomed');
      body.style.removeProperty('overflow');
      photo.style.removeProperty('width');photo.style.removeProperty('height');
      photo.style.removeProperty('max-width');photo.style.removeProperty('max-height');
      if(eduDocumentReturnFocus&&eduDocumentReturnFocus.isConnected)eduDocumentReturnFocus.focus({preventScroll:true});
    });
    dlg._fitDocument=()=>{zoom=1;renderDocumentScale();body.scrollTop=0;body.scrollLeft=0;};
    document.body.appendChild(dlg);
    eduDocumentDialog=dlg;
  }
  eduDocumentReturnFocus=document.activeElement;
  eduDocumentDialog.querySelector('#edu-document-dialog-title').textContent=title;
  const photo=eduDocumentDialog.querySelector('.edu-document-dialog__body img');
  photo.src=src;
  photo.alt=title;
  eduDocumentDialog.querySelector('.edu-document-dialog__original').href=src;
  if(!eduDocumentDialog.open)eduDocumentDialog.showModal();
  requestAnimationFrame(()=>eduDocumentDialog._fitDocument());
  eduDocumentDialog.querySelector('.edu-document-dialog__close').focus({preventScroll:true});
}
app.addEventListener('click',ev=>{
  const link=ev.target.closest('a[data-edu-image]');
  if(!link||!app.contains(link)||typeof HTMLDialogElement==='undefined')return;
  ev.preventDefault();
  showEduDocument(link.getAttribute('href'),link.dataset.title||'Документ ОТК');
});
/* S04 investment catalogue: accessible in-game budget overflow notice.
   Keep portfolio state and scroll position unchanged when an addition is rejected. */
let budgetDialog=null,budgetReturnFocus=null,budgetScrollY=0;
function showBudgetLimit(item,remaining){
  if(!budgetDialog){
    const dlg=document.createElement('dialog');
    dlg.className='budget-limit-dialog';
    dlg.setAttribute('aria-labelledby','budget-limit-heading');
    dlg.setAttribute('aria-describedby','budget-limit-summary');
    dlg.innerHTML='<div class="budget-limit-dialog__top"><span class="budget-limit-dialog__tag">ЦЕХ 404 · ИНВЕСТКОМИТЕТ</span><h2 id="budget-limit-heading">Бюджет превышен</h2></div>'+
      '<p id="budget-limit-summary">Эту инициативу пока нельзя добавить в портфель.</p>'+
      '<div class="budget-limit-dialog__numbers"><div><span>Доступно</span><strong data-budget-remaining></strong></div><div><span>Стоимость инициативы</span><strong data-budget-cost></strong></div></div>'+
      '<p class="budget-limit-dialog__tip">Пересмотри уже выбранные мероприятия или выбери инициативу, которая помещается в оставшийся бюджет.</p>'+
      '<div class="budget-limit-dialog__actions"><button type="button" class="budget-limit-dialog__button">ПОНЯТНО</button></div>';
    dlg.querySelector('.budget-limit-dialog__button').addEventListener('click',()=>dlg.close());
    dlg.addEventListener('close',()=>{if(budgetReturnFocus&&budgetReturnFocus.isConnected)budgetReturnFocus.focus({preventScroll:true});window.scrollTo(0,budgetScrollY);});
    document.body.appendChild(dlg);budgetDialog=dlg;
  }
  budgetReturnFocus=document.activeElement;
  budgetScrollY=window.scrollY;
  const name=item?.title||'инициативу';
  budgetDialog.querySelector('#budget-limit-summary').textContent='Нельзя добавить «'+name+'»: стоимость превышает оставшийся бюджет.';
  budgetDialog.querySelector('[data-budget-remaining]').textContent=remaining+' млн у.е.';
  budgetDialog.querySelector('[data-budget-cost]').textContent=item.cost+' млн у.е.';
  if(!budgetDialog.open)budgetDialog.showModal();
  budgetDialog.querySelector('.budget-limit-dialog__button').focus({preventScroll:true});
  if(window.scrollY!==budgetScrollY)window.scrollTo(0,budgetScrollY);
}
/* Restart uses an accessible, in-game confirmation with the same approved
   industrial modal design as the S04 budget overflow warning. */
let restartDialog=null,restartReturnFocus=null,restartScrollY=0;
function showRestartConfirmation(){
  if(!restartDialog){
    const dlg=document.createElement('dialog');
    dlg.className='budget-limit-dialog restart-confirm-dialog';
    dlg.setAttribute('aria-labelledby','restart-confirm-heading');
    dlg.setAttribute('aria-describedby','restart-confirm-summary');
    dlg.innerHTML='<div class="budget-limit-dialog__top">'+
      '<span class="budget-limit-dialog__tag">ЦЕХ 404 · НОВАЯ ИГРА</span>'+
      '<h2 id="restart-confirm-heading">Начать заново?</h2></div>'+
      '<p id="restart-confirm-summary" class="restart-confirm-dialog__summary">Текущий прогресс, выбранные инвестиции и выполненные задания будут сброшены.</p>'+
      '<p class="budget-limit-dialog__tip">Можно вернуться к игре без потери результатов.</p>'+
      '<div class="budget-limit-dialog__actions">'+
      '<button type="button" class="budget-limit-dialog__button restart-confirm-dialog__cancel" data-restart-cancel>ОТМЕНА</button>'+
      '<button type="button" class="budget-limit-dialog__button restart-confirm-dialog__confirm" data-restart-confirm>НАЧАТЬ ЗАНОВО</button></div>';
    dlg.querySelector('[data-restart-cancel]').addEventListener('click',()=>dlg.close());
    dlg.querySelector('[data-restart-confirm]').addEventListener('click',()=>{
      restartReturnFocus=null;
      dlg.close();
      s=L.initial();
      window.CEH_INVESTMENT_CATALOG?.reset();
      render();
      window.scrollTo(0,0);
    });
    dlg.addEventListener('close',()=>{
      if(restartReturnFocus){
        if(restartReturnFocus.isConnected)restartReturnFocus.focus({preventScroll:true});
        window.scrollTo(0,restartScrollY);
      }
      restartReturnFocus=null;
    });
    document.body.appendChild(dlg);
    restartDialog=dlg;
  }
  restartReturnFocus=document.activeElement;
  restartScrollY=window.scrollY;
  if(!restartDialog.open)restartDialog.showModal();
  restartDialog.querySelector('[data-restart-cancel]').focus({preventScroll:true});
}
/* The enterprise pass requires an actual name. Never use native alert():
   Android browsers otherwise display the site host rather than the game's UI. */
let badgeNameDialog=null,badgeNameReturnFocus=null;
function showBadgeNameRequired(){
  if(!badgeNameDialog){
    const dlg=document.createElement('dialog');
    dlg.className='edu-feedback-dialog badge-name-dialog';
    dlg.setAttribute('aria-labelledby','badge-name-heading');
    dlg.setAttribute('aria-describedby','badge-name-description');
    dlg.innerHTML='<div class="edu-feedback-dialog__top">'+
      '<span class="edu-feedback-dialog__tag">ЦЕХ 404 · ПЕРСОНАЛЬНЫЙ ПРОПУСК</span>'+
      '<h2 id="badge-name-heading">Введите имя</h2></div>'+
      '<p id="badge-name-description">Укажите своё имя, чтобы оформить персональный пропуск на предприятие.</p>'+
      '<div class="edu-feedback-dialog__actions">'+
      '<button type="button" class="edu-feedback-dialog__button" data-name-dialog-ok>ПОНЯТНО</button></div>';
    dlg.querySelector('[data-name-dialog-ok]').addEventListener('click',()=>dlg.close());
    dlg.addEventListener('close',()=>{
      const field=document.getElementById('name');
      if(field&&field.isConnected)field.focus({preventScroll:true});
      else if(badgeNameReturnFocus?.isConnected)badgeNameReturnFocus.focus({preventScroll:true});
      badgeNameReturnFocus=null;
    });
    document.body.appendChild(dlg);
    badgeNameDialog=dlg;
  }
  badgeNameReturnFocus=document.activeElement;
  if(!badgeNameDialog.open)badgeNameDialog.showModal();
  badgeNameDialog.querySelector('[data-name-dialog-ok]').focus({preventScroll:true});
}
/* In-game EDU feedback. Native browser alert() has browser-owned styling and
   incorrectly appears as an external site confirmation on Android. */
let eduFeedbackDialog=null,eduFeedbackReturnFocus=null;
function showEduFeedback(message){
  if(!eduFeedbackDialog){
    const dlg=document.createElement('dialog');
    dlg.className='edu-feedback-dialog';
    dlg.setAttribute('aria-labelledby','edu-feedback-heading');
    dlg.setAttribute('aria-describedby','edu-feedback-message');
    dlg.innerHTML='<div class="edu-feedback-dialog__top"><span class="edu-feedback-dialog__tag">ЦЕХ 404 · EDU-01</span><h2 id="edu-feedback-heading">Проверь расчёт</h2></div><p id="edu-feedback-message"></p><div class="edu-feedback-dialog__actions"><button type="button" class="edu-feedback-dialog__button">ПОПРОБОВАТЬ ЕЩЁ РАЗ</button></div>';
    dlg.querySelector('.edu-feedback-dialog__button').addEventListener('click',()=>dlg.close());
    dlg.addEventListener('close',()=>{
      if(eduFeedbackReturnFocus&&eduFeedbackReturnFocus.isConnected){
        eduFeedbackReturnFocus.focus({preventScroll:true});
      }
    });
    document.body.appendChild(dlg);
    eduFeedbackDialog=dlg;
  }
  eduFeedbackReturnFocus=document.activeElement;
  eduFeedbackDialog.querySelector('#edu-feedback-heading').textContent=
    message.startsWith('Вы неправильно рассчитали')?'Проверь расчёт':'Проверь ответ';
  eduFeedbackDialog.querySelector('#edu-feedback-message').textContent=message;
  if(!eduFeedbackDialog.open)eduFeedbackDialog.showModal();
  eduFeedbackDialog.querySelector('.edu-feedback-dialog__button').focus({preventScroll:true});
}
function frame(bg,content,cls=''){return `<section class="stage-scene ${cls}" style="--bg:url('${bg}')"><div class="scene-content">${content}</div></section>`}
function chapterDialogue(key,speaker,role,text,portrait,finish,variant='scene'){return D.render({key,speaker,role,text,portrait,finish,variant})}
/* S00 desktop cover: keep the Start hitbox aligned with the 16:9 artwork
   when object-fit:contain preserves every edge of the artwork. */
function syncStartHitbox(){
 // The start text is baked into the approved image, so its exact coordinates
 // must not be guessed from percentages. Make the entire desktop cover clickable.
 const hit=app.querySelector('.desktop-start-hitbox');
 if(!hit)return;
 hit.style.inset='0';
 hit.style.left='0';
 hit.style.top='0';
 hit.style.width='100%';
 hit.style.height='100%';
}

function render(){document.body.classList.toggle('s00-mobile-cover-active',s.scene==='S00'&&s.s00===0);document.body.classList.toggle('s00-desktop-cover-active',s.scene==='S00'&&s.s00===0);document.body.classList.toggle('s00-mobile-badge-active',s.scene==='S00'&&s.s00===4);document.body.classList.toggle('dialogue-mode-active',s.scene==='S01'||(s.scene==='S03'&&(!!s.s03Person||s.s03ConclusionSeen))||(s.scene==='S04'&&s.s04Mode==='gromov')||(s.scene==='S05'&&s.s05Phase!=='committee')||(s.scene==='S06'&&!s.s06IntroSeen)||(s.scene==='S02'&&['intro','feedback'].includes(s.s02Step)));document.body.classList.toggle('s02-view-active',s.scene==='S02');document.body.classList.toggle('s03-mobile-choice-active',s.scene==='S03'&&!s.s03Person&&!s.s03ConclusionSeen);let html='';if(s.scene==='S00'){
 if(s.s00===0)html=frame(A.title,`<div class="desktop-start-visual"><picture><source media="(min-aspect-ratio: 21/10)" srcset="assets/optimized/backgrounds/CH1-IMG-001_S00_desktop_wide_2048x941.svg"><img src="${A.title}" alt="ЦЕХ 404 — производственная игра-симулятор. Начало игры." fetchpriority="high"></picture><button type="button" class="desktop-start-hitbox" data-act="s00next" aria-label="Начать игру"></button></div><div class="mobile-start-visual"><img src="assets/backgrounds/CH1-IMG-021_S00_start_mobile_composite.jpeg" alt="ЦЕХ 404 — производственная игра-симулятор, мобильная стартовая заставка" fetchpriority="high"><button type="button" class="mobile-start-hitbox" data-act="s00next" aria-label="Начать игру"></button></div>`,'cover mobile-cover-s00');
 if(s.s00===1)html=frame(A.gate,chapterDialogue('S00:gate:1','ЦЕХ 404','Первый день на предприятии','Сегодня твой первый день на машиностроительном предприятии «ЦЕХ 404». За проходной уже началась рабочая смена.', '',btn('Далее','s00next','','primary'),'inline'),'gate-scene');
 if(s.s00===2)html=frame(A.gate,chapterDialogue('S00:gate:2','ЦЕХ 404','Первый рабочий день','Тебе предстоит познакомиться с людьми, оборудованием и процессами, от которых зависит работа всего предприятия.', '',btn('Подойти к проходной','s00next','','primary'),'inline'),'gate-scene');
 if(s.s00===3)html=frame(A.entry,`<div class="glass"><h1>ДОПУСК НА ПРЕДПРИЯТИЕ</h1><p>Для входа на территорию необходимо оформить персональный пропуск.</p><label for="name">Как тебя зовут?</label><input id="name" maxlength="40" placeholder="Введите имя" value="${e(s.name)}">${btn('Получить пропуск','badge','','primary')}</div>`,'entrance-scene');
 if(s.s00===4)html=frame(A.entry,`<div class="glass badge-screen"><h1>Пропуск получен</h1><div class="badge-card"><img src="${(s.avatarRecommendation || window.CEH_NAME_REGISTRY?.detect(s.name)?.recommendedAvatar)==='female'?A.badgeFemale:A.badge}" alt="Пропуск специалиста по управлению качеством" decoding="async" fetchpriority="high"><div class="badge-overlay"><strong>${e(s.name)}</strong></div></div>${btn('Пройти через турникет','next','S01','primary')}</div>`,'entrance-scene entrance-scene--badge');
 }else if(s.scene==='S01'){
 const speaker=d.characters.irina;
 let text='';
 if(s.s01<4){
   // Only on wide screens: join the first TWO approved lines into one speech.
   // The dialogue component still splits by measured height if necessary.
   // Narrow phones and old saves at s01=1 retain the original sequence.
   const joined=s.s01===0&&window.matchMedia('(min-width:1024px)').matches;
   const speech=joined
     ?d.intro[0]+'\n'+d.intro[1]
     :d.intro[s.s01];
   const asset=s.s01===0?'irina_friendly':s.s01>=2?'irina_focused':'irina';
   text=chapterDialogue('S01:intro:'+s.s01+(joined?':joined':''),speaker.name,speaker.role,speech.replace('[Имя]',s.name),A[asset],btn(s.s01===3?'Задать вопросы Ирине':'Далее','introNext',joined?'skipSecondIntro':'','primary'));
 }else if(s.reply){
   const q=d.questions.find(x=>x.id===s.reply);
   const asset=s.reply==='problems'?'irina_focused':'irina';
   text=chapterDialogue('S01:reply:'+s.reply,speaker.name,speaker.role,q.answer,A[asset],btn('Вернуться к вопросам','replyClose','','primary'));
 }else{
   text='<div class="glass s01-questions"><h2>О чём ты хочешь спросить?</h2><div class="choices">'+d.questions.map(q=>btn((s.asked.includes(q.id)?'✓ ':'')+q.label,'ask',q.id,s.asked.includes(q.id)?'seen':'')).join('')+'</div>'+(s.asked.length===3?btn('Открыть отчёт','next','S02','primary'):'')+'</div>';
 }
 html=frame(A.office,text,'dialogue-stage dialogue-stage--office');
 }else if(s.scene==='S02'){html=window.CEH_S02.render(s,d,A,frame,btn,chapterDialogue,e);
 }else if(s.scene==='S03'){
 if(s.s03ConclusionSeen){
   html=frame(A.meeting,chapterDialogue('S03:conclusion','Ирина Соколова','Главный технолог','Теперь у тебя есть несколько точек зрения. Изучи возможные направления инвестиций и подумай, какие из них действительно помогут предприятию.',A.irina,btn('Выбрать приоритет','next','S04','primary')),'dialogue-stage dialogue-stage--meeting');
 }else if(s.s03Person){
   const p=d.people.find(x=>x.id===s.s03Person);
   // One pre-written question per specialist: no redundant chooser screen.
   // The question itself is displayed as the player's action, then the same answer
   // appears in the fixed character dialogue frame.
   const isAnswer=s.s03QuestionMode==='answer';
   const content=chapterDialogue(
     isAnswer?'S03:answer:'+p.id:'S03:speech:'+p.id,
     p.name,p.role,isAnswer?p.reply:p.speech,A[p.id],
     isAnswer?btn('К специалистам','closePerson',p.id,'primary'):
       (btn(p.question,'s03Ask',p.id,'primary').replace(e(p.question),'<span class="s03-question-first">'+e(({andrey:'Что вы думаете',irina:'Что важно проверить',marina:'Что важно для'})[p.id]||p.question)+'</span> <span class="s03-question-second">'+e(({andrey:'об оборудовании?',irina:'в потерях?',marina:'бюджета?'})[p.id]||'')+'</span>')+btn('К специалистам','closePerson',p.id,''))
   );
   html=frame(A.meeting,content,'dialogue-stage dialogue-stage--meeting'+(isAnswer?'':' s03-specialist-speech'));
 }else{
   const s03SeatOrder=['andrey','irina','marina'];
   const buttons=s03SeatOrder.map(id=>d.people.find(p=>p.id===id)).filter(Boolean).map(p=>`<button type="button" class="btn person-choice ${s.s03Read.includes(p.id)?'seen':''}" data-act="person" data-id="${e(p.id)}"><span class="person-choice__name">${s.s03Read.includes(p.id)?'✓ ':''}${e(p.name)}</span><span class="person-choice__role">${e(p.role)}</span></button>`).join('');
   const readCount=s.s03Read.length;
   const nextAction=readCount===3?btn('Завершить обсуждение','s03Conclusion','','primary'):'<p class="s03-progress">Прослушано '+readCount+' из 3 основных позиций</p>';
   const content='<div class="s03-chooser"><div class="s03-chooser__intro"><h1>Три профессиональные позиции</h1><p>Перед подготовкой рекомендаций выслушай специалистов.</p></div><div class="choices">'+buttons+'</div><div class="s03-chooser__next">'+nextAction+'</div></div>';
   html=frame(A.group,content,'s03-group-scene');
 }
 }else if(s.scene==='S04'){
 let h='<div class="glass document document--'+e(s.s04Mode)+'">'+(['savedFinal','reviewFinal'].includes(s.s04Mode)?'<h1 class="s04-saved__page-title"><span class="s04-saved__title-icon" aria-hidden="true">▤</span><span>Инвестиционное предложение</span></h1>':'<h1>Инвестиционное предложение</h1>');
 if(s.s04Mode==='priority'){
  h+='<p>Выбери основной приоритет инвестиционной программы. После выбора одного приоритета можно перейти к мероприятиям.</p><div class="choices">'+d.goals.map(x=>x.id==='quality'?btn((s.priority===x.id?'✓ ':'')+x.label,'priority',x.id,s.priority===x.id?'selected priority-quality':'priority-quality').replace('качества и устойчивости','качества<span class="priority-quality-break"> </span>и устойчивости'):btn((s.priority===x.id?'✓ ':'')+x.label,'priority',x.id,s.priority===x.id?'selected':'')).join('')+'</div>'+btn('Выбрать мероприятия','catalog','','primary',!d.goals.some(x=>x.id===s.priority));
 }else if(s.s04Mode==='catalog'){
   const spent=L.spent(s);
   h+='<div class="catalog-workspace"><div class="catalog-workspace__cards">'+window.CEH_INVESTMENT_CATALOG.render(s,d,e,btn)+'</div><aside class="catalog-workspace__summary" aria-label="Текущий инвестиционный портфель">';
   if(s.budgetMessage)h+='<p class="warning budget-message" role="alert">'+e(s.budgetMessage)+'</p>';
   h+='<div class="budget"><span>Бюджет <b>100 млн у.е.</b></span><span>Выбрано <b>'+spent+' млн у.е.</b></span><span>Осталось <b>'+(100-spent)+' млн у.е.</b></span></div>';
   h+='<p class="catalog-summary__selection"><b>Инициативы:</b> '+e(s.selected.join(', ')||'пока не выбраны')+'</p>';
   h+='<p class="catalog-summary__priority"><b>Приоритет:</b> '+e(d.goals.find(x=>x.id===s.priority)?.label||'не выбран')+'</p>';
   h+='<p class="catalog-summary__hint">В каталоге доступны инициативы A–M. L и M имеют нулевую бюджетную стоимость, но не исключают рисков.</p>';
   if(s.showReview){
     // One text label per button; explicit mobile line breaks change presentation only.
     const reviewCta=(label,first,second,action,cls='')=>btn(label,action,'',cls).replace(e(label),'<span class="s04-review-cta-text"><span class="s04-review-cta-line">'+e(first)+'</span> <span class="s04-review-cta-line">'+e(second)+'</span></span>');
     h+='<div class="feedback"><h2>Подтверждение портфеля</h2><p>Выбрано: '+e(s.selected.join(', '))+'</p><p>Стоимость: <b>'+spent+' млн у.е.</b></p><p>Сохранить предварительный портфель?</p><div class="portfolio-review-actions">'+reviewCta('Вернуться к редактору','Вернуться к','редактору','catalog')+reviewCta('Сохранить и продолжить','Сохранить и','продолжить','finish','primary')+'</div></div>';
   }else{
     h+='<div class="portfolio-actions">'+btn(s.returnToReview?'Проверить изменения':'Проверить портфель','review','','primary')+'</div>';
   }
   h+='</aside></div>';
 }else if(s.s04Mode==='eduIntro'){
  // Programmatic industrial-style panel based on approved visual reference.
  // Do not use a flat screenshot: controls stay accessible and functional.
  h+='<div class="otk-intro" aria-labelledby="otk-intro-title">'
     +'<div class="otk-intro__badge"><span aria-hidden="true">▤</span> ПРОИЗВОДСТВЕННОЕ ЗАДАНИЕ</div>'
     +'<div class="otk-intro__heading"><span class="otk-intro__heading-icon" aria-hidden="true">⌕</span><h2 id="otk-intro-title">Проверка документов ОТК</h2></div>'
     +'<p class="otk-intro__lead">Предварительный инвестиционный портфель готов. Но прежде чем передавать его в комитет, нужно проверить, на каких данных основаны наши выводы.</p>'
     +'<p class="otk-intro__instruction">Ирина Соколова, главный технолог: «В технологический отдел поступили материалы ОТК по конкретному случаю контроля детали В-20. В отчёте мы видим, что 60% дефектов выявляется на финальном контроле, но этот общий показатель не объясняет, что произошло в отдельном случае. Проверь акт и схему: установи, какое несоответствие подтверждено измерениями, а что пока нельзя считать доказанной причиной. После этого мы сможем оценить, достаточно ли оснований для выбранных инвестиций».</p>'
     +'<div class="otk-intro__docs" aria-label="Документы ОТК">'
     +'<div class="otk-intro__doc"><span class="otk-intro__doc-symbol" aria-hidden="true">⌖</span><span>Схема контроля наружного диаметра <strong>ЭК-В20-01</strong></span><img src="assets/edu01/schema-ek-v20-01.jpg" alt="" loading="lazy"></div>'
     +'<div class="otk-intro__doc"><span class="otk-intro__doc-symbol" aria-hidden="true">▤</span><span>Акт о несоответствии <strong>№ НС-008/26</strong></span><img src="assets/edu01/act-ns-008-26.jpg" alt="" loading="lazy"></div></div>'
     +btn('Открыть документы','startEdu','','primary')+'</div>';
 }else if(s.s04Mode==='edu'){
  // Reference flow: documents → task → feedback, with separate mobile screens.
  // All four approved tasks, original scans and answer checks remain unchanged.
  const eduPage=s.eduPage==='result'?'result':s.eduPage==='task'?'task':'documents';
  const docs='<div class="edu-doc edu-doc--scans" aria-label="Документы ОТК">'
      +'<a class="edu-document-card edu-document-card--row" data-edu-image data-title="Схема контроля ЭК-В20-01" href="assets/edu01/schema-ek-v20-01.jpg" target="_blank" rel="noopener" aria-label="Открыть схему контроля ЭК-В20-01"><span class="edu-document-card__icon" aria-hidden="true">◫</span><span class="edu-document-card__label">Схема контроля ЭК-В20-01</span><img src="assets/edu01/schema-ek-v20-01.jpg" alt="Технический чертёж вала В-20" loading="lazy"><span class="edu-document-card__arrow" aria-hidden="true">›</span></a>'
      +'<a class="edu-document-card edu-document-card--row" data-edu-image data-title="Акт о несоответствии № НС-008/26" href="assets/edu01/act-ns-008-26.jpg" target="_blank" rel="noopener" aria-label="Открыть акт о несоответствии № НС-008/26"><span class="edu-document-card__icon" aria-hidden="true">▤</span><span class="edu-document-card__label">Акт о несоответствии № НС-008/26</span><img src="assets/edu01/act-ns-008-26.jpg" alt="Акт ОТК с результатами измерений" loading="lazy"><span class="edu-document-card__arrow" aria-hidden="true">›</span></a></div>';
  if(eduPage==='documents'){
    h+='<div class="edu-reference"><div class="edu-reference__eyebrow">▤ &nbsp; ПРОИЗВОДСТВЕННОЕ ЗАДАНИЕ</div><h2 class="edu-reference__heading">EDU-01 · Проверка технических документов</h2><p class="edu-reference__lead">Открой схему контроля и акт ОТК. Изучи данные документов, затем выполни задания.</p>'+docs+btn('Перейти к заданию','eduGoTask','','primary')+'</div>';
  }else if(eduPage==='result'){
    const result=s.eduResult||{title:'Расчёт верный!',message:'Ты правильно определил предельные размеры.',details:[]};
    h+='<div class="edu-reference edu-reference--result"><div class="edu-reference__eyebrow">✓ &nbsp; РЕЗУЛЬТАТ ПРОВЕРКИ</div><section class="edu-result-section edu-result-section--success" aria-label="Результат проверки"><h2>✓ '+e(result.title)+'</h2><p>'+e(result.message)+'</p>';
    if(Array.isArray(result.details)&&result.details.length)h+='<div class="edu-reference__result-data">'+result.details.map(row=>'<div><span>'+e(row[0])+'</span><strong>'+e(row[1])+'</strong></div>').join('')+'</div>';
    h+='</section><section class="edu-result-section edu-result-section--conclusion" aria-label="Профессиональный вывод"><h3>Профессиональный вывод</h3><p>'+e(result.conclusion||'Полученные данные нужно использовать вместе с другими сведениями о производстве.')+'</p></section>'+btn('Далее','eduContinue','','primary')+'<button type="button" class="btn edu-doc-toggle" data-act="eduToggleDocuments" aria-expanded="false" aria-controls="edu-docs-on-demand">Посмотреть документы</button><div id="edu-docs-on-demand" class="edu-docs-on-demand" hidden>'+docs+'</div>'+'</div>';
  }else{
    h+='<div class="edu-reference edu-reference--task"><div class="edu-reference__eyebrow">✎ &nbsp; ЗАДАНИЕ '+s.eduStep+'</div><section class="edu-task" aria-label="Профессиональное задание">';
    if(s.eduMessage)h+='<p class="warning" role="alert">'+e(s.eduMessage)+'</p>';
    if(s.eduStep===1)h+='<h3>Проверь размер</h3><p>По схеме контроля ЭК-В20-01 введи нижний и верхний предельные размеры в миллиметрах.</p><div class="edu-answer-fields"><label>Нижний предел, мм<input id="edu-low" inputmode="decimal" autocomplete="off" placeholder="Введите значение"></label><label>Верхний предел, мм<input id="edu-high" inputmode="decimal" autocomplete="off" placeholder="Введите значение"></label></div><p class="edu-task__hint">ⓘ При необходимости посмотри документы ещё раз.</p>'+btn('Проверить расчёт','edu1','','primary');
    if(s.eduStep===2)h+='<h3>Проверь результат контроля</h3><p>Какая деталь имеет записанный диаметр выше верхнего предела?</p><div class="choices"><label><input type="radio" name="edu-part" value="1"> 1 — В-20-01</label><label><input type="radio" name="edu-part" value="2"> 2 — В-20-02</label><label><input type="radio" name="edu-part" value="3"> 3 — ни одна</label></div><label>На сколько миллиметров превышен предел?<input id="edu-excess" inputmode="decimal" autocomplete="off" placeholder="Введите ответ"></label>'+btn('Проверить ответ','edu2','','primary');
    if(s.eduStep===3)h+='<h3>Какой вывод обоснован?</h3><div class="choices"><label><input type="radio" name="edu-conclusion" value="1"> 1. Вся партия бракованная, причина — неисправный станок.</label><label><input type="radio" name="edu-conclusion" value="2"> 2. В акте зарегистрировано несоответствие детали В-20-02; её изолировали. Партия задержана до дополнительных проверок, но причина отклонения не установлена.</label><label><input type="radio" name="edu-conclusion" value="3"> 3. Оба диаметра соответствуют заданному размеру.</label></div>'+btn('Проверить вывод','edu3','','primary');
    if(s.eduStep===4)h+='<h3>Чего не хватает для инвестиционного вывода?</h3><p>Отметь все полезные направления дополнительной проверки.</p><p class="edu-subtle-hint"><span aria-hidden="true">💡</span> Подсказка: подумай, какая информация поможет проверить причины и масштаб проблемы до того, как предложить инвестиции.</p><div class="choices"><label><input type="checkbox" name="edu-info" value="1"> 1. На какой операции размер мог выйти за пределы?</label><label><input type="checkbox" name="edu-info" value="2"> 2. Как часто детали возвращаются на доработку?</label><label><input type="checkbox" name="edu-info" value="3"> 3. Есть ли ожидание и перегрузка на финальном контроле?</label><label><input type="checkbox" name="edu-info" value="4"> 4. Где можно обнаружить отклонение раньше?</label><label><input type="checkbox" name="edu-info" value="5"> 5. Раз один вал не соответствует, нужно немедленно купить новый станок.</label></div>'+btn('Проверить заключение','edu4','','primary');
    h+='</section>'+'<button type="button" class="btn edu-doc-toggle" data-act="eduToggleDocuments" aria-expanded="false" aria-controls="edu-docs-on-demand">Посмотреть документы</button><div id="edu-docs-on-demand" class="edu-docs-on-demand" hidden>'+docs+'</div>'+'</div>';
  }
 }else if(s.s04Mode==='gromov'){
  // All three approved remarks belong to ONE conversation. Let the
  // fixed dialogue renderer paginate only when the physical panel is full,
  // rather than forcing a click after each short authored sentence.
  const lines=['Видишь, по этому акту одну деталь изолировали, а партию задержали до дополнительной проверки. Подобные случаи у нас бывают: после окончательного контроля часть деталей возвращается на доработку. Это время, которое производство теряет.','Где именно возникают отклонения, мы пока не установили.','Я по-прежнему считаю, что нам нужно обновлять оборудование. Но прежде чем защищать инвестиционные предложения, стоит учесть и эти потери.'];
  const content=chapterDialogue('S04:gromov:combined','Андрей Громов','Начальник производства',lines[0]+'\n\n'+lines[1]+' '+lines[2],A.andrey,btn('Пересмотреть портфель','gromovNext','','primary'));
  html=frame(A.meeting,content,'dialogue-stage dialogue-stage--meeting');
 }else if(s.s04Mode==='reviewFinal'){
  const initial=Array.isArray(s.initialSelected)?s.initialSelected:[];
  h+='<section class="s04-review__intro" aria-label="Решение о портфеле"><h2><span class="s04-review__icon" aria-hidden="true">⇄</span><span>Сохранить или пересмотреть?</span></h2><p>Теперь у тебя больше информации. Готов оставить первоначальный инвестиционный портфель или хочешь его пересмотреть?</p></section>'+
    '<section class="s04-review__comparison" aria-label="Сравнение портфелей"><div class="s04-review__row"><strong>Первоначальный портфель:</strong><span>'+e(initial.join(', '))+' · '+initial.reduce((sum,id)=>sum+(d.initiatives.find(x=>x.id===id)?.cost||0),0)+' млн у.е.</span></div><div class="s04-review__row"><strong>Текущий портфель:</strong><span>'+e(s.selected.join(', '))+' · '+L.spent(s)+' млн у.е.</span></div></section>'+
    '<div class="s04-review__actions">'+btn('Сохранить и продолжить','saveFinal','','primary')+btn('Пересмотреть портфель','revisePortfolio','','')+'</div>';
 }else if(s.s04Mode==='savedFinal'){
  h+='<section class="s04-saved__result" aria-label="Итоги инвестиционного предложения"><h2><span class="s04-saved__check" aria-hidden="true">✓</span>Портфель сохранён</h2><p class="s04-saved__portfolio"><strong>Окончательный портфель:</strong> '+e((s.finalSelected||s.selected).join(', '))+' · '+L.spent({...s,selected:s.finalSelected||s.selected})+' млн у.е.</p><p class="s04-saved__edu"><span aria-hidden="true">✓</span> EDU-01 пройден.</p></section><section class="s04-saved__next" aria-label="Следующий этап"><span class="s04-saved__next-icon" aria-hidden="true">➜</span><p>Рекомендация подготовлена. Следующий этап — заседание инвестиционного комитета.</p></section><div class="s04-saved__actions">'+btn('Перейти к заседанию','committeeStart','','primary')+'</div>';
 }
 if(s.s04Mode!=='gromov')html=frame(A.engineer,h+'</div>','investment-scene');
 }else if(s.scene==='S05'){
  const choices=[
   {id:'conditions',label:'Обозначить предположения и предложить проверку условий'},
   {id:'confidence',label:'Утверждать, что эффект гарантирован независимо от условий'},
   {id:'stage',label:'Предложить поэтапный запуск и наблюдение за результатом'}
  ];
  const final=Array.isArray(s.finalSelected)?s.finalSelected:s.selected;
  const total=final.reduce((sum,id)=>sum+(d.initiatives.find(x=>x.id===id)?.cost||0),0);
  const comments={
   conditions:'Комитет принимает аргументацию к рассмотрению: перед вложениями необходимо подтвердить предположения и проверить условия.',
   confidence:'Комитет обращает внимание: гарантировать эффект без проверки исходных условий нельзя. Решение требует обоснования.',
   stage:'Комитет отмечает преимущество поэтапного запуска: результаты можно оценивать до дальнейших вложений.'
  };
  let h='<div class="panel committee-layout"><section class="committee-intro" aria-label="Заседание инвесткомитета"><h2 class="committee-heading"><span class="committee-heading__icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12 16 5l13 7M5 13h22M7 25h18M4 28h24M9 14v10M16 14v10M23 14v10"/></svg></span><span>Заседание инвесткомитета</span></h2><p>Вы представляете рекомендацию. Коллеги оценивают не только выбранные мероприятия, но и условия, при которых они принесут пользу.</p>'+
   '<p class="committee-portfolio"><b>Окончательный портфель:</b> '+e(final.join(', ')||'Не выбран')+' · '+total+' млн у.е.</p></section>';
  if(!comments[s.committeeDecision]){
   h+='<div class="committee-choice-layout"><h3 class="committee-question"><span class="committee-question__icon" aria-hidden="true">⚠</span><span>Какие риски вы готовы объяснить комитету?</span></h3><div class="committee-options">'+choices.map(x=>btn(x.label,'committeeChoose',x.id)).join('')+'</div></div>';
  }else{
   h+='<div class="committee-result"><div class="committee-result-label">Ваш ответ комитету</div>'+
    '<div class="committee-selected"><span aria-hidden="true"></span><strong>'+e(choices.find(x=>x.id===s.committeeDecision).label)+'</strong></div>'+
    '<p class="committee-feedback">'+e(comments[s.committeeDecision])+'</p>'+
    
    '<div class="committee-actions">'+btn('Изменить ответ','committeeRevise')+btn('Продолжить заседание','s05Continue','','primary')+'</div></div>';
  }
  if(s.s05Phase!=='committee'){
   // Retain the existing S05 state values for compatible saved games.
   // The two interim committee comments were removed from this urgent notice:
   // only Gromov reports the problem and directs the player to the shop floor.
   const n=Math.max(0,Math.min(3,Number(s.s05Phase.replace('notice',''))||0));
   const notice='<aside class="s05-tablet-notice" aria-label="Уведомление на планшете Андрея Громова"><div class="s05-tablet-notice__heading"><span class="s05-tablet-notice__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 2 21h20L12 3Z"/><path d="M12 9v5M12 17h.01"/></svg></span><strong>Производственное уведомление</strong></div><div class="s05-tablet-notice__meta"><time datetime="2026-11-11T12:00">11.11.2026 · 12:00</time><span class="s05-tablet-notice__order">Заказ З-214</span></div><p><span class="s05-tablet-notice__alert">Обнаружено отклонение от графика:</span> шлифование заказа З-214 не началось в запланированное время. Требуется уточнить ситуацию на производственном участке.</p></aside>';
   const text='Коллеги, на мой планшет только что пришло сообщение с производства. По заказу З-214 возникло отклонение от графика. Предлагаю прерваться и разобраться, что происходит на участке.';
   const dialogue=chapterDialogue('S05:notice:gromov','Андрей Громов','Начальник производства',text,A.andrey,btn('Перейти на производственный участок','s05ToS06','','primary'));
   // Separate compact top notification; dialogue stays intact below Gromov.
   html=frame(A.meeting,notice+dialogue,'dialogue-stage dialogue-stage--meeting s05-notice-scene');
  }else html=frame(A.meeting,h+'</div>','investment-scene');
 }else if(['S06','S07','S08'].includes(s.scene)){
  html=window.CEH_ORDER_UI.render(s,d,(s.scene==='S06'&&!s.s06IntroSeen)||(s.scene==='S08'&&s.s08View==='complete')?A.shop:A.engineer,frame,chapterDialogue,A.andrey);
 }
 app.innerHTML=`<div class="statusline" aria-hidden="true"></div>${html}${s.scene==='S08'&&s.s08View==='complete'?'':`<div class="reset">${btn('Начать заново','reset')}</div>`}`;
 // S08 must start at the visible top after entering from a long S07 page.
 if(s.scene==='S08')requestAnimationFrame(()=>window.scrollTo(0,0));
 if(s.scene==='S04'&&s.s04Mode==='catalog')window.CEH_INVESTMENT_CATALOG.attach(app,()=>render());

  materialsUI.attach();
 try{localStorage.setItem(key,JSON.stringify(s))}catch(_){}
 requestAnimationFrame(()=>{D.fit();syncStartHitbox();if(s.scene==='S02'&&s.s02Step==='report')app.querySelector('.s02-report-close')?.focus({preventScroll:true});});
 window.CEH_PRELOAD?.afterRender(s,A);
}
function act(action,id){if(action==='eduToggleDocuments'&&s.scene==='S04'&&s.s04Mode==='edu'){const panel=app.querySelector('.edu-docs-on-demand'),trigger=app.querySelector('[data-act="eduToggleDocuments"]');if(panel&&trigger){panel.hidden=!panel.hidden;trigger.setAttribute('aria-expanded',String(!panel.hidden));trigger.textContent=panel.hidden?'Посмотреть документы':'Скрыть документы';}return;}if(['dlgMore','dlgBack','dlgStart'].includes(action)){const node=app.querySelector('.game-dialogue');if(node){node.outerHTML=D.move(action);requestAnimationFrame(()=>D.fit());}return;}if(action==='reset'){showRestartConfirmation();return}
 else if(action==='s02Open'&&s.scene==='S02'&&s.s02Step==='intro'){s.s02ReportSeen=true;s.s02Step='report'}
 else if(action==='s02Close'&&s.scene==='S02'&&s.s02Step==='report')s.s02Step='intro';
 else if(action==='s02Conclude'&&s.scene==='S02'&&s.s02ReportSeen&&['intro','report'].includes(s.s02Step))s.s02Step='conclusion';
 else if(action==='s00next')s.s00=Math.min(3,s.s00+1);
 else if(action==='badge'){const name=L.cleanName(document.getElementById('name')?.value);if(!name){showBadgeNameRequired();return}s.name=name;const avatar=window.CEH_NAME_REGISTRY?.detect(name);s.avatarRecommendation=avatar?.recommendedAvatar||null;s.s00=4}
 else if(action==='next'){const next={S00:'S01',S01:'S02',S02:'S03',S03:'S04'};if(next[s.scene]===id){if(s.scene==='S01'&&s.asked.length!==3)return;if(s.scene==='S02'&&(!s.hypothesisConfirmed||s.s02Step!=='feedback'))return;if(s.scene==='S03'&&(!s.s03ConclusionSeen||s.s03Read.length!==3))return;s.scene=id}}
 else if(action==='introNext')s.s01=Math.min(4,s.s01+(s.s01===0&&id==='skipSecondIntro'?2:1));
 else if(action==='ask'){s.reply=id;if(!s.asked.includes(id))s.asked.push(id)}
 else if(action==='replyClose')s.reply=null;
 else if(action==='hypothesis'&&s.scene==='S02'&&s.s02Step==='conclusion'&&!s.hypothesisConfirmed&&d.hypotheses.some(x=>x.id===id))s.hypothesis=id;
 else if(action==='confirmHyp'&&s.scene==='S02'&&s.s02Step==='conclusion'&&s.hypothesis&&!s.hypothesisConfirmed){s.hypothesisConfirmed=true;s.s02Step='feedback'}
 else if(action==='person'&&s.scene==='S03'&&!s.s03ConclusionSeen&&d.people.some(p=>p.id===id)){s.s03Person=id;s.s03QuestionMode='speech'}
 else if(action==='s03Ask'&&s.scene==='S03'&&s.s03Person===id&&s.s03QuestionMode==='speech'&&d.people.some(p=>p.id===id)){if(!s.s03Read.includes(id))s.s03Read.push(id);s.s03QuestionMode='answer';if(!s.asked03.includes(id))s.asked03.push(id)}
 else if(action==='closePerson'&&s.scene==='S03'&&s.s03Person){if(s.s03QuestionMode==='speech'&&id===s.s03Person&&!s.s03Read.includes(id))s.s03Read.push(id);s.s03Person=null;s.s03QuestionMode='speech'}
 else if(action==='s03Conclusion'&&s.scene==='S03'&&!s.s03Person&&s.s03Read.length===3)s.s03ConclusionSeen=true;
 else if(action==='priority'&&s.scene==='S04'&&s.s04Mode==='priority'&&d.goals.some(x=>x.id===id))s.priority=id;
 else if(action==='catalog'&&s.scene==='S04'&&(s.s04Mode==='catalog'||(s.s04Mode==='priority'&&d.goals.some(x=>x.id===s.priority)))){window.CEH_INVESTMENT_CATALOG.reset();s.s04Mode='catalog';s.showReview=false;s.finished=false;s.budgetMessage=''}
 else if(action==='catalogOpen'&&s.scene==='S04'&&s.s04Mode==='catalog'){window.CEH_INVESTMENT_CATALOG.open(id)}
 else if(action==='catalogClose'&&s.scene==='S04'&&s.s04Mode==='catalog'){window.CEH_INVESTMENT_CATALOG.close()}
 else if(action==='catalogPage'&&s.scene==='S04'&&s.s04Mode==='catalog'){window.CEH_INVESTMENT_CATALOG.changePage(id==='next'?1:-1)}
 else if(action==='catalogDecline'&&s.scene==='S04'&&s.s04Mode==='catalog'){
  if(s.selected.includes(id)){s.selected=s.selected.filter(x=>x!==id);s.budgetMessage='';s.showReview=false;}
  window.CEH_INVESTMENT_CATALOG.close();
 }
 else if(action==='catalogAdd'&&s.scene==='S04'&&s.s04Mode==='catalog'){
  if(!s.selected.includes(id)){
   const item=d.initiatives.find(x=>x.id===id);
   if(item&&L.spent(s)+item.cost>100){showBudgetLimit(item,100-L.spent(s));return}
   if(item){s.selected=[...s.selected,id];s.budgetMessage='';s.showReview=false;}
  }
  window.CEH_INVESTMENT_CATALOG.close();
 }

 else if(action==='toggle'){if(s.selected.includes(id)){s.selected=s.selected.filter(x=>x!==id);s.budgetMessage=''}else{const item=d.initiatives.find(x=>x.id===id);const remaining=100-L.spent(s);if(item&&L.spent(s)+item.cost>100){s.budgetMessage='';showBudgetLimit(item,remaining);return}else if(item){s.selected=[...s.selected,id];s.budgetMessage=''}}s.showReview=false}
 else if(action==='review'&&s.selected.length&&L.spent(s)<=100)s.showReview=true;
 else if(action==='finish'&&L.spent(s)<=100&&s.selected.length){if(s.returnToReview){s.returnToReview=false;s.showReview=false;s.s04Mode='reviewFinal'}else{s.initialSelected=[...s.selected];s.eduStep=1;s.eduMessage='';s.eduPage='documents';s.eduResult=null;s.s04Mode='eduIntro'}}
 else if(action==='startEdu'){s.s04Mode='edu';s.eduPage='documents'}
 else if(action==='eduGoTask')s.eduPage='task';
 else if(action==='eduGoDocuments')s.eduPage='documents';
 else if(action==='eduContinue'){s.eduResult=null;s.eduPage='task';if(s.eduStep>=5){s.eduStep=4;s.s04Mode='gromov';s.eduGromovIndex=0}}
 else if(action==='edu1'){const low=Number((document.getElementById('edu-low')?.value||'').replace(',','.'));const high=Number((document.getElementById('edu-high')?.value||'').replace(',','.'));if(Math.abs(low-19.95)<0.00001&&Math.abs(high-20.05)<0.00001){s.eduStep=2;s.eduPage='result';s.eduResult={title:'Расчёт верный!',message:'Ты правильно определил предельные размеры.',details:[['Нижний предел','19,95 мм'],['Верхний предел','20,05 мм']],conclusion:'Допуск на наружный диаметр составляет ±0,05 мм. Эти данные подтверждают требования к контролю детали В-20.'};s.eduMessage=''}else{showEduFeedback('Вы неправильно рассчитали. Попробуйте ещё раз.');return}}
 else if(action==='edu2'){const part=app.querySelector('input[name="edu-part"]:checked')?.value;const excess=Number((document.getElementById('edu-excess')?.value||'').replace(',','.'));if(part==='2'&&Math.abs(excess-0.03)<0.00001){s.eduStep=3;s.eduPage='result';s.eduResult={title:'Результат определён!',message:'Деталь В-20-02 превышает установленный верхний предел.',details:[['Записанный размер','20,08 мм'],['Превышение','0,03 мм']],conclusion:'Несоответствие отдельной детали установлено по данным контроля. Причина отклонения пока не подтверждена.'};s.eduMessage=''}else{showEduFeedback('Вы неправильно рассчитали. Попробуйте ещё раз.');return}}
 else if(action==='edu3'){const conclusion=app.querySelector('input[name="edu-conclusion"]:checked')?.value;if(conclusion==='2'){s.eduStep=4;s.eduPage='result';s.eduResult={title:'Вывод обоснован!',message:'Ты отделил подтверждённое несоответствие от предположений о причинах.',conclusion:'Одной записи о несоответствии недостаточно, чтобы признать всю партию бракованной или установить неисправность оборудования.'};s.eduMessage=''}else{showEduFeedback('Неверный ответ. Попробуйте ещё раз.');return}}
 else if(action==='edu4'){const chosen=[...app.querySelectorAll('input[name="edu-info"]:checked')].map(x=>x.value).sort();if(chosen.join(',')==='1,2,3,4'){s.eduStep=5;s.eduPage='result';s.eduResult={title:'Проверка завершена!',message:'Ты определил, какие сведения нужны для обоснования инвестиций.',conclusion:'Перед выбором мероприятий необходимо дополнительно проверить причины, частоту отклонений и влияние контроля на производственный поток.'};s.eduMessage=''}else{showEduFeedback('Подумай, какие данные позволят установить, где возникло отклонение, насколько регулярно оно повторяется и можно ли выявить его раньше. Проверь также влияние очередей и ожидания на контроль. Один дефект сам по себе ещё не доказывает необходимость покупки станка.');return}}
 else if(action==='gromovNext'&&s.scene==='S04'&&s.s04Mode==='gromov'){s.eduGromovIndex=2;s.s04Mode='reviewFinal'}
 else if(action==='revisePortfolio'){s.returnToReview=true;s.s04Mode='catalog';s.showReview=false;s.budgetMessage=''}
 else if(action==='saveFinal'){s.finalSelected=[...s.selected];s.s04Mode='savedFinal'}
 else if(action==='committeeStart'&&s.scene==='S04'&&s.s04Mode==='savedFinal'){s.scene='S05';s.committeeDecision=null;s.s05Phase='committee'}
 else if(action==='committeeChoose'&&s.scene==='S05'&&['conditions','confidence','stage'].includes(id)){s.committeeDecision=id}
 else if(action==='committeeRevise'&&s.scene==='S05'&&s.s05Phase==='committee'){s.committeeDecision=null}
 else if(action==='s05Continue'&&s.scene==='S05'&&s.s05Phase==='committee'&&['conditions','confidence','stage'].includes(s.committeeDecision)){s.s05Phase='notice3'}
 else if(action==='s05Next'&&s.scene==='S05'&&/^notice[0-2]$/.test(s.s05Phase)){s.s05Phase='notice'+(Number(s.s05Phase.slice(-1))+1)}
 else if(action==='s05ToS06'&&s.scene==='S05'&&/^notice[0-3]$/.test(s.s05Phase)&&['conditions','confidence','stage'].includes(s.committeeDecision)){s.s0608=O.clean(s.s0608);s.s06Page='documents';s.s06Message='';s.s06IntroSeen=false;s.scene='S06'}
 else if(action==='s06ReadDocs'&&s.scene==='S06'&&!s.s06IntroSeen){s.s06IntroSeen=true}
 else if(action==='orderDoc'&&s.scene==='S06'&&s.s06Page==='documents'&&O.DOCUMENTS.some(x=>x.id===id)){
  s.s0608=O.openDocument(s.s0608,id);s.s06OpenDoc=id;
 }
 else if(action==='orderCloseDoc'&&s.scene==='S06'){s.s06OpenDoc=null}
 else if(action==='orderDocs'&&s.scene==='S06'){s.s06Page='documents';s.s06OpenDoc=null;s.s06Message=''}
 else if(action==='orderTask'&&s.scene==='S06'&&O.canStart(s.s0608)){
  s.s06Page='task';s.s06OpenDoc=null;s.s06Message='';
 }
 else if(action==='orderAnswer'&&s.scene==='S06'&&s.s06Page==='task'){
  const [index,value]=String(id).split(':');
  s.s0608=O.setAnswer(s.s0608,Number(index),value);s.s06Message='';
 }
 else if(action==='orderSubmit'&&s.scene==='S06'&&s.s06Page==='task'){
  const result=O.submit(s.s0608);s.s0608=result.state;s.s06Message=result.reason;
  if(result.accepted&&O.canMoveToS07(s.s0608))s.s06Page='result';
 }
 else if(action==='orderToS07'&&s.scene==='S06'&&s.s06Page==='result'&&O.canMoveToS07(s.s0608)){
  s.scene='S07';s.s07Page='decision';
 }
 else if(action==='orderChoose'&&s.scene==='S07'&&s.s07Page==='decision'){
  s.s0608=O.selectS07(s.s0608,id);
  if(O.canMoveToS08(s.s0608))s.s07Page='result';
 }
 else if(action==='orderToS08'&&s.scene==='S07'&&s.s07Page==='result'&&O.canMoveToS08(s.s0608)){
  s.scene='S08';s.s08View='summary';s.s08ChainIndex=0;s.s08ReportOpen=false;
  s.s08PageIndex=0;s.s08SummaryPage=0;s.s08ReportPage=0;
 }
 else if(s.scene==='S08'&&O.canMoveToS08(s.s0608)){
  if(action==='s08Complete'&&s.s08View==='causes'&&app.querySelector('[data-act="s08Complete"]')){s.s08View='complete';s.s08ReportOpen=false}
  else if(action==='s08ReturnToSummary'&&s.s08View==='complete'){s.s08View='summary';s.s08ReportOpen=false}
  else if(action==='s08ShowCauses'){s.s08View='causes';s.s08ReportOpen=false;if(!Number.isInteger(s.s08PageIndex))s.s08PageIndex=0}
  else if(action==='s08Back'){s.s08View='summary';s.s08ReportOpen=false}
  else if(action==='s08PageGo'&&/^\d+$/.test(id))s.s08PageIndex=Number(id);
  else if(action==='s08SummaryGo'&&/^\d+$/.test(id))s.s08SummaryPage=Number(id);
  else if(action==='s08ReportGo'&&s.s08ReportOpen&&/^\d+$/.test(id))s.s08ReportPage=Number(id);
  else if(action==='s08ChainPrev')s.s08ChainIndex=Math.max(0,(Number.isInteger(s.s08ChainIndex)?s.s08ChainIndex:0)-1);
  else if(action==='s08ChainNext')s.s08ChainIndex=Math.min(2,(Number.isInteger(s.s08ChainIndex)?s.s08ChainIndex:0)+1);
  else if(action==='s08ReportOpen'&&s.s08View==='causes'){s.s08ReportOpen=true;s.s08ReportPage=0;}
  else if(action==='s08ReportClose')s.s08ReportOpen=false;
 }
 render()}
// A–M posters are large approved originals: warm only the card the player
// actually explores, rather than competing with six unrelated downloads.
function warmCatalogPoster(target){
 const b=target?.closest?.('[data-act="catalogOpen"]');
 if(b&&app.contains(b)&&s.scene==='S04'&&s.s04Mode==='catalog')
   window.CEH_PRELOAD?.warmPoster(b.dataset.id);
}
app.addEventListener('pointerover',ev=>{
 if(ev.pointerType==='mouse'||ev.pointerType==='pen')warmCatalogPoster(ev.target);
});
app.addEventListener('focusin',ev=>warmCatalogPoster(ev.target));
app.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(b)act(b.dataset.act,b.dataset.id)});
app.addEventListener('change',ev=>{const input=ev.target.closest('input[data-order-answer]');if(input&&s.scene==='S06')act('orderAnswer',input.dataset.orderAnswer+':'+input.value)});
app.addEventListener('keydown',ev=>{
 if(s.scene==='S08'&&s.s08ReportOpen&&ev.key==='Escape'){ev.preventDefault();act('s08ReportClose','');return}
 if(s.scene==='S02'&&s.s02Step==='report'){
   if(ev.key==='Escape'){ev.preventDefault();act('s02Close','');return}
   if(ev.key==='Tab'){
     const focusables=[...app.querySelectorAll('.s02-report-layer summary,.s02-report-layer button')].filter(x=>!x.disabled);
     if(focusables.length){
       const first=focusables[0],last=focusables[focusables.length-1];
       if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}
       else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}
     }
   }
 }
 if(ev.key==='Enter'&&ev.target.id==='name'){ev.preventDefault();act('badge','')}
});
window.addEventListener('resize',()=>{syncStartHitbox();const node=app.querySelector('.game-dialogue');if(node){node.outerHTML=D.refresh();requestAnimationFrame(()=>D.fit());}});
render();window.__CEH_TEST__={getState:()=>structuredClone(s),act};
})();