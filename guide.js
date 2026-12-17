const homeURL='https://sarlayash.github.io/Airbridge-Greedy-Algorithm-Game/',movie=$('film'),synth=window.speechSynthesis
const qrGame=qrcode(0,'M');qrGame.addData(homeURL);qrGame.make()
const localGame=location.protocol==='file:'
for(let el of document.querySelectorAll('.scan')){
 el.innerHTML=qrGame.createImgTag(8,32,'Scan to play or download Airbridge')+'<strong style="font-size:16px">Scan to play or download</strong><br><a href="'+homeURL+'">Play online</a><span class=sep> · </span><a download="Airbridge-Offline.html" href="'+(localGame?homeURL:'')+'offline.html">Download offline</a>'
}
function chooseDevice(){
 movie.pause();$('cinema').hidden=true;$('choose').hidden=false
 scrollTo(0,0);$('deviceTitle').focus({preventScroll:true})
}
const englishTrack=movie.src
let movieLang='en',sequence=0
function movieState(text){$('videoState').textContent=text}
function selectAudio(hi){
 movieLang=hi?'hi':'en'
 $('hiIntro').setAttribute('aria-pressed',String(hi))
 $('enIntro').setAttribute('aria-pressed',String(!hi))
 $('language').value=hi?'hi-IN':'en-IN'
 $('briefHint').textContent=hi?'फिर से सुनने के लिए भाषा चुनें।':'Choose a language to replay the briefing.'
 $('proceed').textContent=hi?'आगे बढ़ें · Continue →':'Continue to device setup →'
 $('holdNote').textContent=hi?'आपकी पुष्टि के बाद ही अगला पेज खुलेगा।':'We’ll wait here until you continue.'
 movie.setAttribute('lang',hi?'hi-IN':'en')
}
function playFilm(lang,silent=false){
 const token=++sequence,hi=lang==='hi'
 movie.pause()
 if(!silent)selectAudio(hi)
 const target=hi?movie.dataset.hindi:englishTrack
 if(movie.src!==target||movie.error)movie.src=target
 movie.muted=silent;movie.currentTime=0
 movie.play().catch(e=>{
  if(token===sequence&&e.name!=='AbortError')movieState(movie.error?'Playback unavailable · Try a download':'Press play to start')
 })
}
movie.onended=()=>movieState(movieLang==='hi'?'वीडियो समाप्त · Replay anytime':'Finished · Replay anytime')
movie.onerror=()=>movieState('Playback unavailable · Try a download')
movie.onplaying=()=>movieState(movie.muted?'Silent preview':movieLang==='hi'?'हिन्दी · Playing':'English · Playing')
movie.onvolumechange=()=>{if(!movie.paused)movie.onplaying()}
movie.onpause=()=>{if(!movie.ended&&!movie.error)movieState('Paused')}
$('proceed').onclick=()=>{++sequence;chooseDevice()}
$('hiIntro').onclick=()=>playFilm('hi')
$('enIntro').onclick=()=>playFilm('en')
function intro(replay=false){
 synth?.cancel();if(window.AirbridgeApp)AirbridgeApp.speak('off','')
 document.body.classList.add('boot');$('gate').hidden=false;$('cinema').hidden=false;$('choose').hidden=true
 scrollTo(0,0)
 if(replay){playFilm($('language').value==='hi-IN'?'hi':'en',$('language').value==='off');return}
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){movieState('Ready to play');return}
 playFilm('en',true)
}
$('backIntro').onclick=()=>intro(true)
const nav13=document.querySelector('header nav')
function toggleSections(open){
 nav13.classList.toggle('open13',open)
 $('menu13').setAttribute('aria-expanded',String(open))
 $('menu13').textContent=open?'Close menu ×':'Sections ☰'
}
$('menu13').onclick=()=>toggleSections(!nav13.classList.contains('open13'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav13.classList.contains('open13')){toggleSections(false);$('menu13').focus()}})
for(const a of document.querySelectorAll('[data-movie]')){
 const hi=a.dataset.movie==='hi'
 const file=hi?'Airbridge-Hindi.mp4':'Airbridge-English.mp4'
 a.download=file
 if(window.AirbridgeApp){
  a.onclick=e=>{e.preventDefault();movie.pause();AirbridgeApp.saveIntro(hi)}
 }else if(localGame){
  a.href=hi?movie.dataset.hindi:englishTrack
 }
}
function enter(mode){
 document.body.classList.toggle('mobile',mode==='mobile');document.body.classList.remove('boot');$('gate').hidden=true
 $('voice').value=$('language').value;page(0)
}
$('mobile').onclick=()=>enter('mobile');$('laptop').onclick=()=>enter('laptop')
$('voice').innerHTML=$('language').innerHTML
$('voice').onchange=()=>{$('language').value=$('voice').value;guide()}
const cues=[
['Welcome to Airbridge. Load the most useful supplies first. You can take part of a pack, too. Then launch the drone.','एयरब्रिज में आपका स्वागत है। पहले वो सामान चुनिए जिससे हर किलो में सबसे ज़्यादा मदद मिले। चाहें तो थोड़ा सामान भी ले सकते हैं। फिर ड्रोन उड़ाइए।'],
['Your goal is to deliver the most aid within the weight limit. Check the two examples below.','वज़न की सीमा के अंदर ज़्यादा से ज़्यादा मदद पहुँचानी है। नीचे दिए गए दोनों उदाहरण देखिए।'],
['Enter the item count and capacity first. Then enter the value and weight of each supply on a new line.','पहले सामान की संख्या और ड्रोन की क्षमता लिखिए। फिर हर नई लाइन में एक चीज़ की कीमत और वज़न लिखिए।'],
['Write your Java solution. Try your own input, then submit it for ten hidden tests. This part needs internet.','जावा में अपना कोड लिखिए। पहले अपनी इनपुट से जाँचिए। फिर दस टेस्ट के लिए सबमिट कीजिए। इसके लिए इंटरनेट चाहिए।'],
['Answer all twenty five questions. Fifteen correct answers earn a badge. Twenty earn a certificate.','सभी पच्चीस सवालों के जवाब दीजिए। पंद्रह सही जवाबों पर बैज और बीस पर सर्टिफिकेट मिलेगा।']]
cues.push(['Follow each branch to decide whether to take all or part of the next supply.','तीरों के साथ चलिए और तय कीजिए कि कितना सामान लेना है।'],['Read the steps, then trace the example.','हर कदम पढ़िए और उदाहरण से मिलाइए।'],...['Python','C','C++'].map(n=>['Write and test your '+n+' solution.',n+' में कोड लिखिए और जाँचिए।']),['Score twenty or more to download your recommendation letter.','सिफ़ारिश पत्र के लिए कम से कम बीस सही जवाब दीजिए।'])
cues.push(['Compare divisible supplies with real constraints in logistics, cloud computing and marketing.','उद्योग के उदाहरण देखिए और समझिए कि सामान कब बाँटा जा सकता है।'],['Try answering each question aloud before opening the sample answer.','नमूना जवाब पढ़ने से पहले खुद जवाब देने की कोशिश कीजिए।'])
function guide(pair){
 if(document.body.classList.contains('boot'))return
 let lang=$('voice').value,index=[...document.querySelectorAll('nav button')].findIndex(b=>b.classList.contains('active'))
 let line=(pair||cues[index]||cues[0])[lang==='hi-IN'?1:0]
 let caption=$('caption');caption.textContent=line;synth?.cancel()
 if(lang==='off')return
 const unavailable=()=>caption.textContent=line+(lang==='hi-IN'?' • हिन्दी की आवाज़ उपलब्ध नहीं है।':' • Voice unavailable. Check device speech settings.')
 if(!synth)return unavailable()
 let voices=synth.getVoices().filter(v=>v.lang.replace('_','-').toLowerCase()===lang.toLowerCase()&&(navigator.onLine||v.localService))
 let best=voices.find(v=>/natural|neural|google/i.test(v.name))||voices[0]
 if(!best&&synth.getVoices().length)return unavailable()
 let speech=new SpeechSynthesisUtterance(line);speech.lang=lang;if(best)speech.voice=best;speech.rate=.96
 speech.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)&&caption.textContent===line)unavailable()}
 synth.speak(speech)
}
synth?.getVoices()
$('repeat').onclick=()=>guide()
$('downloadGame').onclick=()=>$('installBox').showModal()
$('replay').onclick=()=>{$('installBox').close();intro(true)}
$('switchMode').onclick=()=>{$('installBox').close();synth?.cancel();document.body.classList.add('boot');$('gate').hidden=false;chooseDevice()}
if(location.hash.startsWith('#check=')){movie.pause();$('gate').hidden=true;document.body.classList.remove('boot');$('voice').value='off'}

else intro()
function networkState(){
 $('network').textContent=navigator.onLine?'● Online':'● Offline'
 $('storage').textContent=localGame?'Offline file · Open in your browser':navigator.serviceWorker?.controller?'Game saved for offline play':'Download the offline file for a portable copy.'
}
networkState();addEventListener('online',networkState);addEventListener('offline',networkState)
if(!localGame&&'serviceWorker' in navigator){
 navigator.serviceWorker.addEventListener('controllerchange',networkState)
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{$('storage').textContent='Offline storage unavailable. Save the HTML file instead.'})
}
addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();$('install').hidden=false;$('install').onclick=async()=>{await e.prompt();$('install').hidden=true}
})

document.querySelectorAll('.year').forEach(n=>n.textContent=new Date().toLocaleString('en-IN',{year:'numeric',timeZone:'Asia/Kolkata'}))
$('getApp').onclick=$('downloadGame').onclick
$('brand').onclick=()=>{synth?.cancel();document.body.classList.add('boot');$('gate').hidden=false;chooseDevice()}
if(localGame)$('getApp').textContent='App info'
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('getApp').textContent='Offline status'
