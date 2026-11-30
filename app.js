'use strict';

const view = document.querySelector('#view');
const status = document.querySelector('#status');
const nav = document.querySelector('#nav');
const get = selector => view.querySelector(selector);
const make = (tag, value) => {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
};
const keyed = (values, callback) => values.map(callback).join('');
const storageKey = 'geoMaster';
let data = {score:0,history:{},exams:[],practices:0,reviewed:0};
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
  if (saved && typeof saved === 'object') {
    data = {...data,...saved};
    data.history ??= {};
    data.exams ??= [];
  }
} catch {}
let run = null;
let timer;
let section = 'Lernpfad';

function save() {
  data.examTrophy ||= data.exams.some(e=>e.correct/e.total>=.8);
  data.worldTrophy ||= topics.every((_,i)=>bank.some(q=>q.t===i && data.history[q.q]===true));
  try { localStorage.setItem(storageKey, JSON.stringify(data)); } catch {}
  updateStatus();
}

function level() { return 1 + Math.floor(data.score / 100); }
function mastered() { return bank.filter(q => data.history[q.q] === true).length; }
function mistakes() { return bank.filter(q => data.history[q.q] === false); }
function updateStatus() {
  status.textContent = 'Level ' + level() + ' · ' + data.score + ' XP';
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i],copy[j]] = [copy[j],copy[i]];
  }
  return copy;
}
function button(parent, label, callback, style = '') {
  const node = make('button', label);
  node.type = 'button';
  node.className = style;
  node.addEventListener('click', callback);
  parent.append(node);
  return node;
}
function display(html, wide = false) {
  view.innerHTML = '<section class="panel' + (wide ? ' wide' : '') + '">' + html + '</section>';
}
function headingFocus() {
  const head = get('h1');
  if (!head) return;
  head.tabIndex = -1;
  head.focus({preventScroll:true});
  window.scrollTo(0,0);
}
function action(label, callback, style) {
  return button(get('.actions'),label,callback,style);
}
function navigate(name, handler) {
  if (run?.exam && !window.confirm('Prüfung verlassen? Dieser Versuch wird beendet.')) return;
  clearInterval(timer);
  run = null;
  section = name;
  for (const node of nav.children) {
    if (node.textContent === name) node.setAttribute('aria-current','page');
    else node.removeAttribute('aria-current');
  }
  handler();
  headingFocus();
}
function home() {
  view.innerHTML = `
    <section class="hero"><div>
      <span class="eyebrow">Geografie · Vorbereitung auf die Klassenarbeit</span>
      <h1>Entdecke die Welt.</h1>
      <p>Sieben Themen aus deiner Checkliste. Übe mit Karten, sammle XP und teste dich in einer Probeprüfung.</p>
      <button class="primary" id="quick">Gemischtes Quiz starten</button>
    </div></section>
    <section aria-labelledby="modules"><h2 id="modules">Dein Lernpfad</h2><div class="grid" id="topics"></div></section>
    <section class="panel wide"><h2>Dein Fortschritt</h2>
      <p>${mastered()} von ${bank.length} Aufgaben zuletzt richtig gelöst · ${mistakes().length} im Fehlertraining</p>
      <progress aria-label="Richtig gelöste Aufgaben" max="${bank.length}" value="${mastered()}"></progress>
    </section>`;
  get('#quick').onclick = () => navigate('Üben', () => start(shuffle(bank).slice(0,12)));
  topics.forEach((topic,i) => {
    const tile = button(get('#topics'),'',()=>lesson(i),'tile');
    tile.append(make('b',topic),make('span',summaries[i]),make('b','Erklärung öffnen'));
    const questions = bank.filter(q=>q.t===i);
    tile.append(make('span',questions.filter(q=>data.history[q.q]===true).length + ' / ' + questions.length + ' richtig'));
  });
}
function table(rows, titles) {
  return '<table><thead><tr>' + keyed(titles,t=>'<th scope="col">'+t+'</th>') + '</tr></thead><tbody>' +
    keyed(rows,row=>'<tr>'+keyed(row,item=>'<td>'+item+'</td>')+'</tr>')+'</tbody></table>';
}
function lesson(i) {
  const topicExercises = bank.filter(q=>q.t===i);
  const diagrams = [
    '<div id="diagram"></div>',
    '<div id="diagram"></div>',
    '',
    '',
    '<figure><img class="photo" src="assets/earth.webp" alt="Apollo-17-Aufnahme der Erde mit Afrika, Wolken und Ozeanen"><figcaption>Blue Marble · NASA / Apollo 17</figcaption></figure><div id="diagram"></div><div id="citymap"></div>',
    '<h2>Alle 16 Bundesländer und Hauptstädte</h2>' + table(states,['Bundesland','Landeshauptstadt']) + '<div id="diagram"></div>',
    '<h2>Alle neun Nachbarländer und Hauptstädte</h2>' + table(neighbors,['Land','Hauptstadt','Ungefähre Lage']) + '<div id="diagram"></div>'
  ];
  const lesson = lessons[i];
  display(`<small>Lernpfad · Erklärung</small><h1>${topics[i]}</h1>
    <section class="tile" aria-label="Checkliste für die Klassenarbeit">
      <h2>Das musst du auswendig lernen</h2>
      <ul>${keyed(lesson.memorize, item => '<li>' + item + '</li>')}</ul>
      <h2>Das musst du können</h2>
      <p>${lesson.apply}</p>
    </section>
    <section><h2>So geht’s</h2><p>${lesson.explanation}</p>
      <h3>Beispiel</h3><p>${lesson.example}</p></section>
    ${diagrams[i]}<div class="actions"></div>`);
  action('Thema üben',()=>navigate('Üben',()=>start(shuffle(topicExercises).slice(0,12))),'primary');
  action('Lernkarten',()=>navigate('Lernkarten',()=>cards(i)));
  action('Alle Themen',()=>navigate('Lernpfad',home));
  if (i === 0 || i === 1) diagram(i === 0 ? 'compass' : 'grid', get('#diagram'), null);
  if (i === 4) {
    globe(get('#diagram'),null);
    geoMap('cities',get('#citymap'),null);
  }
  if (i > 4) geoMap(i===5?'states':'europe',get('#diagram'),null);
  headingFocus();
}

function svgMap(container, box, inner, label) {
  container.innerHTML='<svg class="map" viewBox="' + box + '" aria-label="' + label + '">' + inner + '</svg>';
  return container.firstElementChild;
}
function clickable(nodes, callback) {
  nodes.forEach(node => {
    node.addEventListener('click',() => callback(node.dataset.value,node));
    node.addEventListener('keydown',event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        callback(node.dataset.value,node);
      }
    });
  });
}
function geoMap(kind, container, submit) {
  let info;
  function pick(value,node) {
    if (submit) return submit(value);
    container.querySelector('.selected')?.classList.remove('selected');
    node.classList.add('selected');
    info.textContent = facts[value];
  }
  const interactive = ' role="button" tabindex="0" ';
  const facts = {};
  let map;
  if (kind === 'cities') {
    const grid = [];
    for (let x=0;x<=720;x+=60) grid.push('<path class="guide" d="M'+x+' 0V360"/>');
    for (let y=0;y<=360;y+=60) grid.push('<path class="guide" d="M0 '+y+'H720"/>');
    const longitudeLabels = [-150,-120,-90,-60,-30,0,30,60,90,120,150];
    const latitudeLabels = [60,30,0,-30,-60];
    const axis = keyed(longitudeLabels,lon=>'<text x="'+((lon+180)*2)+'" y="348" text-anchor="middle">'+
      Math.abs(lon)+'°'+(lon<0?' W':lon>0?' O':'')+'</text>')+
      keyed(latitudeLabels,lat=>'<text x="8" y="'+((90-lat)*2-4)+'">'+
        Math.abs(lat)+'°'+(lat<0?' S':lat>0?' N':'')+'</text>');
    const markers = keyed(cities,([city,lat,lon,coords])=>{
      facts[city]=city + ' · ' + coords;
      const x=(lon+180)*2, y=(90-lat)*2;
      const shift = city === 'London' ? -24 : 0;
      const labelX = city === 'Sydney' ? x-62 : x+12;
      return '<g'+interactive+'data-value="'+city+'" aria-label="'+city+'"><circle cx="'+x+'" cy="'+y+
        '" r="11" fill="#f1bd55" stroke="#244f3c"/><text x="'+labelX+'" y="'+(y+shift)+'">'+city+'</text></g>';
    });
    map = svgMap(container,'0 0 720 360',keyed(mapPaths.world,p=>'<path fill-rule="evenodd" d="'+p+'"/>')+
      grid.join('')+axis+markers,'Weltkarte mit anklickbaren Städten');
  } else {
    const neighborsByCode = Object.fromEntries(neighbors.map((row,i)=>[countryCodes[i],row]));
    const isStates = kind === 'states';
    const paths = isStates ? mapPaths.states : mapPaths.europe;
    const shapes = keyed(Object.entries(paths),([key,path])=>{
      const row = isStates ? states.find(row=>row[0]===key) : neighborsByCode[key];
      if (!row) {
        const germany = key==='DEU';
        return '<path class="'+(germany?'':'context')+'" fill-rule="evenodd" d="'+path+'">'+(germany?'<title>Deutschland</title>':'')+'</path>';
      }
      const [name,capital,direction] = row;
      facts[name] = name + ' · ' + capital + (direction?' · ungefähr im '+direction:'');
      return '<path'+interactive+'data-value="'+name+'" aria-label="'+(submit?'Kartenfläche':name)+'" fill-rule="evenodd" d="'+path+'">'+
        (submit?'':'<title>'+name+'</title>')+'</path>';
    });
    const helperPoints = isStates
      ? [['Bremen',8.8,53.08],['Hamburg',10,53.55],['Berlin',13.4,52.52],['Saarland',6.95,49.32]]
      : [['Luxemburg',6.12,49.65]];
    const helpers = keyed(helperPoints,([name,lon,lat])=>{
      const x = isStates ? (lon-5.5)*51 : (lon-1)*27;
      const y = isStates ? (55.3-lat)*56 : (57-lat)*33;
      return '<circle'+interactive+'data-value="'+name+'" aria-label="'+(submit?'Kartenpunkt':name)+
        '" cx="'+x+'" cy="'+y+'" r="10" fill="#dfb655" fill-opacity=".85" stroke="#466453"/>';
    });
    map = svgMap(container,isStates?'0 0 510 465':'0 0 621 429',shapes+
      (isStates?'':'<text x="258" y="226" aria-hidden="true">Deutschland</text>')+helpers,
      isStates?'Karte der deutschen Bundesländer':'Karte der Nachbarländer Deutschlands');
  }
  clickable(map.querySelectorAll('[data-value]'),pick);
  if (!submit) {
    info = make('p','Tippe auf die Karte, um Details zu sehen.');
    info.className = 'mapdetail';
    info.setAttribute('role','status');
    container.append(info);
  }
}
function diagram(kind, container, submit) {
  const shell = document.createElement('div');
  shell.className='diagram';
  const details = make('p','');
  if (kind === 'grid') {
    for (const col of ['A','B','C']) shell.append(make('b',col));
    cells.forEach(([cell,place],i) => {
      button(shell,(i%3===0 ? cell[1]+' · ' : '')+place,() => {
        if (submit) submit(cell);
        else details.textContent=place+' liegt in '+cell+'.';
      });
    });
  } else {
    compass.forEach(([abbr,name],i)=>{
      if(i===4) {
        const center=make('span','◎');
        center.className='center';
        shell.append(center);
      }
      button(shell,abbr,()=> {
        if (submit) submit(abbr);
        else details.textContent=abbr+' steht für '+name+'.';
      });
    });
  }
  container.append(shell);
  if (!submit) {
    details.setAttribute('role','status');
    container.append(details);
  }
}
function globe(container, submit) {
  const svg = svgMap(container,'0 0 360 220',
    '<circle cx="180" cy="110" r="90" fill="#edf5e9" stroke="#43685b"/>'+
    '<ellipse cx="180" cy="110" rx="46" ry="90" fill="none" stroke="#6b9280"/>'+
    '<ellipse cx="180" cy="110" rx="76" ry="25" fill="none" stroke="#6b9280"/>'+
    '<path d="M180 20V200" style="stroke:#916421;stroke-width:2"/>'+
    '<path d="M90 110H270" style="stroke:#216e46;stroke-width:2"/>'+
    keyed(globeLabels,([label,x,y],i)=>'<g role="button" tabindex="0" aria-label="'+(submit?'Punkt '+(i+1):label)+
      '" data-value="'+label+'"><circle cx="'+x+'" cy="'+y+'" r="14" fill="#f1c268" stroke="#604b25"/><text x="'+x+
      '" y="'+(y+5)+'" text-anchor="middle">'+(i+1)+'</text></g>'),'Gradnetz mit vier markierten Punkten');
  const info = make('p',submit?'':'Tippe auf einen markierten Punkt.');
  clickable(svg.querySelectorAll('[data-value]'), value=>{
    if (submit) submit(value);
    else info.textContent=value;
  });
  if (!submit) {
    info.setAttribute('role','status');
    container.append(info);
  }
}
function maps() {
  display('<h1>Karten entdecken</h1><div class="actions"></div><div id="maparea"></div>',true);
  [['Bundesländer','states'],['Nachbarländer','europe'],['Städte im Gradnetz','cities']].forEach(([name,kind])=>
    action(name, () => geoMap(kind,get('#maparea'),null)));
  geoMap('europe',get('#maparea'),null);
}

function cards(initial = null) {
  display('<h1>Lernkarten</h1><label for="card-topic">Thema</label> <select id="card-topic"><option value="">Alle Themen</option>'+
    keyed(topics,(name,i)=>'<option value="'+i+'">'+name+'</option>')+'</select><div id="card"></div>');
  const select = get('#card-topic');
  select.value = initial ?? '';
  const card = get('#card');
  let deck;
  let index;
  function show() {
    const [topic,prompt,solution] = deck[index];
    card.innerHTML='<p class="muted">'+(index+1)+' / '+deck.length+' · '+topics[topic]+'</p>'+
      '<div class="cardface" aria-live="polite"><h2></h2><div id="card-back" hidden></div></div><div class="actions"></div>';
    get('.cardface h2').textContent=prompt;
    const back = get('#card-back');
    back.textContent=solution;
    const reveal = action('Antwort aufdecken',()=>{
      back.hidden=!back.hidden;
      reveal.setAttribute('aria-expanded',String(!back.hidden));
      reveal.textContent=back.hidden?'Antwort aufdecken':'Antwort verdecken';
    },'primary');
    reveal.setAttribute('aria-controls','card-back');
    reveal.setAttribute('aria-expanded','false');
    action('Zurück',()=>{ index=(index+deck.length-1)%deck.length; show(); });
    action('Weiter',()=>{ index=(index+1)%deck.length; show(); });
    action('Mischen',()=>{ deck=shuffle(deck); index=0; show(); });
  }
  function choose() {
    deck=conceptCards.filter(([topic])=>select.value==='' || topic===Number(select.value));
    index=0;
    show();
  }
  select.onchange=choose;
  choose();
}
function practice() {
  display('<h1>Üben</h1><p>Rechne, tippe auf der Karte oder wähle die passende Antwort. Du bekommst direkt eine Rückmeldung.</p>'+
    '<div class="actions"></div><section><h2>Nach Thema üben</h2><div class="grid" id="practice-topics"></div></section>');
  action('Gemischtes Quiz · 12 Aufgaben',()=>start(shuffle(bank).slice(0,12)),'primary');
  action('Kartenquiz · 10 Aufgaben',()=>start(shuffle(bank.filter(q=>['states','europe','cities','globe'].includes(q.kind))).slice(0,10)));
  topics.forEach((topic,i)=>button(get('#practice-topics'),topic,()=>start(shuffle(bank.filter(q=>q.t===i)).slice(0,12))));
}
function review() {
  const list = mistakes();
  display('<h1>Fehlertraining</h1><p>'+ (list.length ?
    list.length+' Aufgaben warten auf einen neuen Versuch. Sobald du eine davon richtig löst, verschwindet sie aus der Liste.' :
    'Hier erscheinen Aufgaben, die du falsch gelöst hast. Starte ein Quiz, um deinen Lernstand zu prüfen.')+'</p><div class="actions"></div>');
  if (list.length) action('Fehler wiederholen',()=>start(shuffle(list).slice(0,15),{review:true}),'primary');
  else action('Zum Quiz',()=>navigate('Üben',practice),'primary');
}
function exams() {
  display('<h1>Prüfungssimulation</h1><p>In jeder Simulation kommen alle sieben Themen vor. Lösungen und Übungsnote siehst du nach der Abgabe.</p>'+
    '<div class="actions"></div><section><h2>Letzte Ergebnisse</h2>'+
    (data.exams.length ? table(data.exams.slice().reverse().map(e=>[e.date,e.title,e.correct+' von '+e.total]),
      ['Datum','Simulation','Richtig']) : '<p class="muted">Du hast noch keine Prüfung abgegeben.</p>')+'</section>');
  action('Kurztest · 14 Aufgaben / 15 Minuten',()=>beginExam(2,15,'Kurztest'),'primary');
  action('Probeprüfung · 28 Aufgaben / 45 Minuten',()=>beginExam(4,45,'Probeprüfung'));
}
function beginExam(perTopic, minutes, title) {
  const queue = topics.flatMap((_,i)=>{
    const eligible=shuffle(bank.filter(q=>q.t===i));
    const practical=eligible.find(q=>q.kind && q.kind!=='choice');
    return practical ? [practical,...eligible.filter(q=>q!==practical).slice(0,perTopic-1)] : eligible.slice(0,perTopic);
  });
  start(shuffle(queue),{exam:true,title,minutes});
}
function start(queue, options = {}) {
  clearInterval(timer);
  run = {queue,index:0,answers:[],locked:false,...options};
  if (run.exam) {
    run.deadline = Date.now()+run.minutes*60000;
    timer=setInterval(tick,250);
  }
  question();
}
function tick() {
  if (!run?.exam) return;
  const seconds=Math.max(0,Math.ceil((run.deadline-Date.now())/1000));
  const clock=get('#clock');
  if (clock) clock.textContent='Noch '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  if (!seconds) finish(true);
}
function solution(q) {
  if (q.kind==='number') return Number(q.a).toLocaleString('de-DE')+' km';
  if (q.kind==='compass') return compass.find(row=>row[0]===q.a).join(' · ');
  return q.a;
}
function question() {
  const q=run.queue[run.index];
  run.locked=false;
  display('<small>Aufgabe '+(run.index+1)+' von '+run.queue.length+' · '+topics[q.t]+
    '</small><p id="clock" '+(run.exam?'':'hidden')+'></p><h1></h1><div id="interaction"></div>'+
    '<div id="feedback" role="status"></div><div class="actions"></div>');
  get('h1').textContent=q.q;
  const interaction=get('#interaction');
  const submit=value=>answer(q,value);
  switch(q.kind) {
    case 'number': {
      interaction.innerHTML='<form><label for="numeric">Entfernung in Kilometern</label>'+
        '<input id="numeric" required inputmode="decimal" autocomplete="off" placeholder="z. B. 2,5">'+
        '<button class="primary">Antwort abgeben</button></form>';
      const input=get('#numeric');
      input.addEventListener('input',()=>input.setCustomValidity(''));
      get('form').onsubmit=event=>{
        event.preventDefault();
        const raw=input.value.trim().replace(',','.');
        if (!/^\d+(\.\d+)?$/.test(raw)) {
          input.setCustomValidity('Gib eine Zahl ein, zum Beispiel 2,5.');
          input.reportValidity();
          return;
        }
        submit(Number(raw));
      };
      break;
    }
    case 'compass':
    case 'grid':
      diagram(q.kind,interaction,submit);
      break;
    case 'globe':
      globe(interaction,submit);
      break;
    case 'states':
    case 'europe':
    case 'cities':
      geoMap(q.kind,interaction,submit);
      break;
    default:
      interaction.classList.add('options');
      shuffle([q.a,...q.wrong]).forEach(value=>button(interaction,value,()=>submit(value)));
  }
  if (run.exam) {
    action('Überspringen',()=>answer(q,null));
    action('Prüfung abgeben',()=>{
      if (window.confirm('Prüfung jetzt abgeben? Offene Aufgaben zählen als falsch.')) finish(false);
    });
    tick();
  }
  headingFocus();
}
function record(result, isReview) {
  const wasWrong=data.history[result.q.q]===false;
  data.history[result.q.q]=result.ok;
  if (result.ok) {
    data.score+=10;
    if (isReview && wasWrong) data.reviewed++;
  }
}
function answer(q, value) {
  if (!run || run.locked || run.queue[run.index]!==q) return;
  if (run.exam && Date.now()>=run.deadline) {
    finish(true);
    return;
  }
  run.locked=true;
  const ok = q.kind==='number' ? value!==null && Math.abs(value-Number(q.a))<1e-7 : value===q.a;
  const result={q,value,ok};
  run.answers.push(result);
  if (run.exam) {
    next();
    return;
  }
  record(result,run.review);
  save();
  const interaction = get('#interaction');
  interaction.querySelectorAll('button,input').forEach(control=>control.disabled=true);
  interaction.querySelectorAll('[tabindex]').forEach(control=>{
    control.tabIndex=-1;
    control.setAttribute('aria-disabled','true');
  });
  const feedback=get('#feedback');
  const message=ok?'Richtig! +10 XP':'Richtige Antwort: '+solution(q);
  const paragraph=make('p',message+(q.note?' '+q.note:''));
  paragraph.className='feedback'+(ok?'':' bad');
  feedback.append(paragraph);
  action(run.index+1===run.queue.length?'Ergebnis ansehen':'Weiter',next,'primary').focus();
}
function next() {
  run.index++;
  if (run.index===run.queue.length) finish(false);
  else question();
}
function finish(expired) {
  if (!run) return;
  clearInterval(timer);
  const {queue,answers,exam,title}=run;
  run=null;
  const unseen=queue.slice(answers.length).map(q=>({q,value:null,ok:false}));
  const results=[...answers,...unseen];
  const correct=results.filter(result=>result.ok).length;
  const percent=Math.round(correct/queue.length*100);
  if (exam) {
    results.forEach(result=>record(result,false));
    data.exams.push({date:new Date().toLocaleDateString('de-DE'), title, correct, total:queue.length});
    data.exams=data.exams.slice(-10);
  } else {
    data.practices++;
  }
  save();
  const grade=percent>=92?1:percent>=81?2:percent>=67?3:percent>=50?4:percent>=30?5:6;
  display('<small>'+(exam?title:'Training')+'</small><h1>'+correct+' von '+queue.length+' richtig</h1>'+
    '<p>'+(expired?'Die Zeit ist abgelaufen. ':'')+percent+' % richtig · '+(correct*10)+' XP'+
    (exam?' · unverbindliche Übungsnote '+grade:'')+'</p><div class="actions"></div><div id="result"></div>');
  if (mistakes().length) action('Fehlertraining',()=>navigate('Fehlertraining',review),'primary');
  action(exam?'Zu den Prüfungen':'Weiter üben',()=>navigate(exam?'Prüfung':'Üben',exam?exams:practice));
  if (exam) {
    const breakdown=topics.map((topic,i)=>{
      const rows=results.filter(r=>r.q.t===i);
      return [topic,rows.filter(r=>r.ok).length+' / '+rows.length];
    });
    get('#result').innerHTML='<section><h2>Ergebnisse pro Thema</h2>'+table(breakdown,['Thema','Richtig'])+'</section>';
  }
  const wrong=results.filter(r=>!r.ok);
  if (wrong.length) {
    const details=document.createElement('details');
    details.append(make('summary','Lösungen zu '+wrong.length+' offenen oder falschen Antworten'));
    for (const {q,value} of wrong) {
      const row=make('p',q.q+' · Deine Antwort: '+(value===null?'offen':value)+' · Lösung: '+solution(q)+(q.note?' '+q.note:''));
      details.append(row);
    }
    get('#result').append(details);
  }
  headingFocus();
}
function rewards() {
  const trophies=[
    ['🧭','Erste Schritte','Eine Aufgabe richtig lösen',mastered()>=1 || data.score>=10],
    ['🥉','Kartenkundig','Level 2 erreichen',level()>=2],
    ['🥈','Geografie-Profi','Level 5 erreichen',level()>=5],
    ['🏆','Prüfungsbereit','Mindestens 80 % in einer Prüfungssimulation',data.exams.some(e=>e.correct/e.total>=.8) || data.examTrophy],
    ['🎯','Fehler geknackt','Fünf Fehler im Fehlertraining korrigieren',data.reviewed>=5],
    ['🌍','Weltentdecker','Mindestens eine Aufgabe pro Thema richtig lösen',topics.every((_,i)=>bank.some(q=>q.t===i && data.history[q.q]===true)) || data.worldTrophy]
  ];
  display('<h1>Deine Pokale</h1><p>Level '+level()+' · '+data.score+' XP · '+(100-data.score%100)+
    ' XP bis zum nächsten Level</p><progress max="100" value="'+data.score%100+
    '" aria-label="Fortschritt zum nächsten Level"></progress><section class="grid">'+keyed(trophies,([icon,name,goal,won])=>
      '<article class="tile'+(won?'':' locked')+'"><span class="trophy" aria-hidden="true">'+icon+'</span>'+
      '<h3>'+name+'</h3><span>'+goal+'</span><b>'+(won?'Freigeschaltet':'Gesperrt')+'</b></article>')+'</section>',true);
}

const pages = [
  ['Lernpfad',home],['Karten',maps],['Lernkarten',cards],['Üben',practice],
  ['Fehlertraining',review],['Prüfung',exams],['Pokale',rewards]
];
pages.forEach(([name,handler])=>button(nav,name,()=>navigate(name,handler)));
updateStatus();
navigate(section,home);
