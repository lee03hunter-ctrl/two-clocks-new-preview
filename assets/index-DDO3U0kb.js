(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const v=(n,e)=>({en:n,ru:e}),Rt=(n,e,t,i=null)=>({who:n,text:v(e,t),sub:i}),si=(n,e,t=null)=>({label:n,bark:e,who:t}),Bh=[{id:"clocks",en:"Two clocks, one hallway",ru:"Двое часов — один коридор"},{id:"kitten",en:"The kitten ended the call",ru:"Котёнок закончил звонок"},{id:"shore",en:"A pocket of shore, sent to her",ru:"Кусочек берега — ей"},{id:"garland",en:"Garland lights, section by section",ru:"Гирлянда зажигается участками"},{id:"phrase",en:"This word, with me",ru:"Это слово — со мной"},{id:"stay",en:"Stay awake, laugh anyway",ru:"Не спать — и всё равно смеяться"},{id:"jar",en:"The China Savings Jar fills up",ru:"Банка на Китай наполняется"},{id:"walkout",en:"Walk out together (imagined)",ru:"Выйти вместе (воображаемо)"}],ts=105,sn=[{id:"c1",title:v("Ordinary days","Обычные дни"),leeJobs:[{id:"floor",steps:6,coins:20,name:v("Lay the floorboards","Положить доски пола"),done:v("Floorboards laid. Scotland is officially walkable.","Доски уложены. Шотландия официально проходима пешком.")},{id:"boxes",steps:4,coins:15,name:v("Carry the hall boxes","Унести коробки в прихожей"),done:v("Boxes carried. The teddy on top has seen things.","Коробки унесены. Мишка сверху многое видел.")}],yuliaTasks:[{id:"plants",steps:4,name:v("Water the plants","Полить растения"),done:v("Plants watered. The dramatic fern forgives everyone.","Растения политы. Драматичный папоротник всех прощает.")},{id:"kittenhello",steps:2,name:v("Say hello to the kitten","Поздороваться с котёнком"),done:v("The kitten accepts the greeting with full supervisor authority.","Котёнок принимает приветствие со всей властью смотрителя.")}]},{id:"c2",title:v("Coins and lights","Монеты и огни"),leeJobs:[{id:"chairs",steps:5,coins:25,name:v("Stack the café chairs","Сложить стулья кафе"),done:v("Chairs stacked. Café: one, Lee: also one, but tired.","Стулья сложены. Кафе — один, Ли — тоже один, но устал.")},{id:"tray",steps:4,coins:15,name:v("Balance the tray run","Пронести поднос, не уронив"),done:v("Tray delivered. Nothing spilled, including dignity. Mostly.","Поднос доставлен. Ничего не пролито. Достоинство — почти цело.")}],yuliaTasks:[{id:"scarf",steps:3,name:v("Pack the warm scarf","Сложить тёплый шарф"),done:v("Scarf packed. Minus-thirty ready, heart elsewhere.","Шарф сложен. К минус тридцати готова, сердце пока в другом месте.")},{id:"garland",steps:3,name:v("Light the garland","Зажечь гирлянду"),done:v("Third section lit. Sacred glow, nearly official.","Третий участок горит. Святое свечение почти официально.")}]},{id:"c3",title:v("Almost","Почти"),leeJobs:[{id:"lamp",steps:4,coins:20,name:v("Repair the kitchen lamp","Починить кухонную лампу"),done:v("Lamp repaired. It now outshines his excuses.","Лампа починенa. Теперь она ярче его отговорок.")},{id:"soup",steps:2,coins:10,name:v("Stir the stay-awake soup","Помешать «бодрящий» суп"),done:v("Soup stirred twice, confidently wrong, as planned.","Суп помешан дважды — уверенно и неправильно, как задумано.")}],yuliaTasks:[{id:"passport",steps:2,name:v("Check the passport","Проверить паспорт"),done:v("Passport found. The photo is doing its best.","Паспорт найден. Фото старается изо всех сил.")},{id:"airportlist",steps:4,name:v("Finish the airport list","Закончить список в аэропорт"),done:v("Airport list finished. Ticket, scarf, courage: packed.","Список в аэропорт готов. Билет, шарф, смелость — упакованы.")}]}],pr=[{en:"Again",ru:"Снова"},{en:"slower",ru:"медленнее"},{en:"repeat",ru:"повтори"},{en:"this",ru:"это"},{en:"word",ru:"слово"},{en:"with",ru:"со"},{en:"me",ru:"мной"}];function Hh(){return[Rt("N","Once, their kingdom was mostly a screen. Armies marched, alliances formed — and two people kept finding reasons to stay on the same team.","Когда-то их королевство было в основном экраном. Армии маршировали, союзы заключались — а двое продолжали находить причины оставаться в одной команде."),Rt("Y","Highlander, your left shield is held together by optimism.","Горец, твой левый щит держится на оптимизме.",v("Yulia · Little Bear","Юлия · Медвежонок")),Rt("L","And your right flank, Little Bear, is held by snacks.","А твой правый фланг, Медвежонок, держится на перекусах.",v("Lee · Highlander","Ли · Горец"))]}function Vh(){return[Rt("N","Back to back, the way they faced every hard day: separately, stubbornly, together.","Спиной к спине — так они встречали каждый трудный день: порознь, упрямо, вместе."),{who:"L",text:v("Shield combo. You take the north-east gremlins, I take the snacks.","Комбо щитов. Ты берёшь северо-восточных озорников, я — перекусы."),choices:[si(v("“Back to back?”","«Спиной к спине?»"),v("Back to back. Nobody sneaks up on the queen.","Спиной к спине. К королеве никто не подкрадётся."),"Y"),si(v("“Trust the hallway?”","«Доверяем коридору?»"),v("Eight hours, one hallway. I trust the hallway.","Восемь часов — один коридор. Я коридору доверяю."),"Y")]},Rt("Y","Twin peace shields. We march when the oat-cake diplomats say so.","Парные щиты мира. Маршируем, когда овсяные дипломаты скажут.",v("Yulia · Little Bear","Юлия · Медвежонок"))]}function Gh(){return[Rt("N","They did not win by conquering anybody. The gremlins applauded, stole one biscuit each, and were never seen again.","Они победили не завоеванием. Озорники поаплодировали, украли по печеньке и больше не появлялись."),Rt("L","Same team, Little Bear. Even states away.","Одна команда, Медвежонок. Даже через страны.",v("Lee · Highlander","Ли · Горец"))]}function yc(){return[Rt("Y","Two clocks. Mine says 08:10. His says 00:10. The eight hours are not a wall. They are a hallway.","Двое часов. Мои показывают 08:10. Его — 00:10. Эти восемь часов — не стена. Это коридор.",v("Yulia · Little Bear","Юлия · Медвежонок")),Rt("L","Just past midnight here, morning there — same conversation.","Здесь только что полночь, там утро — один разговор.",v("Lee · Highlander","Ли · Горец"))]}function Wh(n){return n==="c1"?[Rt("Y","Look — she has moved from the cushion on to my keyboard. The framed photo beside her is last time. This supervisor is live, today, in my flat.","Смотри — она перебралась с подушки на мою клавиатуру. Фото в рамке рядом — это прошлый раз. А эта смотрительница живая, сегодняшняя, у меня дома.",v("Yulia · Little Bear","Юлия · Медвежонок")),{who:"L",text:v("I see a very small manager ending our meeting.","Я вижу очень маленького менеджера, который заканчивает нашу встречу."),choices:[si(v("“Supervisor, your verdict?”","«Смотритель, твой вердикт?»"),v("One slow blink. The supervisor ends the call by sitting on the keyboard.","Один медленный взгляд. Смотритель заканчивает звонок, усаживаясь на клавиатуру.")),si(v("Move the keyboard. Gently.","Отодвинуть клавиатуру. Осторожно."),v("She stays exactly where she is. The call ends under one warm, immovable kitten.","Она остаётся ровно там, где сидит. Звонок заканчивается под одним тёплым, неподвижным котёнком."))]},Rt("N","The kitten ended the call, and nobody minded.","Котёнок закончил звонок, и никто не был против.")]:n==="c2"?[Rt("Y","Again — slower. Repeat this word with me, Highlander.","Снова — медленнее. Повтори это слово со мной, Горец.",v("Yulia · Little Bear","Юлия · Медвежонок")),{who:"L",text:v("I am ready. Teach me properly, Little Bear.","Я готов. Научи меня правильно, Медвежонок."),special:"phrase"},Rt("L","It is 23:41 here and 07:41 with you — we are ranking your morning clouds by personality.","Здесь 23:41, а у тебя 07:41 — мы сортируем облака твоего утра по характеру.",v("Lee · Highlander","Ли · Горец")),Rt("Y","Your night ending. My morning beginning. Still one conversation.","Твоя ночь заканчивается. Моё утро начинается. Всё равно один разговор.",v("Yulia · Little Bear","Юлия · Медвежонок"))]:[Rt("L","Just past midnight for me — and morning for you, half asleep. I am cooking badly on purpose so you stay awake laughing.","У меня только что полночь, а у тебя утро — ты полусонная. Я специально плохо готовлю, чтобы ты смеялась и не засыпала.",v("Lee · Highlander","Ли · Горец")),{who:"Y",text:v("I am awake. That is not the soup. That is you being ridiculous in my favourite way.","Я не сплю. Это не суп. Это ты нелепый в моём любимом смысле."),choices:[si(v("“Ridiculous counts as a food group?”","«Нелепость — это группа продуктов?»"),v("Highlander, everything you cook is a food group and a warning.","Горец, всё, что ты готовишь, — и группа продуктов, и предупреждение."),"Y"),si(v("“Stay on the line?”","«Остаёшься на линии?»"),v("I am staying. Morning can wait four more minutes.","Остаюсь. Утро подождёт ещё четыре минуты."),"Y")]},Rt("N","Coins in the jar, lists on the fridge, and two clocks politely agreeing to be ignored.","Монеты в банке, списки на холодильнике — и двое часов вежливо соглашаются, что их можно не слушать.")]}function Xh(n){return n==="c1"?{title:v("Item written: the kitten ended the call","Записано: котёнок закончил звонок"),text:v("A framed photo for last time, a live kitten on the keyboard today, and a call that ended exactly when the supervisor decided.","Фото в рамке — про прошлый раз, живой котёнок на клавиатуре — про сегодня, а звонок закончился ровно тогда, когда решила смотрительница."),keepsake:v("Keepsake: the framed supervisor photo — clearly a photo, beside today’s live kitten.","Сувенир: фото «смотрительницы» в рамке — именно фото, рядом с сегодняшним живым котёнком.")}:n==="c2"?{title:v("Item written: section by section","Записано: участок за участком"),text:v("Garland lights rose one section per press, the scarf was packed warm, and Yulia taught Lee the phrase properly: repeat this word with me.","Огни гирлянды загорались по одному участку за нажатие, шарф был сложен тепло, а Юлия правильно научила Ли фразу: повтори это слово со мной."),keepsake:v("Keepsake: one third of a garland, glowing on cue.","Сувенир: треть гирлянды, светящаяся по команде.")}:{title:v("Item written: almost","Записано: почти"),text:v("The lamp works, the soup is stirred twice, the passport is found, and the jar is full enough to believe in. Beijing stops being a word.","Лампа работает, суп помешан дважды, паспорт найден, а банка наполнилась достаточно, чтобы в неё поверить. Пекин перестаёт быть просто словом."),keepsake:v("Keepsake: the China Savings Jar, full.","Сувенир: банка на Китай — полная.")}}function Yh(){return[Rt("Y","Dark jacket. Battered backpack. Tape renewed. That is my Highlander.","Тёмная куртка. Потрёпанный рюкзак. Скотч обновлён. Это мой Горец.",v("Yulia · Little Bear","Юлия · Медвежонок")),Rt("L","Little Bear — hi. Hi. I rehearsed normal and lost immediately.","Медвежонок — привет. Привет. Я репетировал «нормально» и сразу проиграл.",v("Lee · Highlander","Ли · Горец")),{who:"Y",text:v("Years of hallways, and you found the right minute.","Годы коридоров — и ты нашёл нужную минуту."),choices:[si(v("“Walk with me?”","«Пойдёшь со мной?»"),v("She takes his sleeve like a flag. The crowd makes way for a very small parade.","Она берёт его за рукав, как флаг. Толпа расступается перед очень маленьким парадом.")),si(v("“No screens now?”","«Теперь без экранов?»"),v("No screens. Just a battered backpack and somebody to carry the quiet parts.","Без экранов. Только потрёпанный рюкзак и кто-то, кто понесёт тихие части пути."),"L")]}]}function qh(){return{title:v("The same room (imagined)","Одна комната (воображаемо)"),text:v("This meeting is the story’s imagined finale — the one Lee and Yulia keep walking toward in Act I’s march, Act II’s calls, and every coin in the jar. In the story, they walk out together: no timers, no time zones, just a pocket of shore, a kitten supervisor on duty by phone, and two people who stayed on the same team.","Эта встреча — воображаемый финал истории, к которому Ли и Юлия идут в марше Акта I, в звонках Акта II и в каждой монете банки. В истории они выходят вместе: без таймеров и часовых поясов — только кусочек берега, котёнок-смотритель на связи и двое, оставшиеся в одной команде.")}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const go="170",$h=0,sl=1,jh=2,Mc=1,Jh=2,Fn=3,ci=0,Jt=1,nn=2,ai=0,Ji=1,rl=2,al=3,ol=4,Kh=5,bi=100,Zh=101,Qh=102,eu=103,tu=104,nu=200,iu=201,su=202,ru=203,Aa=204,Ra=205,au=206,ou=207,lu=208,cu=209,hu=210,uu=211,du=212,fu=213,pu=214,Ca=0,Pa=1,La=2,ns=3,Ia=4,Da=5,Ua=6,Na=7,Sc=0,mu=1,gu=2,oi=0,_u=1,xu=2,vu=3,yu=4,Mu=5,Su=6,bu=7,bc=300,is=301,ss=302,Fa=303,Oa=304,Ir=306,Mr=1e3,Ti=1001,ka=1002,yn=1003,Eu=1004,Xs=1005,En=1006,Xr=1007,wi=1008,Hn=1009,Ec=1010,Tc=1011,Cs=1012,_o=1013,Ri=1014,On=1015,Ds=1016,xo=1017,vo=1018,rs=1020,wc=35902,Ac=1021,Rc=1022,vn=1023,Cc=1024,Pc=1025,Ki=1026,as=1027,Lc=1028,yo=1029,Ic=1030,Mo=1031,So=1033,mr=33776,gr=33777,_r=33778,xr=33779,za=35840,Ba=35841,Ha=35842,Va=35843,Ga=36196,Wa=37492,Xa=37496,Ya=37808,qa=37809,$a=37810,ja=37811,Ja=37812,Ka=37813,Za=37814,Qa=37815,eo=37816,to=37817,no=37818,io=37819,so=37820,ro=37821,vr=36492,ao=36494,oo=36495,Dc=36283,lo=36284,co=36285,ho=36286,Tu=3200,wu=3201,Uc=0,Au=1,ti="",jt="srgb",ds="srgb-linear",Dr="linear",ot="srgb",Di=7680,ll=519,Ru=512,Cu=513,Pu=514,Nc=515,Lu=516,Iu=517,Du=518,Uu=519,cl=35044,hl="300 es",kn=2e3,Sr=2001;class fs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Ot=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yr=Math.PI/180,uo=180/Math.PI;function Us(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ot[n&255]+Ot[n>>8&255]+Ot[n>>16&255]+Ot[n>>24&255]+"-"+Ot[e&255]+Ot[e>>8&255]+"-"+Ot[e>>16&15|64]+Ot[e>>24&255]+"-"+Ot[t&63|128]+Ot[t>>8&255]+"-"+Ot[t>>16&255]+Ot[t>>24&255]+Ot[i&255]+Ot[i>>8&255]+Ot[i>>16&255]+Ot[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function qr(n,e,t){return(1-t)*n+t*e}function xs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Be{constructor(e,t,i,s,r,a,o,l,c){Be.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],g=i[5],_=i[8],y=s[0],m=s[3],u=s[6],w=s[1],E=s[4],M=s[7],k=s[2],C=s[5],R=s[8];return r[0]=a*y+o*w+l*k,r[3]=a*m+o*E+l*C,r[6]=a*u+o*M+l*R,r[1]=c*y+h*w+d*k,r[4]=c*m+h*E+d*C,r[7]=c*u+h*M+d*R,r[2]=f*y+g*w+_*k,r[5]=f*m+g*E+_*C,r[8]=f*u+g*M+_*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,g=c*r-a*l,_=t*d+i*f+s*g;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/_;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=g*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply($r.makeScale(e,t)),this}rotate(e){return this.premultiply($r.makeRotation(-e)),this}translate(e,t){return this.premultiply($r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $r=new Be;function Fc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function br(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Fu(){const n=br("canvas");return n.style.display="block",n}const ul={};function Es(n){n in ul||(ul[n]=!0,console.warn(n))}function Ou(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ku(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zu(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qe={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=Bn(n.r),n.g=Bn(n.g),n.b=Bn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ti?Dr:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Bn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const dl=[.64,.33,.3,.6,.15,.06],fl=[.2126,.7152,.0722],pl=[.3127,.329],ml=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[ds]:{primaries:dl,whitePoint:pl,transfer:Dr,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:dl,whitePoint:pl,transfer:ot,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:fl,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let Ui;class Bu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ui===void 0&&(Ui=br("canvas")),Ui.width=e.width,Ui.height=e.height;const i=Ui.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ui}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=br("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bn(t[i]/255)*255):t[i]=Bn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hu=0;class Oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(jr(s[a].image)):r.push(jr(s[a]))}else r=jr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function jr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vu=0;class Wt extends fs{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,i=Ti,s=Ti,r=En,a=wi,o=vn,l=Hn,c=Wt.DEFAULT_ANISOTROPY,h=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Us(),this.name="",this.source=new Oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mr:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mr:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=bc;Wt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,s=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],g=l[5],_=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(_+m)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(c+1)/2,M=(g+1)/2,k=(u+1)/2,C=(h+f)/4,R=(d+y)/4,I=(_+m)/4;return E>M&&E>k?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=C/i,r=R/i):M>k?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=C/s,r=I/s):k<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(k),i=R/r,s=I/r),this.set(i,s,r,t),this}let w=Math.sqrt((m-_)*(m-_)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(d-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gu extends fs{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Wt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kc extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wu extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ns{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3];const f=r[a+0],g=r[a+1],_=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=g,e[t+2]=_,e[t+3]=y;return}if(d!==y||l!==f||c!==g||h!==_){let m=1-o;const u=l*f+c*g+h*_+d*y,w=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){const k=Math.sqrt(E),C=Math.atan2(k,u*w);m=Math.sin(m*C)/k,o=Math.sin(o*C)/k}const M=o*w;if(l=l*m+f*M,c=c*m+g*M,h=h*m+_*M,d=d*m+y*M,m===1-o){const k=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=k,c*=k,h*=k,d*=k}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],f=r[a+1],g=r[a+2],_=r[a+3];return e[t]=o*_+h*d+l*g-c*f,e[t+1]=l*_+h*f+c*d-o*g,e[t+2]=c*_+h*g+o*f-l*d,e[t+3]=h*_-o*d-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),f=l(i/2),g=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*g*_,this._y=c*g*d-f*h*_,this._z=c*h*_+f*g*d,this._w=c*h*d-f*g*_;break;case"YXZ":this._x=f*h*d+c*g*_,this._y=c*g*d-f*h*_,this._z=c*h*_-f*g*d,this._w=c*h*d+f*g*_;break;case"ZXY":this._x=f*h*d-c*g*_,this._y=c*g*d+f*h*_,this._z=c*h*_+f*g*d,this._w=c*h*d-f*g*_;break;case"ZYX":this._x=f*h*d-c*g*_,this._y=c*g*d+f*h*_,this._z=c*h*_-f*g*d,this._w=c*h*d+f*g*_;break;case"YZX":this._x=f*h*d+c*g*_,this._y=c*g*d+f*h*_,this._z=c*h*_-f*g*d,this._w=c*h*d-f*g*_;break;case"XZY":this._x=f*h*d-c*g*_,this._y=c*g*d-f*h*_,this._z=c*h*_+f*g*d,this._w=c*h*d+f*g*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>d){const g=2*Math.sqrt(1+i-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){const g=2*Math.sqrt(1+o-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+d-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*s+t*this._y,this._z=g*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_l.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_l.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Jr.copy(this).projectOnVector(e),this.sub(Jr)}reflect(e){return this.sub(Jr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Jr=new L,_l=new Ns;class Fs{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(e.matrixWorld),this.expandByPoint(pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ys.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ys.copy(i.boundingBox)),Ys.applyMatrix4(e.matrixWorld),this.union(Ys)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pn),pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),qs.subVectors(this.max,vs),Ni.subVectors(e.a,vs),Fi.subVectors(e.b,vs),Oi.subVectors(e.c,vs),jn.subVectors(Fi,Ni),Jn.subVectors(Oi,Fi),mi.subVectors(Ni,Oi);let t=[0,-jn.z,jn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,jn.z,0,-jn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-jn.y,jn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!Kr(t,Ni,Fi,Oi,qs)||(t=[1,0,0,0,1,0,0,0,1],!Kr(t,Ni,Fi,Oi,qs))?!1:($s.crossVectors(jn,Jn),t=[$s.x,$s.y,$s.z],Kr(t,Ni,Fi,Oi,qs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new L,new L,new L,new L,new L,new L,new L,new L],pn=new L,Ys=new Fs,Ni=new L,Fi=new L,Oi=new L,jn=new L,Jn=new L,mi=new L,vs=new L,qs=new L,$s=new L,gi=new L;function Kr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gi.fromArray(n,r);const o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),h=i.dot(gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Xu=new Fs,ys=new L,Zr=new L;class bo{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Xu.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ys.subVectors(e,this.center);const t=ys.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ys,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ys.copy(e.center).add(Zr)),this.expandByPoint(ys.copy(e.center).sub(Zr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const In=new L,Qr=new L,js=new L,Kn=new L,ea=new L,Js=new L,ta=new L;class Yu{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Qr.copy(e).add(t).multiplyScalar(.5),js.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Qr);const r=e.distanceTo(t)*.5,a=-this.direction.dot(js),o=Kn.dot(this.direction),l=-Kn.dot(js),c=Kn.lengthSq(),h=Math.abs(1-a*a);let d,f,g,_;if(h>0)if(d=a*l-o,f=a*o-l,_=r*h,d>=0)if(f>=-_)if(f<=_){const y=1/h;d*=y,f*=y,g=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Qr).addScaledVector(js,f),g}intersectSphere(e,t){In.subVectors(e.center,this.origin);const i=In.dot(this.direction),s=In.dot(In)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,i,s,r){ea.subVectors(t,e),Js.subVectors(i,e),ta.crossVectors(ea,Js);let a=this.direction.dot(ta),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);const l=o*this.direction.dot(Js.crossVectors(Kn,Js));if(l<0)return null;const c=o*this.direction.dot(ea.cross(Kn));if(c<0||l+c>a)return null;const h=-o*Kn.dot(ta);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,i,s,r,a,o,l,c,h,d,f,g,_,y,m){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,f,g,_,y,m)}set(e,t,i,s,r,a,o,l,c,h,d,f,g,_,y,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=g,u[7]=_,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),a=1/ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const f=a*h,g=a*d,_=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=g+_*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=_+g*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,g=l*d,_=c*h,y=c*d;t[0]=f+y*o,t[4]=_*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=g*o-_,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,g=l*d,_=c*h,y=c*d;t[0]=f-y*o,t[4]=-a*d,t[8]=_+g*o,t[1]=g+_*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,g=a*d,_=o*h,y=o*d;t[0]=l*h,t[4]=_*c-g,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=g*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,g=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=y-f*d,t[8]=_*d+g,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*d+_,t[10]=f-y*d}else if(e.order==="XZY"){const f=a*l,g=a*c,_=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+y,t[5]=a*h,t[9]=g*d-_,t[2]=_*d-g,t[6]=o*h,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qu,e,$u)}lookAt(e,t,i){const s=this.elements;return Zt.subVectors(e,t),Zt.lengthSq()===0&&(Zt.z=1),Zt.normalize(),Zn.crossVectors(i,Zt),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Zt.x+=1e-4:Zt.z+=1e-4,Zt.normalize(),Zn.crossVectors(i,Zt)),Zn.normalize(),Ks.crossVectors(Zt,Zn),s[0]=Zn.x,s[4]=Ks.x,s[8]=Zt.x,s[1]=Zn.y,s[5]=Ks.y,s[9]=Zt.y,s[2]=Zn.z,s[6]=Ks.z,s[10]=Zt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],g=i[13],_=i[2],y=i[6],m=i[10],u=i[14],w=i[3],E=i[7],M=i[11],k=i[15],C=s[0],R=s[4],I=s[8],T=s[12],b=s[1],P=s[5],W=s[9],z=s[13],q=s[2],O=s[6],H=s[10],K=s[14],Y=s[3],oe=s[7],ge=s[11],we=s[15];return r[0]=a*C+o*b+l*q+c*Y,r[4]=a*R+o*P+l*O+c*oe,r[8]=a*I+o*W+l*H+c*ge,r[12]=a*T+o*z+l*K+c*we,r[1]=h*C+d*b+f*q+g*Y,r[5]=h*R+d*P+f*O+g*oe,r[9]=h*I+d*W+f*H+g*ge,r[13]=h*T+d*z+f*K+g*we,r[2]=_*C+y*b+m*q+u*Y,r[6]=_*R+y*P+m*O+u*oe,r[10]=_*I+y*W+m*H+u*ge,r[14]=_*T+y*z+m*K+u*we,r[3]=w*C+E*b+M*q+k*Y,r[7]=w*R+E*P+M*O+k*oe,r[11]=w*I+E*W+M*H+k*ge,r[15]=w*T+E*z+M*K+k*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],g=e[14],_=e[3],y=e[7],m=e[11],u=e[15];return _*(+r*l*d-s*c*d-r*o*f+i*c*f+s*o*g-i*l*g)+y*(+t*l*g-t*c*f+r*a*f-s*a*g+s*c*h-r*l*h)+m*(+t*c*d-t*o*g-r*a*d+i*a*g+r*o*h-i*c*h)+u*(-s*o*h-t*l*d+t*o*f+s*a*d-i*a*f+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],g=e[11],_=e[12],y=e[13],m=e[14],u=e[15],w=d*m*c-y*f*c+y*l*g-o*m*g-d*l*u+o*f*u,E=_*f*c-h*m*c-_*l*g+a*m*g+h*l*u-a*f*u,M=h*y*c-_*d*c+_*o*g-a*y*g-h*o*u+a*d*u,k=_*d*l-h*y*l-_*o*f+a*y*f+h*o*m-a*d*m,C=t*w+i*E+s*M+r*k;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return e[0]=w*R,e[1]=(y*f*r-d*m*r-y*s*g+i*m*g+d*s*u-i*f*u)*R,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*u+i*l*u)*R,e[3]=(d*l*r-o*f*r-d*s*c+i*f*c+o*s*g-i*l*g)*R,e[4]=E*R,e[5]=(h*m*r-_*f*r+_*s*g-t*m*g-h*s*u+t*f*u)*R,e[6]=(_*l*r-a*m*r-_*s*c+t*m*c+a*s*u-t*l*u)*R,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*g+t*l*g)*R,e[8]=M*R,e[9]=(_*d*r-h*y*r-_*i*g+t*y*g+h*i*u-t*d*u)*R,e[10]=(a*y*r-_*o*r+_*i*c-t*y*c-a*i*u+t*o*u)*R,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*g-t*o*g)*R,e[12]=k*R,e[13]=(h*y*s-_*d*s+_*i*f-t*y*f-h*i*m+t*d*m)*R,e[14]=(_*o*s-a*y*s-_*i*l+t*y*l+a*i*m-t*o*m)*R,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*f+t*o*f)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,g=r*h,_=r*d,y=a*h,m=a*d,u=o*d,w=l*c,E=l*h,M=l*d,k=i.x,C=i.y,R=i.z;return s[0]=(1-(y+u))*k,s[1]=(g+M)*k,s[2]=(_-E)*k,s[3]=0,s[4]=(g-M)*C,s[5]=(1-(f+u))*C,s[6]=(m+w)*C,s[7]=0,s[8]=(_+E)*R,s[9]=(m-w)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ki.set(s[0],s[1],s[2]).length();const a=ki.set(s[4],s[5],s[6]).length(),o=ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],mn.copy(this);const c=1/r,h=1/a,d=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,t.setFromRotationMatrix(mn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=kn){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let g,_;if(o===kn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Sr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=kn){const l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(a-r),f=(t+e)*c,g=(i+s)*h;let _,y;if(o===kn)_=(a+r)*d,y=-2*d;else if(o===Sr)_=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=y,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ki=new L,mn=new yt,qu=new L(0,0,0),$u=new L(1,1,1),Zn=new L,Ks=new L,Zt=new L,xl=new yt,vl=new Ns;class Rn{constructor(e=0,t=0,i=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vl.setFromEuler(this),this.setFromQuaternion(vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class zc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ju=0;const yl=new L,zi=new Ns,Dn=new yt,Zs=new L,Ms=new L,Ju=new L,Ku=new Ns,Ml=new L(1,0,0),Sl=new L(0,1,0),bl=new L(0,0,1),El={type:"added"},Zu={type:"removed"},Bi={type:"childadded",child:null},na={type:"childremoved",child:null};class Nt extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new L,t=new Rn,i=new Ns,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new Be}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(Ml,e)}rotateY(e){return this.rotateOnAxis(Sl,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ml,e)}translateY(e){return this.translateOnAxis(Sl,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zs.copy(e):Zs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Ms,Zs,this.up):Dn.lookAt(Zs,Ms,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(Dn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zu),na.child=e,this.dispatchEvent(na),na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),Bi.child=e,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),g=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Nt.DEFAULT_UP=new L(0,1,0);Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new L,Un=new L,ia=new L,Nn=new L,Hi=new L,Vi=new L,Tl=new L,sa=new L,ra=new L,aa=new L,oa=new lt,la=new lt,ca=new lt;class xn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),gn.subVectors(e,t),s.cross(gn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){gn.subVectors(s,t),Un.subVectors(i,t),ia.subVectors(e,t);const a=gn.dot(gn),o=gn.dot(Un),l=gn.dot(ia),c=Un.dot(Un),h=Un.dot(ia),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,g=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-g-_,_,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Nn)===null?!1:Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Nn.x),l.addScaledVector(a,Nn.y),l.addScaledVector(o,Nn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return oa.setScalar(0),la.setScalar(0),ca.setScalar(0),oa.fromBufferAttribute(e,t),la.fromBufferAttribute(e,i),ca.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oa,r.x),a.addScaledVector(la,r.y),a.addScaledVector(ca,r.z),a}static isFrontFacing(e,t,i,s){return gn.subVectors(i,t),Un.subVectors(e,t),gn.cross(Un).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),gn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Hi.subVectors(s,i),Vi.subVectors(r,i),sa.subVectors(e,i);const l=Hi.dot(sa),c=Vi.dot(sa);if(l<=0&&c<=0)return t.copy(i);ra.subVectors(e,s);const h=Hi.dot(ra),d=Vi.dot(ra);if(h>=0&&d<=h)return t.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Hi,a);aa.subVectors(e,r);const g=Hi.dot(aa),_=Vi.dot(aa);if(_>=0&&g<=_)return t.copy(r);const y=g*c-l*_;if(y<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Vi,o);const m=h*_-g*d;if(m<=0&&d-h>=0&&g-_>=0)return Tl.subVectors(r,s),o=(d-h)/(d-h+(g-_)),t.copy(s).addScaledVector(Tl,o);const u=1/(m+y+f);return a=y*u,o=f*u,t.copy(i).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function ha(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=Nu(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=ha(a,r,e+1/3),this.g=ha(a,r,e),this.b=ha(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Bc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return Qe.fromWorkingColorSpace(kt.copy(this),e),Math.round(zt(kt.r*255,0,255))*65536+Math.round(zt(kt.g*255,0,255))*256+Math.round(zt(kt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(kt.copy(this),t);const i=kt.r,s=kt.g,r=kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(kt.copy(this),t),e.r=kt.r,e.g=kt.g,e.b=kt.b,e}getStyle(e=jt){Qe.fromWorkingColorSpace(kt.copy(this),e);const t=kt.r,i=kt.g,s=kt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Qs);const i=qr(Qn.h,Qs.h,t),s=qr(Qn.s,Qs.s,t),r=qr(Qn.l,Qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kt=new Ye;Ye.NAMES=Bc;let Qu=0;class Os extends fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=Us(),this.name="",this.blending=Ji,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ra,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Di,this.stencilZFail=Di,this.stencilZPass=Di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==ci&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Aa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ra&&(i.blendDst=this.blendDst),this.blendEquation!==bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ll&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Di&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Di&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Di&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Bt extends Os{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const At=new L,er=new Ae;class wn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cl,this.updateRanges=[],this.gpuType=On,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)er.fromBufferAttribute(this,t),er.applyMatrix3(e),this.setXY(t,er.x,er.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),i=qt(i,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cl&&(e.usage=this.usage),e}}class Hc extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Vc extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let ed=0;const hn=new yt,ua=new Nt,Gi=new L,Qt=new Fs,Ss=new Fs,It=new L;class on extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Fc(e)?Vc:Hc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Be().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return ua.lookAt(e),ua.updateMatrix(),this.applyMatrix4(ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];Qt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(Qt.min,Ss.min),Qt.expandByPoint(It),It.addVectors(Qt.max,Ss.max),Qt.expandByPoint(It)):(Qt.expandByPoint(Ss.min),Qt.expandByPoint(Ss.max))}Qt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(Gi.fromBufferAttribute(e,c),It.add(Gi)),s=Math.max(s,i.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;const c=new L,h=new L,d=new L,f=new Ae,g=new Ae,_=new Ae,y=new L,m=new L;function u(I,T,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,T),d.fromBufferAttribute(i,b),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,T),_.fromBufferAttribute(r,b),h.sub(c),d.sub(c),g.sub(f),_.sub(f);const P=1/(g.x*_.y-_.x*g.y);isFinite(P)&&(y.copy(h).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(P),m.copy(d).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(P),o[I].add(y),o[T].add(y),o[b].add(y),l[I].add(m),l[T].add(m),l[b].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,T=w.length;I<T;++I){const b=w[I],P=b.start,W=b.count;for(let z=P,q=P+W;z<q;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const E=new L,M=new L,k=new L,C=new L;function R(I){k.fromBufferAttribute(s,I),C.copy(k);const T=o[I];E.copy(T),E.sub(k.multiplyScalar(k.dot(T))).normalize(),M.crossVectors(C,T);const P=M.dot(l[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,P)}for(let I=0,T=w.length;I<T;++I){const b=w[I],P=b.start,W=b.count;for(let z=P,q=P+W;z<q;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let f=0,g=e.count;f<g;f+=3){const _=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let g=0,_=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let u=0;u<h;u++)f[_++]=c[g++]}return new wn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const g=c[d];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new yt,_i=new Yu,tr=new bo,Al=new L,nr=new L,ir=new L,sr=new L,da=new L,rr=new L,Rl=new L,ar=new L;class Ne extends Nt{constructor(e=new on,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(da.fromBufferAttribute(d,e),a?rr.addScaledVector(da,h):rr.addScaledVector(da.sub(t),h))}t.add(rr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tr.copy(i.boundingSphere),tr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(tr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(tr,Al)===null||_i.origin.distanceToSquared(Al)>(e.far-e.near)**2))&&(wl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(wl),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const m=f[_],u=a[m.materialIndex],w=Math.max(m.start,g.start),E=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let M=w,k=E;M<k;M+=3){const C=o.getX(M),R=o.getX(M+1),I=o.getX(M+2);s=or(this,u,e,i,c,h,d,C,R,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let m=_,u=y;m<u;m+=3){const w=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=or(this,a,e,i,c,h,d,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,y=f.length;_<y;_++){const m=f[_],u=a[m.materialIndex],w=Math.max(m.start,g.start),E=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let M=w,k=E;M<k;M+=3){const C=M,R=M+1,I=M+2;s=or(this,u,e,i,c,h,d,C,R,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const _=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let m=_,u=y;m<u;m+=3){const w=m,E=m+1,M=m+2;s=or(this,a,e,i,c,h,d,w,E,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function td(n,e,t,i,s,r,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;ar.copy(o),ar.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ar);return c<t.near||c>t.far?null:{distance:c,point:ar.clone(),object:n}}function or(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,nr),n.getVertexPosition(l,ir),n.getVertexPosition(c,sr);const h=td(n,e,t,i,nr,ir,sr,Rl);if(h){const d=new L;xn.getBarycoord(Rl,nr,ir,sr,d),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,d,new Ae)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,d,new Ae)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};xn.getNormal(nr,ir,sr,f.normal),h.face=f,h.barycoord=d}return h}class ps extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,g=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(d,2));function _(y,m,u,w,E,M,k,C,R,I,T){const b=M/R,P=k/I,W=M/2,z=k/2,q=C/2,O=R+1,H=I+1;let K=0,Y=0;const oe=new L;for(let ge=0;ge<H;ge++){const we=ge*P-z;for(let We=0;We<O;We++){const ct=We*b-W;oe[y]=ct*w,oe[m]=we*E,oe[u]=q,c.push(oe.x,oe.y,oe.z),oe[y]=0,oe[m]=0,oe[u]=C>0?1:-1,h.push(oe.x,oe.y,oe.z),d.push(We/R),d.push(1-ge/I),K+=1}}for(let ge=0;ge<I;ge++)for(let we=0;we<R;we++){const We=f+we+O*ge,ct=f+we+O*(ge+1),J=f+(we+1)+O*(ge+1),ae=f+(we+1)+O*ge;l.push(We,ct,ae),l.push(ct,J,ae),Y+=6}o.addGroup(g,Y,T),g+=Y,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Vt(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const s in i)e[s]=i[s]}return e}function nd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const id={clone:os,merge:Vt};var sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Os{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sd,this.fragmentShader=rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=nd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Wc extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new L,Cl=new Ae,Pl=new Ae;class tn extends Wc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uo*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,Cl,Pl),t.subVectors(Pl,Cl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Xi=1;class ad extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new tn(Wi,Xi,e,t);s.layers=this.layers,this.add(s);const r=new tn(Wi,Xi,e,t);r.layers=this.layers,this.add(r);const a=new tn(Wi,Xi,e,t);a.layers=this.layers,this.add(a);const o=new tn(Wi,Xi,e,t);o.layers=this.layers,this.add(o);const l=new tn(Wi,Xi,e,t);l.layers=this.layers,this.add(l);const c=new tn(Wi,Xi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===kn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,f,g),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Xc extends Wt{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class od extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Xc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ps(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:ai});r.uniforms.tEquirect.value=t;const a=new Ne(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=En),new ad(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const fa=new L,ld=new L,cd=new Be;class Mi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=fa.subVectors(i,t).cross(ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(fa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cd.getNormalMatrix(e),s=this.coplanarPoint(fa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xi=new bo,lr=new L;class Eo{constructor(e=new Mi,t=new Mi,i=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=kn){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],g=s[8],_=s[9],y=s[10],m=s[11],u=s[12],w=s[13],E=s[14],M=s[15];if(i[0].setComponents(l-r,f-c,m-g,M-u).normalize(),i[1].setComponents(l+r,f+c,m+g,M+u).normalize(),i[2].setComponents(l+a,f+h,m+_,M+w).normalize(),i[3].setComponents(l-a,f-h,m-_,M-w).normalize(),i[4].setComponents(l-o,f-d,m-y,M-E).normalize(),t===kn)i[5].setComponents(l+o,f+d,m+y,M+E).normalize();else if(t===Sr)i[5].setComponents(o,d,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){return xi.center.set(0,0,0),xi.radius=.7071067811865476,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(lr.x=s.normal.x>0?e.max.x:e.min.x,lr.y=s.normal.y>0?e.max.y:e.min.y,lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Yc(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function hd(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,h);else{d.sort((g,_)=>g.start-_.start);let f=0;for(let g=1;g<d.length;g++){const _=d[f],y=d[g];y.start<=_.start+_.count+1?_.count=Math.max(_.count,y.start+y.count-_.start):(++f,d[f]=y)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){const y=d[g];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Ct extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,g=[],_=[],y=[],m=[];for(let u=0;u<h;u++){const w=u*f-a;for(let E=0;E<c;E++){const M=E*d-r;_.push(M,-w,0),y.push(0,0,1),m.push(E/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<o;w++){const E=w+c*u,M=w+c*(u+1),k=w+1+c*(u+1),C=w+1+c*u;g.push(E,M,C),g.push(M,k,C)}this.setIndex(g),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.widthSegments,e.heightSegments)}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_d=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Td=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ud=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Fd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,uf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,df=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,tp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ap=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,xp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,yp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ep=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Tp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Pp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ip=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Up=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Op=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ve={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:_d,aomap_pars_fragment:xd,batching_pars_vertex:vd,batching_vertex:yd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Pd,color_pars_fragment:Ld,color_pars_vertex:Id,color_vertex:Dd,common:Ud,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Od,displacementmap_vertex:kd,emissivemap_fragment:zd,emissivemap_pars_fragment:Bd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Gd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:Yd,envmap_physical_pars_fragment:sf,envmap_vertex:qd,fog_vertex:$d,fog_pars_vertex:jd,fog_fragment:Jd,fog_pars_fragment:Kd,gradientmap_pars_fragment:Zd,lightmap_pars_fragment:Qd,lights_lambert_fragment:ef,lights_lambert_pars_fragment:tf,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:of,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:_f,map_fragment:xf,map_pars_fragment:vf,map_particle_fragment:yf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:Ef,morphcolor_vertex:Tf,morphnormal_vertex:wf,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:Pf,normal_pars_fragment:Lf,normal_pars_vertex:If,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:Of,iridescence_pars_fragment:kf,opaque_fragment:zf,packing:Bf,premultiplied_alpha_fragment:Hf,project_vertex:Vf,dithering_fragment:Gf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:Yf,shadowmap_pars_fragment:qf,shadowmap_pars_vertex:$f,shadowmap_vertex:jf,shadowmask_pars_fragment:Jf,skinbase_vertex:Kf,skinning_pars_vertex:Zf,skinning_vertex:Qf,skinnormal_vertex:ep,specularmap_fragment:tp,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:op,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:_p,depth_frag:xp,distanceRGBA_vert:vp,distanceRGBA_frag:yp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Pp,meshnormal_vert:Lp,meshnormal_frag:Ip,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:kp,points_vert:zp,points_frag:Bp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Gp,sprite_frag:Wp},le={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},bn={basic:{uniforms:Vt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Vt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Vt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Vt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Vt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Vt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Vt([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Vt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Vt([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Vt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Vt([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Vt([le.common,le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Vt([le.lights,le.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};bn.physical={uniforms:Vt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};const cr={r:0,b:0,g:0},vi=new Rn,Xp=new yt;function Yp(n,e,t,i,s,r,a){const o=new Ye(0);let l=r===!0?0:1,c,h,d=null,f=0,g=null;function _(w){let E=w.isScene===!0?w.background:null;return E&&E.isTexture&&(E=(w.backgroundBlurriness>0?t:e).get(E)),E}function y(w){let E=!1;const M=_(w);M===null?u(o,l):M&&M.isColor&&(u(M,1),E=!0);const k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,a):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(w,E){const M=_(E);M&&(M.isCubeTexture||M.mapping===Ir)?(h===void 0&&(h=new Ne(new ps(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:os(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),vi.copy(E.backgroundRotation),vi.x*=-1,vi.y*=-1,vi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(vi)),h.material.toneMapped=Qe.getTransfer(M.colorSpace)!==ot,(d!==M||f!==M.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,g=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ne(new Ct(2,2),new hi({name:"BackgroundMaterial",uniforms:os(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(M.colorSpace)!==ot,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,g=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function u(w,E){w.getRGB(cr,Gc(n)),i.buffers.color.setClear(cr.r,cr.g,cr.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),l=E,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(o,l)},render:y,addToRenderList:m}}function qp(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(b,P,W,z,q){let O=!1;const H=d(z,W,P);r!==H&&(r=H,c(r.object)),O=g(b,z,W,q),O&&_(b,z,W,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(b,P,W,z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function d(b,P,W){const z=W.wireframe===!0;let q=i[b.id];q===void 0&&(q={},i[b.id]=q);let O=q[P.id];O===void 0&&(O={},q[P.id]=O);let H=O[z];return H===void 0&&(H=f(l()),O[z]=H),H}function f(b){const P=[],W=[],z=[];for(let q=0;q<t;q++)P[q]=0,W[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:W,attributeDivisors:z,object:b,attributes:{},index:null}}function g(b,P,W,z){const q=r.attributes,O=P.attributes;let H=0;const K=W.getAttributes();for(const Y in K)if(K[Y].location>=0){const ge=q[Y];let we=O[Y];if(we===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(we=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(we=b.instanceColor)),ge===void 0||ge.attribute!==we||we&&ge.data!==we.data)return!0;H++}return r.attributesNum!==H||r.index!==z}function _(b,P,W,z){const q={},O=P.attributes;let H=0;const K=W.getAttributes();for(const Y in K)if(K[Y].location>=0){let ge=O[Y];ge===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(ge=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(ge=b.instanceColor));const we={};we.attribute=ge,ge&&ge.data&&(we.data=ge.data),q[Y]=we,H++}r.attributes=q,r.attributesNum=H,r.index=z}function y(){const b=r.newAttributes;for(let P=0,W=b.length;P<W;P++)b[P]=0}function m(b){u(b,0)}function u(b,P){const W=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;W[b]=1,z[b]===0&&(n.enableVertexAttribArray(b),z[b]=1),q[b]!==P&&(n.vertexAttribDivisor(b,P),q[b]=P)}function w(){const b=r.newAttributes,P=r.enabledAttributes;for(let W=0,z=P.length;W<z;W++)P[W]!==b[W]&&(n.disableVertexAttribArray(W),P[W]=0)}function E(b,P,W,z,q,O,H){H===!0?n.vertexAttribIPointer(b,P,W,q,O):n.vertexAttribPointer(b,P,W,z,q,O)}function M(b,P,W,z){y();const q=z.attributes,O=W.getAttributes(),H=P.defaultAttributeValues;for(const K in O){const Y=O[K];if(Y.location>=0){let oe=q[K];if(oe===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),oe!==void 0){const ge=oe.normalized,we=oe.itemSize,We=e.get(oe);if(We===void 0)continue;const ct=We.buffer,J=We.type,ae=We.bytesPerElement,be=J===n.INT||J===n.UNSIGNED_INT||oe.gpuType===_o;if(oe.isInterleavedBufferAttribute){const ue=oe.data,Le=ue.stride,Fe=oe.offset;if(ue.isInstancedInterleavedBuffer){for(let Xe=0;Xe<Y.locationSize;Xe++)u(Y.location+Xe,ue.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Xe=0;Xe<Y.locationSize;Xe++)m(Y.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let Xe=0;Xe<Y.locationSize;Xe++)E(Y.location+Xe,we/Y.locationSize,J,ge,Le*ae,(Fe+we/Y.locationSize*Xe)*ae,be)}else{if(oe.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)u(Y.location+ue,oe.meshPerAttribute);b.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ue=0;ue<Y.locationSize;ue++)m(Y.location+ue);n.bindBuffer(n.ARRAY_BUFFER,ct);for(let ue=0;ue<Y.locationSize;ue++)E(Y.location+ue,we/Y.locationSize,J,ge,we*ae,we/Y.locationSize*ue*ae,be)}}else if(H!==void 0){const ge=H[K];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(Y.location,ge);break;case 3:n.vertexAttrib3fv(Y.location,ge);break;case 4:n.vertexAttrib4fv(Y.location,ge);break;default:n.vertexAttrib1fv(Y.location,ge)}}}}w()}function k(){I();for(const b in i){const P=i[b];for(const W in P){const z=P[W];for(const q in z)h(z[q].object),delete z[q];delete P[W]}delete i[b]}}function C(b){if(i[b.id]===void 0)return;const P=i[b.id];for(const W in P){const z=P[W];for(const q in z)h(z[q].object),delete z[q];delete P[W]}delete i[b.id]}function R(b){for(const P in i){const W=i[P];if(W[b.id]===void 0)continue;const z=W[b.id];for(const q in z)h(z[q].object),delete z[q];delete W[b.id]}}function I(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:k,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function $p(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,d){d!==0&&(n.drawArraysInstanced(i,c,h,d),t.update(h,i,d))}function o(c,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_];t.update(g,i,1)}function l(c,h,d,f){if(d===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let _=0;for(let y=0;y<d;y++)_+=h[y]*f[y];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function jp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==vn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const I=R===Ds&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Hn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==On&&!I)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),k=_>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:_,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:k,maxSamples:C}}function Jp(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Mi,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const g=d.length!==0||f||i!==0||s;return s=f,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,g){const _=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,u=n.get(d);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{const w=r?0:i,E=w*4;let M=u.clippingState||null;l.value=M,M=h(_,f,E,g);for(let k=0;k!==E;++k)M[k]=t[k];u.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,g,_){const y=d!==null?d.length:0;let m=null;if(y!==0){if(m=l.value,_!==!0||m===null){const u=g+y*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<u)&&(m=new Float32Array(u));for(let E=0,M=g;E!==y;++E,M+=4)a.copy(d[E]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Kp(n){let e=new WeakMap;function t(a,o){return o===Fa?a.mapping=is:o===Oa&&(a.mapping=ss),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Fa||o===Oa)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new od(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class qc extends Wc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qi=4,Ll=[.125,.215,.35,.446,.526,.582],Ei=20,pa=new qc,Il=new Ye;let ma=null,ga=0,_a=0,xa=!1;const Si=(1+Math.sqrt(5))/2,Yi=1/Si,Dl=[new L(-Si,Yi,0),new L(Si,Yi,0),new L(-Yi,0,Si),new L(Yi,0,Si),new L(0,Si,-Yi),new L(0,Si,Yi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Ul{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ma,ga,_a),this._renderer.xr.enabled=xa,e.scissorTest=!1,hr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ds,format:vn,colorSpace:ds,depthBuffer:!1},s=Nl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zp(r)),this._blurMaterial=Qp(r,e,t)}return s}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,pa)}_sceneToCubeUV(e,t,i,s){const o=new tn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Il),h.toneMapping=oi,h.autoClear=!1;const g=new Bt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),_=new Ne(new ps,g);let y=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,y=!0):(g.color.copy(Il),y=!0);for(let u=0;u<6;u++){const w=u%3;w===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):w===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const E=this._cubeSize;hr(s,w*E,u>2?E:0,E,E),h.setRenderTarget(s),y&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;hr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,pa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dl[(s-r-1)%Dl.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ne(this._lodPlanes[s],c),f=c.uniforms,g=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*g):2*Math.PI/(2*Ei-1),y=r/_,m=isFinite(r)?1+Math.floor(h*y):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const u=[];let w=0;for(let R=0;R<Ei;++R){const I=R/y,T=Math.exp(-I*I/2);u.push(T),R===0?w+=T:R<m&&(w+=2*T)}for(let R=0;R<u.length;R++)u[R]=u[R]/w;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-i;const M=this._sizeLods[s],k=3*M*(s>E-qi?s-E+qi:0),C=4*(this._cubeSize-M);hr(t,k,C,3*M,2*M),l.setRenderTarget(t),l.render(d,pa)}}function Zp(n){const e=[],t=[],i=[];let s=n;const r=n-qi+1+Ll.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-qi?l=Ll[a-n+qi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],g=6,_=6,y=3,m=2,u=1,w=new Float32Array(y*_*g),E=new Float32Array(m*_*g),M=new Float32Array(u*_*g);for(let C=0;C<g;C++){const R=C%3*2/3-1,I=C>2?0:-1,T=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(T,y*_*C),E.set(f,m*_*C);const b=[C,C,C,C,C,C];M.set(b,u*_*C)}const k=new on;k.setAttribute("position",new wn(w,y)),k.setAttribute("uv",new wn(E,m)),k.setAttribute("faceIndex",new wn(M,u)),e.push(k),s>qi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Nl(n,e,t){const i=new Ci(n,e,t);return i.texture.mapping=Ir,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function hr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Qp(n,e,t){const i=new Float32Array(Ei),s=new L(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Fl(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Ol(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:To(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function To(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function em(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Fa||l===Oa,h=l===is||l===ss;if(c||h){let d=e.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ul(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const g=o.image;return c&&g&&g.height>0||h&&g&&s(g)?(t===null&&(t=new Ul(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function tm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Es("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function nm(n,e,t,i){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);for(const _ in f.morphAttributes){const y=f.morphAttributes[_];for(let m=0,u=y.length;m<u;m++)e.remove(y[m])}f.removeEventListener("dispose",a),delete s[f.id];const g=r.get(f);g&&(e.remove(g),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const _ in f)e.update(f[_],n.ARRAY_BUFFER);const g=d.morphAttributes;for(const _ in g){const y=g[_];for(let m=0,u=y.length;m<u;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(d){const f=[],g=d.index,_=d.attributes.position;let y=0;if(g!==null){const w=g.array;y=g.version;for(let E=0,M=w.length;E<M;E+=3){const k=w[E+0],C=w[E+1],R=w[E+2];f.push(k,C,C,R,R,k)}}else if(_!==void 0){const w=_.array;y=_.version;for(let E=0,M=w.length/3-1;E<M;E+=3){const k=E+0,C=E+1,R=E+2;f.push(k,C,C,R,R,k)}}else return;const m=new(Fc(f)?Vc:Hc)(f,1);m.version=y;const u=r.get(d);u&&e.remove(u),r.set(d,m)}function h(d){const f=r.get(d);if(f){const g=d.index;g!==null&&f.version<g.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function im(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,g){n.drawElements(i,g,r,f*a),t.update(g,i,1)}function c(f,g,_){_!==0&&(n.drawElementsInstanced(i,g,r,f*a,_),t.update(g,i,_))}function h(f,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,r,f,0,_);let m=0;for(let u=0;u<_;u++)m+=g[u];t.update(m,i,1)}function d(f,g,_,y){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,g[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,r,f,0,y,0,_);let u=0;for(let w=0;w<_;w++)u+=g[w]*y[w];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function rm(n,e,t){const i=new WeakMap,s=new lt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let b=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var g=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],E=o.morphAttributes.color||[];let M=0;_===!0&&(M=1),y===!0&&(M=2),m===!0&&(M=3);let k=o.attributes.position.count*M,C=1;k>e.maxTextureSize&&(C=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const R=new Float32Array(k*C*4*d),I=new kc(R,k,C,d);I.type=On,I.needsUpdate=!0;const T=M*4;for(let P=0;P<d;P++){const W=u[P],z=w[P],q=E[P],O=k*C*4*P;for(let H=0;H<W.count;H++){const K=H*T;_===!0&&(s.fromBufferAttribute(W,H),R[O+K+0]=s.x,R[O+K+1]=s.y,R[O+K+2]=s.z,R[O+K+3]=0),y===!0&&(s.fromBufferAttribute(z,H),R[O+K+4]=s.x,R[O+K+5]=s.y,R[O+K+6]=s.z,R[O+K+7]=0),m===!0&&(s.fromBufferAttribute(q,H),R[O+K+8]=s.x,R[O+K+9]=s.y,R[O+K+10]=s.z,R[O+K+11]=q.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new Ae(k,C)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const y=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function am(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class $c extends Wt{constructor(e,t,i,s,r,a,o,l,c,h=Ki){if(h!==Ki&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ki&&(i=Ri),i===void 0&&h===as&&(i=rs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const jc=new Wt,kl=new $c(1,1),Jc=new kc,Kc=new Wu,Zc=new Xc,zl=[],Bl=[],Hl=new Float32Array(16),Vl=new Float32Array(9),Gl=new Float32Array(4);function ms(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=zl[s];if(r===void 0&&(r=new Float32Array(s),zl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ur(n,e){let t=Bl[e];t===void 0&&(t=new Int32Array(e),Bl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function om(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function um(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Gl.set(i),n.uniformMatrix2fv(this.addr,!1,Gl),Lt(t,i)}}function dm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Vl.set(i),n.uniformMatrix3fv(this.addr,!1,Vl),Lt(t,i)}}function fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;Hl.set(i),n.uniformMatrix4fv(this.addr,!1,Hl),Lt(t,i)}}function pm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function xm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function Sm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(kl.compareFunction=Nc,r=kl):r=jc,t.setTexture2D(e||r,s)}function bm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Kc,s)}function Em(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Zc,s)}function Tm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jc,s)}function wm(n){switch(n){case 5126:return om;case 35664:return lm;case 35665:return cm;case 35666:return hm;case 35674:return um;case 35675:return dm;case 35676:return fm;case 5124:case 35670:return pm;case 35667:case 35671:return mm;case 35668:case 35672:return gm;case 35669:case 35673:return _m;case 5125:return xm;case 36294:return vm;case 36295:return ym;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return bm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Am(n,e){n.uniform1fv(this.addr,e)}function Rm(n,e){const t=ms(e,this.size,2);n.uniform2fv(this.addr,t)}function Cm(n,e){const t=ms(e,this.size,3);n.uniform3fv(this.addr,t)}function Pm(n,e){const t=ms(e,this.size,4);n.uniform4fv(this.addr,t)}function Lm(n,e){const t=ms(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Im(n,e){const t=ms(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dm(n,e){const t=ms(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Um(n,e){n.uniform1iv(this.addr,e)}function Nm(n,e){n.uniform2iv(this.addr,e)}function Fm(n,e){n.uniform3iv(this.addr,e)}function Om(n,e){n.uniform4iv(this.addr,e)}function km(n,e){n.uniform1uiv(this.addr,e)}function zm(n,e){n.uniform2uiv(this.addr,e)}function Bm(n,e){n.uniform3uiv(this.addr,e)}function Hm(n,e){n.uniform4uiv(this.addr,e)}function Vm(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||jc,r[a])}function Gm(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kc,r[a])}function Wm(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Zc,r[a])}function Xm(n,e,t){const i=this.cache,s=e.length,r=Ur(t,s);Pt(i,r)||(n.uniform1iv(this.addr,r),Lt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jc,r[a])}function Ym(n){switch(n){case 5126:return Am;case 35664:return Rm;case 35665:return Cm;case 35666:return Pm;case 35674:return Lm;case 35675:return Im;case 35676:return Dm;case 5124:case 35670:return Um;case 35667:case 35671:return Nm;case 35668:case 35672:return Fm;case 35669:case 35673:return Om;case 5125:return km;case 36294:return zm;case 36295:return Bm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Gm;case 35680:case 36300:case 36308:case 36293:return Wm;case 36289:case 36303:case 36311:case 36292:return Xm}}class qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wm(t.type)}}class $m{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ym(t.type)}}class jm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const va=/(\w+)(\])?(\[|\.)?/g;function Wl(n,e){n.seq.push(e),n.map[e.id]=e}function Jm(n,e,t){const i=n.name,s=i.length;for(va.lastIndex=0;;){const r=va.exec(i),a=va.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wl(t,c===void 0?new qm(o,n,e):new $m(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new jm(o),Wl(t,d)),t=d}}}class yr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Jm(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Xl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Km=37297;let Zm=0;function Qm(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Yl=new Be;function e0(n){Qe._getMatrix(Yl,Qe.workingColorSpace,n);const e=`mat3( ${Yl.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case Dr:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ql(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Qm(n.getShaderSource(e),a)}else return s}function t0(n,e){const t=e0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n0(n,e){let t;switch(e){case _u:t="Linear";break;case xu:t="Reinhard";break;case vu:t="Cineon";break;case yu:t="ACESFilmic";break;case Su:t="AgX";break;case bu:t="Neutral";break;case Mu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ur=new L;function i0(){Qe.getLuminanceCoefficients(ur);const n=ur.x.toFixed(4),e=ur.y.toFixed(4),t=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ts).join(`
`)}function r0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function a0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ts(n){return n!==""}function $l(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function fo(n){return n.replace(o0,c0)}const l0=new Map;function c0(n,e){let t=Ve[e];if(t===void 0){const i=l0.get(e);if(i!==void 0)t=Ve[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fo(t)}const h0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(n){return n.replace(h0,u0)}function u0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kl(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function d0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function f0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case Ir:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function m0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case mu:e="ENVMAP_BLENDING_MIX";break;case gu:e="ENVMAP_BLENDING_ADD";break}return e}function g0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=d0(t),c=f0(t),h=p0(t),d=m0(t),f=g0(t),g=s0(t),_=r0(r),y=s.createProgram();let m,u,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ts).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ts).join(`
`),u.length>0&&(u+=`
`)):(m=[Kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ts).join(`
`),u=[Kl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?Ve.tonemapping_pars_fragment:"",t.toneMapping!==oi?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,t0("linearToOutputTexel",t.outputColorSpace),i0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ts).join(`
`)),a=fo(a),a=$l(a,t),a=jl(a,t),o=fo(o),o=$l(o,t),o=jl(o,t),a=Jl(a),o=Jl(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=w+m+a,M=w+u+o,k=Xl(s,s.VERTEX_SHADER,E),C=Xl(s,s.FRAGMENT_SHADER,M);s.attachShader(y,k),s.attachShader(y,C),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(P){if(n.debug.checkShaderErrors){const W=s.getProgramInfoLog(y).trim(),z=s.getShaderInfoLog(k).trim(),q=s.getShaderInfoLog(C).trim();let O=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,k,C);else{const K=ql(s,k,"vertex"),Y=ql(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+K+`
`+Y)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||q==="")&&(H=!1);H&&(P.diagnostics={runnable:O,programLog:W,vertexShader:{log:z,prefix:m},fragmentShader:{log:q,prefix:u}})}s.deleteShader(k),s.deleteShader(C),I=new yr(s,y),T=a0(s,y)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let T;this.getAttributes=function(){return T===void 0&&R(this),T};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,Km)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zm++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=k,this.fragmentShader=C,this}let x0=0;class v0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new y0(e),t.set(e,i)),i}}class y0{constructor(e){this.id=x0++,this.code=e,this.usedTimes=0}}function M0(n,e,t,i,s,r,a){const o=new zc,l=new v0,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,b,P,W,z){const q=W.fog,O=z.geometry,H=T.isMeshStandardMaterial?W.environment:null,K=(T.isMeshStandardMaterial?t:e).get(T.envMap||H),Y=K&&K.mapping===Ir?K.image.height:null,oe=_[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const ge=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,we=ge!==void 0?ge.length:0;let We=0;O.morphAttributes.position!==void 0&&(We=1),O.morphAttributes.normal!==void 0&&(We=2),O.morphAttributes.color!==void 0&&(We=3);let ct,J,ae,be;if(oe){const rt=bn[oe];ct=rt.vertexShader,J=rt.fragmentShader}else ct=T.vertexShader,J=T.fragmentShader,l.update(T),ae=l.getVertexShaderID(T),be=l.getFragmentShaderID(T);const ue=n.getRenderTarget(),Le=n.state.buffers.depth.getReversed(),Fe=z.isInstancedMesh===!0,Xe=z.isBatchedMesh===!0,Mt=!!T.map,Ke=!!T.matcap,Tt=!!K,F=!!T.aoMap,ln=!!T.lightMap,$e=!!T.bumpMap,je=!!T.normalMap,Ce=!!T.displacementMap,gt=!!T.emissiveMap,Re=!!T.metalnessMap,A=!!T.roughnessMap,x=T.anisotropy>0,B=T.clearcoat>0,Q=T.dispersion>0,te=T.iridescence>0,j=T.sheen>0,Ee=T.transmission>0,de=x&&!!T.anisotropyMap,_e=B&&!!T.clearcoatMap,Ze=B&&!!T.clearcoatNormalMap,se=B&&!!T.clearcoatRoughnessMap,xe=te&&!!T.iridescenceMap,Pe=te&&!!T.iridescenceThicknessMap,Ie=j&&!!T.sheenColorMap,ve=j&&!!T.sheenRoughnessMap,Je=!!T.specularMap,He=!!T.specularColorMap,ut=!!T.specularIntensityMap,D=Ee&&!!T.transmissionMap,he=Ee&&!!T.thicknessMap,$=!!T.gradientMap,ee=!!T.alphaMap,me=T.alphaTest>0,fe=!!T.alphaHash,ke=!!T.extensions;let bt=oi;T.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(bt=n.toneMapping);const Ft={shaderID:oe,shaderType:T.type,shaderName:T.name,vertexShader:ct,fragmentShader:J,defines:T.defines,customVertexShaderID:ae,customFragmentShaderID:be,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Xe,batchingColor:Xe&&z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&z.instanceColor!==null,instancingMorph:Fe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:ds,alphaToCoverage:!!T.alphaToCoverage,map:Mt,matcap:Ke,envMap:Tt,envMapMode:Tt&&K.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:ln,bumpMap:$e,normalMap:je,displacementMap:f&&Ce,emissiveMap:gt,normalMapObjectSpace:je&&T.normalMapType===Au,normalMapTangentSpace:je&&T.normalMapType===Uc,metalnessMap:Re,roughnessMap:A,anisotropy:x,anisotropyMap:de,clearcoat:B,clearcoatMap:_e,clearcoatNormalMap:Ze,clearcoatRoughnessMap:se,dispersion:Q,iridescence:te,iridescenceMap:xe,iridescenceThicknessMap:Pe,sheen:j,sheenColorMap:Ie,sheenRoughnessMap:ve,specularMap:Je,specularColorMap:He,specularIntensityMap:ut,transmission:Ee,transmissionMap:D,thicknessMap:he,gradientMap:$,opaque:T.transparent===!1&&T.blending===Ji&&T.alphaToCoverage===!1,alphaMap:ee,alphaTest:me,alphaHash:fe,combine:T.combine,mapUv:Mt&&y(T.map.channel),aoMapUv:F&&y(T.aoMap.channel),lightMapUv:ln&&y(T.lightMap.channel),bumpMapUv:$e&&y(T.bumpMap.channel),normalMapUv:je&&y(T.normalMap.channel),displacementMapUv:Ce&&y(T.displacementMap.channel),emissiveMapUv:gt&&y(T.emissiveMap.channel),metalnessMapUv:Re&&y(T.metalnessMap.channel),roughnessMapUv:A&&y(T.roughnessMap.channel),anisotropyMapUv:de&&y(T.anisotropyMap.channel),clearcoatMapUv:_e&&y(T.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&y(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&y(T.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&y(T.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&y(T.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&y(T.sheenColorMap.channel),sheenRoughnessMapUv:ve&&y(T.sheenRoughnessMap.channel),specularMapUv:Je&&y(T.specularMap.channel),specularColorMapUv:He&&y(T.specularColorMap.channel),specularIntensityMapUv:ut&&y(T.specularIntensityMap.channel),transmissionMapUv:D&&y(T.transmissionMap.channel),thicknessMapUv:he&&y(T.thicknessMap.channel),alphaMapUv:ee&&y(T.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(je||x),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Mt||ee),fog:!!q,useFog:T.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Le,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:We,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:Mt&&T.map.isVideoTexture===!0&&Qe.getTransfer(T.map.colorSpace)===ot,decodeVideoTextureEmissive:gt&&T.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(T.emissiveMap.colorSpace)===ot,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===nn,flipSided:T.side===Jt,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ke&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&T.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function u(T){const b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(const P in T.defines)b.push(P),b.push(T.defines[P]);return T.isRawShaderMaterial===!1&&(w(b,T),E(b,T),b.push(n.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function w(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapCubeUVHeight),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.morphAttributeCount),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function E(T,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),T.push(o.mask)}function M(T){const b=_[T.type];let P;if(b){const W=bn[b];P=id.clone(W.uniforms)}else P=T.uniforms;return P}function k(T,b){let P;for(let W=0,z=h.length;W<z;W++){const q=h[W];if(q.cacheKey===b){P=q,++P.usedTimes;break}}return P===void 0&&(P=new _0(n,b,T,r),h.push(P)),P}function C(T){if(--T.usedTimes===0){const b=h.indexOf(T);h[b]=h[h.length-1],h.pop(),T.destroy()}}function R(T){l.remove(T)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:k,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:I}}function S0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function b0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Zl(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ql(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,g,_,y,m){let u=n[e];return u===void 0?(u={id:d.id,object:d,geometry:f,material:g,groupOrder:_,renderOrder:d.renderOrder,z:y,group:m},n[e]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=g,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=y,u.group=m),e++,u}function o(d,f,g,_,y,m){const u=a(d,f,g,_,y,m);g.transmission>0?i.push(u):g.transparent===!0?s.push(u):t.push(u)}function l(d,f,g,_,y,m){const u=a(d,f,g,_,y,m);g.transmission>0?i.unshift(u):g.transparent===!0?s.unshift(u):t.unshift(u)}function c(d,f){t.length>1&&t.sort(d||b0),i.length>1&&i.sort(f||Zl),s.length>1&&s.sort(f||Zl)}function h(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function E0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ql,n.set(i,[a])):s>=r.length?(a=new Ql,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function T0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function w0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let A0=0;function R0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function C0(n){const e=new T0,t=w0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new yt,a=new yt;function o(c){let h=0,d=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let g=0,_=0,y=0,m=0,u=0,w=0,E=0,M=0,k=0,C=0,R=0;c.sort(R0);for(let T=0,b=c.length;T<b;T++){const P=c[T],W=P.color,z=P.intensity,q=P.distance,O=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=W.r*z,d+=W.g*z,f+=W.b*z;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],z);R++}else if(P.isDirectionalLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,Y=t.get(P);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=O,i.directionalShadowMatrix[g]=P.shadow.matrix,w++}i.directional[g]=H,g++}else if(P.isSpotLight){const H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(W).multiplyScalar(z),H.distance=q,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[y]=H;const K=P.shadow;if(P.map&&(i.spotLightMap[k]=P.map,k++,K.updateMatrices(P),P.castShadow&&C++),i.spotLightMatrix[y]=K.matrix,P.castShadow){const Y=t.get(P);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,i.spotShadow[y]=Y,i.spotShadowMap[y]=O,M++}y++}else if(P.isRectAreaLight){const H=e.get(P);H.color.copy(W).multiplyScalar(z),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){const H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const K=P.shadow,Y=t.get(P);Y.shadowIntensity=K.intensity,Y.shadowBias=K.bias,Y.shadowNormalBias=K.normalBias,Y.shadowRadius=K.radius,Y.shadowMapSize=K.mapSize,Y.shadowCameraNear=K.camera.near,Y.shadowCameraFar=K.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=P.shadow.matrix,E++}i.point[_]=H,_++}else if(P.isHemisphereLight){const H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(z),H.groundColor.copy(P.groundColor).multiplyScalar(z),i.hemi[u]=H,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=le.LTC_FLOAT_1,i.rectAreaLTC2=le.LTC_FLOAT_2):(i.rectAreaLTC1=le.LTC_HALF_1,i.rectAreaLTC2=le.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;const I=i.hash;(I.directionalLength!==g||I.pointLength!==_||I.spotLength!==y||I.rectAreaLength!==m||I.hemiLength!==u||I.numDirectionalShadows!==w||I.numPointShadows!==E||I.numSpotShadows!==M||I.numSpotMaps!==k||I.numLightProbes!==R)&&(i.directional.length=g,i.spot.length=y,i.rectArea.length=m,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+k-C,i.spotLightMap.length=k,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,I.directionalLength=g,I.pointLength=_,I.spotLength=y,I.rectAreaLength=m,I.hemiLength=u,I.numDirectionalShadows=w,I.numPointShadows=E,I.numSpotShadows=M,I.numSpotMaps=k,I.numLightProbes=R,i.version=A0++)}function l(c,h){let d=0,f=0,g=0,_=0,y=0;const m=h.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const E=c[u];if(E.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),g++}else if(E.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),f++}else if(E.isHemisphereLight){const M=i.hemi[y];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function ec(n){const e=new C0(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function P0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ec(n),e.set(s,[o])):r>=a.length?(o=new ec(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class L0 extends Os{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class I0 extends Os{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const D0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function N0(n,e,t){let i=new Eo;const s=new Ae,r=new Ae,a=new lt,o=new L0({depthPacking:wu}),l=new I0,c={},h=t.maxTextureSize,d={[ci]:Jt,[Jt]:ci,[nn]:nn},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:D0,fragmentShader:U0}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const _=new on;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ne(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let u=this.type;this.render=function(C,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const T=n.getRenderTarget(),b=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ai),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const z=u!==Fn&&this.type===Fn,q=u===Fn&&this.type!==Fn;for(let O=0,H=C.length;O<H;O++){const K=C[O],Y=K.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const oe=Y.getFrameExtents();if(s.multiply(oe),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/oe.x),s.x=r.x*oe.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/oe.y),s.y=r.y*oe.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||q===!0){const we=this.type!==Fn?{minFilter:yn,magFilter:yn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ci(s.x,s.y,we),Y.map.texture.name=K.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const ge=Y.getViewportCount();for(let we=0;we<ge;we++){const We=Y.getViewport(we);a.set(r.x*We.x,r.y*We.y,r.x*We.z,r.y*We.w),W.viewport(a),Y.updateMatrices(K,we),i=Y.getFrustum(),M(R,I,Y.camera,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Fn&&w(Y,I),Y.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(T,b,P)};function w(C,R){const I=e.update(y);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,I,f,y,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value=C.mapSize,g.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,I,g,y,null)}function E(C,R,I,T){let b=null;const P=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(P!==void 0)b=P;else if(b=I.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const W=b.uuid,z=R.uuid;let q=c[W];q===void 0&&(q={},c[W]=q);let O=q[z];O===void 0&&(O=b.clone(),q[z]=O,R.addEventListener("dispose",k)),b=O}if(b.visible=R.visible,b.wireframe=R.wireframe,T===Fn?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:d[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const W=n.properties.get(b);W.light=I}return b}function M(C,R,I,T,b){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Fn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const z=e.update(C),q=C.material;if(Array.isArray(q)){const O=z.groups;for(let H=0,K=O.length;H<K;H++){const Y=O[H],oe=q[Y.materialIndex];if(oe&&oe.visible){const ge=E(C,oe,T,b);C.onBeforeShadow(n,C,R,I,z,ge,Y),n.renderBufferDirect(I,null,z,ge,C,Y),C.onAfterShadow(n,C,R,I,z,ge,Y)}}}else if(q.visible){const O=E(C,q,T,b);C.onBeforeShadow(n,C,R,I,z,O,null),n.renderBufferDirect(I,null,z,O,C,null),C.onAfterShadow(n,C,R,I,z,O,null)}}const W=C.children;for(let z=0,q=W.length;z<q;z++)M(W[z],R,I,T,b)}function k(C){C.target.removeEventListener("dispose",k);for(const I in c){const T=c[I],b=C.target.uuid;b in T&&(T[b].dispose(),delete T[b])}}}const F0={[Ca]:Pa,[La]:Ua,[Ia]:Na,[ns]:Da,[Pa]:Ca,[Ua]:La,[Na]:Ia,[Da]:ns};function O0(n,e){function t(){let D=!1;const he=new lt;let $=null;const ee=new lt(0,0,0,0);return{setMask:function(me){$!==me&&!D&&(n.colorMask(me,me,me,me),$=me)},setLocked:function(me){D=me},setClear:function(me,fe,ke,bt,Ft){Ft===!0&&(me*=bt,fe*=bt,ke*=bt),he.set(me,fe,ke,bt),ee.equals(he)===!1&&(n.clearColor(me,fe,ke,bt),ee.copy(he))},reset:function(){D=!1,$=null,ee.set(-1,0,0,0)}}}function i(){let D=!1,he=!1,$=null,ee=null,me=null;return{setReversed:function(fe){if(he!==fe){const ke=e.get("EXT_clip_control");he?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const bt=me;me=null,this.setClear(bt)}he=fe},getReversed:function(){return he},setTest:function(fe){fe?ue(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!D&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(he&&(fe=F0[fe]),ee!==fe){switch(fe){case Ca:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case La:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Ia:n.depthFunc(n.EQUAL);break;case Da:n.depthFunc(n.GEQUAL);break;case Ua:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ee=fe}},setLocked:function(fe){D=fe},setClear:function(fe){me!==fe&&(he&&(fe=1-fe),n.clearDepth(fe),me=fe)},reset:function(){D=!1,$=null,ee=null,me=null,he=!1}}}function s(){let D=!1,he=null,$=null,ee=null,me=null,fe=null,ke=null,bt=null,Ft=null;return{setTest:function(rt){D||(rt?ue(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(rt){he!==rt&&!D&&(n.stencilMask(rt),he=rt)},setFunc:function(rt,dn,Cn){($!==rt||ee!==dn||me!==Cn)&&(n.stencilFunc(rt,dn,Cn),$=rt,ee=dn,me=Cn)},setOp:function(rt,dn,Cn){(fe!==rt||ke!==dn||bt!==Cn)&&(n.stencilOp(rt,dn,Cn),fe=rt,ke=dn,bt=Cn)},setLocked:function(rt){D=rt},setClear:function(rt){Ft!==rt&&(n.clearStencil(rt),Ft=rt)},reset:function(){D=!1,he=null,$=null,ee=null,me=null,fe=null,ke=null,bt=null,Ft=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,g=[],_=null,y=!1,m=null,u=null,w=null,E=null,M=null,k=null,C=null,R=new Ye(0,0,0),I=0,T=!1,b=null,P=null,W=null,z=null,q=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,K=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=K>=1):Y.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=K>=2);let oe=null,ge={};const we=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),ct=new lt().fromArray(we),J=new lt().fromArray(We);function ae(D,he,$,ee){const me=new Uint8Array(4),fe=n.createTexture();n.bindTexture(D,fe),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<$;ke++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,ee,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(he+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return fe}const be={};be[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(ns),$e(!1),je(sl),ue(n.CULL_FACE),F(ai);function ue(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function Le(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Fe(D,he){return d[D]!==he?(n.bindFramebuffer(D,he),d[D]=he,D===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=he),D===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Xe(D,he){let $=g,ee=!1;if(D){$=f.get(he),$===void 0&&($=[],f.set(he,$));const me=D.textures;if($.length!==me.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,ke=me.length;fe<ke;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=me.length,ee=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ee=!0);ee&&n.drawBuffers($)}function Mt(D){return _!==D?(n.useProgram(D),_=D,!0):!1}const Ke={[bi]:n.FUNC_ADD,[Zh]:n.FUNC_SUBTRACT,[Qh]:n.FUNC_REVERSE_SUBTRACT};Ke[eu]=n.MIN,Ke[tu]=n.MAX;const Tt={[nu]:n.ZERO,[iu]:n.ONE,[su]:n.SRC_COLOR,[Aa]:n.SRC_ALPHA,[hu]:n.SRC_ALPHA_SATURATE,[lu]:n.DST_COLOR,[au]:n.DST_ALPHA,[ru]:n.ONE_MINUS_SRC_COLOR,[Ra]:n.ONE_MINUS_SRC_ALPHA,[cu]:n.ONE_MINUS_DST_COLOR,[ou]:n.ONE_MINUS_DST_ALPHA,[uu]:n.CONSTANT_COLOR,[du]:n.ONE_MINUS_CONSTANT_COLOR,[fu]:n.CONSTANT_ALPHA,[pu]:n.ONE_MINUS_CONSTANT_ALPHA};function F(D,he,$,ee,me,fe,ke,bt,Ft,rt){if(D===ai){y===!0&&(Le(n.BLEND),y=!1);return}if(y===!1&&(ue(n.BLEND),y=!0),D!==Kh){if(D!==m||rt!==T){if((u!==bi||M!==bi)&&(n.blendEquation(n.FUNC_ADD),u=bi,M=bi),rt)switch(D){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFunc(n.ONE,n.ONE);break;case al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ol:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case rl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case al:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ol:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}w=null,E=null,k=null,C=null,R.set(0,0,0),I=0,m=D,T=rt}return}me=me||he,fe=fe||$,ke=ke||ee,(he!==u||me!==M)&&(n.blendEquationSeparate(Ke[he],Ke[me]),u=he,M=me),($!==w||ee!==E||fe!==k||ke!==C)&&(n.blendFuncSeparate(Tt[$],Tt[ee],Tt[fe],Tt[ke]),w=$,E=ee,k=fe,C=ke),(bt.equals(R)===!1||Ft!==I)&&(n.blendColor(bt.r,bt.g,bt.b,Ft),R.copy(bt),I=Ft),m=D,T=!1}function ln(D,he){D.side===nn?Le(n.CULL_FACE):ue(n.CULL_FACE);let $=D.side===Jt;he&&($=!$),$e($),D.blending===Ji&&D.transparent===!1?F(ai):F(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const ee=D.stencilWrite;o.setTest(ee),ee&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function $e(D){b!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),b=D)}function je(D){D!==$h?(ue(n.CULL_FACE),D!==P&&(D===sl?n.cullFace(n.BACK):D===jh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),P=D}function Ce(D){D!==W&&(H&&n.lineWidth(D),W=D)}function gt(D,he,$){D?(ue(n.POLYGON_OFFSET_FILL),(z!==he||q!==$)&&(n.polygonOffset(he,$),z=he,q=$)):Le(n.POLYGON_OFFSET_FILL)}function Re(D){D?ue(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function A(D){D===void 0&&(D=n.TEXTURE0+O-1),oe!==D&&(n.activeTexture(D),oe=D)}function x(D,he,$){$===void 0&&(oe===null?$=n.TEXTURE0+O-1:$=oe);let ee=ge[$];ee===void 0&&(ee={type:void 0,texture:void 0},ge[$]=ee),(ee.type!==D||ee.texture!==he)&&(oe!==$&&(n.activeTexture($),oe=$),n.bindTexture(D,he||be[D]),ee.type=D,ee.texture=he)}function B(){const D=ge[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(D){ct.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ct.copy(D))}function ve(D){J.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),J.copy(D))}function Je(D,he){let $=c.get(he);$===void 0&&($=new WeakMap,c.set(he,$));let ee=$.get(D);ee===void 0&&(ee=n.getUniformBlockIndex(he,D.name),$.set(D,ee))}function He(D,he){const ee=c.get(he).get(D);l.get(he)!==ee&&(n.uniformBlockBinding(he,ee,D.__bindingPointIndex),l.set(he,ee))}function ut(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},oe=null,ge={},d={},f=new WeakMap,g=[],_=null,y=!1,m=null,u=null,w=null,E=null,M=null,k=null,C=null,R=new Ye(0,0,0),I=0,T=!1,b=null,P=null,W=null,z=null,q=null,ct.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Le,bindFramebuffer:Fe,drawBuffers:Xe,useProgram:Mt,setBlending:F,setMaterial:ln,setFlipSided:$e,setCullFace:je,setLineWidth:Ce,setPolygonOffset:gt,setScissorTest:Re,activeTexture:A,bindTexture:x,unbindTexture:B,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:xe,texImage3D:Pe,updateUBOMapping:Je,uniformBlockBinding:He,texStorage2D:Ze,texStorage3D:se,texSubImage2D:j,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Ie,viewport:ve,reset:ut}}function tc(n,e,t,i){const s=k0(i);switch(t){case Ac:return n*e;case Cc:return n*e;case Pc:return n*e*2;case Lc:return n*e/s.components*s.byteLength;case yo:return n*e/s.components*s.byteLength;case Ic:return n*e*2/s.components*s.byteLength;case Mo:return n*e*2/s.components*s.byteLength;case Rc:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case So:return n*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _r:case xr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ba:case Va:return Math.max(n,16)*Math.max(e,8)/4;case za:case Ha:return Math.max(n,8)*Math.max(e,8)/2;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case eo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case to:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case io:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case so:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ro:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case vr:case ao:case oo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dc:case lo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case co:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k0(n){switch(n){case Hn:case Ec:return{byteLength:1,components:1};case Cs:case Tc:case Ds:return{byteLength:2,components:1};case xo:case vo:return{byteLength:2,components:4};case Ri:case _o:case On:return{byteLength:4,components:1};case wc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function z0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap;let d;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,x){return g?new OffscreenCanvas(A,x):br("canvas")}function y(A,x,B){let Q=1;const te=Re(A);if((te.width>B||te.height>B)&&(Q=B/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const j=Math.floor(Q*te.width),Ee=Math.floor(Q*te.height);d===void 0&&(d=_(j,Ee));const de=x?_(j,Ee):d;return de.width=j,de.height=Ee,de.getContext("2d").drawImage(A,0,0,j,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+j+"x"+Ee+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(A,x,B,Q,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let j=x;if(x===n.RED&&(B===n.FLOAT&&(j=n.R32F),B===n.HALF_FLOAT&&(j=n.R16F),B===n.UNSIGNED_BYTE&&(j=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.R8UI),B===n.UNSIGNED_SHORT&&(j=n.R16UI),B===n.UNSIGNED_INT&&(j=n.R32UI),B===n.BYTE&&(j=n.R8I),B===n.SHORT&&(j=n.R16I),B===n.INT&&(j=n.R32I)),x===n.RG&&(B===n.FLOAT&&(j=n.RG32F),B===n.HALF_FLOAT&&(j=n.RG16F),B===n.UNSIGNED_BYTE&&(j=n.RG8)),x===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RG8UI),B===n.UNSIGNED_SHORT&&(j=n.RG16UI),B===n.UNSIGNED_INT&&(j=n.RG32UI),B===n.BYTE&&(j=n.RG8I),B===n.SHORT&&(j=n.RG16I),B===n.INT&&(j=n.RG32I)),x===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGB8UI),B===n.UNSIGNED_SHORT&&(j=n.RGB16UI),B===n.UNSIGNED_INT&&(j=n.RGB32UI),B===n.BYTE&&(j=n.RGB8I),B===n.SHORT&&(j=n.RGB16I),B===n.INT&&(j=n.RGB32I)),x===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),B===n.UNSIGNED_INT&&(j=n.RGBA32UI),B===n.BYTE&&(j=n.RGBA8I),B===n.SHORT&&(j=n.RGBA16I),B===n.INT&&(j=n.RGBA32I)),x===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),x===n.RGBA){const Ee=te?Dr:Qe.getTransfer(Q);B===n.FLOAT&&(j=n.RGBA32F),B===n.HALF_FLOAT&&(j=n.RGBA16F),B===n.UNSIGNED_BYTE&&(j=Ee===ot?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(A,x){let B;return A?x===null||x===Ri||x===rs?B=n.DEPTH24_STENCIL8:x===On?B=n.DEPTH32F_STENCIL8:x===Cs&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ri||x===rs?B=n.DEPTH_COMPONENT24:x===On?B=n.DEPTH_COMPONENT32F:x===Cs&&(B=n.DEPTH_COMPONENT16),B}function k(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==yn&&A.minFilter!==En?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function C(A){const x=A.target;x.removeEventListener("dispose",C),I(x),x.isVideoTexture&&h.delete(x)}function R(A){const x=A.target;x.removeEventListener("dispose",R),b(x)}function I(A){const x=i.get(A);if(x.__webglInit===void 0)return;const B=A.source,Q=f.get(B);if(Q){const te=Q[x.__cacheKey];te.usedTimes--,te.usedTimes===0&&T(A),Object.keys(Q).length===0&&f.delete(B)}i.remove(A)}function T(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const B=A.source,Q=f.get(B);delete Q[x.__cacheKey],a.memory.textures--}function b(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let te=0;te<x.__webglFramebuffer[Q].length;te++)n.deleteFramebuffer(x.__webglFramebuffer[Q][te]);else n.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[Q]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=A.textures;for(let Q=0,te=B.length;Q<te;Q++){const j=i.get(B[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(B[Q])}i.remove(A)}let P=0;function W(){P=0}function z(){const A=P;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function q(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function O(A,x){const B=i.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,A,x);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function H(A,x){const B=i.get(A);if(A.version>0&&B.__version!==A.version){J(B,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function K(A,x){const B=i.get(A);if(A.version>0&&B.__version!==A.version){J(B,A,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function Y(A,x){const B=i.get(A);if(A.version>0&&B.__version!==A.version){ae(B,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}const oe={[Mr]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[ka]:n.MIRRORED_REPEAT},ge={[yn]:n.NEAREST,[Eu]:n.NEAREST_MIPMAP_NEAREST,[Xs]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[Xr]:n.LINEAR_MIPMAP_NEAREST,[wi]:n.LINEAR_MIPMAP_LINEAR},we={[Ru]:n.NEVER,[Uu]:n.ALWAYS,[Cu]:n.LESS,[Nc]:n.LEQUAL,[Pu]:n.EQUAL,[Du]:n.GEQUAL,[Lu]:n.GREATER,[Iu]:n.NOTEQUAL};function We(A,x){if(x.type===On&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===En||x.magFilter===Xr||x.magFilter===Xs||x.magFilter===wi||x.minFilter===En||x.minFilter===Xr||x.minFilter===Xs||x.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,oe[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,oe[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,oe[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ge[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ge[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,we[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===yn||x.minFilter!==Xs&&x.minFilter!==wi||x.type===On&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function ct(A,x){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",C));const Q=x.source;let te=f.get(Q);te===void 0&&(te={},f.set(Q,te));const j=q(x);if(j!==A.__cacheKey){te[j]===void 0&&(te[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),te[j].usedTimes++;const Ee=te[A.__cacheKey];Ee!==void 0&&(te[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&T(x)),A.__cacheKey=j,A.__webglTexture=te[j].texture}return B}function J(A,x,B){let Q=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=n.TEXTURE_3D);const te=ct(A,x),j=x.source;t.bindTexture(Q,A.__webglTexture,n.TEXTURE0+B);const Ee=i.get(j);if(j.version!==Ee.__version||te===!0){t.activeTexture(n.TEXTURE0+B);const de=Qe.getPrimaries(Qe.workingColorSpace),_e=x.colorSpace===ti?null:Qe.getPrimaries(x.colorSpace),Ze=x.colorSpace===ti||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let se=y(x.image,!1,s.maxTextureSize);se=gt(x,se);const xe=r.convert(x.format,x.colorSpace),Pe=r.convert(x.type);let Ie=E(x.internalFormat,xe,Pe,x.colorSpace,x.isVideoTexture);We(Q,x);let ve;const Je=x.mipmaps,He=x.isVideoTexture!==!0,ut=Ee.__version===void 0||te===!0,D=j.dataReady,he=k(x,se);if(x.isDepthTexture)Ie=M(x.format===as,x.type),ut&&(He?t.texStorage2D(n.TEXTURE_2D,1,Ie,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ie,se.width,se.height,0,xe,Pe,null));else if(x.isDataTexture)if(Je.length>0){He&&ut&&t.texStorage2D(n.TEXTURE_2D,he,Ie,Je[0].width,Je[0].height);for(let $=0,ee=Je.length;$<ee;$++)ve=Je[$],He?D&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,xe,Pe,ve.data):t.texImage2D(n.TEXTURE_2D,$,Ie,ve.width,ve.height,0,xe,Pe,ve.data);x.generateMipmaps=!1}else He?(ut&&t.texStorage2D(n.TEXTURE_2D,he,Ie,se.width,se.height),D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,xe,Pe,se.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,se.width,se.height,0,xe,Pe,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){He&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Ie,Je[0].width,Je[0].height,se.depth);for(let $=0,ee=Je.length;$<ee;$++)if(ve=Je[$],x.format!==vn)if(xe!==null)if(He){if(D)if(x.layerUpdates.size>0){const me=tc(ve.width,ve.height,x.format,x.type);for(const fe of x.layerUpdates){const ke=ve.data.subarray(fe*me/ve.data.BYTES_PER_ELEMENT,(fe+1)*me/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,fe,ve.width,ve.height,1,xe,ke)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ve.width,ve.height,se.depth,xe,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ie,ve.width,ve.height,se.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ve.width,ve.height,se.depth,xe,Pe,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Ie,ve.width,ve.height,se.depth,0,xe,Pe,ve.data)}else{He&&ut&&t.texStorage2D(n.TEXTURE_2D,he,Ie,Je[0].width,Je[0].height);for(let $=0,ee=Je.length;$<ee;$++)ve=Je[$],x.format!==vn?xe!==null?He?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Ie,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?D&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,xe,Pe,ve.data):t.texImage2D(n.TEXTURE_2D,$,Ie,ve.width,ve.height,0,xe,Pe,ve.data)}else if(x.isDataArrayTexture)if(He){if(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Ie,se.width,se.height,se.depth),D)if(x.layerUpdates.size>0){const $=tc(se.width,se.height,x.format,x.type);for(const ee of x.layerUpdates){const me=se.data.subarray(ee*$/se.data.BYTES_PER_ELEMENT,(ee+1)*$/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,se.width,se.height,1,xe,Pe,me)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,Pe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,xe,Pe,se.data);else if(x.isData3DTexture)He?(ut&&t.texStorage3D(n.TEXTURE_3D,he,Ie,se.width,se.height,se.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,Pe,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,xe,Pe,se.data);else if(x.isFramebufferTexture){if(ut)if(He)t.texStorage2D(n.TEXTURE_2D,he,Ie,se.width,se.height);else{let $=se.width,ee=se.height;for(let me=0;me<he;me++)t.texImage2D(n.TEXTURE_2D,me,Ie,$,ee,0,xe,Pe,null),$>>=1,ee>>=1}}else if(Je.length>0){if(He&&ut){const $=Re(Je[0]);t.texStorage2D(n.TEXTURE_2D,he,Ie,$.width,$.height)}for(let $=0,ee=Je.length;$<ee;$++)ve=Je[$],He?D&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe,Pe,ve):t.texImage2D(n.TEXTURE_2D,$,Ie,xe,Pe,ve);x.generateMipmaps=!1}else if(He){if(ut){const $=Re(se);t.texStorage2D(n.TEXTURE_2D,he,Ie,$.width,$.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Pe,se)}else t.texImage2D(n.TEXTURE_2D,0,Ie,xe,Pe,se);m(x)&&u(Q),Ee.__version=j.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ae(A,x,B){if(x.image.length!==6)return;const Q=ct(A,x),te=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+B);const j=i.get(te);if(te.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+B);const Ee=Qe.getPrimaries(Qe.workingColorSpace),de=x.colorSpace===ti?null:Qe.getPrimaries(x.colorSpace),_e=x.colorSpace===ti||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Ze=x.isCompressedTexture||x.image[0].isCompressedTexture,se=x.image[0]&&x.image[0].isDataTexture,xe=[];for(let ee=0;ee<6;ee++)!Ze&&!se?xe[ee]=y(x.image[ee],!0,s.maxCubemapSize):xe[ee]=se?x.image[ee].image:x.image[ee],xe[ee]=gt(x,xe[ee]);const Pe=xe[0],Ie=r.convert(x.format,x.colorSpace),ve=r.convert(x.type),Je=E(x.internalFormat,Ie,ve,x.colorSpace),He=x.isVideoTexture!==!0,ut=j.__version===void 0||Q===!0,D=te.dataReady;let he=k(x,Pe);We(n.TEXTURE_CUBE_MAP,x);let $;if(Ze){He&&ut&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Je,Pe.width,Pe.height);for(let ee=0;ee<6;ee++){$=xe[ee].mipmaps;for(let me=0;me<$.length;me++){const fe=$[me];x.format!==vn?Ie!==null?He?D&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,fe.width,fe.height,Ie,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,Je,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,0,0,fe.width,fe.height,Ie,ve,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me,Je,fe.width,fe.height,0,Ie,ve,fe.data)}}}else{if($=x.mipmaps,He&&ut){$.length>0&&he++;const ee=Re(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(se){He?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,xe[ee].width,xe[ee].height,Ie,ve,xe[ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,xe[ee].width,xe[ee].height,0,Ie,ve,xe[ee].data);for(let me=0;me<$.length;me++){const ke=$[me].image[ee].image;He?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,ke.width,ke.height,Ie,ve,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,Je,ke.width,ke.height,0,Ie,ve,ke.data)}}else{He?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ie,ve,xe[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Ie,ve,xe[ee]);for(let me=0;me<$.length;me++){const fe=$[me];He?D&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,0,0,Ie,ve,fe.image[ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,me+1,Je,Ie,ve,fe.image[ee])}}}m(x)&&u(n.TEXTURE_CUBE_MAP),j.__version=te.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function be(A,x,B,Q,te,j){const Ee=r.convert(B.format,B.colorSpace),de=r.convert(B.type),_e=E(B.internalFormat,Ee,de,B.colorSpace),Ze=i.get(x),se=i.get(B);if(se.__renderTarget=x,!Ze.__hasExternalTextures){const xe=Math.max(1,x.width>>j),Pe=Math.max(1,x.height>>j);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,j,_e,xe,Pe,x.depth,0,Ee,de,null):t.texImage2D(te,j,_e,xe,Pe,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),je(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,te,se.__webglTexture,0,$e(x)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,te,se.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(A,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const Q=x.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,j=M(x.stencilBuffer,te),Ee=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=$e(x);je(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,j,x.width,x.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,j,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,j,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,A)}else{const Q=x.textures;for(let te=0;te<Q.length;te++){const j=Q[te],Ee=r.convert(j.format,j.colorSpace),de=r.convert(j.type),_e=E(j.internalFormat,Ee,de,j.colorSpace),Ze=$e(x);B&&je(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,_e,x.width,x.height):je(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ze,_e,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,_e,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(x.depthTexture);Q.__renderTarget=x,(!Q.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);const te=Q.__webglTexture,j=$e(x);if(x.depthTexture.format===Ki)je(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(x.depthTexture.format===as)je(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Fe(A){const x=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){const te=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),x.__depthDisposeCallback=te}x.__boundDepthTexture=Q}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Le(x.__webglFramebuffer,A)}else if(B){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=n.createRenderbuffer(),ue(x.__webglDepthbuffer[Q],A,!1);else{const te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=x.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ue(x.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(A,x,B){const Q=i.get(A);x!==void 0&&be(Q.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Fe(A)}function Mt(A){const x=A.texture,B=i.get(A),Q=i.get(x);A.addEventListener("dispose",R);const te=A.textures,j=A.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=x.version,a.memory.textures++),j){B.__webglFramebuffer=[];for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[de]=[];for(let _e=0;_e<x.mipmaps.length;_e++)B.__webglFramebuffer[de][_e]=n.createFramebuffer()}else B.__webglFramebuffer[de]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let de=0;de<x.mipmaps.length;de++)B.__webglFramebuffer[de]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let de=0,_e=te.length;de<_e;de++){const Ze=i.get(te[de]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&je(A)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<te.length;de++){const _e=te[de];B.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[de]);const Ze=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),xe=E(_e.internalFormat,Ze,se,_e.colorSpace,A.isXRRenderTarget===!0),Pe=$e(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,B.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),We(n.TEXTURE_CUBE_MAP,x);for(let de=0;de<6;de++)if(x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)be(B.__webglFramebuffer[de][_e],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else be(B.__webglFramebuffer[de],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(x)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,_e=te.length;de<_e;de++){const Ze=te[de],se=i.get(Ze);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),We(n.TEXTURE_2D,Ze),be(B.__webglFramebuffer,A,Ze,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(Ze)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Q.__webglTexture),We(de,x),x.mipmaps&&x.mipmaps.length>0)for(let _e=0;_e<x.mipmaps.length;_e++)be(B.__webglFramebuffer[_e],A,x,n.COLOR_ATTACHMENT0,de,_e);else be(B.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,de,0);m(x)&&u(de),t.unbindTexture()}A.depthBuffer&&Fe(A)}function Ke(A){const x=A.textures;for(let B=0,Q=x.length;B<Q;B++){const te=x[B];if(m(te)){const j=w(A),Ee=i.get(te).__webglTexture;t.bindTexture(j,Ee),u(j),t.unbindTexture()}}}const Tt=[],F=[];function ln(A){if(A.samples>0){if(je(A)===!1){const x=A.textures,B=A.width,Q=A.height;let te=n.COLOR_BUFFER_BIT;const j=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(A),de=x.length>1;if(de)for(let _e=0;_e<x.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<x.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Ze=i.get(x[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ze,0)}n.blitFramebuffer(0,0,B,Q,0,0,B,Q,te,n.NEAREST),l===!0&&(Tt.length=0,F.length=0,Tt.push(n.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Tt.push(j),F.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<x.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Ze=i.get(x[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ze,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function $e(A){return Math.min(s.maxSamples,A.samples)}function je(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ce(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function gt(A,x){const B=A.colorSpace,Q=A.format,te=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==ds&&B!==ti&&(Qe.getTransfer(B)===ot?(Q!==vn||te!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=Y,this.rebindTextures=Xe,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=je}function B0(n,e){function t(i,s=ti){let r;const a=Qe.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===xo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ec)return n.BYTE;if(i===Tc)return n.SHORT;if(i===Cs)return n.UNSIGNED_SHORT;if(i===_o)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Ds)return n.HALF_FLOAT;if(i===Ac)return n.ALPHA;if(i===Rc)return n.RGB;if(i===vn)return n.RGBA;if(i===Cc)return n.LUMINANCE;if(i===Pc)return n.LUMINANCE_ALPHA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===yo)return n.RED_INTEGER;if(i===Ic)return n.RG;if(i===Mo)return n.RG_INTEGER;if(i===So)return n.RGBA_INTEGER;if(i===mr||i===gr||i===_r||i===xr)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===za||i===Ba||i===Ha||i===Va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ba)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ga||i===Wa||i===Xa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ga||i===Wa)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ya||i===qa||i===$a||i===ja||i===Ja||i===Ka||i===Za||i===Qa||i===eo||i===to||i===no||i===io||i===so||i===ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ya)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$a)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ja)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ka)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Za)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===eo)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===to)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===no)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===io)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===so)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ro)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vr||i===ao||i===oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===vr)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ao)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===lo||i===co||i===ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class H0 extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class De extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const V0={type:"move"};class ya{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const m=t.getJointPose(y,i),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,_=.005;c.inputState.pinching&&f>g+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new De;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const G0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,W0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class X0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new hi({vertexShader:G0,fragmentShader:W0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Ct(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y0 extends fs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,g=null,_=null;const y=new X0,m=t.getContextAttributes();let u=null,w=null;const E=[],M=[],k=new Ae;let C=null;const R=new tn;R.viewport=new lt;const I=new tn;I.viewport=new lt;const T=[R,I],b=new H0;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=E[J];return ae===void 0&&(ae=new ya,E[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=E[J];return ae===void 0&&(ae=new ya,E[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=E[J];return ae===void 0&&(ae=new ya,E[J]=ae),ae.getHandSpace()};function z(J){const ae=M.indexOf(J.inputSource);if(ae===-1)return;const be=E[ae];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",O);for(let J=0;J<E.length;J++){const ae=M[J];ae!==null&&(M[J]=null,E[J].disconnect(ae))}P=null,W=null,y.reset(),e.setRenderTarget(u),g=null,f=null,d=null,s=null,w=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(k),s.renderState.layers===void 0){const ae={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Ci(g.framebufferWidth,g.framebufferHeight,{format:vn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ae=null,be=null,ue=null;m.depth&&(ue=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=m.stencil?as:Ki,be=m.stencil?rs:Ri);const Le={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(Le),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ci(f.textureWidth,f.textureHeight,{format:vn,type:Hn,depthTexture:new $c(f.textureWidth,f.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ct.setContext(s),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function O(J){for(let ae=0;ae<J.removed.length;ae++){const be=J.removed[ae],ue=M.indexOf(be);ue>=0&&(M[ue]=null,E[ue].disconnect(be))}for(let ae=0;ae<J.added.length;ae++){const be=J.added[ae];let ue=M.indexOf(be);if(ue===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=M.length){M.push(be),ue=Fe;break}else if(M[Fe]===null){M[Fe]=be,ue=Fe;break}if(ue===-1)break}const Le=E[ue];Le&&Le.connect(be)}}const H=new L,K=new L;function Y(J,ae,be){H.setFromMatrixPosition(ae.matrixWorld),K.setFromMatrixPosition(be.matrixWorld);const ue=H.distanceTo(K),Le=ae.projectionMatrix.elements,Fe=be.projectionMatrix.elements,Xe=Le[14]/(Le[10]-1),Mt=Le[14]/(Le[10]+1),Ke=(Le[9]+1)/Le[5],Tt=(Le[9]-1)/Le[5],F=(Le[8]-1)/Le[0],ln=(Fe[8]+1)/Fe[0],$e=Xe*F,je=Xe*ln,Ce=ue/(-F+ln),gt=Ce*-F;if(ae.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(gt),J.translateZ(Ce),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Le[10]===-1)J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Re=Xe+Ce,A=Mt+Ce,x=$e-gt,B=je+(ue-gt),Q=Ke*Mt/A*Re,te=Tt*Mt/A*Re;J.projectionMatrix.makePerspective(x,B,Q,te,Re,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ae=J.near,be=J.far;y.texture!==null&&(y.depthNear>0&&(ae=y.depthNear),y.depthFar>0&&(be=y.depthFar)),b.near=I.near=R.near=ae,b.far=I.far=R.far=be,(P!==b.near||W!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,W=b.far),R.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,b.layers.mask=R.layers.mask|I.layers.mask;const ue=J.parent,Le=b.cameras;oe(b,ue);for(let Fe=0;Fe<Le.length;Fe++)oe(Le[Fe],ue);Le.length===2?Y(b,R,I):b.projectionMatrix.copy(R.projectionMatrix),ge(J,b,ue)};function ge(J,ae,be){be===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=uo*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=J)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let we=null;function We(J,ae){if(h=ae.getViewerPose(c||a),_=ae,h!==null){const be=h.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let ue=!1;be.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let Fe=0;Fe<be.length;Fe++){const Xe=be[Fe];let Mt=null;if(g!==null)Mt=g.getViewport(Xe);else{const Tt=d.getViewSubImage(f,Xe);Mt=Tt.viewport,Fe===0&&(e.setRenderTargetTextures(w,Tt.colorTexture,f.ignoreDepthValues?void 0:Tt.depthStencilTexture),e.setRenderTarget(w))}let Ke=T[Fe];Ke===void 0&&(Ke=new tn,Ke.layers.enable(Fe),Ke.viewport=new lt,T[Fe]=Ke),Ke.matrix.fromArray(Xe.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Xe.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Fe===0&&(b.matrix.copy(Ke.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(Ke)}const Le=s.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Fe=d.getDepthInformation(be[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,s.renderState)}}for(let be=0;be<E.length;be++){const ue=M[be],Le=E[be];ue!==null&&Le!==void 0&&Le.update(ue,ae,c||a)}we&&we(J,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}const ct=new Yc;ct.setAnimationLoop(We),this.setAnimationLoop=function(J){we=J},this.dispose=function(){}}}const yi=new Rn,q0=new yt;function $0(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Gc(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,w,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&g(m,u,M)):u.isMeshMatcapMaterial?(r(m,u),_(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,w,E):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Jt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Jt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const w=e.get(u),E=w.envMap,M=w.envMapRotation;E&&(m.envMap.value=E,yi.copy(M),yi.x*=-1,yi.y*=-1,yi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(yi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,w,E){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*w,m.scale.value=E*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function g(m,u,w){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){const w=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j0(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,E){const M=E.program;i.uniformBlockBinding(w,M)}function c(w,E){let M=s[w.id];M===void 0&&(_(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const k=E.program;i.updateUBOMapping(w,k);const C=e.render.frame;r[w.id]!==C&&(f(w),r[w.id]=C)}function h(w){const E=d();w.__bindingPointIndex=E;const M=n.createBuffer(),k=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,k,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,M),M}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const E=s[w.id],M=w.uniforms,k=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let C=0,R=M.length;C<R;C++){const I=Array.isArray(M[C])?M[C]:[M[C]];for(let T=0,b=I.length;T<b;T++){const P=I[T];if(g(P,C,T,k)===!0){const W=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let q=0;for(let O=0;O<z.length;O++){const H=z[O],K=y(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,W+q,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,q),q+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(w,E,M,k){const C=w.value,R=E+"_"+M;if(k[R]===void 0)return typeof C=="number"||typeof C=="boolean"?k[R]=C:k[R]=C.clone(),!0;{const I=k[R];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return k[R]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function _(w){const E=w.uniforms;let M=0;const k=16;for(let R=0,I=E.length;R<I;R++){const T=Array.isArray(E[R])?E[R]:[E[R]];for(let b=0,P=T.length;b<P;b++){const W=T[b],z=Array.isArray(W.value)?W.value:[W.value];for(let q=0,O=z.length;q<O;q++){const H=z[q],K=y(H),Y=M%k,oe=Y%K.boundary,ge=Y+oe;M+=oe,ge!==0&&k-ge<K.storage&&(M+=k-ge),W.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=K.storage}}}const C=M%k;return C>0&&(M+=k-C),w.__size=M,w.__cache={},this}function y(w){const E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=48,E.storage=48):w.isMatrix4?(E.boundary=64,E.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),E}function m(w){const E=w.target;E.removeEventListener("dispose",m);const M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class J0{constructor(e={}){const{canvas:t=Fu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const _=new Uint32Array(4),y=new Int32Array(4);let m=null,u=null;const w=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=jt,this.toneMapping=oi,this.toneMappingExposure=1;const M=this;let k=!1,C=0,R=0,I=null,T=-1,b=null;const P=new lt,W=new lt;let z=null;const q=new Ye(0);let O=0,H=t.width,K=t.height,Y=1,oe=null,ge=null;const we=new lt(0,0,H,K),We=new lt(0,0,H,K);let ct=!1;const J=new Eo;let ae=!1,be=!1;const ue=new yt,Le=new yt,Fe=new L,Xe=new lt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Tt(){return I===null?Y:1}let F=i;function ln(S,U){return t.getContext(S,U)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${go}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",fe,!1),F===null){const U="webgl2";if(F=ln(U,S),F===null)throw ln(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let $e,je,Ce,gt,Re,A,x,B,Q,te,j,Ee,de,_e,Ze,se,xe,Pe,Ie,ve,Je,He,ut,D;function he(){$e=new tm(F),$e.init(),He=new B0(F,$e),je=new jp(F,$e,e,He),Ce=new O0(F,$e),je.reverseDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),gt=new sm(F),Re=new S0,A=new z0(F,$e,Ce,Re,je,He,gt),x=new Kp(M),B=new em(M),Q=new hd(F),ut=new qp(F,Q),te=new nm(F,Q,gt,ut),j=new am(F,te,Q,gt),Ie=new rm(F,je,A),se=new Jp(Re),Ee=new M0(M,x,B,$e,je,ut,se),de=new $0(M,Re),_e=new E0,Ze=new P0($e),Pe=new Yp(M,x,B,Ce,j,g,l),xe=new N0(M,j,je),D=new j0(F,gt,je,Ce),ve=new $p(F,$e,gt),Je=new im(F,$e,gt),gt.programs=Ee.programs,M.capabilities=je,M.extensions=$e,M.properties=Re,M.renderLists=_e,M.shadowMap=xe,M.state=Ce,M.info=gt}he();const $=new Y0(M,F);this.xr=$,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const S=$e.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=$e.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(H,K,!1))},this.getSize=function(S){return S.set(H,K)},this.setSize=function(S,U,V=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,K=U,t.width=Math.floor(S*Y),t.height=Math.floor(U*Y),V===!0&&(t.style.width=S+"px",t.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(H*Y,K*Y).floor()},this.setDrawingBufferSize=function(S,U,V){H=S,K=U,Y=V,t.width=Math.floor(S*V),t.height=Math.floor(U*V),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(P)},this.getViewport=function(S){return S.copy(we)},this.setViewport=function(S,U,V,G){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,U,V,G),Ce.viewport(P.copy(we).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(We)},this.setScissor=function(S,U,V,G){S.isVector4?We.set(S.x,S.y,S.z,S.w):We.set(S,U,V,G),Ce.scissor(W.copy(We).multiplyScalar(Y).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(S){Ce.setScissorTest(ct=S)},this.setOpaqueSort=function(S){oe=S},this.setTransparentSort=function(S){ge=S},this.getClearColor=function(S){return S.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(S=!0,U=!0,V=!0){let G=0;if(S){let N=!1;if(I!==null){const re=I.texture.format;N=re===So||re===Mo||re===yo}if(N){const re=I.texture.type,pe=re===Hn||re===Ri||re===Cs||re===rs||re===xo||re===vo,ye=Pe.getClearColor(),Me=Pe.getClearAlpha(),Ue=ye.r,ze=ye.g,Se=ye.b;pe?(_[0]=Ue,_[1]=ze,_[2]=Se,_[3]=Me,F.clearBufferuiv(F.COLOR,0,_)):(y[0]=Ue,y[1]=ze,y[2]=Se,y[3]=Me,F.clearBufferiv(F.COLOR,0,y))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT),V&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),Ze.dispose(),Re.dispose(),x.dispose(),B.dispose(),j.dispose(),ut.dispose(),D.dispose(),Ee.dispose(),$.dispose(),$.removeEventListener("sessionstart",Jo),$.removeEventListener("sessionend",Ko),pi.stop()};function ee(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const S=gt.autoReset,U=xe.enabled,V=xe.autoUpdate,G=xe.needsUpdate,N=xe.type;he(),gt.autoReset=S,xe.enabled=U,xe.autoUpdate=V,xe.needsUpdate=G,xe.type=N}function fe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ke(S){const U=S.target;U.removeEventListener("dispose",ke),bt(U)}function bt(S){Ft(S),Re.remove(S)}function Ft(S){const U=Re.get(S).programs;U!==void 0&&(U.forEach(function(V){Ee.releaseProgram(V)}),S.isShaderMaterial&&Ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,V,G,N,re){U===null&&(U=Mt);const pe=N.isMesh&&N.matrixWorld.determinant()<0,ye=Oh(S,U,V,G,N);Ce.setMaterial(G,pe);let Me=V.index,Ue=1;if(G.wireframe===!0){if(Me=te.getWireframeAttribute(V),Me===void 0)return;Ue=2}const ze=V.drawRange,Se=V.attributes.position;let et=ze.start*Ue,dt=(ze.start+ze.count)*Ue;re!==null&&(et=Math.max(et,re.start*Ue),dt=Math.min(dt,(re.start+re.count)*Ue)),Me!==null?(et=Math.max(et,0),dt=Math.min(dt,Me.count)):Se!=null&&(et=Math.max(et,0),dt=Math.min(dt,Se.count));const _t=dt-et;if(_t<0||_t===1/0)return;ut.setup(N,G,ye,V,Me);let Yt,it=ve;if(Me!==null&&(Yt=Q.get(Me),it=Je,it.setIndex(Yt)),N.isMesh)G.wireframe===!0?(Ce.setLineWidth(G.wireframeLinewidth*Tt()),it.setMode(F.LINES)):it.setMode(F.TRIANGLES);else if(N.isLine){let Te=G.linewidth;Te===void 0&&(Te=1),Ce.setLineWidth(Te*Tt()),N.isLineSegments?it.setMode(F.LINES):N.isLineLoop?it.setMode(F.LINE_LOOP):it.setMode(F.LINE_STRIP)}else N.isPoints?it.setMode(F.POINTS):N.isSprite&&it.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)it.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))it.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Te=N._multiDrawStarts,Pn=N._multiDrawCounts,st=N._multiDrawCount,fn=Me?Q.get(Me).bytesPerElement:1,Ii=Re.get(G).currentProgram.getUniforms();for(let Kt=0;Kt<st;Kt++)Ii.setValue(F,"_gl_DrawID",Kt),it.render(Te[Kt]/fn,Pn[Kt])}else if(N.isInstancedMesh)it.renderInstances(et,_t,N.count);else if(V.isInstancedBufferGeometry){const Te=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Pn=Math.min(V.instanceCount,Te);it.renderInstances(et,_t,Pn)}else it.render(et,_t)};function rt(S,U,V){S.transparent===!0&&S.side===nn&&S.forceSinglePass===!1?(S.side=Jt,S.needsUpdate=!0,Ws(S,U,V),S.side=ci,S.needsUpdate=!0,Ws(S,U,V),S.side=nn):Ws(S,U,V)}this.compile=function(S,U,V=null){V===null&&(V=S),u=Ze.get(V),u.init(U),E.push(u),V.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),S!==V&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const G=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const re=N.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){const ye=re[pe];rt(ye,V,N),G.add(ye)}else rt(re,V,N),G.add(re)}),E.pop(),u=null,G},this.compileAsync=function(S,U,V=null){const G=this.compile(S,U,V);return new Promise(N=>{function re(){if(G.forEach(function(pe){Re.get(pe).currentProgram.isReady()&&G.delete(pe)}),G.size===0){N(S);return}setTimeout(re,10)}$e.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let dn=null;function Cn(S){dn&&dn(S)}function Jo(){pi.stop()}function Ko(){pi.start()}const pi=new Yc;pi.setAnimationLoop(Cn),typeof self<"u"&&pi.setContext(self),this.setAnimationLoop=function(S){dn=S,$.setAnimationLoop(S),S===null?pi.stop():pi.start()},$.addEventListener("sessionstart",Jo),$.addEventListener("sessionend",Ko),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(U),U=$.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,U,I),u=Ze.get(S,E.length),u.init(U),E.push(u),Le.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),J.setFromProjectionMatrix(Le),be=this.localClippingEnabled,ae=se.init(this.clippingPlanes,be),m=_e.get(S,w.length),m.init(),w.push(m),$.enabled===!0&&$.isPresenting===!0){const re=M.xr.getDepthSensingMesh();re!==null&&Wr(re,U,-1/0,M.sortObjects)}Wr(S,U,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(oe,ge),Ke=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ke&&Pe.addToRenderList(m,S),this.info.render.frame++,ae===!0&&se.beginShadows();const V=u.state.shadowsArray;xe.render(V,S,U),ae===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,N=m.transmissive;if(u.setupLights(),U.isArrayCamera){const re=U.cameras;if(N.length>0)for(let pe=0,ye=re.length;pe<ye;pe++){const Me=re[pe];Qo(G,N,S,Me)}Ke&&Pe.render(S);for(let pe=0,ye=re.length;pe<ye;pe++){const Me=re[pe];Zo(m,S,Me,Me.viewport)}}else N.length>0&&Qo(G,N,S,U),Ke&&Pe.render(S),Zo(m,S,U);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(M,S,U),ut.resetDefaultState(),T=-1,b=null,E.pop(),E.length>0?(u=E[E.length-1],ae===!0&&se.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Wr(S,U,V,G){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){G&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Le);const pe=j.update(S),ye=S.material;ye.visible&&m.push(S,pe,ye,V,Xe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){const pe=j.update(S),ye=S.material;if(G&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Xe.copy(pe.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(Le)),Array.isArray(ye)){const Me=pe.groups;for(let Ue=0,ze=Me.length;Ue<ze;Ue++){const Se=Me[Ue],et=ye[Se.materialIndex];et&&et.visible&&m.push(S,pe,et,V,Xe.z,Se)}}else ye.visible&&m.push(S,pe,ye,V,Xe.z,null)}}const re=S.children;for(let pe=0,ye=re.length;pe<ye;pe++)Wr(re[pe],U,V,G)}function Zo(S,U,V,G){const N=S.opaque,re=S.transmissive,pe=S.transparent;u.setupLightsView(V),ae===!0&&se.setGlobalState(M.clippingPlanes,V),G&&Ce.viewport(P.copy(G)),N.length>0&&Gs(N,U,V),re.length>0&&Gs(re,U,V),pe.length>0&&Gs(pe,U,V),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Qo(S,U,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[G.id]===void 0&&(u.state.transmissionRenderTarget[G.id]=new Ci(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?Ds:Hn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const re=u.state.transmissionRenderTarget[G.id],pe=G.viewport||P;re.setSize(pe.z,pe.w);const ye=M.getRenderTarget();M.setRenderTarget(re),M.getClearColor(q),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),Ke&&Pe.render(V);const Me=M.toneMapping;M.toneMapping=oi;const Ue=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),u.setupLightsView(G),ae===!0&&se.setGlobalState(M.clippingPlanes,G),Gs(S,V,G),A.updateMultisampleRenderTarget(re),A.updateRenderTargetMipmap(re),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Se=0,et=U.length;Se<et;Se++){const dt=U[Se],_t=dt.object,Yt=dt.geometry,it=dt.material,Te=dt.group;if(it.side===nn&&_t.layers.test(G.layers)){const Pn=it.side;it.side=Jt,it.needsUpdate=!0,el(_t,V,G,Yt,it,Te),it.side=Pn,it.needsUpdate=!0,ze=!0}}ze===!0&&(A.updateMultisampleRenderTarget(re),A.updateRenderTargetMipmap(re))}M.setRenderTarget(ye),M.setClearColor(q,O),Ue!==void 0&&(G.viewport=Ue),M.toneMapping=Me}function Gs(S,U,V){const G=U.isScene===!0?U.overrideMaterial:null;for(let N=0,re=S.length;N<re;N++){const pe=S[N],ye=pe.object,Me=pe.geometry,Ue=G===null?pe.material:G,ze=pe.group;ye.layers.test(V.layers)&&el(ye,U,V,Me,Ue,ze)}}function el(S,U,V,G,N,re){S.onBeforeRender(M,U,V,G,N,re),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(M,U,V,G,S,re),N.transparent===!0&&N.side===nn&&N.forceSinglePass===!1?(N.side=Jt,N.needsUpdate=!0,M.renderBufferDirect(V,U,G,N,S,re),N.side=ci,N.needsUpdate=!0,M.renderBufferDirect(V,U,G,N,S,re),N.side=nn):M.renderBufferDirect(V,U,G,N,S,re),S.onAfterRender(M,U,V,G,N,re)}function Ws(S,U,V){U.isScene!==!0&&(U=Mt);const G=Re.get(S),N=u.state.lights,re=u.state.shadowsArray,pe=N.state.version,ye=Ee.getParameters(S,N.state,re,U,V),Me=Ee.getProgramCacheKey(ye);let Ue=G.programs;G.environment=S.isMeshStandardMaterial?U.environment:null,G.fog=U.fog,G.envMap=(S.isMeshStandardMaterial?B:x).get(S.envMap||G.environment),G.envMapRotation=G.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",ke),Ue=new Map,G.programs=Ue);let ze=Ue.get(Me);if(ze!==void 0){if(G.currentProgram===ze&&G.lightsStateVersion===pe)return nl(S,ye),ze}else ye.uniforms=Ee.getUniforms(S),S.onBeforeCompile(ye,M),ze=Ee.acquireProgram(ye,Me),Ue.set(Me,ze),G.uniforms=ye.uniforms;const Se=G.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=se.uniform),nl(S,ye),G.needsLights=zh(S),G.lightsStateVersion=pe,G.needsLights&&(Se.ambientLightColor.value=N.state.ambient,Se.lightProbe.value=N.state.probe,Se.directionalLights.value=N.state.directional,Se.directionalLightShadows.value=N.state.directionalShadow,Se.spotLights.value=N.state.spot,Se.spotLightShadows.value=N.state.spotShadow,Se.rectAreaLights.value=N.state.rectArea,Se.ltc_1.value=N.state.rectAreaLTC1,Se.ltc_2.value=N.state.rectAreaLTC2,Se.pointLights.value=N.state.point,Se.pointLightShadows.value=N.state.pointShadow,Se.hemisphereLights.value=N.state.hemi,Se.directionalShadowMap.value=N.state.directionalShadowMap,Se.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Se.spotShadowMap.value=N.state.spotShadowMap,Se.spotLightMatrix.value=N.state.spotLightMatrix,Se.spotLightMap.value=N.state.spotLightMap,Se.pointShadowMap.value=N.state.pointShadowMap,Se.pointShadowMatrix.value=N.state.pointShadowMatrix),G.currentProgram=ze,G.uniformsList=null,ze}function tl(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=yr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function nl(S,U){const V=Re.get(S);V.outputColorSpace=U.outputColorSpace,V.batching=U.batching,V.batchingColor=U.batchingColor,V.instancing=U.instancing,V.instancingColor=U.instancingColor,V.instancingMorph=U.instancingMorph,V.skinning=U.skinning,V.morphTargets=U.morphTargets,V.morphNormals=U.morphNormals,V.morphColors=U.morphColors,V.morphTargetsCount=U.morphTargetsCount,V.numClippingPlanes=U.numClippingPlanes,V.numIntersection=U.numClipIntersection,V.vertexAlphas=U.vertexAlphas,V.vertexTangents=U.vertexTangents,V.toneMapping=U.toneMapping}function Oh(S,U,V,G,N){U.isScene!==!0&&(U=Mt),A.resetTextureUnits();const re=U.fog,pe=G.isMeshStandardMaterial?U.environment:null,ye=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ds,Me=(G.isMeshStandardMaterial?B:x).get(G.envMap||pe),Ue=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ze=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Se=!!V.morphAttributes.position,et=!!V.morphAttributes.normal,dt=!!V.morphAttributes.color;let _t=oi;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(_t=M.toneMapping);const Yt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,it=Yt!==void 0?Yt.length:0,Te=Re.get(G),Pn=u.state.lights;if(ae===!0&&(be===!0||S!==b)){const cn=S===b&&G.id===T;se.setState(G,S,cn)}let st=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Pn.state.version||Te.outputColorSpace!==ye||N.isBatchedMesh&&Te.batching===!1||!N.isBatchedMesh&&Te.batching===!0||N.isBatchedMesh&&Te.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Te.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Te.instancing===!1||!N.isInstancedMesh&&Te.instancing===!0||N.isSkinnedMesh&&Te.skinning===!1||!N.isSkinnedMesh&&Te.skinning===!0||N.isInstancedMesh&&Te.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Te.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Te.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Te.instancingMorph===!1&&N.morphTexture!==null||Te.envMap!==Me||G.fog===!0&&Te.fog!==re||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==se.numPlanes||Te.numIntersection!==se.numIntersection)||Te.vertexAlphas!==Ue||Te.vertexTangents!==ze||Te.morphTargets!==Se||Te.morphNormals!==et||Te.morphColors!==dt||Te.toneMapping!==_t||Te.morphTargetsCount!==it)&&(st=!0):(st=!0,Te.__version=G.version);let fn=Te.currentProgram;st===!0&&(fn=Ws(G,U,N));let Ii=!1,Kt=!1,gs=!1;const xt=fn.getUniforms(),Sn=Te.uniforms;if(Ce.useProgram(fn.program)&&(Ii=!0,Kt=!0,gs=!0),G.id!==T&&(T=G.id,Kt=!0),Ii||b!==S){Ce.buffers.depth.getReversed()?(ue.copy(S.projectionMatrix),ku(ue),zu(ue),xt.setValue(F,"projectionMatrix",ue)):xt.setValue(F,"projectionMatrix",S.projectionMatrix),xt.setValue(F,"viewMatrix",S.matrixWorldInverse);const qn=xt.map.cameraPosition;qn!==void 0&&qn.setValue(F,Fe.setFromMatrixPosition(S.matrixWorld)),je.logarithmicDepthBuffer&&xt.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&xt.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Kt=!0,gs=!0)}if(N.isSkinnedMesh){xt.setOptional(F,N,"bindMatrix"),xt.setOptional(F,N,"bindMatrixInverse");const cn=N.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),xt.setValue(F,"boneTexture",cn.boneTexture,A))}N.isBatchedMesh&&(xt.setOptional(F,N,"batchingTexture"),xt.setValue(F,"batchingTexture",N._matricesTexture,A),xt.setOptional(F,N,"batchingIdTexture"),xt.setValue(F,"batchingIdTexture",N._indirectTexture,A),xt.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&xt.setValue(F,"batchingColorTexture",N._colorsTexture,A));const _s=V.morphAttributes;if((_s.position!==void 0||_s.normal!==void 0||_s.color!==void 0)&&Ie.update(N,V,fn),(Kt||Te.receiveShadow!==N.receiveShadow)&&(Te.receiveShadow=N.receiveShadow,xt.setValue(F,"receiveShadow",N.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(Sn.envMap.value=Me,Sn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&U.environment!==null&&(Sn.envMapIntensity.value=U.environmentIntensity),Kt&&(xt.setValue(F,"toneMappingExposure",M.toneMappingExposure),Te.needsLights&&kh(Sn,gs),re&&G.fog===!0&&de.refreshFogUniforms(Sn,re),de.refreshMaterialUniforms(Sn,G,Y,K,u.state.transmissionRenderTarget[S.id]),yr.upload(F,tl(Te),Sn,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(yr.upload(F,tl(Te),Sn,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&xt.setValue(F,"center",N.center),xt.setValue(F,"modelViewMatrix",N.modelViewMatrix),xt.setValue(F,"normalMatrix",N.normalMatrix),xt.setValue(F,"modelMatrix",N.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const cn=G.uniformsGroups;for(let qn=0,$n=cn.length;qn<$n;qn++){const il=cn[qn];D.update(il,fn),D.bind(il,fn)}}return fn}function kh(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function zh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,U,V){Re.get(S.texture).__webglTexture=U,Re.get(S.depthTexture).__webglTexture=V;const G=Re.get(S);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){const V=Re.get(S);V.__webglFramebuffer=U,V.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,V=0){I=S,C=U,R=V;let G=!0,N=null,re=!1,pe=!1;if(S){const Me=Re.get(S);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(F.FRAMEBUFFER,null),G=!1;else if(Me.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Me.__hasExternalTextures)A.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Se=S.depthTexture;if(Me.__boundDepthTexture!==Se){if(Se!==null&&Re.has(Se)&&(S.width!==Se.image.width||S.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Ue=S.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(pe=!0);const ze=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?N=ze[U][V]:N=ze[U],re=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?N=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(ze)?N=ze[V]:N=ze,P.copy(S.viewport),W.copy(S.scissor),z=S.scissorTest}else P.copy(we).multiplyScalar(Y).floor(),W.copy(We).multiplyScalar(Y).floor(),z=ct;if(Ce.bindFramebuffer(F.FRAMEBUFFER,N)&&G&&Ce.drawBuffers(S,N),Ce.viewport(P),Ce.scissor(W),Ce.setScissorTest(z),re){const Me=Re.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Me.__webglTexture,V)}else if(pe){const Me=Re.get(S.texture),Ue=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,V||0,Ue)}T=-1},this.readRenderTargetPixels=function(S,U,V,G,N,re,pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){Ce.bindFramebuffer(F.FRAMEBUFFER,ye);try{const Me=S.texture,Ue=Me.format,ze=Me.type;if(!je.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!je.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-G&&V>=0&&V<=S.height-N&&F.readPixels(U,V,G,N,He.convert(Ue),He.convert(ze),re)}finally{const Me=I!==null?Re.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(F.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(S,U,V,G,N,re,pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){const Me=S.texture,Ue=Me.format,ze=Me.type;if(!je.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!je.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-G&&V>=0&&V<=S.height-N){Ce.bindFramebuffer(F.FRAMEBUFFER,ye);const Se=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.bufferData(F.PIXEL_PACK_BUFFER,re.byteLength,F.STREAM_READ),F.readPixels(U,V,G,N,He.convert(Ue),He.convert(ze),0);const et=I!==null?Re.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(F.FRAMEBUFFER,et);const dt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ou(F,dt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Se),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,re),F.deleteBuffer(Se),F.deleteSync(dt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,V=0){S.isTexture!==!0&&(Es("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);const G=Math.pow(2,-V),N=Math.floor(S.image.width*G),re=Math.floor(S.image.height*G),pe=U!==null?U.x:0,ye=U!==null?U.y:0;A.setTexture2D(S,0),F.copyTexSubImage2D(F.TEXTURE_2D,V,0,0,pe,ye,N,re),Ce.unbindTexture()},this.copyTextureToTexture=function(S,U,V=null,G=null,N=0){S.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,S=arguments[1],U=arguments[2],N=arguments[3]||0,V=null);let re,pe,ye,Me,Ue,ze,Se,et,dt;const _t=S.isCompressedTexture?S.mipmaps[N]:S.image;V!==null?(re=V.max.x-V.min.x,pe=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Me=V.min.x,Ue=V.min.y,ze=V.isBox3?V.min.z:0):(re=_t.width,pe=_t.height,ye=_t.depth||1,Me=0,Ue=0,ze=0),G!==null?(Se=G.x,et=G.y,dt=G.z):(Se=0,et=0,dt=0);const Yt=He.convert(U.format),it=He.convert(U.type);let Te;U.isData3DTexture?(A.setTexture3D(U,0),Te=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Te=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Te=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const Pn=F.getParameter(F.UNPACK_ROW_LENGTH),st=F.getParameter(F.UNPACK_IMAGE_HEIGHT),fn=F.getParameter(F.UNPACK_SKIP_PIXELS),Ii=F.getParameter(F.UNPACK_SKIP_ROWS),Kt=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,_t.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,_t.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Me),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ue),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ze);const gs=S.isDataArrayTexture||S.isData3DTexture,xt=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Sn=Re.get(S),_s=Re.get(U),cn=Re.get(Sn.__renderTarget),qn=Re.get(_s.__renderTarget);Ce.bindFramebuffer(F.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,qn.__webglFramebuffer);for(let $n=0;$n<ye;$n++)gs&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,N,ze+$n),S.isDepthTexture?(xt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,N,dt+$n),F.blitFramebuffer(Me,Ue,re,pe,Se,et,re,pe,F.DEPTH_BUFFER_BIT,F.NEAREST)):xt?F.copyTexSubImage3D(Te,N,Se,et,dt+$n,Me,Ue,re,pe):F.copyTexSubImage2D(Te,N,Se,et,dt+$n,Me,Ue,re,pe);Ce.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else xt?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(Te,N,Se,et,dt,re,pe,ye,Yt,it,_t.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,N,Se,et,dt,re,pe,ye,Yt,_t.data):F.texSubImage3D(Te,N,Se,et,dt,re,pe,ye,Yt,it,_t):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,Se,et,re,pe,Yt,it,_t.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,Se,et,_t.width,_t.height,Yt,_t.data):F.texSubImage2D(F.TEXTURE_2D,N,Se,et,re,pe,Yt,it,_t);F.pixelStorei(F.UNPACK_ROW_LENGTH,Pn),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,st),F.pixelStorei(F.UNPACK_SKIP_PIXELS,fn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ii),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt),N===0&&U.generateMipmaps&&F.generateMipmap(Te),Ce.unbindTexture()},this.copyTextureToTexture3D=function(S,U,V=null,G=null,N=0){return S.isTexture!==!0&&(Es("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,G=arguments[1]||null,S=arguments[2],U=arguments[3],N=arguments[4]||0),Es('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,V,G,N)},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ce.unbindTexture()},this.resetState=function(){C=0,R=0,I=null,Ce.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}class Nr{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new Nr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Fr extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class K0 extends Wt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,g=(a-h)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new L,s=[],r=[],a=[],o=new L,l=new yt;for(let g=0;g<=e;g++){const _=g/e;s[g]=this.getTangentAt(_,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(zt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(l.makeRotationAxis(o,_))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(zt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],g*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qc extends Yn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,g=c-this.aY;l=f*h-g*d+this.aX,c=f*d+g*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Z0 extends Qc{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wo(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,g*=h,s(a,o,f,g)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const dr=new L,Ma=new wo,Sa=new wo,ba=new wo;class eh extends Yn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(dr.subVectors(s[0],s[1]).add(s[0]),c=dr);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dr),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),g),y=Math.pow(d.distanceToSquared(f),g),m=Math.pow(f.distanceToSquared(h),g);y<1e-4&&(y=1),_<1e-4&&(_=y),m<1e-4&&(m=y),Ma.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,y,m),Sa.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,y,m),ba.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,y,m)}else this.curveType==="catmullrom"&&(Ma.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Sa.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ba.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Ma.calc(l),Sa.calc(l),ba.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nc(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Q0(n,e){const t=1-n;return t*t*e}function eg(n,e){return 2*(1-n)*n*e}function tg(n,e){return n*n*e}function As(n,e,t,i){return Q0(n,e)+eg(n,t)+tg(n,i)}function ng(n,e){const t=1-n;return t*t*t*e}function ig(n,e){const t=1-n;return 3*t*t*n*e}function sg(n,e){return 3*(1-n)*n*n*e}function rg(n,e){return n*n*n*e}function Rs(n,e,t,i,s){return ng(n,e)+ig(n,t)+sg(n,i)+rg(n,s)}class ag extends Yn{constructor(e=new Ae,t=new Ae,i=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ae){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class og extends Yn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Rs(e,s.x,r.x,a.x,o.x),Rs(e,s.y,r.y,a.y,o.y),Rs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lg extends Yn{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class cg extends Yn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hg extends Yn{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(As(e,s.x,r.x,a.x),As(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends Yn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(As(e,s.x,r.x,a.x),As(e,s.y,r.y,a.y),As(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ug extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(nc(o,l.x,c.x,h.x,d.x),nc(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}}var dg=Object.freeze({__proto__:null,ArcCurve:Z0,CatmullRomCurve3:eh,CubicBezierCurve:ag,CubicBezierCurve3:og,EllipseCurve:Qc,LineCurve:lg,LineCurve3:cg,QuadraticBezierCurve:hg,QuadraticBezierCurve3:th,SplineCurve:ug});class Er extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const g=i+d/t*s;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(o,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Er(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ks extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],g=[];let _=0;const y=[],m=i/2;let u=0;w(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(g,2));function w(){const M=new L,k=new L;let C=0;const R=(t-e)/i;for(let I=0;I<=r;I++){const T=[],b=I/r,P=b*(t-e)+e;for(let W=0;W<=s;W++){const z=W/s,q=z*l+o,O=Math.sin(q),H=Math.cos(q);k.x=P*O,k.y=-b*i+m,k.z=P*H,d.push(k.x,k.y,k.z),M.set(O,R,H).normalize(),f.push(M.x,M.y,M.z),g.push(z,1-b),T.push(_++)}y.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const b=y[T][I],P=y[T+1][I],W=y[T+1][I+1],z=y[T][I+1];(e>0||T!==0)&&(h.push(b,P,z),C+=3),(t>0||T!==r-1)&&(h.push(P,W,z),C+=3)}c.addGroup(u,C,0),u+=C}function E(M){const k=_,C=new Ae,R=new L;let I=0;const T=M===!0?e:t,b=M===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,m*b,0),f.push(0,b,0),g.push(.5,.5),_++;const P=_;for(let W=0;W<=s;W++){const q=W/s*l+o,O=Math.cos(q),H=Math.sin(q);R.x=T*H,R.y=m*b,R.z=T*O,d.push(R.x,R.y,R.z),f.push(0,b,0),C.x=O*.5+.5,C.y=H*.5*b+.5,g.push(C.x,C.y),_++}for(let W=0;W<s;W++){const z=k+W,q=P+W;M===!0?h.push(q,q+1,z):h.push(q+1,q,z),I+=3}c.addGroup(u,I,M===!0?1:2),u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Or extends ks{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Or(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends on{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const f=(t-e)/s,g=new L,_=new Ae;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){const u=r+m/i*a;g.x=d*Math.cos(u),g.y=d*Math.sin(u),l.push(g.x,g.y,g.z),c.push(0,0,1),_.x=(g.x/t+1)/2,_.y=(g.y/t+1)/2,h.push(_.x,_.y)}d+=f}for(let y=0;y<s;y++){const m=y*(i+1);for(let u=0;u<i;u++){const w=u+m,E=w,M=w+i+1,k=w+i+2,C=w+1;o.push(E,M,C),o.push(M,k,C)}}this.setIndex(o),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ao extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new L,f=new L,g=[],_=[],y=[],m=[];for(let u=0;u<=i;u++){const w=[],E=u/i;let M=0;u===0&&a===0?M=.5/t:u===i&&l===Math.PI&&(M=-.5/t);for(let k=0;k<=t;k++){const C=k/t;d.x=-e*Math.cos(s+C*r)*Math.sin(a+E*o),d.y=e*Math.cos(a+E*o),d.z=e*Math.sin(s+C*r)*Math.sin(a+E*o),_.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(C+M,1-E),w.push(c++)}h.push(w)}for(let u=0;u<i;u++)for(let w=0;w<t;w++){const E=h[u][w+1],M=h[u][w],k=h[u+1][w],C=h[u+1][w+1];(u!==0||a>0)&&g.push(E,M,C),(u!==i-1||l<Math.PI)&&g.push(M,k,C)}this.setIndex(g),this.setAttribute("position",new vt(_,3)),this.setAttribute("normal",new vt(y,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ui extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,d=new L,f=new L;for(let g=0;g<=i;g++)for(let _=0;_<=s;_++){const y=_/s*r,m=g/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(g/i)}for(let g=1;g<=i;g++)for(let _=1;_<=s;_++){const y=(s+1)*g+_-1,m=(s+1)*(g-1)+_-1,u=(s+1)*(g-1)+_,w=(s+1)*g+_;a.push(y,m,w),a.push(m,u,w)}this.setIndex(a),this.setAttribute("position",new vt(o,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ui(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ro extends on{constructor(e=new th(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new Ae;let h=new L;const d=[],f=[],g=[],_=[];y(),this.setIndex(_),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(g,2));function y(){for(let E=0;E<t;E++)m(E);m(r===!1?t:0),w(),u()}function m(E){h=e.getPointAt(E/t,h);const M=a.normals[E],k=a.binormals[E];for(let C=0;C<=s;C++){const R=C/s*Math.PI*2,I=Math.sin(R),T=-Math.cos(R);l.x=T*M.x+I*k.x,l.y=T*M.y+I*k.y,l.z=T*M.z+I*k.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,d.push(o.x,o.y,o.z)}}function u(){for(let E=1;E<=t;E++)for(let M=1;M<=s;M++){const k=(s+1)*(E-1)+(M-1),C=(s+1)*E+(M-1),R=(s+1)*E+M,I=(s+1)*(E-1)+M;_.push(k,C,I),_.push(C,R,I)}}function w(){for(let E=0;E<=t;E++)for(let M=0;M<=s;M++)c.x=E/t,c.y=M/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ro(new dg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Pi extends Os{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kr extends Nt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class zr extends kr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ea=new yt,ic=new L,sc=new L;class nh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eo,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(ic),sc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sc),t.updateMatrixWorld(),Ea.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ea),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ea)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rc=new yt,bs=new L,Ta=new L;class fg extends nh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),bs.setFromMatrixPosition(e.matrixWorld),i.position.copy(bs),Ta.copy(i.position),Ta.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ta),i.updateMatrixWorld(),s.makeTranslation(-bs.x,-bs.y,-bs.z),rc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc)}}class Co extends kr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class pg extends nh{constructor(){super(new qc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ih extends kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new pg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class sh extends kr{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:go}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=go);const ne={leeStart:{x:-13,z:13,yaw:.35,pitch:-.04},yuliaStart:{x:13,z:13,yaw:-.35,pitch:-.04},leeFlag:{x:-9,z:-6},yuliaFlag:{x:9,z:-6},centre:{x:0,z:-12},gate:{x:0,z:-21},gateLee:{x:-2.4,z:-21},gateYulia:{x:2.4,z:-21},river:{x:16.5,z:3}},ws={x:[-24,24],z:[-26,17]},mg={x:[-5.6,5.6],z:[-4.2,4.6]},Dt={floor:{x:-2.6,z:-1.4},boxes:{x:4.4,z:-2.9},chairs:{x:-4,z:-2.7},tray:{x:-3.1,z:-2.4},lamp:{x:4,z:2},soup:{x:2.2,z:3},jar:{x:.9,z:-3.5},window:{x:-4.9,z:.2},records:{x:3.4,z:-3.6},mug:{x:-1.4,z:1.6},phone:{x:.4,z:1.1}},Po={x:0,z:3.4,yaw:0,pitch:-.05},gg={x:[-5.6,5.6],z:[-4.2,4.6]},Et={plants:{x:-4.3,z:-2.9},kitten:{x:1.7,z:.1},scarf:{x:4.3,z:-2.6},garland:{x:0,z:-3.3},passport:{x:1.6,z:2.5},airportlist:{x:.9,z:2.5},window:{x:-5,z:.3},radiator:{x:-2.2,z:-3.7},phone:{x:.2,z:1.1},teacup:{x:-.9,z:1.6}},Lo={x:0,z:3.4,yaw:0,pitch:-.05},_g={x:[-19,19],z:[-2.5,11]},Br={x:[-19,19],z:[-13,11]},Vn={x:0,z:-10.5},fr=-13.5,rh={x:0,z:9.5,yaw:0,pitch:-.03},xg=3812147;function Ut(n,e=.85,t={}){return new Pi({color:n,roughness:e,metalness:.02,...t})}function ie(n,e,t,i,s=0,r=0,a=0,o=.85){const l=new Ne(new ps(n,e,t),Ut(i,o));return l.position.set(s,r,a),l}function Ge(n,e,t,i,s=0,r=0,a=0,o=18){const l=new Ne(new ks(n,e,t,o),Ut(i));return l.position.set(s,r,a),l}function ft(n,e,t=0,i=0,s=0){const r=new Ne(new Ao(n,20,16),Ut(e,.7));return r.position.set(t,i,s),r}function Gn(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new K0(i);return s.colorSpace=jt,s.anisotropy=4,s}function rn(n,e,t=4,i=1.1,s="#241d33",r="#ffe6b8"){const a=Gn(1024,280,(l,c,h)=>{l.fillStyle=s,l.fillRect(0,0,c,h),l.strokeStyle=r,l.lineWidth=10,l.strokeRect(14,14,c-28,h-28),l.fillStyle=r,l.textAlign="center",l.textBaseline="middle",l.font="900 92px system-ui,sans-serif",l.fillText(n,c/2,e?h/2-34:h/2),e&&(l.font="700 52px system-ui,sans-serif",l.fillStyle="#ffffffd9",l.fillText(e,c/2,h/2+76))});return new Ne(new Ct(t,i),new Bt({map:a,transparent:!1}))}function Io(n,e,t=!1){return Gn(512,512,(i,s,r)=>{if(i.fillStyle=n,i.fillRect(0,0,s,r),t){i.strokeStyle="rgba(58,38,24,.45)",i.lineWidth=4;for(let a=0;a<=4;a++)i.beginPath(),i.moveTo(0,a*128),i.lineTo(s,a*128),i.stroke();i.fillStyle="rgba(255,240,200,.10)";for(let a=0;a<60;a++)i.fillRect(a*67%s,a*41%r,46,5)}else{i.fillStyle=e;for(let a=0;a<900;a++)i.globalAlpha=.05+a*7%10/120,i.beginPath(),i.arc((a*173+41)%s,(a*97+13)%r,1+a%4,0,7),i.fill();i.globalAlpha=1}})}function Do(n,e=1,t=1,i=.95){const s=n.clone();return s.needsUpdate=!0,s.wrapS=s.wrapT=Mr,s.repeat.set(e,t),new Pi({map:s,roughness:i})}function ah(n){return Gn(512,384,(e,t,i)=>{if(n==="leith"){const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#31405e"),s.addColorStop(1,"#101827"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#0c1220";for(const[r,a,o]of[[0,110,190],[95,80,140],[175,120,215],[300,90,160],[395,120,230]])e.fillRect(r,i-o,a,o);e.fillStyle="#ffd98c";for(let r=0;r<70;r++)e.fillRect((r*53+20)%t,120+r*37%190,7,10);e.strokeStyle="rgba(190,220,255,.75)",e.lineWidth=2;for(let r=0;r<110;r++){const a=r*47%t,o=r*71%i;e.beginPath(),e.moveTo(a,o),e.lineTo(a-22,o+30),e.stroke()}e.fillStyle="#ffe6b8",e.font="900 30px system-ui",e.textAlign="center",e.fillText("LEITH · RAIN",t/2,38)}else{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#bcd9ee"),s.addColorStop(.55,"#e8f3fb"),s.addColorStop(1,"#8fb4cc"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#ffffffd9",e.beginPath(),e.ellipse(t/2,i*.72,280,60,0,0,7),e.fill(),e.fillStyle="#dfeef8",e.beginPath(),e.ellipse(t/2,i*.78,300,55,0,0,7),e.fill(),e.strokeStyle="rgba(120,160,190,.6)",e.lineWidth=3;for(let r=0;r<7;r++)e.beginPath(),e.moveTo(40,i*.66+r*10),e.lineTo(t-40,i*.66+r*10),e.stroke();e.fillStyle="#5f87a3",e.font="900 30px system-ui",e.textAlign="center",e.fillText("ANGARA · MIST",t/2,40),e.fillStyle="#ffffff";for(let r=0;r<40;r++)e.beginPath(),e.arc(r*61%t,r*43%150,3,0,7),e.fill()}e.strokeStyle="rgba(255,255,255,.35)",e.lineWidth=6,e.strokeRect(8,8,t-16,i-16)})}function ri(n="lee",e={}){const t=new De,i=e.coat??(n==="lee"?3104058:9059149),s=e.trousers??3553629,r=e.skin??(n==="lee"?14988187:15515812),a=e.hair??(n==="yulia"?3023132:4863016);t.add(ie(.17,.62,.2,s,-.13,.38,0)),t.add(ie(.17,.62,.2,s,.13,.38,0)),t.add(ie(.22,.12,.3,4863016,-.13,.06,.04)),t.add(ie(.22,.12,.3,4863016,.13,.06,.04)),n==="yulia"&&e.longHair!==!1&&t.add(ie(.4,.62,.1,a,0,1.32,-.14));const o=Ge(.26,.34,.78,i,0,1.02,0,20);t.add(o);const l=Ge(.06,.055,.58,i,-.34,1.08,0,12);l.rotation.z=.16,t.add(l);const c=Ge(.06,.055,.58,i,.34,1.08,0,12);if(c.rotation.z=-.16,t.add(c),t.add(ft(.075,r,-.39,.78,0)),t.add(ft(.075,r,.39,.78,0)),e.wave&&(l.rotation.z=2.5,l.position.set(-.42,1.52,0)),e.scarf){const h=new Ne(new ui(.17,.06,10,20),Ut(e.scarf));h.rotation.x=Math.PI/2,h.position.y=1.44,t.add(h),t.add(ie(.13,.3,.05,e.scarf,.16,1.28,.3))}else n==="lee"&&t.add(ie(.2,.3,.05,14274488,0,1.3,.28));if(e.backpack){const h=e.backpack==="battered"?9676745:e.backpack;t.add(ie(.14,.52,.12,h,-.3,1.08,.08)),t.add(ie(.14,.52,.12,h,.3,1.08,.08));const d=ie(.46,.6,.2,h,0,1.08,-.3);if(t.add(d),e.backpack==="battered"){const f=ie(.18,.14,.03,12802936,-.1,.95,-.41);t.add(f);const g=ie(.34,.07,.03,15918e3,.02,1.22,-.41);g.rotation.z=.5,t.add(g);const _=ie(.16,.12,.03,12802936,0,1.02,.35);t.add(_)}}if(t.add(ft(.21,r,0,1.62,0)),e.hat){const h=Ge(.3,.3,.05,e.hat,0,1.76,0,20);t.add(h),t.add(Ge(.19,.21,.18,e.hat,0,1.87,0,20)),t.add(ft(.07,e.bobble||15918024,0,2,0))}else if(!e.helmet){const h=ft(.22,a,0,1.68,-.03);h.scale.set(1,.72,1),t.add(h),n==="lee"&&t.add(ft(.09,a,.1,1.8,.08))}if(e.helmet){const h=ft(.24,9411504,0,1.66,0);h.scale.set(1,.75,1),t.add(h);const d=Ge(.26,.26,.05,e.shield||3112271,-.42,1.05,.18,24);d.rotation.x=Math.PI/2,d.rotation.z=.4,t.add(d)}if(e.suitcase){t.add(ie(.42,.58,.18,e.suitcase,.52,.34,.1));const h=ie(.24,.05,.05,xg,.52,.72,.1);t.add(h)}return t.userData.parts={armL:l,armR:c},t}function vg(){const n=new De,e=ft(.3,15249528,0,.22,0);e.scale.set(1.25,.8,1),n.add(e);const t=ft(.24,15912862,0,.46,.16);n.add(t);for(const r of[-1,1]){const a=new Ne(new Or(.1,.18,4),Ut(15249528));a.position.set(r*.16,.66,.14),a.rotation.y=Math.PI/4,n.add(a);const o=ft(.09,15912862,r*.18,.1,.28);o.scale.set(1,.6,1.3),n.add(o)}const i=new Ne(new ui(.2,.045,8,16,Math.PI*1.2),Ut(14259802));i.position.set(.4,.3,-.05),i.rotation.set(.4,.4,-.8),n.add(i),n.userData.tail=i,n.userData.head=t;const s=Ge(.48,.52,.12,12802936,0,.05,0,24);return n.add(s),n}function ac(n,e,t="stripe"){const i=new De,s=Ge(n,n,.06,e,0,0,0,28);s.rotation.x=Math.PI/2,i.add(s);const r=new Ne(new ui(n*.99,n*.09,8,28),Ut(6113858));if(i.add(r),t==="heart"){const a=Gn(128,128,l=>{l.fillStyle="#fff3d6",l.font="900 92px system-ui",l.textAlign="center",l.textBaseline="middle",l.fillText("♥",64,70)}),o=new Ne(new Ct(n*1.3,n*1.3),new Bt({map:a,transparent:!0}));o.position.z=.05,i.add(o)}else{const a=ie(n*1.5,n*.18,.02,3812147,0,0,.05);i.add(a)}return i}function oc(n,e){const t=new De;t.add(Ge(.05,.06,2.6,6113858,0,1.3,0,10));const i=ie(1.15,.65,.04,n,.6,2.2,0);t.add(i);const s=rn(e,"",1.1,.34,"#ffffff","#3a2b33");s.position.set(.62,2.2,.05),t.add(s),t.add(ft(.09,16770744,0,2.66,0));const r=new Ne(new ls(1.7,2,40),new Bt({color:16771496,transparent:!0,opacity:.85,side:nn}));return r.rotation.x=-Math.PI/2,r.position.y=.03,t.add(r),t.userData.ring=r,t}function yg(n=1){const e=new De;e.add(Ge(.09*n,.13*n,.9*n,7031860,0,.45*n,0,10)),e.add(ft(.75*n,6130267,0,1.5*n,0)),e.add(ft(.5*n,7315557,-.4*n,1.25*n,.15*n)),e.add(ft(.45*n,7315557,.42*n,1.3*n,-.1*n));for(const[t,i,s]of[[-.3,1.7,.4],[.25,1.95,.3],[.4,1.45,.45]])e.add(ft(.07*n,15247544,t*n,i*n,s*n));return e}function Mg(){const n=new De;n.add(ft(.26,8101979,0,.3,0));for(const e of[-1,1]){const t=new Ne(new Or(.09,.3,6),Ut(8101979));t.position.set(e*.18,.58,0),t.rotation.z=-e*.5,n.add(t)}return n.add(ft(.045,2102819,-.09,.34,.23)),n.add(ft(.045,2102819,.09,.34,.23)),n}function oh(n,e,t,i,s){const r=new De,a=new Ne(new Ct(n,e),Do(s,n/2.4,e/2.4));a.rotation.x=-Math.PI/2,r.add(a);const o=new Ne(new Ct(n,e),Ut(15919320));o.rotation.x=Math.PI/2,o.position.y=t,r.add(o);const l=(c,h,d,f)=>{const g=new Ne(new Ct(c,t),Ut(i));g.position.set(h,t/2,d),g.rotation.y=f,r.add(g)};return l(n,0,-e/2,0),l(n,0,e/2,Math.PI),l(e,-n/2,0,Math.PI/2),l(e,n/2,0,-Math.PI/2),r.add(ie(n,.14,.05,9071178,0,.07,-e/2+.03)),r.add(ie(n,.05,.04,9071178,0,t-.35,-e/2+.03)),r}function lh(n,e=1.9,t=1.5){const i=new De,s=new Ne(new Ct(e,t),new Bt({map:n}));return i.add(s),i.add(ie(e+.16,.09,.08,15919320,0,t/2+.04,.03)),i.add(ie(e+.16,.09,.08,15919320,0,-t/2-.04,.03)),i.add(ie(.09,t,.08,15919320,-e/2-.04,0,.03)),i.add(ie(.09,t,.08,15919320,e/2+.04,0,.03)),i.add(ie(.06,t,.05,15919320,0,0,.03)),i.add(ie(e,.06,.05,15919320,0,0,.03)),i}function ch(n){const e=new De;e.add(ie(1.7,.08,.8,9070668,0,.78,0));for(const[s,r]of[[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]])e.add(ie(.08,.78,.08,6113843,s,.39,r));const t=new De;t.add(ie(.34,.62,.04,2102819,0,0,0));const i=new Ne(new Ct(.3,.56),new Bt({map:n}));return i.position.z=.025,t.add(i),t.position.set(.25,1.12,-.1),t.rotation.x=-.22,t.rotation.y=-.35,e.add(t),e.add(ie(.5,.06,.5,3880277,-.45,.86,.05)),e.add(ie(.44,.05,.44,12802936,-.45,.92,.05)),e.add(Ge(.09,.08,.14,15918024,-.05,.9,.22,16)),e.userData.phone=t,e.userData.screen=i,e}function Ps(n="lee",e="idle"){return Gn(256,480,(t,i,s)=>{t.fillStyle=n==="lee"?"#20331f":"#331f2c",t.fillRect(0,0,i,s);const r=n==="lee";if(t.fillStyle=r?"#e4b39b":"#ecc0a4",t.beginPath(),t.arc(i/2,168,72,0,7),t.fill(),t.fillStyle=r?"#4a3428":"#2e211c",t.beginPath(),t.arc(i/2,140,74,Math.PI,0),t.fill(),r||t.fillRect(i/2-78,120,156,150),t.fillStyle="#201623",t.beginPath(),t.arc(i/2-26,168,7,0,7),t.fill(),t.beginPath(),t.arc(i/2+26,168,7,0,7),t.fill(),t.strokeStyle="#8b4c54",t.lineWidth=5,t.beginPath(),t.arc(i/2,186,26,.15*Math.PI,.85*Math.PI),t.stroke(),r){t.fillStyle="#a86a4a";for(const[a,o]of[[-20,182],[-8,188],[6,184],[18,190]])t.beginPath(),t.arc(i/2+a,o,2.4,0,7),t.fill()}t.fillStyle=r?"#2f5d3a":"#8a3b4d",t.fillRect(i/2-62,244,124,110),t.fillStyle="#fff7ee",t.textAlign="center",t.font="900 30px system-ui",t.fillText(r?"Lee":"Yulia",i/2,392),t.font="700 22px system-ui",t.fillStyle="#ffe0a1",t.fillText(e==="call"?"● VIDEO CALL · 00:10 / 08:10":r?"00:10 · Scotland":"08:10 · Irkutsk",i/2,426),e==="call"&&(t.fillStyle="#ff5b7a",t.beginPath(),t.arc(i/2,448,13,0,7),t.fill())})}function Sg(){const n=new Fr;n.background=new Ye(10470361),n.fog=new Nr(11061465,34,85),n.add(new zr(14676735,7178839,1.05));const e=new ih(16770744,1.5);e.position.set(14,26,10),n.add(e);const t={},i=new Ne(new Ct(64,56),Do(Io("#7fa463","#eaf5c8"),10,9));i.rotation.x=-Math.PI/2,i.position.set(0,0,-4),n.add(i);const s=[new L(0,.02,16),new L(-2,.02,4),new L(2,.02,-6),new L(0,.02,-13),new L(0,.02,-22)],r=new Ne(new Ro(new eh(s),32,1.15,6,!1),Ut(14271645));r.scale.y=.12,n.add(r);const a=new Ne(new Er(3.4,36),Ut(8369865,.25));a.rotation.x=-Math.PI/2,a.position.set(ne.river.x+2.4,.03,ne.river.z),n.add(a);const o=new Ne(new Er(2.2,32),Ut(11130596,.25));o.rotation.x=-Math.PI/2,o.position.set(ne.river.x+3.4,.045,ne.river.z-1),n.add(o);for(let m=0;m<9;m++){const u=m/9*Math.PI*1.5+.4,w=ft(.16+m%3*.07,m%2?13350298:11048056,ne.river.x+2.4+Math.cos(u)*3.5,.1,ne.river.z+Math.sin(u)*3.5);w.scale.y=.55,n.add(w)}const l=rn("SHORE","~ a pocket for Yulia ~",2.6,.7,"#3d5a4a","#ffffff");l.position.set(ne.river.x-1.4,1.5,ne.river.z-1.6),l.rotation.y=-.6,n.add(l),t.leeFlag=oc(3112271,"LEE"),t.leeFlag.position.set(ne.leeFlag.x,0,ne.leeFlag.z),n.add(t.leeFlag),t.yuliaFlag=oc(12802936,"YULIA"),t.yuliaFlag.position.set(ne.yuliaFlag.x,0,ne.yuliaFlag.z),n.add(t.yuliaFlag);const c=new Ne(new ls(1.9,2.2,48),new Bt({color:16774102,transparent:!0,opacity:.95,side:nn}));c.rotation.x=-Math.PI/2,c.position.set(ne.centre.x,.04,ne.centre.z),n.add(c),t.centreRing=c;const h=rn("BACK TO BACK","spina k spine",2.8,.75,"#5d4a42","#ffe9a8");h.position.set(ne.centre.x,1.4,ne.centre.z-2.6),n.add(h);const d=new De;d.position.set(ne.gate.x,0,ne.gate.z),d.add(ie(.45,3.1,.45,8215112,-1.7,1.55,0)),d.add(ie(.45,3.1,.45,8215112,1.7,1.55,0)),d.add(ie(3.9,.5,.45,9070668,0,3.15,0));const f=rn("PEACE SHIELDS","",3.2,.8);f.position.set(0,3.15,.26),d.add(f);const g=ac(.62,15918024,"heart");g.position.set(-1.1,1.9,.3),d.add(g);const _=ac(.62,15918024,"heart");_.position.set(1.1,1.9,.3),d.add(_),t.gateShields=[g,_],n.add(d);for(const[m,u,w]of[[-17,-4,12802936],[18,-5,5873310],[-19,7,14263361]]){const E=new De;E.position.set(m,0,u);const M=new Ne(new ks(.01,1.5,1.7,4,1),Ut(w));M.rotation.y=Math.PI/4,M.position.y=.85,M.scale.z=1.5,E.add(M),E.add(ie(.7,1,.08,2760984,0,.5,.95)),n.add(E)}for(const[m,u,w]of[[-20,-14,1.5],[20,-16,1.7],[-21,2,1.2],[21,9,1.3],[-8,-19,1.1],[9,-20,1.2],[-16,14,1.4],[17,14,1.5]]){const E=yg(w);E.position.set(m,0,u),n.add(E)}for(let m=0;m<26;m++){const u=-22+m*37%44,w=-22+m*53%38,E=ft(.09,m%3?15247544:16771496,u,.16,w);n.add(E),n.add(Ge(.02,.02,.18,4880957,u,.08,w,6))}for(const[m,u,w]of[[-26,-34,12],[4,-40,16],[28,-34,11]]){const E=ft(w,8232586,m,-w*.55,u);E.scale.y=.62,n.add(E)}t.leeLeader=ri("lee",{helmet:!0,shield:3112271}),n.add(t.leeLeader),t.yuliaLeader=ri("yulia",{helmet:!0,shield:12802936,scarf:12729166}),n.add(t.yuliaLeader),t.leeFollowers=[],t.yuliaFollowers=[];for(let m=0;m<4;m++){const u=ri("lee",{helmet:!0,shield:3112271});u.scale.setScalar(.82),n.add(u),t.leeFollowers.push(u);const w=ri("yulia",{helmet:!0,shield:12802936});w.scale.setScalar(.82),n.add(w),t.yuliaFollowers.push(w)}t.gremlins=[];for(let m=0;m<6;m++){const u=Mg();n.add(u),t.gremlins.push(u)}const y=(m=1.9)=>{const u=new Ne(new ls(m-.18,m,44),new Bt({color:16771496,transparent:!0,opacity:.9,side:nn}));return u.rotation.x=-Math.PI/2,u.position.y=.05,n.add(u),u};return t.rings={leeFlag:y(2),yuliaFlag:y(2),gateLee:y(1.7),gateYulia:y(1.7)},t.rings.leeFlag.position.set(ne.leeFlag.x,.05,ne.leeFlag.z),t.rings.yuliaFlag.position.set(ne.yuliaFlag.x,.05,ne.yuliaFlag.z),t.rings.gateLee.position.set(ne.gateLee.x,.05,ne.gateLee.z),t.rings.gateYulia.position.set(ne.gateYulia.x,.05,ne.gateYulia.z),{scene:n,refs:t}}function bg(){const n=new Fr;n.background=new Ye(1909816),n.add(new zr(16769720,3359070,1.5)),n.add(new sh(16771276,.45));const e=new Co(16763274,14,9,1.8);e.position.set(4,1.9,2.9),n.add(e);const t={},i=Io("#7a5638","#fff",!0);t.root=oh(12,9.6,3.1,5925757,i),n.add(t.root);const s=lh(ah("leith"),2,1.6);s.position.set(-5.94,1.75,.2),s.rotation.y=Math.PI/2,n.add(s),t.windowGlow=s;const r=new De;r.position.set(Dt.floor.x,0,Dt.floor.z);for(let z=0;z<5;z++)r.add(ie(2.2,.07,.3,z%2?10122314:9070656,z%2*.3-.15,.08,-.5+z*.28));r.add(ie(1.6,.06,.26,11569752,.5,.16,.75));const a=ie(.5,.1,.3,14271645,-.8,.1,.85);r.add(a),n.add(r),t.boards=r;const o=new De;o.position.set(Dt.boxes.x,0,Dt.boxes.z),o.add(ie(.9,.7,.8,11569752,0,.35,0)),o.add(ie(.75,.6,.7,10122314,.12,1,0)),o.children[1].rotation.y=.3,o.add(ie(.8,.65,.7,13213802,.85,.32,.35));const l=ri("yulia",{coat:11040318,longHair:!1});l.scale.setScalar(.32),l.position.set(.1,1.28,0),l.rotation.x=-.3,o.add(l),n.add(o);const c=new De;c.position.set(-3.4,0,-2.6);for(let z=0;z<3;z++){const q=new De;q.position.set(-.7+z*.15,z*.42,0),q.rotation.y=.28*z,q.add(ie(.55,.06,.5,7031860,0,.45,0)),q.add(ie(.55,.55,.06,8017464,0,.75,-.24));for(const[O,H]of[[-.22,-.2],[.22,-.2],[-.22,.2],[.22,.2]])q.add(ie(.06,.45,.06,4863016,O,.22,H));c.add(q)}c.add(Ge(.55,.55,.06,9070668,.95,.78,.2,24)),c.add(Ge(.06,.06,.75,4863016,.95,.38,.2,10));const h=Ge(.34,.34,.04,14277081,.95,.86,.2,24);c.add(h),c.add(Ge(.08,.07,.12,15918024,.85,.95,.12,14)),c.add(Ge(.08,.07,.12,12802936,1.08,.95,.3,14)),n.add(c),t.cafe=c;const d=new De;d.position.set(3.2,0,3.15),d.add(ie(3.2,.95,.9,7176076,.4,.48,0)),d.add(ie(3.35,.08,1,14271645,.4,.99,0));const f=new De;f.position.set(1.4,1.03,-.15),f.add(Ge(.16,.2,.06,4863016,0,.03,0,16)),f.add(Ge(.035,.035,.55,4863016,0,.3,0,10));const g=Ge(.22,.34,.34,16767372,0,.68,0,20);g.material=new Pi({color:16767372,emissive:9067040,emissiveIntensity:.35,roughness:.7}),f.add(g),d.add(f),t.lampShade=g;const _=new De;_.position.set(-.9,1.03,.05),_.add(Ge(.34,.3,.34,12174540,0,.17,0,22));const y=Ge(.3,.3,.04,14256714,0,.35,0,22);_.add(y);const m=ie(.05,.5,.05,9070668,.22,.5,0);m.rotation.z=-.5,_.add(m),d.add(_),t.soupPot=_,t.spoon=m,n.add(d);const u=new De;u.position.set(Dt.jar.x,0,Dt.jar.z+.35),u.add(ie(2.4,.08,.5,9070668,0,1.25,0)),u.add(ie(2.4,.08,.5,9070668,0,1.85,0));const w=new De;w.position.set(0,1.29,0);const E=Ge(.24,.26,.52,13625589,0,.28,0,24);E.material=new Pi({color:13625589,transparent:!0,opacity:.35,roughness:.15}),w.add(E);const M=Ge(.21,.22,.4,15251581,0,.2,0,20);w.add(M),w.add(Ge(.27,.27,.08,12802936,0,.58,0,24));const k=rn("CHINA JAR","",.62,.2,"#ffe6b8","#5a4230");k.position.set(0,.3,.27),w.add(k),u.add(w),t.jarCoins=M,t.jarGlass=E;for(let z=0;z<5;z++)u.add(ie(.09,.55,.38,[12802936,3104107,14263361,6130267,9059149][z],-.85+z*.13,1.58,0));const C=Ge(.2,.2,.03,2102819,.85,1.58,0,26);C.rotation.x=Math.PI/2-.25,u.add(C),n.add(u);const R=new De;R.position.set(-2.8,0,2.7),R.rotation.y=.5,R.add(ie(2,.45,.85,4873597,0,.45,0)),R.add(ie(2,.7,.2,4281198,0,.9,-.36)),R.add(ie(.22,.6,.85,4873597,-.95,.7,0)),R.add(ie(.22,.6,.85,4873597,.95,.7,0)),R.add(ie(.45,.18,.45,14263361,-.4,.72,.05)),R.add(ie(.45,.18,.45,12802936,.35,.72,.05)),n.add(R);const I=new De;I.position.set(Dt.mug.x,.82,Dt.mug.z),I.add(ie(.9,.08,.6,9070668,0,0,0));for(const[z,q]of[[-.38,-.22],[.38,-.22],[-.38,.22],[.38,.22]])I.add(ie(.06,.8,.06,6113843,z,-.42,q));I.add(Ge(.11,.1,.15,15918024,.1,.12,0,16)),I.add(ie(.4,.06,.32,3880277,-.15,.08,0)),n.add(I);const T=new De;T.position.set(-1.6,2.15,-4.72);const b=rn("00:10","EDINBURGH",1.15,.5,"#ffffff","#2b3a55");b.position.x=-.75,T.add(b);const P=rn("08:10","IRKUTSK",1.15,.5,"#ffffff","#7d2b3f");P.position.x=.75,T.add(P),n.add(T),t.phoneTexLee=Ps("yulia","idle");const W=ch(t.phoneTexLee);return W.position.set(Dt.phone.x,0,Dt.phone.z),W.rotation.y=0,n.add(W),t.desk=W,t.highlightAnchorZ=-4.2,{scene:n,refs:t}}function Eg(){const n=new Fr;n.background=new Ye(2240586),n.add(new zr(14479103,5916210,1.5)),n.add(new sh(16773341,.4));const e=new Co(16757611,12,10,1.8);e.position.set(-2.2,1.4,-3.4),n.add(e);const t={},i=Io("#6d4c34","#fff",!0);t.root=oh(12,9.6,3.1,8227488,i),n.add(t.root);const s=lh(ah("angara"),2.1,1.6);s.position.set(-5.94,1.8,.3),s.rotation.y=Math.PI/2,n.add(s);const r=new De;r.position.set(-5.55,0,.3),r.rotation.y=Math.PI/2,r.add(ie(2,.7,.16,15262420,0,.5,0)),t.radiatorCoils=[];for(let O=0;O<5;O++){const H=Ge(.07,.07,.58,16751181,-.8+O*.4,.5,.12,12);H.material=new Pi({color:14252597,emissive:8010248,emissiveIntensity:.7}),r.add(H),t.radiatorCoils.push(H)}n.add(r);const a=new De;a.position.set(Et.plants.x,0,Et.plants.z),a.add(ie(1.7,.55,.5,9070668,0,.55,0));for(const[O,H]of[[-.7,-.18],[.7,-.18],[-.7,.18],[.7,.18]])a.add(ie(.08,.55,.08,6113843,O,.27,H));t.plantPots=[];for(let O=0;O<3;O++){const H=-.55+O*.55;a.add(Ge(.17,.13,.28,O%2?12802936:4881003,H,.97,0,16));const K=ft(.3,6130267,H,1.3,0);K.scale.set(1.15,.8,1),a.add(K),a.add(ft(.2,7315557,H+.15,1.45,.1))}n.add(a);const o=new De;o.position.set(Et.kitten.x,0,Et.kitten.z+.55),o.rotation.y=0,o.add(ie(2.1,.08,.95,9070668,0,.82,0));for(const[O,H]of[[-.95,-.38],[.95,-.38],[-.95,.38],[.95,.38]])o.add(ie(.08,.82,.08,6113843,O,.41,H));o.add(ie(.95,.05,.34,3028040,-.25,.89,.12));for(let O=0;O<3;O++)for(let H=0;H<8;H++)o.add(ie(.09,.02,.07,15262420,-.62+H*.11,.93,.02+O*.1));const l=vg();l.position.set(-.25,.92,.08),l.rotation.y=.3,o.add(l),t.kitten=l;const c=Gn(256,320,(O,H,K)=>{O.fillStyle="#fffaf0",O.fillRect(0,0,H,K),O.fillStyle="#d9c8ae",O.fillRect(14,12,H-28,K-72),O.fillStyle="#e8b078",O.beginPath(),O.ellipse(H/2,150,62,48,0,0,7),O.fill(),O.fillStyle="#f2cf9e",O.beginPath(),O.arc(H/2,104,44,0,7),O.fill(),O.fillStyle="#201623",O.beginPath(),O.arc(H/2-16,104,5,0,7),O.fill(),O.beginPath(),O.arc(H/2+16,104,5,0,7),O.fill(),O.fillStyle="#5a4a3a",O.font="900 24px system-ui",O.textAlign="center",O.fillText("PRINTED PHOTO",H/2,K-26)}),h=new De;h.position.set(.62,1.08,-.18),h.rotation.x=-.18,h.rotation.y=-.35,h.add(ie(.52,.66,.04,6113843,0,0,0));const d=new Ne(new Ct(.44,.56),new Bt({map:c}));d.position.z=.025,h.add(d),o.add(h),t.framed=h,o.add(Ge(.09,.08,.13,12802936,.85,.93,.25,14)),n.add(o);const f=new De;f.position.set(0,2.55,-4.68);const g=new Ne(new ui(2.6,.02,6,40,Math.PI),Ut(3033658));g.rotation.z=Math.PI,g.scale.y=.35,f.add(g),t.garlandBulbs=[];for(let O=0;O<18;O++){const H=O/17,K=-2.6+5.2*H,Y=-Math.sin(H*Math.PI)*.55,oe=ft(.075,9413560,K,Y-.12,.06);oe.material=new Pi({color:9413560,emissive:0,roughness:.4}),f.add(oe),t.garlandBulbs.push(oe),f.add(Ge(.018,.018,.1,3033658,K,Y-.02,.04,6))}n.add(f);const _=new De;_.position.set(Et.scarf.x,0,Et.scarf.z),_.add(ie(.95,.62,.34,9059149,0,.34,0)),_.add(ie(.99,.1,.37,7154493,0,.45,0));const y=new Ne(new ui(.3,.09,10,22),Ut(12729166));y.position.set(-.15,.72,.1),y.rotation.x=1.2,_.add(y),_.add(ie(.16,.5,.05,12729166,.08,.55,.22)),n.add(_),t.suitcase=_;const m=new De;m.position.set(3.1,0,2.2),m.rotation.y=-.5,m.add(ie(1.9,.95,.7,4018798,0,.5,0)),m.add(ie(.7,.22,.45,14542058,.45,1.08,0)),m.add(ie(.5,.03,.3,16777215,.45,1.22,.1));const u=Gn(640,300,(O,H,K)=>{O.fillStyle="#101c2e",O.fillRect(0,0,H,K),O.fillStyle="#ffe6b8",O.font="900 44px system-ui",O.textAlign="left",O.fillText("DEPARTURES",28,58),O.font="700 34px system-ui",O.fillStyle="#ffffff",[["GUANGZHOU","02 FEB"],["EDINBURGH","00:10"],["IRKUTSK","08:10"]].forEach((oe,ge)=>{O.fillText(oe[0],28,128+ge*56),O.fillStyle="#9fe8b0",O.fillText(oe[1],430,128+ge*56),O.fillStyle="#ffffff"})}),w=new Ne(new Ct(1.7,.8),new Bt({map:u}));w.position.set(0,2.05,-.4),m.add(w),m.add(ie(1.8,.9,.06,2102819,0,2.05,-.44)),n.add(m),t.departureBoard=w;const E=new De;E.position.set(1.2,0,2.6),E.rotation.y=.35,E.add(ie(1.7,.07,.8,9070668,0,.8,0));for(const[O,H]of[[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]])E.add(ie(.07,.8,.07,6113843,O,.4,H));const M=ie(.34,.04,.24,3029611,.45,.87,0);E.add(M);const k=rn("PASSPORT","",.4,.12,"#2e3a6b","#ffffff");k.position.set(.45,.9,.13),k.rotation.x=-1.1,E.add(k);const C=ie(.55,.02,.42,16777215,-.35,.85,0);C.rotation.y=.2,E.add(C);const R=rn("OUR LIST","",.6,.16,"#ffffff","#5a4230");R.position.set(-.35,.87,.24),R.rotation.x=-1.1,E.add(R);const I=Ge(.09,.08,.13,8369865,-.05,.9,-.2,14);E.add(I),n.add(E);const T=new De;T.position.set(-3.4,0,2.4),T.rotation.y=2.6,T.add(ie(1,.4,.8,10115691,0,.4,0)),T.add(ie(1,.75,.18,9063774,0,.85,-.34)),T.add(ie(.18,.55,.8,10115691,-.5,.65,0)),T.add(ie(.18,.55,.8,10115691,.5,.65,0)),n.add(T);const b=new Ne(new Ct(3.4,2.4),Ut(12159626));b.rotation.x=-Math.PI/2,b.position.set(0,.015,.6),n.add(b);const P=new De;P.position.set(2.2,2.2,-4.72);const W=rn("08:10","IRKUTSK",1.15,.5,"#ffffff","#7d2b3f");W.position.x=-.75,P.add(W);const z=rn("00:10","EDINBURGH",1.15,.5,"#ffffff","#2b3a55");z.position.x=.75,P.add(z),n.add(P),t.phoneTexYulia=Ps("lee","idle");const q=ch(t.phoneTexYulia);return q.position.set(Et.phone.x,0,Et.phone.z),q.rotation.y=0,n.add(q),t.desk=q,{scene:n,refs:t}}function Tg(){const n=new Fr;n.background=new Ye(16243104),n.fog=new Nr(15978394,40,95),n.add(new zr(16773848,9075302,1.1));const e=new ih(16767372,1.7);e.position.set(-10,22,14),n.add(e);const t={},i=Gn(512,512,(u,w,E)=>{u.fillStyle="#cbb59a",u.fillRect(0,0,w,E),u.strokeStyle="rgba(90,70,50,.5)",u.lineWidth=4;for(let M=0;M<=4;M++)u.beginPath(),u.moveTo(M*128,0),u.lineTo(M*128,E),u.stroke(),u.beginPath(),u.moveTo(0,M*128),u.lineTo(w,M*128),u.stroke();u.fillStyle="rgba(255,225,160,.16)";for(let M=0;M<40;M++)u.fillRect(M*67%w,M*41%E,60,8)}),s=new Ne(new Ct(56,40),Do(i,9,7));s.rotation.x=-Math.PI/2,s.position.set(0,0,0),n.add(s);const r=new De;r.position.set(0,0,fr),r.add(ie(44,5.2,.5,15260868,0,2.6,-.3));const a=new Ne(new Ct(40,2.2),new Bt({color:16768926}));a.position.set(0,4,-.02),r.add(a);for(let u=0;u<6;u++)r.add(ie(.18,2.2,.1,9075302,-15+u*6,4,.02));t.doors=[];for(const u of[-4.5,0,4.5]){const w=new De;w.position.set(u,0,0),w.add(ie(2.6,3,.12,10474728,-.68,1.5,0)),w.add(ie(2.6,3,.12,10474728,.68,1.5,0)),w.children[0].material=new Pi({color:10474728,transparent:!0,opacity:.55,roughness:.15}),w.children[1].material=w.children[0].material,w.position.z=.15,r.add(w),t.doors.push(w)}const o=new Ne(new Ct(44,10),Ut(15908984));o.rotation.x=-Math.PI/2,o.position.set(0,-.02,fr-6),n.add(o);for(const[u,w]of[[-14,4],[-6,5],[5,4.5],[13,5.5]]){const E=ie(4.5,w,1,14256714,u,w/2+.5,fr-9);n.add(E)}n.add(r);const l=rn("BEIJING ARRIVALS","北京首都机场",9,1.6,"#8a2b3f","#ffffff");l.position.set(0,5.6,fr+.3),n.add(l);const c=Gn(1024,512,(u,w,E)=>{u.fillStyle="#16233c",u.fillRect(0,0,w,E),u.fillStyle="#ffe6b8",u.font="900 64px system-ui",u.textAlign="center",u.fillText("ARRIVALS",w/2,78),u.font="700 44px system-ui",u.fillStyle="#ffffff",[["EDINBURGH","00:10"],["IRKUTSK","08:10"],["BEIJING","16:10"]].forEach((k,C)=>{u.textAlign="left",u.fillText(k[0],70,190+C*100),u.textAlign="right",u.fillStyle="#9fe8b0",u.fillText(k[1],w-70,190+C*100),u.fillStyle="#ffffff"})}),h=new De;h.position.set(-9,2.6,-8),h.rotation.y=.35,h.add(ie(4.6,2.3,.12,2102819,0,0,0));const d=new Ne(new Ct(4.4,2.1),new Bt({map:c}));d.position.z=.08,h.add(d),h.add(Ge(.09,.09,2.6,6113858,-1.8,-1.9,0,10)),h.add(Ge(.09,.09,2.6,6113858,1.8,-1.9,0,10)),n.add(h);const f=h.clone();f.position.set(10.5,2.6,-9),f.rotation.y=-.3,n.add(f),t.barrierZ=-2.2;for(const[u,w]of[[-10.5,17],[10.5,17]]){const E=new De;E.position.set(u,0,t.barrierZ),E.add(ie(w,.09,.09,9411504,0,.95,0)),E.add(ie(w,.09,.09,9411504,0,.45,0));for(let M=0;M<6;M++)E.add(Ge(.04,.04,.95,7176076,-w/2+1.2+M*(w-2.4)/5,.48,0,8));n.add(E)}const g=rn("MEETING POINT","",3.4,.8,"#2f5d3a","#ffffff");g.position.set(0,2.6,t.barrierZ-.4),n.add(g),n.add(Ge(.05,.05,1.8,6113858,-1.5,1.2,t.barrierZ-.4,8)),n.add(Ge(.05,.05,1.8,6113858,1.5,1.2,t.barrierZ-.4,8));const _=new Ne(new ls(1.4,1.65,44),new Bt({color:16765286,transparent:!0,opacity:.95,side:nn}));_.rotation.x=-Math.PI/2,_.position.set(Vn.x,.04,Vn.z),n.add(_),t.spotRing=_;for(const u of[-17,17])for(const w of[-6,2,9])n.add(Ge(.45,.55,6.5,15260868,u,3.25,w,16));for(const[u,w]of[[-15,6],[15,6],[-15,-1],[15,-1]]){const E=new De;E.position.set(u,0,w),E.add(ie(2.6,.12,.6,9070668,0,.48,0)),E.add(ie(2.6,.5,.1,8017464,0,.85,-.3)),n.add(E)}t.crowd=[];const y=[4877194,9067067,6126938,8211051,3885661,11040318,7031354,3104107];for(let u=0;u<17;u++){const w=u%3===0?"yulia":"lee",E=ri(w,{coat:y[u%y.length],longHair:w==="yulia",suitcase:u%4===0?12802936:null,hat:u%5===2?14263361:null});E.scale.setScalar(.95),n.add(E),t.crowd.push(E)}t.lee=ri("lee",{coat:2831428,backpack:"battered",scarf:null}),t.lee.scale.setScalar(1),n.add(t.lee),t.yuliaVenue=ri("yulia",{coat:9059149,scarf:12729166,suitcase:5873310}),n.add(t.yuliaVenue);const m=new Co(16767372,10,30,1.6);return m.position.set(0,5,-10),n.add(m),{scene:n,refs:t}}class wg{constructor(e){this.available=!1;try{this.renderer=new J0({canvas:e,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{return}this.renderer&&(this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.outputColorSpace=jt,this.camera=new tn(72,1,.08,220),this.camera.rotation.order="YXZ",this.scenes={},this.current=null,this.highlight=null,this.buildViewmodel(),this.available=!0)}buildViewmodel(){const e=this.camera,t=new De,i=Ps("lee","idle");this.vmTex=i;const s=new De;s.add(ie(.16,.3,.018,2102819,0,0,0,.4));const r=new Ne(new Ct(.145,.275),new Bt({map:i}));r.position.z=.011,s.add(r),s.position.set(.12,-.23,-.5),s.rotation.set(-.35,-.12,.06),t.add(s),this.vmPhone=s,this.vmScreen=r;const a=ft(.055,14988187,.14,-.34,-.45);a.scale.set(1.1,.7,1.4),t.add(a);const o=ft(.033,14988187,.045,-.3,-.48);o.scale.set(.65,1.35,.7),o.rotation.z=.25,t.add(o);const l=Ge(.075,.085,.14,9059149,.2,-.44,-.38,14);l.rotation.x=1.1,t.add(l);const c=Ge(.07,.08,.12,3104058,-.17,-.42,-.44,14);c.rotation.x=1,t.add(c),e.add(t),this.viewmodel=t,this.highlight=new Ne(new ui(.55,.05,10,36),new Bt({color:16771496})),this.highlight.rotation.x=Math.PI/2,this.highlight.visible=!1}ensureScene(e){if(!this.available)return null;if(!this.scenes[e]){const t=e==="act1"?Sg():e==="lee"?bg():e==="yulia"?Eg():Tg();t.scene.add(this.camera),t.scene.add(this.highlight),this.scenes[e]=t}return this.current=this.scenes[e],this.current}resize(e,t){this.available&&(this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix())}setLook(e,t,i){this.available&&(this.camera.position.set(e.x,1.62+(e.y||0),e.z),this.camera.rotation.set(i,t,0))}setViewmodelWho(e,t){if(!this.available)return;const s=Ps(e==="lee"?"yulia":"lee",t==="call"?"call":"idle");this.vmScreen.material.map=s,this.vmScreen.material.needsUpdate=!0,this.vmTex=s}render(e){if(!this.available)return!1;const t=this.ensureScene(e);return this.renderer.render(t.scene,this.camera),!0}capture(){if(!this.available)return"";try{return this.renderer.render(this.current.scene,this.camera),this.renderer.domElement.toDataURL("image/jpeg",.75)}catch{return""}}}function Ag(n,e,t){const r=document.createElement("canvas");r.width=480,r.height=560;const a=r.getContext("2d"),o=n==="lee",l={act1:["#7fa463","#dcefe0"],lee:["#31405e","#5a6b7d"],yulia:["#bcd9ee","#7d8aa0"],airport:["#ffdf9e","#b98a5a"]}[e]||["#888","#ccc"],c=a.createLinearGradient(0,0,0,560);if(c.addColorStop(0,l[0]),c.addColorStop(1,l[1]),a.fillStyle=c,a.fillRect(0,0,480,560),a.globalAlpha=.5,a.fillStyle="#ffffff",e==="act1")for(const[h,d,f]of[[60,90,60],[410,80,80],[240,60,50]])a.beginPath(),a.arc(h,d,f,0,7),a.fill();e==="airport"&&a.fillRect(30,60,420,90),(e==="lee"||e==="yulia")&&(a.fillRect(40,50,180,150),a.fillRect(270,70,160,120)),a.globalAlpha=1,a.fillStyle=o?"#2f5d3a":"#8a3b4d",a.beginPath(),a.ellipse(480/2,600,200,240,0,Math.PI,0),a.fill(),a.fillRect(480/2-200,350,400,220),o?(a.fillStyle="#d9cfb8",a.fillRect(480/2-40,375,80,90)):(a.fillStyle="#c23b4e",a.fillRect(480/2-70,370,140,34),a.fillRect(480/2+30,400,34,90)),a.fillStyle=o?"#e4b39b":"#ecc0a4",a.beginPath(),a.ellipse(480/2,225,105,118,0,0,7),a.fill(),a.fillStyle=o?"#4a3428":"#2e211c",o?(a.beginPath(),a.ellipse(480/2,150,108,62,0,Math.PI,0),a.fill(),a.fillRect(480/2-108,130,216,26)):(a.fillRect(480/2-122,120,34,250),a.fillRect(480/2+88,120,34,250),a.beginPath(),a.ellipse(480/2,150,110,64,0,Math.PI,0),a.fill()),e==="act1"&&(a.fillStyle="#8f9bb0",a.beginPath(),a.ellipse(480/2,158,118,66,0,Math.PI,0),a.fill(),a.fillRect(480/2-118,150,236,16)),a.fillStyle="#201623";for(const h of[-38,38])a.beginPath(),a.arc(480/2+h,225,9,0,7),a.fill();a.strokeStyle="#8b4c54",a.lineWidth=6,a.beginPath(),a.arc(480/2,258,34,.15*Math.PI,.85*Math.PI),a.stroke(),a.strokeStyle="#5a4230",a.lineWidth=5;for(const h of[-56,56])a.beginPath(),a.moveTo(480/2+h-22,202),a.lineTo(480/2+h+22,198),a.stroke();if(o){a.fillStyle="#a86a4a";for(const[h,d]of[[-26,244],[-12,252],[4,248],[18,254],[30,246],[-34,256]])a.beginPath(),a.arc(480/2+h,d,3,0,7),a.fill()}else{a.fillStyle="#e8a0a0",a.globalAlpha=.55;for(const h of[-62,62])a.beginPath(),a.ellipse(480/2+h,248,20,13,0,0,7),a.fill();a.globalAlpha=1}return e==="airport"&&o&&(a.fillStyle="#93a7c9",a.fillRect(480/2-150,360,44,150),a.fillStyle="#c35b78",a.fillRect(480/2-142,440,28,22)),a.save(),a.translate(388,482),a.rotate(-.16),a.fillStyle="#201623",a.fillRect(-42,-78,84,150),a.fillStyle=o?"#331f2c":"#20331f",a.fillRect(-36,-70,72,136),a.fillStyle="#ffe6b8",a.font="900 21px system-ui",a.textAlign="center",a.fillText(o?"08:10":"00:10",0,-18),a.font="700 15px system-ui",a.fillStyle="#fff",a.fillText(o?"Yulia":"Lee",0,8),a.font="700 13px system-ui",a.fillStyle="#ffd98c",a.fillText(o?"Иркутск":"Scotland",0,32),a.restore(),a.fillStyle="rgba(20,16,40,.82)",a.fillRect(0,508,480,52),a.fillStyle="#fff7ee",a.font="800 19px system-ui",a.textAlign="center",a.fillText(t.slice(0,52),480/2,541),r.toDataURL("image/jpeg",.78)}const $t=n=>440*Math.pow(2,(n-69)/12),lc={1:[50,57,52,55],2:[48,55,50,53],3:[50,55,57,50]},cc={main:[69,null,74,null,71,null,69,null,66,null,69,null,71,null,69,null,67,null,71,null,74,null,71,null,69,null,66,null,62,null,null,null],soft:[64,null,67,null,69,null,67,null,65,null,64,null,62,null,null,null,64,null,67,null,72,null,71,null,69,null,67,null,64,null,null,null]},Rg={1:100,2:78,3:92};class Cg{constructor(){this.ctx=null,this.master=null,this.timer=null,this.step=0,this.nextTime=0,this.act=1,this.on=!0,this.started=!1}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.on?.55:0;const t=this.ctx.createDynamicsCompressor();return this.master.connect(t),t.connect(this.ctx.destination),!0}start(e){return this.act=e,this.ensure()?(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started||(this.started=!0,this.step=0,this.nextTime=this.ctx.currentTime+.08,this.timer=setInterval(()=>this.schedule(),90)),!0):!1}setAct(e){this.act=e}setOn(e){this.on=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?.55:0,this.ctx.currentTime,.05)}stop(){this.timer&&(clearInterval(this.timer),this.timer=null,this.started=!1)}tone(e,t,i,s,r,a=null,o=null){const l=this.ctx;if(!l)return;const c=l.createOscillator();c.type=s,c.frequency.setValueAtTime(e,t),a&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+i);const h=l.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+.015),h.gain.exponentialRampToValueAtTime(1e-4,t+i);let d=c;if(o){const f=l.createBiquadFilter();f.type="lowpass",f.frequency.value=o,c.connect(f),d=f}d.connect(h),h.connect(this.master),c.start(t),c.stop(t+i+.05)}fiddle(e,t,i,s){const r=this.ctx;if(!r)return;const a=r.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(e*.985,t),a.frequency.exponentialRampToValueAtTime(e,t+Math.min(.12,i*.4));const o=r.createOscillator();o.frequency.value=5.2;const l=r.createGain();l.gain.value=e*.006,o.connect(l),l.connect(a.frequency);const c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=2200,c.Q.value=.7;const h=r.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(s,t+.07),h.gain.setValueAtTime(s,Math.max(t,t+i-.08)),h.gain.linearRampToValueAtTime(1e-4,t+i),a.connect(c),c.connect(h),h.connect(this.master),a.start(t),a.stop(t+i+.05),o.start(t),o.stop(t+i+.05)}drum(e,t){const i=this.ctx;if(!i)return;const s=i.createOscillator();s.type="sine",s.frequency.setValueAtTime(t?110:190,e),s.frequency.exponentialRampToValueAtTime(t?55:90,e+.09);const r=i.createGain();r.gain.setValueAtTime(t?.22:.1,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.12),s.connect(r),r.connect(this.master),s.start(e),s.stop(e+.15)}schedule(){if(!this.ctx||!this.on){this.ctx&&(this.nextTime=Math.max(this.nextTime,this.ctx.currentTime+.1));return}const e=60/(Rg[this.act]||92)/2;for(;this.nextTime<this.ctx.currentTime+.35;)this.playStep(this.step,this.nextTime),this.nextTime+=e,this.step=(this.step+1)%32}playStep(e,t){const s=(lc[this.act]||lc[1])[Math.floor(e/8)%4],r=(this.act===2?cc.soft:cc.main)[e];e%8===0&&this.tone($t(s-12),t,.5,"triangle",.2),e%8===4&&this.tone($t(s-5),t,.4,"triangle",.12),e%4===2&&this.drum(t,!0),this.act===1&&e%2===0&&this.drum(t,!1),r&&(this.act===1?(this.tone($t(r),t,.32,"triangle",.2),this.fiddle($t(r-4),t,.55,.055),e%2===0&&this.tone($t(r-12),t+.02,.18,"triangle",.07)):this.act===2?(this.tone($t(r),t,.5,"sine",.17),this.tone($t(r),t,.12,"triangle",.1),e%2===1&&this.tone($t(r+7),t,.1,"square",.045,null,3e3)):(this.tone($t(r),t,.45,"sine",.15),this.tone($t(r),t,.14,"triangle",.13),this.tone($t(r+7),t,.1,"square",.05,null,3200),this.fiddle($t(r-4),t,.6,.075),this.tone($t(r-12),t,.25,"triangle",.09))),this.act===2&&e%4===0&&this.tone($t(s+12),t,.3,"sine",.05)}}const Z=n=>document.querySelector(n),hh="two-clocks-three-acts-v1",di=Z("#game"),Pg=new URLSearchParams(location.search);let qe=null;try{qe=new wg(di)}catch{qe=null}let nt=Pg.has("fallback")||!qe||!qe.available;const Li=new Cg,Oe=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Xt=(n,e,t)=>Math.max(e,Math.min(t,n)),$i=(n,e,t)=>n+(e-n)*t,uh=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},un=(n,e)=>Math.atan2(-(e.x-n.x),-(e.z-n.z)),zs=(n,e)=>Math.abs(uh(n-e));function Tr(n="en"){return{v:1,lang:n,act:1,phase:"intro",musicOn:!0,actor:"lee",sideFocus:"lee",selectedJob:null,poses:{lee:{...ne.leeStart},yulia:{...ne.yuliaStart}},flags:{leeFlag:!1,yuliaFlag:!1,comboIntro:!1,gate:!1},gremlins:[[-5,-10],[4,-14],[10,-3],[-12,2],[0,-19],[14,9]].map(([e,t],i)=>({x:e,z:t,seed:i*1.7})),cycle:1,jobProgress:{},coins:0,garlandPresses:0,crowd:[],leePos:null,leeWaving:!1,met:!1,scanLook:-1,walkT:0,listDone:[],keepsakes:[],photos:[],talked:{},phraseDone:!1}}let p=Tr(),Ht=!1;const an=new Set,Tn={x:0,y:0,id:null};let po=null,St=null,tt=null,Uo=!1,wr=!1,hc=null,ht="",zn="",Qi="",Ls="",mo="",Mn=null,en=null;const X=n=>n?n[p.lang]??n.en??"":"",Ar=n=>n?p.lang==="en"?n.ru??"":n.en??"":"",dh=n=>n==="L"?p.lang==="ru"?"Ли":"Lee":p.lang==="ru"?"Юлия":"Yulia";function Lg(n,e){if(n==="N")return p.lang==="ru"?"История":"Story";const t=n==="L"?p.lang==="ru"?"Ли · Горец":"Lee · Highlander":p.lang==="ru"?"Юлия · Медвежонок":"Yulia · Little Bear",i=e?X(e):"",s=dh(n);return i&&(i===s||i.startsWith(s+" ·")||i.startsWith(s+","))?i:t}function Ig(n){return n==="L"||n==="Y"?dh(n)+": ":""}function An(n){p.listDone.includes(n)||(p.listDone.push(n),at())}function No(n){p.keepsakes.includes(n)||p.keepsakes.push(n)}function ce(n){return p.poses[n==="yulia"?"yulia":"lee"]}function pt(){return p.act===1?p.actor:p.act===2?p.sideFocus:"yulia"}function Hr(){return p.act===1?"act1":p.act===2?p.sideFocus==="lee"?"lee":"yulia":"airport"}function Dg(){return p.act===1?ws:p.act===2?p.sideFocus==="lee"?mg:gg:p.phase==="scan"?_g:Br}function fh(n){const e=Dg();return n.x=Xt(n.x,e.x[0],e.x[1]),n.z=Xt(n.z,e.z[0],e.z[1]),n.yaw=n.yaw||0,n.pitch=Xt(n.pitch||0,-.95,.95),n}function at(){try{const n=JSON.parse(JSON.stringify(p,(e,t)=>e.startsWith("_")?void 0:t));localStorage.setItem(hh,JSON.stringify(n))}catch{}}function Ug(n){var t,i;const e={...Tr(n.lang||"en"),...n};if(e.listDone=Array.isArray(n.listDone)?n.listDone:[],e.keepsakes=Array.isArray(n.keepsakes)?n.keepsakes:[],e.photos=Array.isArray(n.photos)?n.photos:[],e.jobProgress=n.jobProgress||{},e.talked=n.talked||{},e.flags={leeFlag:!1,yuliaFlag:!1,comboIntro:!1,gate:!1,...n.flags||{}},!n.poses||!n.poses.lee||!n.poses.yulia){const s={lee:[[ne.leeStart,{x:170,y:470}],[ne.leeFlag,{x:215,y:325}],[ne.centre,{x:480,y:305}],[ne.gateLee,{x:425,y:165}]],yulia:[[ne.yuliaStart,{x:790,y:470}],[ne.yuliaFlag,{x:745,y:325}],[ne.centre,{x:480,y:305}],[ne.gateYulia,{x:535,y:165}]]},r=(a,o)=>{if(!o)return ce(a);let l=s[a][0][0],c=1e9;for(const[h,d]of s[a]){const f=Math.hypot(d.x-o.x,d.y-o.y);f<c&&(c=f,l=h)}return{x:l.x,z:l.z,yaw:a==="lee"?.3:-.3,pitch:-.04}};e.poses={lee:r("lee",(t=n.leeSquad)==null?void 0:t.leader),yulia:r("yulia",(i=n.yuliaSquad)==null?void 0:i.leader)},e.act===2&&(e.poses.lee={...Po},e.poses.yulia={...Lo}),e.act===3&&(e.poses.yulia={...rh},n.leePos&&(e.leePos={x:0,z:-1.5}),(e.phase==="reunion"||e.phase==="walkout")&&(e.poses.yulia={x:0,z:-.5,yaw:0,pitch:-.03},e.leePos||(e.leePos={x:.9,z:-1.5})),e.phase==="done"&&(e.poses.yulia={x:0,z:-12.6,yaw:0,pitch:-.03})),e.crowd=[],e.gremlins=Tr().gremlins}return e.act===3&&!(e.crowd||[]).length&&e.phase==="scan"&&(e.crowd=Xo()),e.garlandPresses=e.jobProgress.garland||0,e}function Fo(){try{const n=localStorage.getItem(hh);if(!n)return null;const e=JSON.parse(n);return!e||e.v!==1?null:Ug(e)}catch{return null}}function Oo(n){const e=Z("#toast");e.textContent=n,e.hidden=!1,clearTimeout(hc),hc=setTimeout(()=>{e.hidden=!0},2600)}const wt=n=>Oo(X(n)),Ng={listBtn:v("Our list","Наш список"),albumBtn:v("Album","Альбом"),menuBtn:v("Menu","Меню"),nowLabel:v("NOW","СЕЙЧАС"),jarLabel:v("China Savings Jar","Банка на Китай"),newBtn:v("New game","Новая игра"),storyModeBtn:v("Story mode","Режим истории"),howBtn:v("How to play","Как играть"),menuListBtn:v("Our list","Наш список"),menuAlbumBtn:v("Photo album","Фотоальбом"),panelClose:v("Close","Закрыть"),dialogueClose:v("Close","Закрыть"),dialogueNext:v("Continue","Продолжить"),shutterBtn:v("Take picture","Сделать фото"),photoCancel:v("Cancel","Отмена"),flipBtn:v("Flip: selfie / scene","Переключить: селфи / сцена"),menuBlurb:v("A 3D first-person story. Walk in Lee’s boots and Yulia’s coat through Act I’s parody Viking march, Act II’s ordinary days — odd jobs, coins into the China Savings Jar, and video calls that close the distance — and Act III’s imagined Beijing arrivals reunion, where Yulia scans the crowd for one dark jacket and one battered backpack. Take photos of yourself and the other side of the call anywhere.","3D-история от первого лица. Идите в ботинках Ли и в пальто Юлии через пародийный викингский марш Акта I, обычные дни Акта II — подработки, монеты в Банку на Китай и видеозвонки, сокращающие расстояние, — и воображаемую встречу в Пекине, где Юлия высматривает в толпе тёмную куртку и потрёпанный рюкзак. Фотографируйте себя и другую сторону звонка где угодно."),menuNote:v("The final meeting is imagined in-story. No timers, no fail state — just their list, finished one small moment at a time. Story mode (buttons) is always there if 3D is unavailable.","Финальная встреча — воображаемая внутри истории. Никаких таймеров и проигрыша — только их список, по одному маленькому моменту. Режим истории (кнопки) всегда под рукой, если 3D недоступно.")};function ph(){for(const[e,t]of Object.entries(Ng)){const i=document.getElementById(e);i&&(i.textContent=X(t))}const n=Z("#howPanel");n.innerHTML=p.lang==="ru"?"<p><strong>Взгляд и движение:</strong> ведите пальцем по экрану, чтобы осмотреться; джойстик — идти, W A S D — идти/бок, стрелки влево/вправо — поворот, вверх/вниз — наклон. Телефон с часами в вашей руке — вы тот самый человек.</p><p><strong>Действие</strong> (E / Пробел или кнопка «Действие»): подойдите к предмету и посмотрите на него — работа, звонок или осмотр. <em>Сменить</em> (Q) — другой человек или дом. <em>Фото</em> (F) открывает камеру: <em>Переключить</em> меняет сцену и селфи — фотографируйте себя, дом, котёнка, банку, море и звонок.</p><p><strong>Акт I:</strong> от первого лица доведите оба отряда до флагов, встаньте спина к спине в центре и маршируйте с мирными щитами к воротам.</p><p><strong>Акт II:</strong> один вид от первого лица за раз — дом Ли в Шотландии или квартира Юлии в Иркутске. Закончите работу дня, сядьте к телефону — и останьтесь на звонок.</p><p><strong>Акт III:</strong> за Юлию осматривайте толпу взглядом. Нажмите «Найти Ли», когда он по центру экрана, подойдите к нему у ограждения, сфотографируйтесь у дверей и выйдите вместе.</p><p><strong>Застряли?</strong> Нажмите большую жёлтую кнопку действия — она развернёт вас к следующей цели (или сменит человека/дом), затем удерживайте джойстик вверх. Верхняя подсказка всегда говорит, кто вы, где вы и что делать дальше.</p><p><strong>Режим истории:</strong> те же события кнопками — без ходьбы, если 3D недоступно.</p>":"<p><strong>Look &amp; move:</strong> drag on screen to look around; joystick to walk, WASD to walk/strafe, arrow keys turn and tilt. The phone with two clocks in your hand means you are that person.</p><p><strong>Interact</strong> (E / Space or the Interact button): walk up and look at a prop — work, call, inspect. <em>Switch</em> (Q) changes person or home. <em>Photo</em> (F) opens the camera: <em>Flip</em> swaps scene and selfie — photograph yourself, the homes, the kitten, the jar, the shore and the call.</p><p><strong>Act I:</strong> in first person, walk both squads to their flags, stand back to back in the centre, then march the twin peace shields to the gate.</p><p><strong>Act II:</strong> one first-person home at a time — Lee’s Scotland flat or Yulia’s Irkutsk flat. Finish the day’s work, settle at the phone, and stay for the call.</p><p><strong>Act III:</strong> as Yulia, sweep the crowd with your gaze. Press Spot Lee while he is centred, walk to him at the barrier, take the photo by the doors, and walk out together.</p><p><strong>Stuck?</strong> Tap the big yellow action button — it turns you toward the next goal (or switches person/home), then hold the joystick up. The top HUD always says who you are, where you are, and what to do next.</p><p><strong>Story mode:</strong> the same beats as friendly buttons — no walking needed if 3D is unavailable.</p>",mh(),gh(),mt(!0)}function mh(){Z("#musicBtn").textContent=p.musicOn?X(v("Music on","Музыка вкл")):X(v("Music off","Музыка выкл"))}function Rr(n){return X(v(["Act I","Act II","Act III"][n-1],["Акт I","Акт II","Акт III"][n-1]))}function gh(){var t,i;const n=Fo(),e=Z("#continueBtn");if(n&&(n.act>1||n.phase!=="intro"||(t=n.photos)!=null&&t.length||(i=n.listDone)!=null&&i.length)){e.hidden=!1;const s=n.cycle&&sn[n.cycle-1]?X(sn[n.cycle-1].title):"";e.textContent=X(v(`Continue — ${Rr(n.act)}${n.act===2?" · "+s:""} · ${n.coins||0}/${ts}`,`Продолжить — ${Rr(n.act)}${n.act===2?" · "+s:""} · ${n.coins||0}/${ts}`)),Z("#saveNote").textContent=X(v("Progress is saved in this browser.","Прогресс сохраняется в этом браузере."))}else e.hidden=!0,Z("#saveNote").textContent=""}function fi(n,e){tt={lines:n,idx:0,onDone:e||null,finished:!1,bark:null,phraseIdx:0},Uo=!1,Z("#dialogue").hidden=!1,zo()}function Gt(){return tt&&!Z("#dialogue").hidden}function ko(){if(!tt||tt.finished)return;tt.finished=!0;const n=tt.onDone;tt=null,Z("#dialogue").hidden=!0,at(),n&&n()}function zo(){if(!tt)return;const n=tt.lines[tt.idx];if(!n){ko();return}const e=Z("#speakerAvatar");e.textContent=n.who==="L"?"L":n.who==="Y"?"Y":"✿",e.style.background=n.who==="L"?"#9ec49a":n.who==="Y"?"#ffb3c2":"#ffe0a1",Z("#speakerName").textContent=Lg(n.who,n.sub),Z("#dialogueSub").textContent=n.sub?Ar(n.sub):"",Z("#dialogueText").textContent=X(n.text),Z("#dialogueRu").textContent=Ar(n.text);const t=Z("#barkText");t.textContent="",t.style.display="";const i=Z("#choiceArea");i.innerHTML="";const s=Z("#phraseArea");s.hidden=!0,s.innerHTML="";const r=Z("#dialogueNext");if(r.hidden=!0,n.special==="phrase"){xh();return}if(n.choices&&n.choices.length){for(const a of n.choices){const o=document.createElement("button");o.type="button",o.textContent=X(a.label),o.addEventListener("click",()=>{var l;tt.bark={who:a.who,bark:a.bark},_h(),i.innerHTML="",r.hidden=!1,(l=r.focus)==null||l.call(r)}),i.appendChild(o)}return}r.hidden=!1}function _h(){if(!tt||!tt.bark)return;const n=tt.bark;Z("#barkText").textContent=Ig(n.who)+X(n.bark)+(Ar(n.bark)?" · "+Ar(n.bark):"")}function xh(n){const e=Z("#phraseArea");e.hidden=!1,e.innerHTML="";const t=document.createElement("div");t.className="phrase-target";const i=pr.slice(0,tt.phraseIdx).map(r=>X(r)).join(" ");t.textContent=i||X(v("Tap the words in order…","Нажимайте слова по порядку…")),e.appendChild(t);const s=[3,0,5,1,6,2,4];for(const r of s){const a=pr[r],o=document.createElement("button");o.type="button",o.className="word-chip",o.textContent=X(a),r<tt.phraseIdx&&(o.classList.add("used"),o.disabled=!0),r===tt.phraseIdx&&o.classList.add("next"),o.addEventListener("click",()=>{if(r!==tt.phraseIdx){wt(v("Not yet — follow the glowing word.","Ещё не то — следуйте за светящимся словом."));return}tt.phraseIdx++,tt.phraseIdx>=pr.length?(Uo=!0,p.phraseDone=!0,tt.bark={who:"Y",bark:v("Again, slower — repeat this word with me.” He said it like he meant it.","«Снова, медленнее — повтори это слово со мной». Он сказал это так, будто правда хотел.")},e.innerHTML="",_h(),Z("#dialogueNext").hidden=!1,at()):xh()}),e.appendChild(o)}}function vh(){if(!tt)return;const n=tt.lines[tt.idx];n&&n.choices&&!tt.bark||n&&n.special==="phrase"&&tt.phraseIdx<pr.length||(tt.idx++,tt.bark=null,tt.phraseIdx=0,tt.idx>=tt.lines.length?ko():zo())}function cs(n,e){Z("#panelTitle").textContent=n,Z("#panelBody").innerHTML=e,Z("#panelOverlay").hidden=!1}function ji(){Z("#panelOverlay").hidden=!0}function yh(){const n=Wo(),e=Bh.map(t=>{const i=p.listDone.includes(t.id);return`<div class="list-item ${i?"done":""}"><div class="tick">${i?"✓":""}</div><div><div>${X(t)}</div>${i?"":`<div class="next-hint">${X(v("Still to come","Ещё впереди"))}</div>`}</div></div>`}).join("")+`<p class="small">${X(v("Now: ","Сейчас: "))}${n}</p>`;cs(X(v("Our list — the list we never finished","Наш список — список, который мы так и не закончили")),e)}function Mh(){if(!p.photos.length){cs(X(v("Photo album","Фотоальбом")),`<p>${X(v("No photos yet. Press Take photo anywhere — flip between scene and a selfie of yourself.","Пока нет фото. Нажмите «Фото» где угодно — переключайте сцену и селфи с собой."))}</p>`);return}const n='<div class="album-grid">'+p.photos.map((e,t)=>`<figure><img src="${e.src}" alt=""><figcaption><span>${X(e.caption)}</span><a href="${e.src}" download="two-clocks-photo-${t+1}.jpg">${X(v("Save","Сохранить"))}</a></figcaption></figure>`).join("")+"</div>";cs(X(v("Photo album","Фотоальбом")),n)}function Fg(){const n=p.lang==="ru";cs(X(v("How to play","Как играть")),n?"<p><strong>Кто вы:</strong> надпись сверху всегда говорит, за кого вы играете и где вы находитесь. Строка NOW — следующий шаг, со стрелкой-подсказкой направления.</p><p><strong>Идти:</strong> джойстик вверх (или W). <strong>Осмотреться:</strong> вести пальцем по экрану (или стрелки). <strong>Сменить</strong> — другой человек или дом.</p><p><strong>Действие:</strong> большая жёлтая кнопка всегда делает следующее нужное дело. Если вы далеко от цели, она развернёт вас к ней (или сменит человека) — потом удерживайте джойстик вверх. У предмета достаточно смотреть на него и нажимать «Действие».</p><p><strong>Фото:</strong> кнопка фото открывает камеру. Оставьте «сцену» для сюжетных фото, переключите на селфи — для фото с собой. Селфи работает где угодно.</p><p><strong>Застряли?</strong> Нажмите «Действие» — игра сама покажет, куда идти. Прогресс сохраняется в браузере.</p>":"<p><strong>Who you are:</strong> the top line always says who you are and where you are. The NOW line is your next step, with a turn-left/turn-right hint.</p><p><strong>Walk:</strong> hold the joystick up (or W). <strong>Look:</strong> drag on screen (or arrow keys). <strong>Switch</strong> changes person or home.</p><p><strong>Interact:</strong> the big yellow button always does the next useful thing. If you are far from the goal it turns you toward it (or switches person) — then hold the joystick up. At a prop, just look at it and tap Interact.</p><p><strong>Photos:</strong> the photo button opens the camera. Keep “scene” for story photos; flip to selfie for a photo of yourself. Selfies work anywhere.</p><p><strong>Stuck?</strong> Tap the big action button — the game shows you where to go. Progress saves in this browser.</p>")}function Og(){cs(X(v("Menu","Меню")),`<div class="menu-buttons">
    <button id="mResume" type="button">${X(v("Back to the story","Назад к истории"))}</button>
    <button id="mStory" type="button">${X(nt?v("Use 3D first person","Использовать 3D от первого лица"):v("Use story mode buttons","Кнопки режима истории"))}</button>
    <button id="mMusic" type="button">${p.musicOn?X(v("Music off","Выключить музыку")):X(v("Music on","Включить музыку"))}</button>
    <button id="mRestart" type="button">${X(v("Restart from Act I","Начать заново с Акта I"))}</button></div>`),Z("#mResume").addEventListener("click",ji),Z("#mStory").addEventListener("click",()=>{jo(!nt),ji()}),Z("#mMusic").addEventListener("click",()=>{$o(),ji()}),Z("#mRestart").addEventListener("click",()=>{ji(),Ch()})}function Sh(n,e,t,i,s,r){var a,o;Z("#completeKicker").textContent=X(n),Z("#completeTitle").textContent=X(e),Z("#completeText").textContent=X(t),Z("#completeKeepsake").textContent=i?X(i):"",Z("#nextChapterBtn").textContent=X(s),po=r||null,Z("#completeOverlay").hidden=!1,(o=(a=Z("#nextChapterBtn")).focus)==null||o.call(a)}const kg={kittenhello:"kitten"},Vr=(n,e)=>(n==="lee"?Dt:Et)[kg[e]||e]||null;function ni(n,e,t=.55){const i=Oe(n,e);return i<1.8?!0:i<5.2&&zs(n.yaw||0,un(n,e))<t}function ii(n,e,t){n.yaw=un(n,{x:e,z:t}),n.pitch=Xt(n.pitch||0,-.35,.25)}function bh(){const n=ce(pt());return Wn().filter(t=>t.side===(p.act===2?p.sideFocus:pt())&&(p.jobProgress[t.id]||0)<t.steps).map(t=>({job:t,pt:Vr(t.side,t.id)})).filter(t=>t.pt).map(t=>({...t,d:Oe(n,t.pt)})).filter(t=>t.d<3).sort((t,i)=>t.d-i.d)[0]||null}function Cr(){const n=[];if(p.act===1){for(const e of["lee","yulia"]){const t=ce(e==="lee"?"yulia":"lee");n.push({id:"squad-"+e,kind:"squad",who:e,x:t.x,z:t.z})}return n.push({id:"river",kind:"photo",x:ne.river.x+2.4,z:ne.river.z,label:v("Shore — a pocket of shore photo","Берег — фото кусочка берега")}),n.push({id:"flag-lee",kind:"place",x:ne.leeFlag.x,z:ne.leeFlag.z,label:v("Lee’s flag","Флаг Ли")}),n.push({id:"flag-yulia",kind:"place",x:ne.yuliaFlag.x,z:ne.yuliaFlag.z,label:v("Yulia’s flag","Флаг Юлии")}),n}if(p.act===2){const e=p.sideFocus,t=e==="lee"?Dt:Et;if(p.phase==="tasks")for(const s of Wn()){if(s.side!==e)continue;const r=p.jobProgress[s.id]||0;if(r>=s.steps)continue;const a=Vr(e,s.id);a&&n.push({id:"job-"+s.id,kind:"job",jobId:s.id,side:e,x:a.x,z:a.z,label:s.name,step:r,total:s.steps})}p.phase==="callphoto"&&n.push({id:"phone",kind:"phone",side:e,x:t.phone.x,z:t.phone.z,label:v("Propped phone — take the call photo","Телефон на подставке — фото звонка")});const i=e==="lee"?[["window",v("Rainy Leith window","Дождливое окно в Лейте"),v("Horizontal rain again. Leith showing off.","Снова горизонтальный дождь. Лейт красуется.")],["jar",v("China Savings Jar","Банка на Китай"),v("Coins for China, ringing softly on the shelf.","Монеты на Китай тихо звенят на полке.")],["records",v("Vinyl records & books","Винил и книги"),v("The phone-prop stack. Very professional.","Стопка-подставка для телефона. Очень профессионально.")],["mug",v("Chipped mug","Щербатая кружка"),v("Still warm. Still chipped. Still his.","Ещё тёплая. Всё ещё щербатая. Всё ещё его.")],["phone",v("Phone desk","Стол с телефоном"),v("Propped on vinyl, pointing at Irkutsk.","Стоит на виниле и смотрит в Иркутск.")]]:[["window",v("Frosted Angara window","Морозное окно на Ангару"),v("Mist over the Angara, frost drawing itself.","Туман над Ангарой, мороз рисует сам себя.")],["kitten",v("Live kitten supervisor","Живой котёнок-смотритель"),v("Live, today, on the keyboard. Not the framed photo.","Живая, сегодня, на клавиатуре. Не фото в рамке.")],["garland",v("Garland — lit section by section","Гирлянда — участки по одному"),v("Sacred glow, section by section.","Святое свечение, участок за участком.")],["radiator",v("Hissing radiator","Шипящий радиатор"),v("Click, hiss, warmth. Siberian central heating, doing its best.","Щелчок, шипение, тепло. Сибирское отопление старается.")],["plants",v("Window plants","Растения у окна"),v("The dramatic fern forgives being photographed.","Драматичный папоротник прощает фотографию.")],["phone",v("Phone desk","Стол с телефоном"),v("Propped up, eight hours from Scotland.","Стоит и смотрит в Шотландию — восемь часов.")]];for(const[s,r,a]of i){const o=t[s];o&&n.push({id:"inspect-"+s,kind:"inspect",key:s,side:e,x:o.x,z:o.z,label:r,note:a})}return n}if(p.phase==="scan"&&p.crowd)for(const e of p.crowd)n.push({id:"crowd-"+e.id,kind:"crowd",crowdId:e.id,x:e.x,z:e.z,label:e.id==="lee"?v("Dark jacket, battered backpack?","Тёмная куртка, потрёпанный рюкзак?"):v("Traveller","Путешественник")});return p.leePos&&p.phase!=="done"&&n.push({id:"lee",kind:"lee",x:p.leePos.x,z:p.leePos.z,label:v("Lee","Ли")}),n.push({id:"board",kind:"photo",x:-9,z:-8,label:v("Arrivals board — 00:10 / 08:10","Табло прибытия — 00:10 / 08:10")}),n.push({id:"doors",kind:"photo",x:0,z:Br.z[0]+.5,label:v("Sliding doors","Раздвижные двери")}),n}function Bs(){if(!Ht||nt)return null;const n=ce(pt());let e=null,t=1e9;for(const s of Cr())s.kind==="job"&&ni(n,s,.85)?(s.step<t||s.id===(Mn==null?void 0:Mn.id))&&(t=Oe(n,s),e=s):s.kind==="phone"&&ni(n,s,.85)?(e=s,t=Oe(n,s)):(s.kind==="inspect"||s.kind==="photo")&&ni(n,s,.55)?e||(e=s,t=Oe(n,s)):s.kind==="lee"&&ni(n,s,.5)&&(e=e&&e.kind==="job"?e:s);const i=Cr().filter(s=>s.kind==="job"&&ni(n,s,.85));return i.length?(i.sort((s,r)=>Oe(n,s)-Oe(n,r)),i[0]):e}function Bo(){const n=Mn||Bs();if(!n){if(p.act===2&&p.phase==="tasks"){const e=bh();if(e){Is(e.job.id);return}const t=Hs();if(t){if(t.side!==p.sideFocus){wt(v(`That job is in the other home — tap Switch to ${t.side==="lee"?"Lee":"Yulia"}.`,`Это работа в другом доме — нажмите «Сменить» на ${t.side==="lee"?"Ли":"Юлию"}.`));return}const i=Vr(t.side,t.id);i&&(ii(ce(pt()),i.x,i.z),wt(v(`Turned you toward: ${X(t.name)}. Now hold the joystick up to walk there.`,`Развернули к: ${X(t.name)}. Теперь удерживайте джойстик вверх — идите туда.`)))}}else if(!nt){const e=es();e&&e.who===pt()?(ii(ce(pt()),e.x,e.z),wt(v(`Turned you toward ${X(e.label)}. Hold the joystick up to walk.`,`Развернули к цели: ${X(e.label)}. Удерживайте джойстик вверх.`))):e&&wt(v(`Next: ${X(e.label)}. Tap Switch first (${e.who==="lee"?"Lee":"Yulia"}).`,`Дальше: ${X(e.label)}. Сначала «Сменить» (${e.who==="lee"?"Ли":"Юлия"}).`))}return}n.kind==="job"?Is(n.jobId):n.kind==="inspect"?wt(n.note):n.kind==="phone"?Ai():n.kind}function zg(){if(!nt&&qe&&qe.available&&qe.ensureScene(Hr()))return qe.capture()||"";try{const n=document.createElement("canvas");n.width=640,n.height=400;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,400),i=p.act===1?["#8fae7d","#d9c49d"]:p.act===2?p.sideFocus==="lee"?["#31405e","#d9a441"]:["#bcd9ee","#e07a4d"]:["#f7d9a0","#8a2b3f"];return t.addColorStop(0,i[0]),t.addColorStop(1,i[1]),e.fillStyle=t,e.fillRect(0,0,640,400),e.fillStyle="#fff7ee",e.font="900 30px system-ui",e.textAlign="center",e.fillText(p.act===1?"ACT I · THE MARCH":p.act===2?p.sideFocus==="lee"?"SCOTLAND · 00:10":"IRKUTSK · 08:10":"BEIJING ARRIVALS",320,200),e.font="700 20px system-ui",e.fillText(X(Go()),320,238),n.toDataURL("image/jpeg",.72)}catch{return""}}function hs(){const n=ce(pt());if(p.act===1&&(p.phase==="muster"||p.phase==="combo"||p.phase==="march")&&(Oe(ce("lee"),{x:ne.river.x,z:ne.river.z})<6.5||Oe(ce("yulia"),{x:ne.river.x,z:ne.river.z})<6.5))return{id:"shore",caption:v("A pocket of shore, sent to her","Кусочек берега — ей"),cb:()=>{An("shore"),No("shore"),at()}};if(p.act===2){if(p.cycle===1&&p.phase==="tasks"&&p.sideFocus==="yulia"&&(p.jobProgress.kittenhello||0)>=2&&(ni(n,Et.kitten,.85)||Oe(n,Et.kitten)<2.4)&&!ni(n,Et.phone,.55))return{id:"kitten",caption:v("Today’s live kitten supervisor (not the printed photo)","Сегодняшний живой котёнок-смотритель (не фото в рамке)"),cb:()=>{}};if(p.phase==="callphoto"){const t={c1:v("The kitten ended the call","Котёнок закончил звонок"),c2:v("Repeat this word with me","Повтори это слово со мной"),c3:v("Stay awake, laugh anyway","Не спать — и всё равно смеяться")},i=(p.sideFocus==="lee"?Dt:Et).phone;return nt||p.phase==="callphoto"||ni(n,i,.95)||Oe(n,i)<6.5?{id:"callphoto",caption:t[sn[p.cycle-1].id],cb:()=>Kg()}:{id:"callphoto-far",caption:t[sn[p.cycle-1].id],far:!0}}}if(p.act===3&&p.phase==="reunion"&&p.met&&Oe(n,Vn)<4.5)return{id:"reunion",caption:v("The same room, imagined together","Одна комната — воображаемо вместе"),cb:()=>e_()};const e=Bs();return e&&(e.kind==="inspect"||e.kind==="photo"||e.kind==="lee")?{id:"free",caption:e.label,subject:e.key||e.id}:null}function Eh(){const n=pt(),e=p.act===1?v("Viking march, first person","Викингский марш от первого лица"):p.act===2?n==="lee"?v("Lee · Scotland 00:10","Ли · Шотландия 00:10"):v("Yulia · Irkutsk 08:10","Юлия · Иркутск 08:10"):v("Yulia · Beijing arrivals (imagined)","Юлия · Прилёт в Пекин (воображаемо)");return v(`Selfie — ${X(e)}`,`Селфи — ${X(e)}`)}function Bg(){var t,i;const n=hs();St={mode:n&&!n.far||n&&n.far?"scene":"selfie",pc:n&&!n.far?n:null,farPc:n&&n.far?n:null},Th(),Z("#photoOverlay").hidden=!1,(i=(t=Z("#shutterBtn")).focus)==null||i.call(t)}function Th(){var t;if(!St)return;const n=St.mode==="selfie"?Eh():((t=St.pc||St.farPc)==null?void 0:t.caption)||v("This moment, framed","Этот момент — в кадре");Z("#photoCaption").textContent=(St.mode==="selfie"?"🤳 ":"📷 ")+X(n),Z("#flipBtn").textContent=X(St.mode==="selfie"?v("Show scene","Показать сцену"):v("Flip to selfie","Селфи"));const e=Z("#photoHint");e&&(e.hidden=!1,e.textContent=St.mode==="selfie"?X(v("Selfie of you — Flip shows the scene in front of you","Селфи с вами — «Сцена» покажет вид перед вами")):St.pc?X(v("Scene photo — this one counts for the story. Shutter when ready!","Фото сцены — это засчитается в историю. Нажмите спуск!")):X(v("Scene photo","Фото сцены")))}function Hg(){St&&(St.mode=St.mode==="selfie"?"scene":"selfie",Th())}function Vg(){var r;if(!St)return;const n=St.mode;let e="",t;n==="selfie"?(t=Eh(),e=Ag(pt(),Hr(),X(t))):(t=((r=St.pc||St.farPc)==null?void 0:r.caption)||v("This moment, framed","Этот момент — в кадре"),e=zg()),e&&p.photos.push({src:e,caption:t,act:p.act,kind:n});const i=n==="scene"?St.pc:null;St=null,Z("#photoOverlay").hidden=!0,at(),ht="",mt(!0),wt(n==="selfie"?v("Selfie saved — sent to the other clock.","Селфи сохранено — отправлено на другие часы."):v("Photo saved to the album.","Фото сохранено в альбом.")),i!=null&&i.cb&&i.cb();const s={shore:v("Yulia: “A pocket of shore. Mine now. Thank you, Highlander.”","Юлия: «Кусочек берега. Теперь мой. Спасибо, Горец»."),kitten:v("Lee: “Supervisor approved. Live version wins.”","Ли: «Смотритель одобряет. Живая версия побеждает»."),callphoto:v("The call photo lands on both phones at once.","Фото звонка прилетает на оба телефона сразу."),reunion:v("No screens now. Just walk.","Теперь без экранов. Просто идите.")};i&&s[i.id]&&setTimeout(()=>wt(s[i.id]),900)}function Ai(){if(!nt){const e=ce(pt());if(p.act===1&&(p.phase==="muster"||p.phase==="combo"||p.phase==="march")&&Oe(e,ne.river)<9)ii(e,ne.river.x+2.4,ne.river.z);else if(p.act===2&&p.phase==="callphoto"){const t=(p.sideFocus==="lee"?Dt:Et).phone;ii(e,t.x,t.z)}else if(p.act===2&&p.cycle===1&&p.sideFocus==="yulia"&&(p.jobProgress.kittenhello||0)>=2&&p.phase==="tasks"&&Oe(e,Et.kitten)<5)ii(e,Et.kitten.x,Et.kitten.z);else if(p.act===2&&p.phase==="callphoto"){const t=(p.sideFocus==="lee"?Dt:Et).phone;ii(e,t.x,t.z)}else p.act===3&&p.phase==="reunion"&&p.met&&ii(e,Vn.x,Vn.z+3)}const n=hs();n&&n.far&&wt(v("Turned you to the propped phone — either home’s phone will do. Now take the photo!","Развернули к телефону на подставке — подойдёт любой дом. Теперь фотографируйте!")),Bg()}function Ho(){return p.act===1?v(`You are ${p.actor==="lee"?"Lee’s squad":"Yulia’s squad"} in the Viking valley`,`Вы — ${p.actor==="lee"?"отряд Ли":"отряд Юлии"} в долине викингов`):p.act===2?p.sideFocus==="lee"?v("You are Lee at home in Scotland · 00:10 — rainy Leith flat","Вы — Ли дома в Шотландии · 00:10 — дождливая квартира в Лейте"):v("You are Yulia at home in Irkutsk · 08:10 — frosted flat by the Angara","Вы — Юлия дома в Иркутске · 08:10 — морозная квартира у Ангары"):v("You are Yulia at Beijing arrivals (imagined) · looking for Lee","Вы — Юлия в аэропорту Пекина (воображаемо) · ищете Ли")}function es(){if(p.act===1)return p.phase==="muster"?p.flags.leeFlag?p.flags.yuliaFlag?{who:p.actor,x:ne.centre.x,z:ne.centre.z,label:v("the centre circle","центральный круг")}:{who:"yulia",x:ne.yuliaFlag.x,z:ne.yuliaFlag.z,label:v("Yulia’s flag","Флаг Юлии")}:{who:"lee",x:ne.leeFlag.x,z:ne.leeFlag.z,label:v("Lee’s flag","Флаг Ли")}:p.phase==="combo"?Oe(ce("lee"),ne.centre)>=2.2?{who:"lee",x:ne.centre.x,z:ne.centre.z,label:v("the centre circle (Lee)","центральный круг (Ли)")}:Oe(ce("yulia"),ne.centre)>=2.2?{who:"yulia",x:ne.centre.x,z:ne.centre.z,label:v("the centre circle (Yulia)","центральный круг (Юлия)")}:{who:p.actor,x:ne.centre.x,z:ne.centre.z,label:v("Shield combo — you are both in place!","Комбо щитов — оба на месте!")}:p.phase==="march"?Oe(ce("lee"),ne.gateLee)>=2.2?{who:"lee",x:ne.gateLee.x,z:ne.gateLee.z,label:v("the peace gate (Lee)","мирные ворота (Ли)")}:Oe(ce("yulia"),ne.gateYulia)>=2.2?{who:"yulia",x:ne.gateYulia.x,z:ne.gateYulia.z,label:v("the peace gate (Yulia)","мирные ворота (Юлия)")}:{who:p.actor,x:ne.gate.x,z:ne.gate.z,label:v("the peace gate","мирные ворота")}:{who:p.actor,x:ne.centre.x,z:ne.centre.z,label:v("Begin the march","Начать марш")};if(p.act===2){if(p.phase==="tasks"){const n=Hs();if(!n)return null;const e=Vr(n.side,n.id);return e?{who:n.side,x:e.x,z:e.z,label:n.name,job:n}:null}if(p.phase==="callphoto"){const n=(p.sideFocus==="lee"?Dt:Et).phone;return{who:p.sideFocus,x:n.x,z:n.z,label:v("the propped phone for the call photo","телефон на подставке для фото звонка")}}return{who:p.sideFocus,x:(p.sideFocus==="lee"?Dt:Et).phone.x,z:(p.sideFocus==="lee"?Dt:Et).phone.z,label:v("the phone — video call time","телефон — время видеозвонка")}}if(p.phase==="scan"){const n=Xn();return n?{who:"yulia",x:n.x,z:n.z,label:v("Lee in the crowd — dark jacket, battered backpack","Ли в толпе — тёмная куртка, потрёпанный рюкзак"),scan:!0}:null}return p.phase==="reunion"?!p.met&&p.leePos?{who:"yulia",x:p.leePos.x,z:p.leePos.z,label:v("Lee, just through the barrier gap","Ли — за проходом в ограждении")}:{who:"yulia",x:Vn.x,z:Vn.z,label:v("the glowing photo spot by the doors","светящееся место для фото у дверей")}:p.phase==="walkout"?{who:"yulia",x:0,z:-13.5,label:v("out through the sliding doors, together","наружу через раздвижные двери — вместе")}:null}function Gg(n,e){const t=Oe(n,e);if(t<1.7)return v("you are here","вы уже здесь");const i=uh(un(n,e)-(n.yaw||0)),s=i<-.35?v("turn right","поверните направо"):i>.35?v("turn left","поверните налево"):v("straight ahead","прямо перед вами"),r=t<3?v("just a few steps","всего несколько шагов"):t<8?v("a short walk","недалеко идти"):t<16?v("a longer walk","идти дольше"):v("a long walk","долгий путь");return v(`${X(s)} · ${X(r)}`,`${X(s)} · ${X(r)}`)}function Vo(){const n=es();if(p.act===3&&p.phase==="scan"){const a=Xn(),o=ce("yulia");return a&&zs(o.yaw||0,un(o,a))<.38&&Oe(o,a)<34?X(v("That dark jacket, battered backpack — that’s Lee! Tap Spot Lee now.","Эта тёмная куртка и потрёпанный рюкзак — это Ли! Нажмите «Найти Ли» сейчас.")):X(v("Drag to look slowly across the crowd. When the dark jacket with the battered backpack is centred, tap Spot Lee.","Медленно ведите пальцем по толпе. Когда тёмная куртка с потрёпанным рюкзаком окажется по центру — нажмите «Найти Ли»."))}if(!n)return X(Go());const e=X(n.label),t=n.who||pt(),i=ce(t),s=t!==pt()&&p.act!==3,r=X(Gg(i,n));if(p.act===2&&p.phase==="tasks"&&n.job){const a=n.job,o=p.jobProgress[a.id]||0,l=a.side==="lee"?v("Lee · Scotland","Ли · Шотландия"):v("Yulia · Irkutsk","Юлия · Иркутск");return X(s?v(`Next (${X(l)}): ${e} (${o}/${a.steps}) — tap Switch to go to that home`,`Дальше (${X(l)}): ${e} (${o}/${a.steps}) — нажмите «Сменить» для этого дома`):v(`Do: ${e} (${o}/${a.steps}) — ${r}. Look at it, tap Interact, repeat if needed.`,`Делайте: ${e} (${o}/${a.steps}) — ${r}. Посмотрите на него, нажмите «Действие», повторите при нужде.`))}return s?X(v(`Next: ${e} (${t==="lee"?"Lee":"Yulia"} first) — ${r}. Tap Switch, then walk.`,`Дальше: ${e} (сначала ${t==="lee"?"Ли":"Юлия"}) — ${r}. Нажмите «Сменить», затем идите.`)):p.act===1&&p.phase==="combo"&&Oe(ce("lee"),ne.centre)<2.2&&Oe(ce("yulia"),ne.centre)<2.2?X(v("Both in the centre circle — tap Shield combo!","Оба в центральном круге — нажмите «Комбо щитов»!")):p.act===2&&p.phase==="callphoto"?X(v(`Call photo: ${e} — ${r}. Tap Photo, keep Scene, shutter.`,`Фото звонка: ${e} — ${r}. Нажмите «Фото», оставьте сцену, нажмите спуск.`)):p.act===3&&p.phase==="reunion"?X(v(`${e} — ${r}. Just walk there together.`,`${e} — ${r}. Просто идите туда вместе.`)):X(v(`Go to ${e} — ${r}.`,`Идите к цели: ${e} — ${r}.`))}function Go(){return p.act===1?p.phase==="intro"?v("Begin the march","Начать марш"):p.phase==="muster"?v("Reach both flags — Switch swaps squad","Дойдите до обоих флагов — «Сменить» меняет отряд"):p.phase==="combo"?v("Both squads back to back in the centre circle, then Shield combo","Оба отряда спина к спине в центральный круг, затем «Комбо щитов»"):p.phase==="march"?v("March both peace shields to the gate","Маршируйте с обоими щитами мира к воротам"):v("Act I complete","Акт I завершён"):p.act===2?p.phase==="intro2"?v("Two clocks, one hallway","Двое часов — один коридор"):p.phase==="tasks"?v("Finish today’s jobs, then the video call","Закончите сегодняшние дела, затем видеозвонок"):p.phase==="call"?v("Stay for the video call","Оставайтесь на видеозвонок"):p.phase==="callphoto"?v("Take the call photo at the propped phone","Сделайте фото звонка у телефона на подставке"):v("Act II complete","Акт II завершён"):p.phase==="scan"?v("As Yulia, look across the crowd and Spot Lee: dark jacket + battered backpack","За Юлию смотрите по толпе и найдите Ли: тёмная куртка + потрёпанный рюкзак"):p.phase==="reunion"?p.met?v("Walk together to the glowing photo spot by the doors","Идите вместе к светящемуся месту для фото у дверей"):v("Walk Yulia through the barrier gap to Lee","Доведите Юлию через проход в ограждении до Ли"):p.phase==="walkout"?v("Walk out together","Выйти вместе"):v("The End (imagined)","Конец (воображаемо)")}function Wo(){return Vo()}function _n(){const n=es();if(!n){Oo(X(Go()));return}n.who&&n.who!==pt()&&p.act!==3?(Gr(),wt(v(`Now you are ${n.who==="lee"?"Lee":"Yulia"}. Turned toward ${X(n.label)} — hold the joystick up to walk.`,`Теперь вы — ${n.who==="lee"?"Ли":"Юлия"}. Развернули к цели: ${X(n.label)}. Удерживайте джойстик вверх.`))):(ii(ce(pt()),n.x,n.z),wt(v(`Turned you toward ${X(n.label)}. Hold the joystick up (or W) to walk there.`,`Развернули к цели: ${X(n.label)}. Удерживайте джойстик вверх (или W).`)))}function Pr(){if(p.act===1){if(p.phase==="combo"){if(Oe(ce("lee"),ne.centre)<2.2&&Oe(ce("yulia"),ne.centre)<2.2)return{label:v("Shield combo","Комбо щитов"),enabled:!0,run:wh};const t=es();return{label:t&&t.who!==p.actor?v(`Switch to ${t.who==="lee"?"Lee":"Yulia"} squad`,`Сменить на отряд ${t.who==="lee"?"Ли":"Юлии"}`):v("Head to the centre circle","К центральному кругу"),enabled:!0,run:_n}}const n=es();return p.phase==="march"&&n?{label:n.who!==p.actor?v(`Switch to ${n.who==="lee"?"Lee":"Yulia"} squad`,`Сменить на отряд ${n.who==="lee"?"Ли":"Юлии"}`):v("Head to the peace gate","К мирным воротам"),enabled:!0,run:_n}:p.phase==="muster"&&n?{label:n.who!==p.actor?v(`Switch to ${n.who==="lee"?"Lee":"Yulia"} squad`,`Сменить на отряд ${n.who==="lee"?"Ли":"Юлии"}`):v(`Head to ${X(n.label)}`,`К цели: ${X(n.label)}`),enabled:!0,run:_n}:{label:v("Begin the march","Начать марш"),enabled:!0,run:_n}}if(p.act===2){if(p.phase==="tasks"){const n=Mn||Bs();if(n&&n.kind==="job")return{label:n.label,enabled:!0,run:()=>Is(n.jobId)};const e=bh();if(e)return{label:e.job.name,enabled:!0,run:()=>Is(e.job.id)};if(n&&n.kind==="inspect")return{label:v("Look closer","Посмотреть ближе"),enabled:!0,run:()=>wt(n.note)};const t=Hs();return t?t.side!==p.sideFocus?{label:v(`Switch to ${t.side==="lee"?"Lee’s":"Yulia’s"} home`,`Сменить дом: ${t.side==="lee"?"Ли":"Юлии"}`),enabled:!0,run:_n}:{label:v(`Head to: ${X(t.name)}`,`К делу: ${X(t.name)}`),enabled:!0,run:_n}:{label:v("Today done","День готов"),enabled:!0,run:_n}}return p.phase==="callphoto"?{label:v("Take photo (F)","Фото (F)"),enabled:!0,run:Ai}:p.phase==="call"?{label:v("Stay on the line","Оставаться на линии"),enabled:!0,run:()=>wt(v("Stay on the line — the call dialogue is playing.","Оставайтесь на линии — идёт диалог звонка."))}:{label:v("Head to the phone","К телефону"),enabled:!0,run:_n}}if(p.phase==="scan"){const n=Xn(),e=ce("yulia");return{label:n&&zs(e.yaw||0,un(e,n))<.38&&Oe(e,n)<34?v("Spot Lee — that’s him!","Найти Ли — это он!"):v("Spot Lee","Найти Ли"),enabled:!0,run:Yo}}return p.phase==="reunion"?(es(),{label:p.met?v("Head to the photo spot","К месту для фото"):v("Head to Lee","К Ли"),enabled:!0,run:_n}):p.phase==="walkout"?{label:v("Walk out together","Выйти вместе"),enabled:!0,run:_n}:{label:v("Together","Вместе"),enabled:!0,run:_n}}function mt(n=!1){var d;if(!Ht)return;const e=Wo(),t=`${Rr(p.act)} — ${p.act===1?X(v("The march","Марш")):p.act===2?X(((d=sn[p.cycle-1])==null?void 0:d.title)||v("Days","Дни")):X(v("Arrivals","Прилёт"))}`,i=Pr(),s=ce(pt()),r=[t,e,p.lang,p.actor,p.sideFocus,p.act,p.phase,p.coins,JSON.stringify(p.jobProgress),p.met,i.enabled?"1":"0",X(i.label),(Mn==null?void 0:Mn.id)||"",!!hs(),Math.round(s.x*2),Math.round(s.z*2),Math.round((s.yaw||0)*3),Xn()?Math.round(Xn().x*2):""].join("|");if(!n&&r===ht)return;ht=r,Z("#actTitle").textContent=t,Z("#objectiveText").textContent=e;const a=Z("#guideLine");a&&(a.textContent=X(Ho())+(nt?X(v(" · Story mode: tap the buttons below."," · Режим истории: нажимайте кнопки ниже.")):"")),Z("#jarChip").hidden=p.act!==2,Z("#jarCount").textContent=`${p.coins}/${ts}`,Z("#jarFill").style.width=`${Xt(p.coins/ts,0,1)*100}%`;const o=Pr(),l=Z("#actionBtn");l.textContent=X(o.label),l.disabled=!o.enabled;const c=Z("#switchBtn");p.act===3?(c.disabled=!0,c.textContent=X(v("Yulia","Юлия"))):(c.disabled=p.phase==="call"||p.phase==="callphoto",c.textContent=p.act===1?p.actor==="lee"?X(v("Switch to Yulia squad","Сменить на отряд Юлии")):X(v("Switch to Lee squad","Сменить на отряд Ли")):p.sideFocus==="lee"?X(v("Switch to Yulia's home","Сменить на дом Юлии")):X(v("Switch to Lee's home","Сменить на дом Ли")));const h=Z("#lookHint");h.hidden=!1,h.textContent=p.act===1?X(v("Drag to look · joystick / WASD walks · E interact · Q switches squad · F camera (flip for selfie)","Ведите по экрану — взгляд · джойстик / WASD — ходьба · E — действие · Q — отряд · F — камера (селфи)")):p.act===2?p.phase==="tasks"?X(v("Walk to a prop and look at it · E does it by hand · Q switches home · F photos & selfies","Подойдите к предмету и посмотрите на него · E — действие · Q — другой дом · F — фото и селфи")):X(v("Video call — stay on the line, then photo the phone","Видеозвонок — оставайтесь на линии, затем сфотографируйте телефон")):p.phase==="scan"?X(v("Drag / arrows to look · WASD or joystick walks · Spot Lee when he is centred","Ведите по экрану / стрелки — взгляд · WASD или джойстик — ходьба · «Найти Ли», когда он по центру")):X(v("Walk Yulia — Lee will follow","Ведите Юлию — Ли пойдёт следом")),qg(),nt&&Vs()}function Wg(){const n=Z("#lookPrompt"),e=Z("#crosshair");if(!Ht||nt||li()){n.hidden=!0,e.hidden=!0;return}e.hidden=!1;const t=Bs();Mn=t,e.classList.toggle("hot",!!t);let i="";t&&(t.kind==="job"?i=`${X(v("Interact","Действие"))} · ${X(t.label)} (${t.step+1}/${t.total})`:t.kind==="inspect"?i=`${X(t.label)} — ${X(v("E looks closer · F photographs it","E — ближе · F — сфотографировать"))}`:t.kind==="phone"?i=X(t.label):t.kind==="lee"?i=X(v("Lee — walk to him","Ли — подойдите к нему")):t.kind==="crowd"&&t.crowdId==="lee"?i=X(v("Dark jacket, battered backpack — Spot Lee","Тёмная куртка, потрёпанный рюкзак — «Найти Ли»")):t.kind==="photo"&&(i=X(t.label))),i!==Ls&&(Ls=i,n.textContent=i),n.hidden=!i,Xg(t)}function Xg(n){if(!qe||!qe.available||!qe.current)return;const e=qe.highlight;if(!e)return;if(!n||nt){e.visible=!1;return}e.visible=p.act!==3||n.kind!=="crowd",e.position.set(n.x,.08,n.z);const t=Oe(ce(pt()),n),s=(n.kind==="job"?1:.8)*Math.min(1,Math.max(.35,t*.45));e.scale.set(s,s,s)}function Wn(){const n=sn[p.cycle-1];return[...n.leeJobs.map(e=>({...e,side:"lee"})),...n.yuliaTasks.map(e=>({...e,side:"yulia"}))]}function Yg(n){return Wn().find(e=>e.id===n)||null}function Hs(){const n=Wn().filter(e=>(p.jobProgress[e.id]||0)<e.steps);if(p.selectedJob){const e=n.find(t=>t.id===p.selectedJob);if(e)return e}return n.find(e=>e.side===p.sideFocus)||n[0]||null}function qg(){var r;const n=Z("#taskPanel"),e=p.act===2&&p.phase==="tasks"&&Ht;if(n.hidden=!e,!e){zn="";return}const t=JSON.stringify([p.cycle,p.jobProgress,p.sideFocus,p.selectedJob,p.lang,p.coins]);if(t===zn)return;zn=t;const i=sn[p.cycle-1];Z("#taskPanelTitle").textContent=X(i.title),Z("#taskSideLabel").textContent=p.sideFocus==="lee"?X(v("Lee · Scotland","Ли · Шотландия")):X(v("Yulia · Irkutsk","Юлия · Иркутск"));const s=Z("#taskList");s.innerHTML="";for(const a of Wn()){const o=p.jobProgress[a.id]||0,l=document.createElement("button");l.type="button",l.className=(o>=a.steps?"done ":"")+((p.selectedJob||((r=Hs())==null?void 0:r.id))===a.id?"focused":""),l.innerHTML=`<span>${o>=a.steps?"✓ ":""}${X(a.name)}</span><span class="task-prog">${o}/${a.steps}${a.side==="lee"?" · +"+a.coins:""}</span>`,l.disabled=o>=a.steps,l.addEventListener("click",()=>{p.sideFocus=a.side,p.selectedJob=a.id,zn="",ht="",mt(!0)}),s.appendChild(l)}}function wh(){Oe(ce("lee"),ne.centre)<2.2&&Oe(ce("yulia"),ne.centre)<2.2&&(ce("lee").yaw=un(ce("lee"),ce("yulia"))+Math.PI,ce("yulia").yaw=un(ce("yulia"),ce("lee"))+Math.PI,fi(Vh(),()=>{p.phase="march",p.flags.centre=!0,No("twin-shields"),at(),ht="",mt(!0),wt(v("Twin peace shields raised. March!","Подняты парные щиты мира. Марш!"))}))}function Ah(){Gt()||(p.phase==="muster"?(p.flags.leeFlag=Oe(ce("lee"),ne.leeFlag)<2.2,p.flags.yuliaFlag=Oe(ce("yulia"),ne.yuliaFlag)<2.2,p.flags.leeFlag&&p.flags.yuliaFlag&&!p.flags.comboIntro&&(p.flags.comboIntro=!0,at(),fi([Rt("N","Both flags up. Two armies, one team — and a centre circle drawn in what Lee insists is chalk, not magic.","Оба флага подняты. Две армии — одна команда — и центральный круг, нарисованный тем, что Ли упорно называет мелом, а не магией."),Rt("Y","Back to back in the circle, Highlander. Try not to step on my dignity.","Спиной к спине в круг, Горец. Постарайся не наступить на моё достоинство.",v("Yulia · Little Bear","Юлия · Медвежонок"))],()=>{p.phase="combo",ht="",mt(!0)}))):p.phase==="march"&&Oe(ce("lee"),ne.gateLee)<2.2&&Oe(ce("yulia"),ne.gateYulia)<2.2&&!p.flags.gate&&(p.flags.gate=!0,at(),fi(Gh(),()=>{Sh(v("ACT I COMPLETE","АКТ I ЗАВЕРШЁН"),v("The march becomes ordinary days","Марш становится обычными днями"),v("Parody battles were fun, but the real story was always the hallway between two clocks.","Пародийные битвы были весёлыми, но настоящая история — всегда коридор между двое часов."),v("Keepsake: twin peace shields.","Сувенир: парные щиты мира."),v("Begin Act II","Начать Акт II"),()=>Zg())})))}function $g(n){for(const e of["lee","yulia"]){const t=ce(e),i={x:-Math.sin(t.yaw||0),z:-Math.cos(t.yaw||0)},s={x:Math.cos(t.yaw||0),z:-Math.sin(t.yaw||0)},r=[[-.9,1.4],[.9,1.4],[-.5,2.3],[.5,2.3]];p["followers_"+e]=p["followers_"+e]||r.map(([a,o])=>({x:t.x-i.x*o+s.x*a,z:t.z-i.z*o+s.z*a})),p["followers_"+e].forEach((a,o)=>{const l=t.x-i.x*r[o][1]+s.x*r[o][0],c=t.z-i.z*r[o][1]+s.z*r[o][0],h=1-Math.exp(-n*7);a.x=$i(a.x,l,h),a.z=$i(a.z,c,h)})}for(const e of p.gremlins){let t=0,i=0;for(const s of["lee","yulia"]){const r=ce(s),a=e.x-r.x,o=e.z-r.z,l=Math.hypot(a,o);l<4&&l>.01&&(t+=a/l*2.6,i+=o/l*2.6)}e.x=Xt(e.x+(t+Math.sin(performance.now()/900+e.seed)*.5)*n,ws.x[0],ws.x[1]),e.z=Xt(e.z+(i+Math.cos(performance.now()/1100+e.seed)*.5)*n,ws.z[0],ws.z[1])}Ah()}function Is(n){const e=Yg(n);if(!e)return;const t=p.jobProgress[n]||0;if(t>=e.steps)return;const i=t+1;if(p.jobProgress[n]=i,p.selectedJob=n,p.sideFocus=e.side,n==="garland"&&(p.garlandPresses=i),i<e.steps){const s={garland:[v("One section first. Biscuits can wait — glow is sacred.","Сначала один участок. Печенье подождёт — свет святое."),v("Second section lit. The whole street is pretending it is not cold.","Второй участок горит. Вся улица делает вид, что не холодно."),v("Third section lit. Sacred glow: nearly official.","Третий участок горит. Святое свечение почти официально.")][i-1],soup:[v("Stir one. Confidently wrong.","Помешать раз. Уверенно и неправильно."),v("Stir two. Still wrong, now officially soup.","Помешать два. Всё ещё неправильно — теперь официально суп.")][i-1]}[n];wt(s||v("Done — keep going.","Готово — продолжайте."))}else Oo(X(e.done)),e.side==="lee"&&(p.coins+=e.coins,p.coins>=ts&&An("jar")),n==="garland"&&An("garland"),n==="soup"&&An("stay");at(),ht="",mt(!0),Jg()}function jg(){return Wn().every(n=>(p.jobProgress[n.id]||0)>=n.steps)}function Rh(){fi(Wh(sn[p.cycle-1].id),()=>{sn[p.cycle-1].id==="c1"&&An("kitten"),sn[p.cycle-1].id==="c2"&&Uo&&An("phrase"),sn[p.cycle-1].id==="c3"&&An("stay"),p.phase="callphoto",at(),ht="",mt(!0),wt(v("Look at the propped phone in either home, then Take photo.","Посмотрите на телефон на подставке в любом доме, затем «Фото»."))})}function Jg(){p.act!==2||p.phase!=="tasks"||!jg()||(p.phase="call",p.selectedJob=null,at(),ht="",mt(!0),Rh())}function Kg(){const n=sn[p.cycle-1],e=Xh(n.id),t=p.cycle>=sn.length;Sh(v("DAY WRITTEN","ДЕНЬ ЗАПИСАН"),e.title,e.text,e.keepsake,t?v("Begin Act III — arrivals","Начать Акт III — прилёт"):v("Next day","Следующий день"),()=>{if(t){n_();return}p.cycle++,p.phase="tasks",p.selectedJob=null,p.sideFocus="lee",p.poses.lee={...Po},p.poses.yulia={...Lo},at(),ht="",mt(!0),wt(v("A new ordinary day. The jar believes in you.","Новый обычный день. Банка в вас верит."))})}function Zg(){p.act=2,p.phase="intro2",p.cycle=p.cycle||1,p.jobProgress||(p.jobProgress={}),p.poses.lee={...Po},p.poses.yulia={...Lo},p.sideFocus=p.sideFocus||"lee",Li.setAct(2),at(),ht="",zn="",mt(!0),fi(yc(),()=>{An("clocks"),p.phase="tasks",at(),ht="",mt(!0)})}const uc=[v("a traveller in a grey coat pulling a small suitcase","путешественник в сером пальто с маленьким чемоданом"),v("a traveller in a blue jacket and a red hat","путешественник в синей куртке и красной шапке"),v("a traveller in a green coat with a tote bag","путешественник в зелёном пальто с сумкой"),v("a traveller in a plum coat, scarf flying","путешественник в сливовом пальто, шарф развевается"),v("a traveller in a mustard coat with a shopping bag","путешественник в горчичном пальто с пакетом"),v("a traveller in navy with a yellow beanie","путешественник в тёмно-синем и жёлтой шапке"),v("a traveller in brown, carrying flowers","путешественник в коричневом, с букетом"),v("a traveller in teal with a rolling case","путешественник в бирюзовом, с чемоданом на колёсах")];function Xo(){const n=[-11,-8.5,-6.2,-4.2],e=[];for(let t=0;t<15;t++){const i=t%n.length;e.push({id:"crowd"+t,x:-18+t*7.3%36,z:n[i],lane:i,speed:(i%2?-1:1)*(.7+t%4*.18),desc:uc[t%uc.length]})}return e.push({id:"lee",x:-9,z:-6.2,lane:2,speed:1.05,desc:v("dark jacket, battered backpack with a tape patch","тёмная куртка, потрёпанный рюкзак с заплаткой")}),e}function Xn(){return(p.crowd||[]).find(n=>n.id==="lee")||null}function Qg(){const n=p.leePos||Xn();return n?zs(ce("yulia").yaw||0,un(ce("yulia"),n)):99}function Yo(){if(p.act!==3||p.phase!=="scan")return;const n=Xn();if(!n)return;const e=ce("yulia"),t=Oe(e,n);zs(e.yaw||0,un(e,n))<.38&&t<34?(p.leePos={x:n.x,z:n.z},p.leeWaving=!0,p.met=!1,fi(Yh(),()=>{p.phase="reunion",at(),ht="",mt(!0),wt(v("He turned around. Walk through the barrier gap to him.","Он обернулся. Идите через проход в ограждении к нему."))})):wt(v("Not him yet — dark jacket, battered backpack with a tape patch. Sweep slowly.","Ещё не он — тёмная куртка, потрёпанный рюкзак с заплаткой. Смотрите медленно."))}function e_(){p.phase="walkout",p.walkT=0,An("walkout"),No("walkout"),at(),ht="",mt(!0)}function t_(){if(wr)return;wr=!0;const n=qh();cs(X(n.title),`<p>${X(n.text)}</p><p class="keepsake-line">${X(v("Keepsakes: twin peace shields · China Savings Jar · the framed supervisor photo, beside today’s live kitten.","Сувениры: парные щиты мира · Банка на Китай · фото смотрительницы в рамке рядом с сегодняшним живым котёнком."))}</p><div class="menu-buttons"><button id="endClose" type="button">${X(v("The End (imagined)","Конец (воображаемо)"))}</button></div>`),Z("#endClose").addEventListener("click",ji)}function dc(n){const e=ce("yulia");if(p.phase==="scan"){for(const t of p.crowd||[])t.x+=t.speed*n,t.x<-21&&(t.x=21),t.x>21&&(t.x=-21);return}if(p.phase==="reunion"&&p.leePos){const t=Xt(p.leePos.x,-1.2,1.2),i=-1.4,s=1-Math.exp(-n*1.1);p.leePos.x=$i(p.leePos.x,t,s),p.leePos.z=$i(p.leePos.z,i,s),!p.met&&Oe(e,p.leePos)<2.2&&(p.met=!0,at(),ht="",wt(v("No screens now. Walk together to the glowing doors spot.","Теперь без экранов. Идите вместе к светящемуся месту у дверей.")))}if(p.phase==="walkout"){if(p.walkT+=n,e.z=Math.max(Br.z[0],e.z-1.55*n),p.leePos){const t=1-Math.exp(-n*4);p.leePos.x=$i(p.leePos.x,e.x+.95,t),p.leePos.z=$i(p.leePos.z,e.z,t)}(e.z<=-12.7||p.walkT>9)&&(p.phase="done",at(),ht="",mt(!0),t_())}}function n_(){p.act=3,p.phase="scan",p.poses.yulia={...rh},p.crowd=Xo(),p.leePos=null,p.leeWaving=!1,p.met=!1,p.scanLook=-1,p.walkT=0,Li.setAct(3),at(),ht="",mt(!0),wt(v("Beijing arrivals — imagined. Find the battered backpack.","Прилёт в Пекин — воображаемо. Найдите потрёпанный рюкзак."))}function Lr(n){return qe&&qe.scenes[n]?qe.scenes[n].refs:null}function fc(n,e,t){n&&(n.position.set(e.x,0,e.z),n.rotation.y=(e.yaw??0)+Math.PI)}function i_(n,e){const t=Lr("act1");if(!t)return;const i=ce("lee"),s=ce("yulia"),r=ce(pt());fc(t.leeLeader,i),t.leeLeader.visible=p.actor!=="lee"&&Oe(r,i)>1.5,fc(t.yuliaLeader,s),t.yuliaLeader.visible=p.actor!=="yulia"&&Oe(r,s)>1.5;const a=[[-.9,1.4],[.9,1.4],[-.5,2.3],[.5,2.3]];for(const[l,c]of[["lee",t.leeFollowers],["yulia",t.yuliaFollowers]]){const h=ce(l),d=p["followers_"+l]||a.map(([f,g])=>({x:h.x+f,z:h.z+g}));c.forEach((f,g)=>{d[g]&&(f.position.set(d[g].x,Math.abs(Math.sin(e*6+g*1.7+(l==="lee"?0:2)))*.05,d[g].z),f.rotation.y=(h.yaw||0)+Math.PI)})}(p.gremlins||[]).forEach((l,c)=>{const h=t.gremlins[c];h&&h.position.set(l.x,Math.abs(Math.sin(e*3.2+c*1.8))*.18,l.z)});const o=1+Math.sin(e*3)*.08;if(t.rings){const l=p.phase==="muster";t.rings.leeFlag.visible=l,t.rings.yuliaFlag.visible=l,t.rings.gateLee.visible=p.phase==="march",t.rings.gateYulia.visible=p.phase==="march";for(const c of Object.values(t.rings))c.visible&&c.scale.set(o,o,o)}if(t.centreRing){t.centreRing.visible=p.phase==="combo"||p.phase==="muster";const l=1+Math.sin(e*2.4)*.05;t.centreRing.scale.set(l,l,l)}t.gateShields&&t.gateShields.forEach((l,c)=>{l.rotation.z=Math.sin(e*1.4+c*2)*.08}),t.leeFlag&&(t.leeFlag.rotation.z=Math.sin(e*2)*.03),t.yuliaFlag&&(t.yuliaFlag.rotation.z=Math.cos(e*2)*.03)}function s_(n){const e=Lr("lee");if(e){const i=Xt(p.coins/ts,.05,1);e.jarCoins&&(e.jarCoins.scale.y=i,e.jarCoins.position.y=.02+.2*i),e.lampShade&&(e.lampShade.material.emissiveIntensity=(p.jobProgress.lamp||0)>=4?.85:.35),e.spoon&&(e.spoon.rotation.z=-.5+Math.sin(n*(p.jobProgress.soup?3:.8))*.12),pc(e,"lee")}const t=Lr("yulia");if(t){t.kitten&&(t.kitten.rotation.y=.3+Math.sin(n*.9)*.12,t.kitten.position.y=.92+Math.abs(Math.sin(n*1.3))*.015,t.kitten.userData.tail&&(t.kitten.userData.tail.rotation.z=-.8+Math.sin(n*2.2)*.25));const i=p.jobProgress.garland||0;if(t.garlandBulbs){const s=Math.round(i/3*t.garlandBulbs.length);t.garlandBulbs.forEach((r,a)=>{const o=a<s;r.material.emissive.setHex(o?a%3===0?13392437:a%3===1?13408814:5081677:0),r.material.emissiveIntensity=o?1.4:0,r.material.color.setHex(o?16767392:9413560)})}pc(t,"yulia")}}function pc(n,e){var r,a;if(!((a=(r=n.desk)==null?void 0:r.userData)!=null&&a.screen))return;const t=p.phase==="call"||p.phase==="callphoto"?"call":"idle",i=e+t;if(n._phoneKey===i)return;n._phoneKey=i;const s=e==="lee"?"yulia":"lee";n.desk.userData.screen.material.map=r_(s,t),n.desk.userData.screen.material.needsUpdate=!0}const wa={};function r_(n,e){const t=n+e;return wa[t]||(wa[t]=Ps(n,e)),wa[t]}function a_(n){const e=Lr("airport");if(e){if((p.crowd||[]).forEach((t,i)=>{const s=e.crowd[i];if(s){if(t.id==="lee"&&p.phase!=="scan"){s.visible=!1;return}s.visible=!0,s.position.set(t.x,Math.abs(Math.sin(n*5+i))*.04,t.z),s.rotation.y=t.speed>=0?Math.PI/2:-Math.PI/2}}),e.lee)if(p.leePos){e.lee.visible=!0,e.lee.position.set(p.leePos.x,0,p.leePos.z),e.lee.rotation.y=p.phase==="walkout"?Math.PI:0;const t=e.lee.userData.parts;t!=null&&t.armL&&(t.armL.rotation.z=p.leeWaving?2.5:.16,t.armL.position.set(p.leeWaving?-.42:-.34,p.leeWaving?1.52:1.08,0))}else if(p.phase==="scan"){const t=Xn();t&&(e.lee.visible=!0,e.lee.position.set(t.x,Math.abs(Math.sin(n*5))*.04,t.z),e.lee.rotation.y=Math.PI/2)}else e.lee.visible=!1;if(e.yuliaVenue&&(p.phase==="reunion"&&p.met&&p.leePos?(e.yuliaVenue.visible=!0,e.yuliaVenue.position.set(p.leePos.x-.85,0,p.leePos.z+.25),e.yuliaVenue.rotation.y=0):e.yuliaVenue.visible=!1),e.spotRing){const t=1+Math.sin(n*3)*.07;e.spotRing.scale.set(t,t,t),e.spotRing.visible=p.phase==="reunion"}e.doors&&e.doors.forEach(t=>{const i=p.phase==="walkout"||p.phase==="done"?.85:.12;t.children[0]&&(t.children[0].position.x=-.68-i),t.children[1]&&(t.children[1].position.x=.68+i)})}}function qo(){Ht=!0,Z("#menuOverlay").hidden=!0,Z("#hud").hidden=!1,Z("#controls").hidden=nt,Z("#fallback").hidden=!nt,di.style.display=nt?"none":"block",Li.setAct(p.act),p.musicOn&&Li.start(p.act),!nt&&(qe!=null&&qe.available)&&qe.resize(innerWidth,innerHeight),o_(),ht="",mt(!0),nt&&Vs(!0)}function o_(){p.act===1?p.phase==="intro"?(p.talked.act1Intro=!0,fi(Hh(),()=>{p.phase="muster",at(),ht="",mt(!0)})):p.phase==="muster"&&p.flags.comboIntro?p.flags.comboIntro=!1:p.phase==="march"&&p.flags.gate&&(p.flags.gate=!1):p.act===2?p.phase==="intro2"?fi(yc(),()=>{An("clocks"),p.phase="tasks",at(),ht="",mt(!0)}):p.phase==="call"&&Rh():p.act===3&&p.phase==="scan"&&p.leePos&&(p.leePos=null,p.leeWaving=!1)}function Ch(){const n=p.lang||"en";p=Tr(n),wr=!1,ht="",zn="",Qi="",Ls="",mo="",at(),qo()}function l_(){const n=Fo();n&&(p=n),wr=p.phase==="done",p.act===3&&p.phase==="scan"&&!(p.crowd||[]).length&&(p.crowd=Xo()),qo()}function $o(){p.musicOn=!p.musicOn,Li.setOn(p.musicOn),p.musicOn&&Li.start(p.act),mh(),at()}function jo(n){nt=n,n===!1&&(!qe||!qe.available)&&(nt=!0),Z("#controls").hidden=nt||!Ht,Z("#fallback").hidden=!nt||!Ht,di.style.display=nt?"none":"block",Qi="",zn="",nt?Vs(!0):(qe!=null&&qe.available&&qe.resize(innerWidth,innerHeight),mt(!0))}function Gr(){if(p.act===1)p.actor=p.actor==="lee"?"yulia":"lee";else if(p.act===2)p.sideFocus=p.sideFocus==="lee"?"yulia":"lee",p.selectedJob=null;else return;Mn=null,Ls="",ht="",zn="",mt(!0)}function mc(n,e){const t=ce(n);t.x=e.x,t.z=e.z,t.yaw=0,t.pitch=-.04,p.actor=n,Ah(),at(),ht="",mt(!0)}function Vs(n=!1){if(!nt||!Ht)return;const e=JSON.stringify([p.act,p.phase,p.lang,p.actor,p.sideFocus,p.cycle,p.jobProgress,p.coins,p.met,p.scanLook,Math.round(ce("yulia").x*10),Math.round(ce("lee").x*10),Math.round(ce("yulia").z*10),!!hs()]);if(!n&&e===Qi)return;Qi=e,Z("#fallbackTitle").textContent=`${Rr(p.act)}`,Z("#fallbackObjective").textContent=Wo();const t=Z("#fallbackActions");t.innerHTML="";const i=document.createElement("div");i.className="fb-note",i.id="fbNote";let s=`${X(Ho())}. ${Vo()}`;if(p.act===2&&p.phase==="tasks"){const o=Wn().filter(c=>(p.jobProgress[c.id]||0)>=c.steps).map(c=>X(c.name));o.length&&(s+=" "+X(v(`Done today: ${o.join(" · ")}.`,`Готово сегодня: ${o.join(" · ")}.`))),Hs()&&(s+=" "+X(v("Tap “Next step” once per press — repeat until it disappears. Lee’s jobs earn coins; Yulia’s jobs tend her home.","Нажимайте «Следующий шаг» по одному разу — повторяйте, пока не исчезнет. Работы Ли дают монеты; Юлии — ведут дом.")))}if(p.act===3&&p.phase==="scan"){const o=p.crowd||[],l=p.scanLook>=0&&o[p.scanLook]||null;l?l.id==="lee"?s+=" "+X(v("That one is Lee — dark jacket, battered backpack! Tap Spot Lee now.","Вот он, Ли — тёмная куртка, потрёпанный рюкзак! Нажмите «Найти Ли» сейчас.")):s+=" "+X(v(`Looking at ${X(l.desc||v("a traveller","путешественник"))} — not Lee. Keep sweeping.`,`Смотрите на: ${X(l.desc||v("путешественник","путешественник"))} — не Ли. Продолжайте осматривать.`)):s+=" "+X(v("Tap “Sweep the crowd” to look at the next traveller — it describes each one.","Нажимайте «Осмотреть толпу», чтобы посмотреть на следующего — каждый будет описан."))}p.act===1&&p.phase==="combo"&&!(Oe(ce("lee"),ne.centre)<2.2&&Oe(ce("yulia"),ne.centre)<2.2)&&(s+=" "+X(v("Shield combo unlocks when both squads are standing in the centre circle.","«Комбо щитов» откроется, когда оба отряда будут стоять в центральном круге."))),i.textContent=s,t.appendChild(i);const r=(o,l,c=!1)=>{const h=document.createElement("button");return h.type="button",h.textContent=X(o),h.disabled=c,h.addEventListener("click",()=>{l()}),t.appendChild(h),h},a=hs();if(p.act===1){const o=p.phase==="muster"?{lee:ne.leeFlag,yulia:ne.yuliaFlag}:p.phase==="combo"?{lee:ne.centre,yulia:ne.centre}:{lee:ne.gateLee,yulia:ne.gateYulia},l=p.phase==="muster"?[v("Walk Lee squad to his flag","Отряд Ли — к его флагу"),v("Walk Yulia squad to her flag","Отряд Юлии — к её флагу")]:p.phase==="combo"?[v("Stand Lee back to back in the centre","Ли — спина к спине в центр"),v("Stand Yulia back to back in the centre","Юлия — спина к спине в центр")]:[v("March Lee to the peace gate","Ли — к мирным воротам"),v("March Yulia to the peace gate","Юлия — к мирным воротам")],c=Oe(ce("lee"),o.lee)<2.2,h=Oe(ce("yulia"),o.yulia)<2.2;r(c?v(l[0].en+" ✓",l[0].ru+" ✓"):l[0],()=>mc("lee",o.lee),Gt()||c),r(h?v(l[1].en+" ✓",l[1].ru+" ✓"):l[1],()=>mc("yulia",o.yulia),Gt()||h),r(v("Shield combo","Комбо щитов"),()=>wh(),!(p.phase==="combo"&&Oe(ce("lee"),ne.centre)<2.2&&Oe(ce("yulia"),ne.centre)<2.2)||Gt()),r(v("Take the shore photo","Сделать фото берега"),()=>{ce(p.actor).x=ne.river.x,ce(p.actor).z=ne.river.z,Ai()},Gt())}else if(p.act===2){if(p.phase==="tasks")for(const o of Wn()){const l=p.jobProgress[o.id]||0;l>=o.steps||r(v(`Next step: ${X(o.name)} (${l}/${o.steps})`,`Следующий шаг: ${X(o.name)} (${l}/${o.steps})`),()=>{p.sideFocus=o.side,Is(o.id)},Gt())}p.phase==="callphoto"&&r(v("Take the call photo","Сделать фото звонка"),()=>Ai(),Gt())}else if(p.act===3)if(p.phase==="scan"){const o=p.scanLook>=0&&(p.crowd||[])[p.scanLook]||null;r(v(`Sweep the crowd (look closer) — traveller ${Math.max(0,p.scanLook+1)}/${(p.crowd||[]).length}`,`Осмотреть толпу (ближе) — путешественник ${Math.max(0,p.scanLook+1)}/${(p.crowd||[]).length}`),()=>{const l=p.crowd||[];p.scanLook=((p.scanLook+1)%l.length+l.length)%l.length;const c=l[p.scanLook];if(c){const h=ce("yulia");h.yaw=un(h,c),h.pitch=-.03}Qi="",Vs(!0)},Gt()),r(o&&o.id==="lee"?v("Spot Lee — that’s him!","Найти Ли — это он!"):v("Spot Lee","Найти Ли"),()=>Yo(),Gt())}else p.phase==="reunion"?(r(v("Walk Yulia to Lee","Довести Юлию до Ли"),()=>{p.leePos&&(ce("yulia").x=p.leePos.x,ce("yulia").z=p.leePos.z+1.6,ce("yulia").yaw=Math.PI),p.met=!0,at(),ht="",mt(!0)},Gt()||p.met),r(v("Walk together to the photo spot","Идти вместе к месту для фото"),()=>{ce("yulia").x=Vn.x,ce("yulia").z=Vn.z,p.met=!0,at(),ht="",mt(!0)},Gt()||!p.met)):p.phase==="walkout"&&r(v("Finish the walk-out","Завершить выход"),()=>{ce("yulia").z=Br.z[0]+.4},!1);r(a?v("Take photo","Сделать фото"):v("Take photo (selfie works anywhere)","Фото (селфи — где угодно)"),()=>Ai(),Gt()),r(p.sideFocus==="lee"?v("Switch to Yulia","Переключить на Юлию"):v("Switch to Lee","Переключить на Ли"),()=>Gr(),p.act===3||Gt())}function li(){return!Ht||!Z("#menuOverlay").hidden||!Z("#panelOverlay").hidden||!Z("#completeOverlay").hidden||!Z("#photoOverlay").hidden||Gt()}function c_(){let n=0,e=0;an.has("KeyW")&&(n+=1),an.has("KeyS")&&(n-=1),an.has("KeyD")&&(e+=1),an.has("KeyA")&&(e-=1);const t=-Tn.y,i=Tn.x;let s=Xt(n+t,-1,1),r=Xt(e+i,-1,1);const a=Math.hypot(s,r);return a>1&&(s/=a,r/=a),{f:s,s:r}}function h_(n){const e=ce(pt());an.has("ArrowLeft")&&(e.yaw+=1.9*n),an.has("ArrowRight")&&(e.yaw-=1.9*n),an.has("ArrowUp")&&(e.pitch=Xt((e.pitch||0)+1.2*n,-.95,.95)),an.has("ArrowDown")&&(e.pitch=Xt((e.pitch||0)-1.2*n,-.95,.95));const{f:t,s:i}=c_();if(!t&&!i)return;const s=p.act===1?4.3:p.act===2?2.7:3.4,r=-Math.sin(e.yaw||0),a=-Math.cos(e.yaw||0),o=Math.cos(e.yaw||0),l=-Math.sin(e.yaw||0);e.x+=(r*t+o*i)*s*n,e.z+=(a*t+l*i)*s*n,fh(e)}let gc=performance.now();function Ph(n){requestAnimationFrame(Ph);const e=Math.min(.05,(n-gc)/1e3);gc=n;const t=n/1e3;if(Ht&&!li()&&!nt){if(p.act!==3||p.phase!=="walkout")h_(e);else{const s=ce("yulia");an.has("ArrowLeft")&&(s.yaw+=1.9*e),an.has("ArrowRight")&&(s.yaw-=1.9*e)}p.act===1?$g(e):p.act===3?dc(e):p.act}if(nt&&p.act===3&&p.phase==="walkout"&&!li()&&dc(e),!nt&&qe&&qe.available){const s=Hr(),r=ce(pt());qe.setLook(r,r.yaw||0,r.pitch||0);const a=pt()+"|"+(p.phase==="call"||p.phase==="callphoto"?"call":"idle")+"|"+p.act;a!==mo&&(mo=a,qe.setViewmodelWho(pt(),p.phase==="call"||p.phase==="callphoto"?"call":"idle")),p.act===1?i_(e,t):p.act===2?s_(t):a_(t),qe.render(s),Wg()}Ht&&!li()?mt():Ht&&nt&&Vs()}function Lh(){qe&&qe.available&&qe.resize(innerWidth,innerHeight)}addEventListener("resize",Lh);const us=Z("#stick"),Ih=Z("#stickKnob");function Dh(n){const e=us.getBoundingClientRect();let t=(n.clientX-(e.left+e.width/2))/(e.width/2),i=(n.clientY-(e.top+e.height/2))/(e.height/2);const s=Math.hypot(t,i);s>1&&(t/=s,i/=s),Tn.x=t,Tn.y=i,Ih.style.transform=`translate(${t*26}px,${i*26}px)`}us.addEventListener("pointerdown",n=>{Tn.id=n.pointerId,us.setPointerCapture(n.pointerId),Dh(n)});us.addEventListener("pointermove",n=>{Tn.id===n.pointerId&&Dh(n)});const Uh=n=>{Tn.id===n.pointerId&&(Tn.id=null,Tn.x=0,Tn.y=0,Ih.style.transform="")};us.addEventListener("pointerup",Uh);us.addEventListener("pointercancel",Uh);di.addEventListener("pointerdown",n=>{if(!(li()||nt)){p.musicOn&&Li.start(p.act),en={id:n.pointerId,x:n.clientX,y:n.clientY,moved:0,t:performance.now()};try{di.setPointerCapture(n.pointerId)}catch{}}});di.addEventListener("pointermove",n=>{if(!en||en.id!==n.pointerId)return;const e=n.clientX-en.x,t=n.clientY-en.y;en.x=n.clientX,en.y=n.clientY,en.moved+=Math.abs(e)+Math.abs(t);const i=ce(pt());i.yaw=(i.yaw||0)-e*.005,i.pitch=Xt((i.pitch||0)-t*.004,-.95,.95)});const Nh=n=>{if(!en||en.id!==n.pointerId)return;const e=en.moved<12&&performance.now()-en.t<450;en=null,e&&Ht&&!li()&&!nt&&Bo()};di.addEventListener("pointerup",Nh);di.addEventListener("pointercancel",Nh);addEventListener("keydown",n=>{if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&Ht&&!li()&&n.preventDefault(),an.add(n.code),!n.repeat){if(!Z("#photoOverlay").hidden&&n.code==="Escape"){St=null,Z("#photoOverlay").hidden=!0;return}if(Gt()){(n.code==="Enter"||n.code==="Space")&&!Z("#dialogueNext").hidden&&document.activeElement===document.body&&vh();return}if(!li())if(n.code==="Space"||n.code==="KeyE"){n.preventDefault();const t=Pr();t.enabled?t.run():Bo()}else n.code==="KeyQ"||n.code==="Tab"?(n.code==="Tab"&&n.preventDefault(),Gr()):n.code==="KeyF"?Ai():n.code==="KeyM"&&$o()}});addEventListener("keyup",n=>an.delete(n.code));addEventListener("blur",()=>an.clear());document.addEventListener("visibilitychange",()=>{document.hidden&&at()});Z("#newBtn").addEventListener("click",()=>{Ch()});Z("#continueBtn").addEventListener("click",()=>{l_()});Z("#storyModeBtn").addEventListener("click",()=>{jo(!0),Ht?Z("#menuOverlay").hidden=!0:(Ht=!0,qo())});Z("#howBtn").addEventListener("click",()=>{const n=Z("#howPanel");n.hidden=!n.hidden});Z("#menuListBtn").addEventListener("click",yh);Z("#menuAlbumBtn").addEventListener("click",Mh);Z("#listBtn").addEventListener("click",yh);Z("#albumBtn").addEventListener("click",Mh);Z("#menuBtn").addEventListener("click",Og);const _c=Z("#helpBtn");_c&&_c.addEventListener("click",Fg);const xc=Z("#taskPanelHead");xc&&xc.addEventListener("click",()=>{const n=Z("#taskList");n&&(n.hidden=!n.hidden)});Z("#panelClose").addEventListener("click",ji);Z("#menuLangBtn").addEventListener("click",()=>Z("#langBtn").click());Z("#langBtn").addEventListener("click",()=>{p.lang=p.lang==="en"?"ru":"en",document.documentElement.lang=p.lang,at(),ph(),ht="",zn="",Qi="",Ls="",tt&&zo(),mt(!0)});Z("#musicBtn").addEventListener("click",$o);Z("#actionBtn").addEventListener("click",()=>{const n=Pr();n.enabled?n.run():Bo()});Z("#switchBtn").addEventListener("click",Gr);Z("#photoBtn").addEventListener("click",Ai);Z("#flipBtn").addEventListener("click",Hg);Z("#dialogueNext").addEventListener("click",vh);Z("#dialogueClose").addEventListener("click",ko);Z("#shutterBtn").addEventListener("click",Vg);Z("#photoCancel").addEventListener("click",()=>{St=null,Z("#photoOverlay").hidden=!0});Z("#nextChapterBtn").addEventListener("click",()=>{Z("#completeOverlay").hidden=!0;const n=po;po=null,n&&n(),ht="",mt(!0)});addEventListener("beforeunload",at);function u_(n,e,t){const i=ce(t||pt());return i.yaw=un(i,{x:n,z:e}),i.pitch=Xt(i.pitch||0,-.95,.95),{...i}}function d_(n,e,t,i=1.3){const s=ce(t||pt()),r=un({x:n,z:e},s),a=-Math.sin(r),o=-Math.cos(r);return s.x=n-a*i,s.z=e-o*i,s.yaw=r,fh(s),{...s}}const Fh={state:()=>JSON.parse(JSON.stringify(p,(n,e)=>n.startsWith("_")?void 0:e)),act:()=>p.act,phase:()=>p.phase,chapterId:()=>p.act===1?"act1":p.act===2?"act2":"act3",lang:()=>p.lang,setLang:n=>{p.lang!==n&&Z("#langBtn").click()},fallbackMode:()=>nt,setFallback:n=>jo(!!n),povAvailable:()=>!!(qe&&qe.available),guide:()=>Vo(),where:()=>X(Ho()),crowdDesc:()=>(p.crowd||[]).map(n=>({id:n.id,desc:n.desc?X(n.desc):""})),scanLook:()=>p.scanLook,sceneKey:()=>Hr(),actor:()=>p.actor,sideFocus:()=>p.sideFocus,pose:n=>({...ce(n||pt())}),playerPose:()=>({...ce(pt())}),squadPos:n=>{const e=ce(n);return{x:e.x,z:e.z,yaw:e.yaw}},yuliaPos:()=>{const n=ce("yulia");return{x:n.x,z:n.z,yaw:n.yaw}},lookToward:u_,teleportNear:d_,interactables:()=>Cr().map(n=>({id:n.id,kind:n.kind,jobId:n.jobId||null,side:n.side||null,x:n.x,z:n.z,label:n.label?X(n.label):n.id})),highlighted:()=>{const n=Mn||Bs();return n?{id:n.id,kind:n.kind,jobId:n.jobId||null,x:n.x,z:n.z}:null},crowd:()=>(p.crowd||[]).map(n=>({id:n.id,x:n.x,z:n.z})),leeCrowdPos:()=>{const n=Xn();return n?{x:n.x,z:n.z}:null},leePos:()=>p.leePos?{...p.leePos}:null,leeVisibleFront:()=>!!p.leePos&&p.phase!=="scan",angleToLee:()=>Qg(),trySpot:()=>Yo(),coins:()=>p.coins,garlandPresses:()=>p.garlandPresses,jobs:()=>Wn().map(n=>({id:n.id,side:n.side,done:p.jobProgress[n.id]||0,steps:n.steps})),hotspots:()=>Cr().filter(n=>n.kind==="job").map(n=>({jobId:n.jobId,side:n.side,step:n.step,total:n.total,x:n.x,z:n.z})),photoActive:()=>!!hs(),photoMode:()=>(St==null?void 0:St.mode)||null,listDone:()=>[...p.listDone],photos:()=>p.photos.map(n=>({caption:n.caption,act:n.act,kind:n.kind||"scene"}))};window.__threeActs=Fh;window.__tcPOV=Fh;const vc=Fo();vc&&(p={...p,lang:vc.lang||"en"});document.documentElement.lang=p.lang;ph();gh();Lh();requestAnimationFrame(Ph);
