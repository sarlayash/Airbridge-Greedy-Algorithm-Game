const homeURL='https://sarlayash.github.io/Airbridge-Greedy-Algorithm-Game/',movie=$('film'),synth=window.speechSynthesis
const qrGame=qrcode(0,'M');qrGame.addData(homeURL+'?play=1');qrGame.make()
const localGame=location.protocol==='file:'
for(let el of document.querySelectorAll('.scan')){
 el.innerHTML=qrGame.createImgTag(8,32,'Scan to play or download Airbridge')+'<strong style="font-size:16px">Scan to play or download</strong><br><a href="'+homeURL+'">Play online</a><span class=sep> · </span><a download="Airbridge-Offline.html" href="'+(localGame?homeURL:'')+'offline.html">Download offline</a>'
}
function chooseDevice(){
 movie.pause();$('cinema').hidden=true;$('choose').hidden=false
 scrollTo(0,0)
}
movie.onended=movie.onerror=$('skip').onclick=chooseDevice
const englishTrack=movie.src
function narrate(hindi){
 const choice=hindi?'hi-IN':'en-IN'
 $('language').value=choice
 $('hiIntro').classList.toggle('chosen',hindi)
 $('enIntro').classList.toggle('chosen',!hindi)
 movie.src=hindi?movie.dataset.hindi:englishTrack
 movie.currentTime=0;movie.muted=false
 movie.play().catch(e=>{if(e.name!=='AbortError')movie.controls=true})
}
$('hiIntro').onclick=()=>narrate(true)
$('enIntro').onclick=()=>narrate(false)
function intro(){
 synth?.cancel();document.body.classList.add('boot');$('gate').hidden=false;$('cinema').hidden=false;$('choose').hidden=true;movie.currentTime=0;movie.muted=true;$('hiIntro').classList.remove('chosen');$('enIntro').classList.remove('chosen')
 movie.play().catch(e=>{if(e.name!=='AbortError')chooseDevice()})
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
$('replay').onclick=()=>{$('installBox').close();intro()}
$('switchMode').onclick=()=>{$('installBox').close();synth?.cancel();document.body.classList.add('boot');$('gate').hidden=false;chooseDevice()}
if(location.hash.startsWith('#check=')){movie.pause();$('gate').hidden=true;document.body.classList.remove('boot');$('voice').value='off'}
else if(new URLSearchParams(location.search).has('play'))chooseDevice()
else intro()
function networkState(){
 $('network').textContent=navigator.onLine?'● Online':'● Offline'
 $('storage').textContent=localGame?'Offline file · Open in your browser':navigator.serviceWorker?.controller?'Game saved for offline play':'Download the offline file for a portable copy.'
}
networkState();addEventListener('online',networkState);addEventListener('offline',networkState)
if(!localGame&&'serviceWorker' in navigator){
 navigator.serviceWorker.addEventListener('controllerchange',networkState)
 navigator.serviceWorker.register('sw.js').catch(()=>{})
}
addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();$('install').hidden=false;$('install').onclick=async()=>{await e.prompt();$('install').hidden=true}
})

document.querySelectorAll('.year').forEach(n=>n.textContent=new Date().toLocaleString('en-IN',{year:'numeric',timeZone:'Asia/Kolkata'}))
$('getApp').onclick=$('downloadGame').onclick
$('brand').onclick=()=>{synth?.cancel();document.body.classList.add('boot');$('gate').hidden=false;chooseDevice()}
if(localGame)$('getApp').textContent='App info'
if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)$('getApp').textContent='Offline status'
