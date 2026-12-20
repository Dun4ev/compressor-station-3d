import {lessons} from './lesson.js'
const $=s=>document.querySelector(s)
export function tutorial(go,resize,state){
 const requested=new URLSearchParams(location.search).get('lang')
 let lang=requested==='en'||requested==='ru'?requested:(location.protocol==='file:'||navigator.language.startsWith('ru')?'ru':'en')
 let mode=0,quiz=-1,selected=-1,open=true
 const buttons=[...document.querySelectorAll('#views button')]
 const label=(s,text)=>$(s).textContent=text
 const update=()=>{
  const {ui}=lessons[lang]
  label('#film',ui[state.film?10:9]);label('#time',ui[state.run?5:6]);label('#light',ui[state.night?8:7])
  label('#show',ui[state.stream?12:13]);label('#slow',ui[state.slow?23:24])
  $('#film').classList.toggle('on',state.film)
 }
 function paint(){
  const {brand,id,views,ui,pages,legend,quiz:questions,done}=lessons[lang]
  const [code,title,body,hint]=pages[mode],question=questions[quiz],complete=quiz===questions.length
  document.documentElement.lang=lang;document.title=id+' | '+brand
  label('#brand b',id);label('#brand small',brand);label('#lang',lang==='ru'?'EN':'RU')
  label('#study',ui[0]+(open?' ×':' +'));$('#study').setAttribute('aria-expanded',open)
  buttons.forEach((b,i)=>{b.textContent=views[i];b.classList.toggle('on',i===mode&&quiz<0)})
  label('#viewtitle',code+'  ·  '+views[mode]);label('#limits',ui[20])
  $('#stage canvas').title=ui[19];$('#full').title=ui[11];$('#full').setAttribute('aria-label',ui[11])
  $('#note').hidden=mode!==5;$('#speedbox').hidden=mode!==3
  $('#note').innerHTML=legend.map((l,i)=>'<i style="background:'+['#24dfff','#ff8132','#5afbc3'][i]+'"></i>'+l).join('<br>')
  label('#step',complete?'✓ 3 / 3':quiz<0?ui[21]+' 0'+(mode+1)+' / 06':ui[14]+' '+(quiz+1)+' / 3')
  $('#steps').innerHTML=pages.map((_,i)=>'<span class="'+(i<=mode?'done':'')+'"></span>').join('')
  label('#code',quiz<0?code:'');label('h1',complete?ui[18]:question?question[0]:title)
  label('#body',complete?done:question?'':body);label('#hint',quiz<0?hint:'')
  $('#refs').hidden=quiz>=0||mode!==5
  label('#back','← '+ui[2]);$('#back').disabled=quiz<0&&!mode
  const correct=question&&selected===question[2]
  label('#next',ui[complete?4:quiz===2?17:quiz<0&&mode===5?3:1]+' →')
  $('#next').disabled=!!question&&!correct
  $('#answers').replaceChildren()
  if(question)question[1].forEach((a,i)=>{
   const b=document.createElement('button');b.textContent=a
   if(i===selected)b.className=correct?'ok':'bad'
   b.onclick=()=>{selected=i;paint();$('#answers').children[i].focus({preventScroll:true});$('#feedback').scrollIntoView({block:'nearest'})}
   $('#answers').append(b)
  })
  label('#feedback',question&&selected>=0?ui[correct?15:16]+'. '+question[3]:'')
  update()
 }
 function show(i){mode=i;quiz=selected=-1;paint();$('article').scrollTop=0}
 function panel(v){open=v;$('aside').hidden=!v;document.body.classList.toggle('wide',!v);paint();resize()}
 $('#study').onclick=()=>panel(!open)
 $('#lang').onclick=()=>{lang=lang==='ru'?'en':'ru';paint()}
 $('#back').onclick=()=>{
  if(quiz<0)return go(mode-1)
  quiz--;selected=-1;paint();$('article').scrollTop=0
 }
 $('#next').onclick=()=>{
  if(quiz===3)return go(0)
  if(quiz<0&&mode<5)return go(mode+1)
  state.stop();quiz++;selected=-1;paint();$('article').scrollTop=0
 }
 return {show,update,panel}
}
