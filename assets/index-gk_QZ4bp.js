(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const x=(n,e)=>({en:n,ru:e}),ft=(n,e,t,i=null)=>({who:n,text:x(e,t),sub:i}),ri=(n,e,t=null)=>({label:n,bark:e,who:t}),Hh=[{id:"clocks",en:"Two clocks, one hallway",ru:"Двое часов — один коридор"},{id:"kitten",en:"The kitten ended the call",ru:"Котёнок закончил звонок"},{id:"shore",en:"A pocket of shore, sent to her",ru:"Кусочек берега — ей"},{id:"garland",en:"Garland lights, section by section",ru:"Гирлянда зажигается участками"},{id:"phrase",en:"This word, with me",ru:"Это слово — со мной"},{id:"stay",en:"Stay awake, laugh anyway",ru:"Не спать — и всё равно смеяться"},{id:"jar",en:"The China Savings Jar fills up",ru:"Банка на Китай наполняется"},{id:"walkout",en:"Walk out together (imagined)",ru:"Выйти вместе (воображаемо)"}],ts=105,rn=[{id:"c1",title:x("Ordinary days","Обычные дни"),leeJobs:[{id:"floor",steps:6,coins:20,name:x("Lay the floorboards","Положить доски пола"),done:x("Floorboards laid. Scotland is officially walkable.","Доски уложены. Шотландия официально проходима пешком.")},{id:"boxes",steps:4,coins:15,name:x("Carry the hall boxes","Унести коробки в прихожей"),done:x("Boxes carried. The teddy on top has seen things.","Коробки унесены. Мишка сверху многое видел.")}],yuliaTasks:[{id:"plants",steps:4,name:x("Water the plants","Полить растения"),done:x("Plants watered. The dramatic fern forgives everyone.","Растения политы. Драматичный папоротник всех прощает.")},{id:"kittenhello",steps:2,name:x("Say hello to the kitten","Поздороваться с котёнком"),done:x("The kitten accepts the greeting with full supervisor authority.","Котёнок принимает приветствие со всей властью смотрителя.")}]},{id:"c2",title:x("Coins and lights","Монеты и огни"),leeJobs:[{id:"chairs",steps:5,coins:25,name:x("Stack the café chairs","Сложить стулья кафе"),done:x("Chairs stacked. Café: one, Lee: also one, but tired.","Стулья сложены. Кафе — один, Ли — тоже один, но устал.")},{id:"tray",steps:4,coins:15,name:x("Balance the tray run","Пронести поднос, не уронив"),done:x("Tray delivered. Nothing spilled, including dignity. Mostly.","Поднос доставлен. Ничего не пролито. Достоинство — почти цело.")}],yuliaTasks:[{id:"scarf",steps:3,name:x("Pack the warm scarf","Сложить тёплый шарф"),done:x("Scarf packed. Minus-thirty ready, heart elsewhere.","Шарф сложен. К минус тридцати готова, сердце пока в другом месте.")},{id:"garland",steps:3,name:x("Light the garland","Зажечь гирлянду"),done:x("Third section lit. Sacred glow, nearly official.","Третий участок горит. Святое свечение почти официально.")}]},{id:"c3",title:x("Almost","Почти"),leeJobs:[{id:"lamp",steps:4,coins:20,name:x("Repair the kitchen lamp","Починить кухонную лампу"),done:x("Lamp repaired. It now outshines his excuses.","Лампа починенa. Теперь она ярче его отговорок.")},{id:"soup",steps:2,coins:10,name:x("Stir the stay-awake soup","Помешать «бодрящий» суп"),done:x("Soup stirred twice, confidently wrong, as planned.","Суп помешан дважды — уверенно и неправильно, как задумано.")}],yuliaTasks:[{id:"passport",steps:2,name:x("Check the passport","Проверить паспорт"),done:x("Passport found. The photo is doing its best.","Паспорт найден. Фото старается изо всех сил.")},{id:"airportlist",steps:4,name:x("Finish the airport list","Закончить список в аэропорт"),done:x("Airport list finished. Ticket, scarf, courage: packed.","Список в аэропорт готов. Билет, шарф, смелость — упакованы.")}]}],mr=[{en:"Again",ru:"Снова"},{en:"slower",ru:"медленнее"},{en:"repeat",ru:"повтори"},{en:"this",ru:"это"},{en:"word",ru:"слово"},{en:"with",ru:"со"},{en:"me",ru:"мной"}];function Vh(){return[ft("N","Two laptops, two rooms, one game. Lee is at his laptop in Scotland — 00:10. Yulia is at hers in Irkutsk — 08:10. Voice chat on. This valley is the game on their screens.","Два ноутбука, две комнаты, одна игра. Ли за ноутбуком в Шотландии — 00:10. Юлия за своим в Иркутске — 08:10. Голосовой чат включён. Эта долина — игра на их экранах."),ft("Y","Highlander, your left shield is held together by optimism. Move it before the gremlins steal more biscuit money.","Горец, твой левый щит держится на оптимизме. Двигай его, пока озорники не украли ещё денег на печеньки.",x("Yulia · Little Bear — Irkutsk laptop","Юлия · Медвежонок — ноутбук в Иркутске")),ft("L","Copy that, Little Bear. Right flank, snacks secured. Raid in three, two—","Понял, Медвежонок. Правый фланг, перекусы при мне. Рейд через три, два—",x("Lee · Highlander — Scotland laptop","Ли · Горец — ноутбук в Шотландии")),ft("N","They were never in the same room. The people were thousands of kilometres apart; their squads are together on screen, causing havoc on voice chat. You will play both laptops — Switch jumps between their homes.","Они никогда не были в одной комнате. Люди — за тысячи километров друг от друга, а их отряды вместе на экране и творят бедлам в голосовом чате. Вы будете играть на обоих ноутбуках — «Сменить» переносит между их домами.")]}function Gh(){return[ft("N","Now make the avatars stand back to back in the centre circle — while the real Lee and Yulia stay far apart, on voice chat, each at their own laptop.","Теперь поставьте аватаров спина к спине в центральный круг — а настоящие Ли и Юлия остаются далеко друг от друга, в голосовом чате, каждый за своим ноутбуком."),{who:"L",text:x("Shield combo. You take the gremlins on the north-east, I take the snacks. Same game, remember?","Комбо щитов. Ты берёшь озорников на северо-востоке, я — перекусы. Одна игра, помнишь?"),choices:[ri(x("“Back to back?”","«Спиной к спине?»"),x("On screen, yes — back to back. Nobody sneaks up on the queen.","На экране — да, спина к спине. К королеве никто не подкрадётся."),"Y"),ri(x("“Different laptops?”","«Разные ноутбуки?»"),x("Different laptops, same team. That was always the trick.","Разные ноутбуки — одна команда. В этом был весь трюк."),"Y")]},ft("Y","Twin peace shields up. We march when the oat-cake diplomats say so — and log off together, later.","Парные щиты мира подняты. Маршируем, когда скажут овсяные дипломаты, — а выйдем из игры вместе, позже.",x("Yulia · Little Bear","Юлия · Медвежонок"))]}function Wh(){return[ft("N","They did not win by conquering anybody. On two distant screens, the gremlins applauded, stole one biscuit each in-game, and Lee and Yulia logged off laughing.","Они победили не завоеванием. На двух далёких экранах озорники поаплодировали, украли в игре по печеньке, а Ли и Юлия вышли из игры, смеясь."),ft("L","Same team, Little Bear. Different laptops, different countries — same team.","Одна команда, Медвежонок. Разные ноутбуки, разные страны — одна команда.",x("Lee · Highlander","Ли · Горец"))]}function Mc(){return[ft("N","Screens off. The game becomes ordinary days: two real homes, two clocks, one unfinished list to fill together.","Экраны выключены. Игра становится обычными днями: два настоящих дома, двое часов и один незаконченный список, который нужно заполнить вместе."),ft("Y","Two clocks. Mine says 08:10. His says 00:10. The eight hours are not a wall. They are a hallway.","Двое часов. Мои показывают 08:10. Его — 00:10. Эти восемь часов — не стена. Это коридор.",x("Yulia · Little Bear","Юлия · Медвежонок")),ft("L","Just past midnight here, morning there — same conversation.","Здесь только что полночь, там утро — один разговор.",x("Lee · Highlander","Ли · Горец"))]}function Xh(n){return n==="c1"?[ft("Y","Look — she has moved from the cushion on to my keyboard. The framed photo beside her is last time. This supervisor is live, today, in my flat.","Смотри — она перебралась с подушки на мою клавиатуру. Фото в рамке рядом — это прошлый раз. А эта смотрительница живая, сегодняшняя, у меня дома.",x("Yulia · Little Bear","Юлия · Медвежонок")),{who:"L",text:x("I see a very small manager ending our meeting.","Я вижу очень маленького менеджера, который заканчивает нашу встречу."),choices:[ri(x("“Supervisor, your verdict?”","«Смотритель, твой вердикт?»"),x("One slow blink. The supervisor ends the call by sitting on the keyboard.","Один медленный взгляд. Смотритель заканчивает звонок, усаживаясь на клавиатуру.")),ri(x("Move the keyboard. Gently.","Отодвинуть клавиатуру. Осторожно."),x("She stays exactly where she is. The call ends under one warm, immovable kitten.","Она остаётся ровно там, где сидит. Звонок заканчивается под одним тёплым, неподвижным котёнком."))]},ft("N","The kitten ended the call, and nobody minded.","Котёнок закончил звонок, и никто не был против.")]:n==="c2"?[ft("Y","Again — slower. Repeat this word with me, Highlander.","Снова — медленнее. Повтори это слово со мной, Горец.",x("Yulia · Little Bear","Юлия · Медвежонок")),{who:"L",text:x("I am ready. Teach me properly, Little Bear.","Я готов. Научи меня правильно, Медвежонок."),special:"phrase"},ft("L","Your morning, my night — and we are still ranking your clouds by personality.","Твоё утро, моя ночь — а мы всё ещё сортируем твои облака по характеру.",x("Lee · Highlander","Ли · Горец")),ft("Y","Your night ending. My morning beginning. Still one conversation.","Твоя ночь заканчивается. Моё утро начинается. Всё равно один разговор.",x("Yulia · Little Bear","Юлия · Медвежонок"))]:[ft("L","Just past midnight for me — and morning for you, half asleep. I am cooking badly on purpose so you stay awake laughing.","У меня только что полночь, а у тебя утро — ты полусонная. Я специально плохо готовлю, чтобы ты смеялась и не засыпала.",x("Lee · Highlander","Ли · Горец")),{who:"Y",text:x("I am awake. That is not the soup. That is you being ridiculous in my favourite way.","Я не сплю. Это не суп. Это ты нелепый в моём любимом смысле."),choices:[ri(x("“Ridiculous counts as a food group?”","«Нелепость — это группа продуктов?»"),x("Highlander, everything you cook is a food group and a warning.","Горец, всё, что ты готовишь, — и группа продуктов, и предупреждение."),"Y"),ri(x("“Stay on the line?”","«Остаёшься на линии?»"),x("I am staying. Morning can wait four more minutes.","Остаюсь. Утро подождёт ещё четыре минуты."),"Y")]},ft("N","Coins in the jar, lists on the fridge, and two clocks politely agreeing to be ignored.","Монеты в банке, списки на холодильнике — и двое часов вежливо соглашаются, что их можно не слушать.")]}function Yh(n){return n==="c1"?{title:x("Item written: the kitten ended the call","Записано: котёнок закончил звонок"),text:x("A framed photo for last time, a live kitten on the keyboard today, and a call that ended exactly when the supervisor decided.","Фото в рамке — про прошлый раз, живой котёнок на клавиатуре — про сегодня, а звонок закончился ровно тогда, когда решила смотрительница."),keepsake:x("Keepsake: the framed supervisor photo — clearly a photo, beside today’s live kitten.","Сувенир: фото «смотрительницы» в рамке — именно фото, рядом с сегодняшним живым котёнком.")}:n==="c2"?{title:x("Item written: section by section","Записано: участок за участком"),text:x("Garland lights rose one section per press, the scarf was packed warm, and Yulia taught Lee the phrase properly: repeat this word with me.","Огни гирлянды загорались по одному участку за нажатие, шарф был сложен тепло, а Юлия правильно научила Ли фразу: повтори это слово со мной."),keepsake:x("Keepsake: one third of a garland, glowing on cue.","Сувенир: треть гирлянды, светящаяся по команде.")}:{title:x("Item written: almost","Записано: почти"),text:x("The lamp works, the soup is stirred twice, the passport is found, and the jar is full enough to believe in. Beijing stops being a word.","Лампа работает, суп помешан дважды, паспорт найден, а банка наполнилась достаточно, чтобы в неё поверить. Пекин перестаёт быть просто словом."),keepsake:x("Keepsake: the China Savings Jar, full.","Сувенир: банка на Китай — полная.")}}function qh(){return[ft("Y","Dark jacket. Battered backpack. Tape renewed. That is my Highlander.","Тёмная куртка. Потрёпанный рюкзак. Скотч обновлён. Это мой Горец.",x("Yulia · Little Bear","Юлия · Медвежонок")),ft("L","Little Bear — hi. Hi. I rehearsed normal and lost immediately.","Медвежонок — привет. Привет. Я репетировал «нормально» и сразу проиграл.",x("Lee · Highlander","Ли · Горец")),{who:"Y",text:x("Years of hallways, and you found the right minute.","Годы коридоров — и ты нашёл нужную минуту."),choices:[ri(x("“Walk with me?”","«Пойдёшь со мной?»"),x("She takes his sleeve like a flag. The crowd makes way for a very small parade.","Она берёт его за рукав, как флаг. Толпа расступается перед очень маленьким парадом.")),ri(x("“No screens now?”","«Теперь без экранов?»"),x("No screens. Just a battered backpack and somebody to carry the quiet parts.","Без экранов. Только потрёпанный рюкзак и кто-то, кто понесёт тихие части пути."),"L")]}]}function $h(){return{title:x("The same room (imagined)","Одна комната (воображаемо)"),text:x("This meeting is the story’s imagined finale — the one Lee and Yulia keep walking toward, from Act I’s march on two distant laptops, through Act II’s calls in two real homes, to every coin in the jar. In the story, they walk out together: no timers, no time zones, just a pocket of shore, a kitten supervisor on duty by phone, and two people who stayed on the same team.","Эта встреча — воображаемый финал истории, к которому Ли и Юлия идут от марша Акта I на двух далёких ноутбуках, через звонки Акта II в двух настоящих домах, до каждой монеты в банке. В истории они выходят вместе: без таймеров и часовых поясов — только кусочек берега, котёнок-смотритель на связи и двое, оставшиеся в одной команде.")}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vo="170",jh=0,rl=1,Kh=2,Sc=1,Jh=2,On=3,ui=0,Jt=1,sn=2,li=0,Ki=1,al=2,ol=3,ll=4,Zh=5,Ei=100,Qh=101,eu=102,tu=103,nu=104,iu=200,su=201,ru=202,au=203,Ca=204,Pa=205,ou=206,lu=207,cu=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,La=0,Ia=1,Da=2,ns=3,Ua=4,Na=5,Fa=6,Oa=7,bc=0,gu=1,_u=2,ci=0,xu=1,vu=2,yu=3,Mu=4,Su=5,bu=6,Eu=7,Ec=300,is=301,ss=302,ka=303,za=304,Dr=306,Sr=1e3,wi=1001,Ba=1002,yn=1003,Tu=1004,Ys=1005,En=1006,qr=1007,Ai=1008,Gn=1009,Tc=1010,wc=1011,Ls=1012,yo=1013,Ci=1014,zn=1015,Us=1016,Mo=1017,So=1018,rs=1020,Ac=35902,Rc=1021,Cc=1022,vn=1023,Pc=1024,Lc=1025,Ji=1026,as=1027,Ic=1028,bo=1029,Dc=1030,Eo=1031,To=1033,gr=33776,_r=33777,xr=33778,vr=33779,Ha=35840,Va=35841,Ga=35842,Wa=35843,Xa=36196,Ya=37492,qa=37496,$a=37808,ja=37809,Ka=37810,Ja=37811,Za=37812,Qa=37813,eo=37814,to=37815,no=37816,io=37817,so=37818,ro=37819,ao=37820,oo=37821,yr=36492,lo=36494,co=36495,Uc=36283,ho=36284,uo=36285,fo=36286,wu=3200,Au=3201,Nc=0,Ru=1,ii="",Kt="srgb",fs="srgb-linear",Ur="linear",ut="srgb",Ui=7680,cl=519,Cu=512,Pu=513,Lu=514,Fc=515,Iu=516,Du=517,Uu=518,Nu=519,hl=35044,ul="300 es",Bn=2e3,br=2001;class ps{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,po=180/Math.PI;function Ns(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Fu(n,e){return(n%e+e)%e}function jr(n,e,t){return(1-t)*n+t*e}function ys(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Ae{constructor(e=0,t=0){Ae.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,t,i,s,r,a,o,l,c){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],m=i[5],_=i[8],M=s[0],g=s[3],u=s[6],w=s[1],T=s[4],y=s[7],z=s[2],P=s[5],C=s[8];return r[0]=a*M+o*w+l*z,r[3]=a*g+o*T+l*P,r[6]=a*u+o*y+l*C,r[1]=c*M+h*w+f*z,r[4]=c*g+h*T+f*P,r[7]=c*u+h*y+f*C,r[2]=p*M+m*w+_*z,r[5]=p*g+m*T+_*P,r[8]=p*u+m*y+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,p=o*l-h*r,m=c*r-a*l,_=t*f+i*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=f*M,e[1]=(s*c-h*i)*M,e[2]=(o*i-s*a)*M,e[3]=p*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Kr.makeScale(e,t)),this}rotate(e){return this.premultiply(Kr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Kr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Kr=new He;function Oc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ou(){const n=Er("canvas");return n.style.display="block",n}const dl={};function ws(n){n in dl||(dl[n]=!0,console.warn(n))}function ku(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function zu(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bu(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(n.r=Vn(n.r),n.g=Vn(n.g),n.b=Vn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ii?Ur:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const fl=[.64,.33,.3,.6,.15,.06],pl=[.2126,.7152,.0722],ml=[.3127,.329],gl=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[fs]:{primaries:fl,whitePoint:ml,transfer:Ur,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:fl,whitePoint:ml,transfer:ut,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});let Ni;class Hu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ni===void 0&&(Ni=Er("canvas")),Ni.width=e.width,Ni.height=e.height;const i=Ni.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ni}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Er("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vn(t[i]/255)*255):t[i]=Vn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Vu=0;class kc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jr(s[a].image)):r.push(Jr(s[a]))}else r=Jr(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Jr(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gu=0;class Xt extends ps{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,i=wi,s=wi,r=En,a=Ai,o=vn,l=Gn,c=Xt.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Ns(),this.name="",this.source=new kc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ec)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sr:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sr:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Ec;Xt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,s=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],f=l[8],p=l[1],m=l[5],_=l[9],M=l[2],g=l[6],u=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(c+1)/2,y=(m+1)/2,z=(u+1)/2,P=(h+p)/4,C=(f+M)/4,I=(_+g)/4;return T>y&&T>z?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=P/i,r=C/i):y>z?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=P/s,r=I/s):z<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),i=C/r,s=I/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-_)*(g-_)+(f-M)*(f-M)+(p-h)*(p-h));return Math.abs(w)<.001&&(w=1),this.x=(g-_)/w,this.y=(f-M)/w,this.z=(p-h)/w,this.w=Math.acos((c+m+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wu extends ps{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Xt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new kc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends Wu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zc extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xu extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Fs{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3];const p=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=_,e[t+3]=M;return}if(f!==M||l!==p||c!==m||h!==_){let g=1-o;const u=l*p+c*m+h*_+f*M,w=u>=0?1:-1,T=1-u*u;if(T>Number.EPSILON){const z=Math.sqrt(T),P=Math.atan2(z,u*w);g=Math.sin(g*P)/z,o=Math.sin(o*P)/z}const y=o*w;if(l=l*g+p*y,c=c*g+m*y,h=h*g+_*y,f=f*g+M*y,g===1-o){const z=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=z,c*=z,h*=z,f*=z}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],p=r[a+1],m=r[a+2],_=r[a+3];return e[t]=o*_+h*f+l*m-c*p,e[t+1]=l*_+h*p+c*f-o*m,e[t+2]=c*_+h*m+o*p-l*f,e[t+3]=h*_-o*f-l*p-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),p=l(i/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=p*h*f+c*m*_,this._y=c*m*f-p*h*_,this._z=c*h*_+p*m*f,this._w=c*h*f-p*m*_;break;case"YXZ":this._x=p*h*f+c*m*_,this._y=c*m*f-p*h*_,this._z=c*h*_-p*m*f,this._w=c*h*f+p*m*_;break;case"ZXY":this._x=p*h*f-c*m*_,this._y=c*m*f+p*h*_,this._z=c*h*_+p*m*f,this._w=c*h*f-p*m*_;break;case"ZYX":this._x=p*h*f-c*m*_,this._y=c*m*f+p*h*_,this._z=c*h*_-p*m*f,this._w=c*h*f+p*m*_;break;case"YZX":this._x=p*h*f+c*m*_,this._y=c*m*f+p*h*_,this._z=c*h*_-p*m*f,this._w=c*h*f-p*m*_;break;case"XZY":this._x=p*h*f-c*m*_,this._y=c*m*f-p*h*_,this._z=c*h*_+p*m*f,this._w=c*h*f+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],p=i+o+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>f){const m=2*Math.sqrt(1+i-o-f);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>f){const m=2*Math.sqrt(1+o-i-f);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+f-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=a*f+this._w*p,this._x=i*f+this._x*p,this._y=s*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zr.copy(this).projectOnVector(e),this.sub(Zr)}reflect(e){return this.sub(Zr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zr=new L,xl=new Fs;class Os{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(r,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qs.copy(i.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ms),$s.subVectors(this.max,Ms),Fi.subVectors(e.a,Ms),Oi.subVectors(e.b,Ms),ki.subVectors(e.c,Ms),Jn.subVectors(Oi,Fi),Zn.subVectors(ki,Oi),gi.subVectors(Fi,ki);let t=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-gi.z,gi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,gi.z,0,-gi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-gi.y,gi.x,0];return!Qr(t,Fi,Oi,ki,$s)||(t=[1,0,0,0,1,0,0,0,1],!Qr(t,Fi,Oi,ki,$s))?!1:(js.crossVectors(Jn,Zn),t=[js.x,js.y,js.z],Qr(t,Fi,Oi,ki,$s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const In=[new L,new L,new L,new L,new L,new L,new L,new L],mn=new L,qs=new Os,Fi=new L,Oi=new L,ki=new L,Jn=new L,Zn=new L,gi=new L,Ms=new L,$s=new L,js=new L,_i=new L;function Qr(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_i.fromArray(n,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=i.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Yu=new Os,Ss=new L,ea=new L;class wo{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Yu.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ss.subVectors(e,this.center);const t=Ss.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ss,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ss.copy(e.center).add(ea)),this.expandByPoint(Ss.copy(e.center).sub(ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new L,ta=new L,Ks=new L,Qn=new L,na=new L,Js=new L,ia=new L;class qu{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ta.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(ta);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Ks),o=Qn.dot(this.direction),l=-Qn.dot(Ks),c=Qn.lengthSq(),h=Math.abs(1-a*a);let f,p,m,_;if(h>0)if(f=a*l-o,p=a*o-l,_=r*h,f>=0)if(p>=-_)if(p<=_){const M=1/h;f*=M,p*=M,m=f*(f+a*p+2*o)+p*(a*f+p+2*l)+c}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;else p<=-_?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c):p<=_?(f=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-l),r),m=-f*f+p*(p+2*l)+c);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ta).addScaledVector(Ks,p),m}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const i=Dn.dot(this.direction),s=Dn.dot(Dn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,s=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,s=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,a=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,a=(e.min.y-p.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,s,r){na.subVectors(t,e),Js.subVectors(i,e),ia.crossVectors(na,Js);let a=this.direction.dot(ia),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);const l=o*this.direction.dot(Js.crossVectors(Qn,Js));if(l<0)return null;const c=o*this.direction.dot(na.cross(Qn));if(c<0||l+c>a)return null;const h=-o*Qn.dot(ia);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class St{constructor(e,t,i,s,r,a,o,l,c,h,f,p,m,_,M,g){St.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,f,p,m,_,M,g)}set(e,t,i,s,r,a,o,l,c,h,f,p,m,_,M,g){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=s,u[1]=r,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=m,u[7]=_,u[11]=M,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new St().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/zi.setFromMatrixColumn(e,0).length(),r=1/zi.setFromMatrixColumn(e,1).length(),a=1/zi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const p=a*h,m=a*f,_=o*h,M=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=m+_*c,t[5]=p-M*c,t[9]=-o*l,t[2]=M-p*c,t[6]=_+m*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*h,m=l*f,_=c*h,M=c*f;t[0]=p+M*o,t[4]=_*o-m,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-_,t[6]=M+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*h,m=l*f,_=c*h,M=c*f;t[0]=p-M*o,t[4]=-a*f,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*h,t[9]=M-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*h,m=a*f,_=o*h,M=o*f;t[0]=l*h,t[4]=_*c-m,t[8]=p*c+M,t[1]=l*f,t[5]=M*c+p,t[9]=m*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,m=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=M-p*f,t[8]=_*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*f+_,t[10]=p-M*f}else if(e.order==="XZY"){const p=a*l,m=a*c,_=o*l,M=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=p*f+M,t[5]=a*h,t[9]=m*f-_,t[2]=_*f-m,t[6]=o*h,t[10]=M*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($u,e,ju)}lookAt(e,t,i){const s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ei.crossVectors(i,Qt),ei.lengthSq()===0&&(Math.abs(i.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ei.crossVectors(i,Qt)),ei.normalize(),Zs.crossVectors(Qt,ei),s[0]=ei.x,s[4]=Zs.x,s[8]=Qt.x,s[1]=ei.y,s[5]=Zs.y,s[9]=Qt.y,s[2]=ei.z,s[6]=Zs.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],m=i[13],_=i[2],M=i[6],g=i[10],u=i[14],w=i[3],T=i[7],y=i[11],z=i[15],P=s[0],C=s[4],I=s[8],E=s[12],b=s[1],R=s[5],B=s[9],D=s[13],W=s[2],O=s[6],H=s[10],Z=s[14],Y=s[3],le=s[7],me=s[11],we=s[15];return r[0]=a*P+o*b+l*W+c*Y,r[4]=a*C+o*R+l*O+c*le,r[8]=a*I+o*B+l*H+c*me,r[12]=a*E+o*D+l*Z+c*we,r[1]=h*P+f*b+p*W+m*Y,r[5]=h*C+f*R+p*O+m*le,r[9]=h*I+f*B+p*H+m*me,r[13]=h*E+f*D+p*Z+m*we,r[2]=_*P+M*b+g*W+u*Y,r[6]=_*C+M*R+g*O+u*le,r[10]=_*I+M*B+g*H+u*me,r[14]=_*E+M*D+g*Z+u*we,r[3]=w*P+T*b+y*W+z*Y,r[7]=w*C+T*R+y*O+z*le,r[11]=w*I+T*B+y*H+z*me,r[15]=w*E+T*D+y*Z+z*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],p=e[10],m=e[14],_=e[3],M=e[7],g=e[11],u=e[15];return _*(+r*l*f-s*c*f-r*o*p+i*c*p+s*o*m-i*l*m)+M*(+t*l*m-t*c*p+r*a*p-s*a*m+s*c*h-r*l*h)+g*(+t*c*f-t*o*m-r*a*f+i*a*m+r*o*h-i*c*h)+u*(-s*o*h-t*l*f+t*o*p+s*a*f-i*a*p+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],p=e[10],m=e[11],_=e[12],M=e[13],g=e[14],u=e[15],w=f*g*c-M*p*c+M*l*m-o*g*m-f*l*u+o*p*u,T=_*p*c-h*g*c-_*l*m+a*g*m+h*l*u-a*p*u,y=h*M*c-_*f*c+_*o*m-a*M*m-h*o*u+a*f*u,z=_*f*l-h*M*l-_*o*p+a*M*p+h*o*g-a*f*g,P=t*w+i*T+s*y+r*z;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/P;return e[0]=w*C,e[1]=(M*p*r-f*g*r-M*s*m+i*g*m+f*s*u-i*p*u)*C,e[2]=(o*g*r-M*l*r+M*s*c-i*g*c-o*s*u+i*l*u)*C,e[3]=(f*l*r-o*p*r-f*s*c+i*p*c+o*s*m-i*l*m)*C,e[4]=T*C,e[5]=(h*g*r-_*p*r+_*s*m-t*g*m-h*s*u+t*p*u)*C,e[6]=(_*l*r-a*g*r-_*s*c+t*g*c+a*s*u-t*l*u)*C,e[7]=(a*p*r-h*l*r+h*s*c-t*p*c-a*s*m+t*l*m)*C,e[8]=y*C,e[9]=(_*f*r-h*M*r-_*i*m+t*M*m+h*i*u-t*f*u)*C,e[10]=(a*M*r-_*o*r+_*i*c-t*M*c-a*i*u+t*o*u)*C,e[11]=(h*o*r-a*f*r-h*i*c+t*f*c+a*i*m-t*o*m)*C,e[12]=z*C,e[13]=(h*M*s-_*f*s+_*i*p-t*M*p-h*i*g+t*f*g)*C,e[14]=(_*o*s-a*M*s-_*i*l+t*M*l+a*i*g-t*o*g)*C,e[15]=(a*f*s-h*o*s+h*i*l-t*f*l-a*i*p+t*o*p)*C,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,p=r*c,m=r*h,_=r*f,M=a*h,g=a*f,u=o*f,w=l*c,T=l*h,y=l*f,z=i.x,P=i.y,C=i.z;return s[0]=(1-(M+u))*z,s[1]=(m+y)*z,s[2]=(_-T)*z,s[3]=0,s[4]=(m-y)*P,s[5]=(1-(p+u))*P,s[6]=(g+w)*P,s[7]=0,s[8]=(_+T)*C,s[9]=(g-w)*C,s[10]=(1-(p+M))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=zi.set(s[0],s[1],s[2]).length();const a=zi.set(s[4],s[5],s[6]).length(),o=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);const c=1/r,h=1/a,f=1/o;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=f,gn.elements[9]*=f,gn.elements[10]*=f,t.setFromRotationMatrix(gn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Bn){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s);let m,_;if(o===Bn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===br)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Bn){const l=this.elements,c=1/(t-e),h=1/(i-s),f=1/(a-r),p=(t+e)*c,m=(i+s)*h;let _,M;if(o===Bn)_=(a+r)*f,M=-2*f;else if(o===br)_=r*f,M=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const zi=new L,gn=new St,$u=new L(0,0,0),ju=new L(1,1,1),ei=new L,Zs=new L,Qt=new L,vl=new St,yl=new Fs;class Rn{constructor(e=0,t=0,i=0,s=Rn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yl.setFromEuler(this),this.setFromQuaternion(yl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rn.DEFAULT_ORDER="XYZ";class Bc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ku=0;const Ml=new L,Bi=new Fs,Un=new St,Qs=new L,bs=new L,Ju=new L,Zu=new Fs,Sl=new L(1,0,0),bl=new L(0,1,0),El=new L(0,0,1),Tl={type:"added"},Qu={type:"removed"},Hi={type:"childadded",child:null},sa={type:"childremoved",child:null};class Ot extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ot.DEFAULT_UP.clone();const e=new L,t=new Rn,i=new Fs,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new He}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Ot.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.multiply(Bi),this}rotateOnWorldAxis(e,t){return Bi.setFromAxisAngle(e,t),this.quaternion.premultiply(Bi),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(bl,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return Ml.copy(e).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(bl,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Qs.copy(e):Qs.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(bs,Qs,this.up):Un.lookAt(Qs,bs,this.up),this.quaternion.setFromRotationMatrix(Un),s&&(Un.extractRotation(s.matrixWorld),Bi.setFromRotationMatrix(Un),this.quaternion.premultiply(Bi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qu),sa.child=e,this.dispatchEvent(sa),sa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Ju),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Zu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ot.DEFAULT_UP=new L(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,Nn=new L,ra=new L,Fn=new L,Vi=new L,Gi=new L,wl=new L,aa=new L,oa=new L,la=new L,ca=new dt,ha=new dt,ua=new dt;class xn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),_n.subVectors(e,t),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){_n.subVectors(s,t),Nn.subVectors(i,t),ra.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(Nn),l=_n.dot(ra),c=Nn.dot(Nn),h=Nn.dot(ra),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;const p=1/f,m=(c*l-o*h)*p,_=(a*h-o*l)*p;return r.set(1-m-_,_,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ca.setScalar(0),ha.setScalar(0),ua.setScalar(0),ca.fromBufferAttribute(e,t),ha.fromBufferAttribute(e,i),ua.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ca,r.x),a.addScaledVector(ha,r.y),a.addScaledVector(ua,r.z),a}static isFrontFacing(e,t,i,s){return _n.subVectors(i,t),Nn.subVectors(e,t),_n.cross(Nn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),_n.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,i),Gi.subVectors(r,i),aa.subVectors(e,i);const l=Vi.dot(aa),c=Gi.dot(aa);if(l<=0&&c<=0)return t.copy(i);oa.subVectors(e,s);const h=Vi.dot(oa),f=Gi.dot(oa);if(h>=0&&f<=h)return t.copy(s);const p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Vi,a);la.subVectors(e,r);const m=Vi.dot(la),_=Gi.dot(la);if(_>=0&&m<=_)return t.copy(r);const M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(i).addScaledVector(Gi,o);const g=h*_-m*f;if(g<=0&&f-h>=0&&m-_>=0)return wl.subVectors(r,s),o=(f-h)/(f-h+(m-_)),t.copy(s).addScaledVector(wl,o);const u=1/(g+M+p);return a=M*u,o=p*u,t.copy(i).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},er={h:0,s:0,l:0};function da(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=et.workingColorSpace){if(e=Fu(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=da(a,r,e+1/3),this.g=da(a,r,e),this.b=da(a,r,e-1/3)}return et.toWorkingColorSpace(this,s),this}setStyle(e,t=Kt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=Hc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vn(e.r),this.g=Vn(e.g),this.b=Vn(e.b),this}copyLinearToSRGB(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return et.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Vt(Ht.r*255,0,255))*65536+Math.round(Vt(Ht.g*255,0,255))*256+Math.round(Vt(Ht.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ht.copy(this),t);const i=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Kt){et.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,i=Ht.g,s=Ht.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(er);const i=jr(ti.h,er.h,t),s=jr(ti.s,er.s,t),r=jr(ti.l,er.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new Ye;Ye.NAMES=Hc;let ed=0;class ks extends ps{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ns(),this.name="",this.blending=Ki,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ca&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==Ei&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class kt extends ks{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ct=new L,tr=new Ae;class wn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hl,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ys(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ys(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ys(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ys(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ys(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}}class Vc extends wn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gc extends wn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class yt extends wn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let td=0;const hn=new St,fa=new Ot,Wi=new L,en=new Os,Es=new Os,Nt=new L;class on extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oc(e)?Gc:Vc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return hn.makeRotationFromQuaternion(e),this.applyMatrix4(hn),this}rotateX(e){return hn.makeRotationX(e),this.applyMatrix4(hn),this}rotateY(e){return hn.makeRotationY(e),this.applyMatrix4(hn),this}rotateZ(e){return hn.makeRotationZ(e),this.applyMatrix4(hn),this}translate(e,t,i){return hn.makeTranslation(e,t,i),this.applyMatrix4(hn),this}scale(e,t,i){return hn.makeScale(e,t,i),this.applyMatrix4(hn),this}lookAt(e){return fa.lookAt(e),fa.updateMatrix(),this.applyMatrix4(fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(en.min,Es.min),en.expandByPoint(Nt),Nt.addVectors(en.max,Es.max),en.expandByPoint(Nt)):(en.expandByPoint(Es.min),en.expandByPoint(Es.max))}en.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(e,c),Nt.add(Wi)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;const c=new L,h=new L,f=new L,p=new Ae,m=new Ae,_=new Ae,M=new L,g=new L;function u(I,E,b){c.fromBufferAttribute(i,I),h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,b),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,E),_.fromBufferAttribute(r,b),h.sub(c),f.sub(c),m.sub(p),_.sub(p);const R=1/(m.x*_.y-_.x*m.y);isFinite(R)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(R),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(R),o[I].add(M),o[E].add(M),o[b].add(M),l[I].add(g),l[E].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,E=w.length;I<E;++I){const b=w[I],R=b.start,B=b.count;for(let D=R,W=R+B;D<W;D+=3)u(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const T=new L,y=new L,z=new L,P=new L;function C(I){z.fromBufferAttribute(s,I),P.copy(z);const E=o[I];T.copy(E),T.sub(z.multiplyScalar(z.dot(E))).normalize(),y.crossVectors(P,E);const R=y.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,R)}for(let I=0,E=w.length;I<E;++I){const b=w[I],R=b.start,B=b.count;for(let D=R,W=R+B;D<W;D+=3)C(e.getX(D+0)),C(e.getX(D+1)),C(e.getX(D+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,m=i.count;p<m;p++)i.setXYZ(p,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,f=new L;if(e)for(let p=0,m=e.count;p<m;p+=3){const _=e.getX(p+0),M=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=t.count;p<m;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h);let m=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let u=0;u<h;u++)p[_++]=c[m++]}return new wn(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){const p=c[h],m=e(p,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){const m=c[f];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let p=0,m=f.length;p<m;p++)h.push(f[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Al=new St,xi=new qu,nr=new wo,Rl=new L,ir=new L,sr=new L,rr=new L,pa=new L,ar=new L,Cl=new L,or=new L;class Ue extends Ot{constructor(e=new on,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],f=r[l];h!==0&&(pa.fromBufferAttribute(f,e),a?ar.addScaledVector(pa,h):ar.addScaledVector(pa.sub(t),h))}t.add(ar)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nr.copy(i.boundingSphere),nr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(nr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(nr,Rl)===null||xi.origin.distanceToSquared(Rl)>(e.far-e.near)**2))&&(Al.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Al),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){const g=p[_],u=a[g.materialIndex],w=Math.max(g.start,m.start),T=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let y=w,z=T;y<z;y+=3){const P=o.getX(y),C=o.getX(y+1),I=o.getX(y+2);s=lr(this,u,e,i,c,h,f,P,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=_,u=M;g<u;g+=3){const w=o.getX(g),T=o.getX(g+1),y=o.getX(g+2);s=lr(this,a,e,i,c,h,f,w,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=p.length;_<M;_++){const g=p[_],u=a[g.materialIndex],w=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=w,z=T;y<z;y+=3){const P=y,C=y+1,I=y+2;s=lr(this,u,e,i,c,h,f,P,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=_,u=M;g<u;g+=3){const w=g,T=g+1,y=g+2;s=lr(this,a,e,i,c,h,f,w,T,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function nd(n,e,t,i,s,r,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===ui,o),l===null)return null;or.copy(o),or.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(or);return c<t.near||c>t.far?null:{distance:c,point:or.clone(),object:n}}function lr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ir),n.getVertexPosition(l,sr),n.getVertexPosition(c,rr);const h=nd(n,e,t,i,ir,sr,rr,Cl);if(h){const f=new L;xn.getBarycoord(Cl,ir,sr,rr,f),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,f,new Ae)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,f,new Ae)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,f,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new L,materialIndex:0};xn.getNormal(ir,sr,rr,p.normal),h.face=p,h.barycoord=f}return h}class ms extends on{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],f=[];let p=0,m=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(f,2));function _(M,g,u,w,T,y,z,P,C,I,E){const b=y/C,R=z/I,B=y/2,D=z/2,W=P/2,O=C+1,H=I+1;let Z=0,Y=0;const le=new L;for(let me=0;me<H;me++){const we=me*R-D;for(let Ve=0;Ve<O;Ve++){const st=Ve*b-B;le[M]=st*w,le[g]=we*T,le[u]=W,c.push(le.x,le.y,le.z),le[M]=0,le[g]=0,le[u]=P>0?1:-1,h.push(le.x,le.y,le.z),f.push(Ve/C),f.push(1-me/I),Z+=1}}for(let me=0;me<I;me++)for(let we=0;we<C;we++){const Ve=p+we+O*me,st=p+we+O*(me+1),J=p+(we+1)+O*(me+1),ae=p+(we+1)+O*me;l.push(Ve,st,ae),l.push(st,J,ae),Y+=6}o.addGroup(m,Y,E),m+=Y,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const s in i)e[s]=i[s]}return e}function id(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wc(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const sd={clone:os,merge:Wt};var rd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ad=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends ks{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rd,this.fragmentShader=ad,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=id(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Xc extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new L,Pl=new Ae,Ll=new Ae;class nn extends Xc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,Ll),t.subVectors(Ll,Pl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($r*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,Yi=1;class od extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(Xi,Yi,e,t);s.layers=this.layers,this.add(s);const r=new nn(Xi,Yi,e,t);r.layers=this.layers,this.add(r);const a=new nn(Xi,Yi,e,t);a.layers=this.layers,this.add(a);const o=new nn(Xi,Yi,e,t);o.layers=this.layers,this.add(o);const l=new nn(Xi,Yi,e,t);l.layers=this.layers,this.add(l);const c=new nn(Xi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===br)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,p,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Yc extends Xt{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ld extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:li});r.uniforms.tEquirect.value=t;const a=new Ue(s,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=En),new od(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const ma=new L,cd=new L,hd=new He;class Si{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ma.subVectors(i,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ma),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||hd.getNormalMatrix(e),s=this.coplanarPoint(ma).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new wo,cr=new L;class Ao{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bn){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],p=s[7],m=s[8],_=s[9],M=s[10],g=s[11],u=s[12],w=s[13],T=s[14],y=s[15];if(i[0].setComponents(l-r,p-c,g-m,y-u).normalize(),i[1].setComponents(l+r,p+c,g+m,y+u).normalize(),i[2].setComponents(l+a,p+h,g+_,y+w).normalize(),i[3].setComponents(l-a,p-h,g-_,y-w).normalize(),i[4].setComponents(l-o,p-f,g-M,y-T).normalize(),t===Bn)i[5].setComponents(l+o,p+f,g+M,y+T).normalize();else if(t===br)i[5].setComponents(o,f,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(e){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(cr.x=s.normal.x>0?e.max.x:e.min.x,cr.y=s.normal.y>0?e.max.y:e.min.y,cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qc(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function ud(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,f=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){const h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<f.length;m++){const _=f[p],M=f[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,f[p]=M)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){const M=f[m];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Rt extends on{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=e/o,p=t/l,m=[],_=[],M=[],g=[];for(let u=0;u<h;u++){const w=u*p-a;for(let T=0;T<c;T++){const y=T*f-r;_.push(y,-w,0),M.push(0,0,1),g.push(T/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let w=0;w<o;w++){const T=w+c*u,y=w+c*(u+1),z=w+1+c*(u+1),P=w+1+c*u;m.push(T,y,P),m.push(y,z,P)}this.setIndex(m),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.width,e.height,e.widthSegments,e.heightSegments)}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,Md=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,uf=`struct PhysicalMaterial {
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
}`,df=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sf=`#if defined( USE_POINTS_UV )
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
#endif`,bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ef=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`#ifdef USE_MORPHTARGETS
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
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,If=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Of=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,Mp=`#define DISTANCE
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
}`,Sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define LAMBERT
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,Up=`#define PHONG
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
}`,Np=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
}`,kp=`#define TOON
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
}`,zp=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,Hp=`uniform vec3 diffuse;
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
}`,Vp=`#include <common>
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
}`,Gp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:_d,aomap_fragment:xd,aomap_pars_fragment:vd,batching_pars_vertex:yd,batching_vertex:Md,begin_vertex:Sd,beginnormal_vertex:bd,bsdfs:Ed,iridescence_fragment:Td,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Rd,clipping_planes_pars_vertex:Cd,clipping_planes_vertex:Pd,color_fragment:Ld,color_pars_fragment:Id,color_pars_vertex:Dd,color_vertex:Ud,common:Nd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Od,displacementmap_pars_vertex:kd,displacementmap_vertex:zd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Hd,colorspace_fragment:Vd,colorspace_pars_fragment:Gd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:Yd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:rf,envmap_vertex:$d,fog_vertex:jd,fog_pars_vertex:Kd,fog_fragment:Jd,fog_pars_fragment:Zd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:ef,lights_lambert_fragment:tf,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:af,lights_toon_pars_fragment:of,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:vf,map_pars_fragment:yf,map_particle_fragment:Mf,map_particle_pars_fragment:Sf,metalnessmap_fragment:bf,metalnessmap_pars_fragment:Ef,morphinstance_vertex:Tf,morphcolor_vertex:wf,morphnormal_vertex:Af,morphtarget_pars_vertex:Rf,morphtarget_vertex:Cf,normal_fragment_begin:Pf,normal_fragment_maps:Lf,normal_pars_fragment:If,normal_pars_vertex:Df,normal_vertex:Uf,normalmap_pars_fragment:Nf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Of,clearcoat_pars_fragment:kf,iridescence_pars_fragment:zf,opaque_fragment:Bf,packing:Hf,premultiplied_alpha_fragment:Vf,project_vertex:Gf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:$f,shadowmap_pars_vertex:jf,shadowmap_vertex:Kf,shadowmask_pars_fragment:Jf,skinbase_vertex:Zf,skinning_pars_vertex:Qf,skinning_vertex:ep,skinnormal_vertex:tp,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:rp,transmission_fragment:ap,transmission_pars_fragment:op,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:xp,depth_frag:vp,distanceRGBA_vert:yp,distanceRGBA_frag:Mp,equirect_vert:Sp,equirect_frag:bp,linedashed_vert:Ep,linedashed_frag:Tp,meshbasic_vert:wp,meshbasic_frag:Ap,meshlambert_vert:Rp,meshlambert_frag:Cp,meshmatcap_vert:Pp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:kp,meshtoon_frag:zp,points_vert:Bp,points_frag:Hp,shadow_vert:Vp,shadow_frag:Gp,sprite_vert:Wp,sprite_frag:Xp},ce={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},bn={basic:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Wt([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Wt([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Wt([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Wt([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Wt([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Wt([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Wt([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Wt([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Wt([ce.common,ce.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Wt([ce.lights,ce.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};bn.physical={uniforms:Wt([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const hr={r:0,b:0,g:0},yi=new Rn,Yp=new St;function qp(n,e,t,i,s,r,a){const o=new Ye(0);let l=r===!0?0:1,c,h,f=null,p=0,m=null;function _(w){let T=w.isScene===!0?w.background:null;return T&&T.isTexture&&(T=(w.backgroundBlurriness>0?t:e).get(T)),T}function M(w){let T=!1;const y=_(w);y===null?u(o,l):y&&y.isColor&&(u(y,1),T=!0);const z=n.xr.getEnvironmentBlendMode();z==="additive"?i.buffers.color.setClear(0,0,0,1,a):z==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,T){const y=_(T);y&&(y.isCubeTexture||y.mapping===Dr)?(h===void 0&&(h=new Ue(new ms(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:os(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(z,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),yi.copy(T.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(yi)),h.material.toneMapped=et.getTransfer(y.colorSpace)!==ut,(f!==y||p!==y.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,p=y.version,m=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ue(new Rt(2,2),new di({name:"BackgroundMaterial",uniforms:os(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,m=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function u(w,T){w.getRGB(hr,Wc(n)),i.buffers.color.setClear(hr.r,hr.g,hr.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),l=T,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,u(o,l)},render:M,addToRenderList:g}}function $p(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null);let r=s,a=!1;function o(b,R,B,D,W){let O=!1;const H=f(D,B,R);r!==H&&(r=H,c(r.object)),O=m(b,D,B,W),O&&_(b,D,B,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(b,R,B,D),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function h(b){return n.deleteVertexArray(b)}function f(b,R,B){const D=B.wireframe===!0;let W=i[b.id];W===void 0&&(W={},i[b.id]=W);let O=W[R.id];O===void 0&&(O={},W[R.id]=O);let H=O[D];return H===void 0&&(H=p(l()),O[D]=H),H}function p(b){const R=[],B=[],D=[];for(let W=0;W<t;W++)R[W]=0,B[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:D,object:b,attributes:{},index:null}}function m(b,R,B,D){const W=r.attributes,O=R.attributes;let H=0;const Z=B.getAttributes();for(const Y in Z)if(Z[Y].location>=0){const me=W[Y];let we=O[Y];if(we===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(we=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(we=b.instanceColor)),me===void 0||me.attribute!==we||we&&me.data!==we.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function _(b,R,B,D){const W={},O=R.attributes;let H=0;const Z=B.getAttributes();for(const Y in Z)if(Z[Y].location>=0){let me=O[Y];me===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&(me=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&(me=b.instanceColor));const we={};we.attribute=me,me&&me.data&&(we.data=me.data),W[Y]=we,H++}r.attributes=W,r.attributesNum=H,r.index=D}function M(){const b=r.newAttributes;for(let R=0,B=b.length;R<B;R++)b[R]=0}function g(b){u(b,0)}function u(b,R){const B=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;B[b]=1,D[b]===0&&(n.enableVertexAttribArray(b),D[b]=1),W[b]!==R&&(n.vertexAttribDivisor(b,R),W[b]=R)}function w(){const b=r.newAttributes,R=r.enabledAttributes;for(let B=0,D=R.length;B<D;B++)R[B]!==b[B]&&(n.disableVertexAttribArray(B),R[B]=0)}function T(b,R,B,D,W,O,H){H===!0?n.vertexAttribIPointer(b,R,B,W,O):n.vertexAttribPointer(b,R,B,D,W,O)}function y(b,R,B,D){M();const W=D.attributes,O=B.getAttributes(),H=R.defaultAttributeValues;for(const Z in O){const Y=O[Z];if(Y.location>=0){let le=W[Z];if(le===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),le!==void 0){const me=le.normalized,we=le.itemSize,Ve=e.get(le);if(Ve===void 0)continue;const st=Ve.buffer,J=Ve.type,ae=Ve.bytesPerElement,be=J===n.INT||J===n.UNSIGNED_INT||le.gpuType===yo;if(le.isInterleavedBufferAttribute){const ue=le.data,De=ue.stride,ke=le.offset;if(ue.isInstancedInterleavedBuffer){for(let Xe=0;Xe<Y.locationSize;Xe++)u(Y.location+Xe,ue.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Xe=0;Xe<Y.locationSize;Xe++)g(Y.location+Xe);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Xe=0;Xe<Y.locationSize;Xe++)T(Y.location+Xe,we/Y.locationSize,J,me,De*ae,(ke+we/Y.locationSize*Xe)*ae,be)}else{if(le.isInstancedBufferAttribute){for(let ue=0;ue<Y.locationSize;ue++)u(Y.location+ue,le.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ue=0;ue<Y.locationSize;ue++)g(Y.location+ue);n.bindBuffer(n.ARRAY_BUFFER,st);for(let ue=0;ue<Y.locationSize;ue++)T(Y.location+ue,we/Y.locationSize,J,me,we*ae,we/Y.locationSize*ue*ae,be)}}else if(H!==void 0){const me=H[Z];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(Y.location,me);break;case 3:n.vertexAttrib3fv(Y.location,me);break;case 4:n.vertexAttrib4fv(Y.location,me);break;default:n.vertexAttrib1fv(Y.location,me)}}}}w()}function z(){I();for(const b in i){const R=i[b];for(const B in R){const D=R[B];for(const W in D)h(D[W].object),delete D[W];delete R[B]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;const R=i[b.id];for(const B in R){const D=R[B];for(const W in D)h(D[W].object),delete D[W];delete R[B]}delete i[b.id]}function C(b){for(const R in i){const B=i[R];if(B[b.id]===void 0)continue;const D=B[b.id];for(const W in D)h(D[W].object),delete D[W];delete B[b.id]}}function I(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:z,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:g,disableUnusedAttributes:w}}function jp(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_];t.update(m,i,1)}function l(c,h,f,p){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let _=0;for(let M=0;M<f;M++)_+=h[M]*p[M];t.update(_,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==vn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===Us&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Gn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==zn&&!I)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),z=_>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:w,maxVaryings:T,maxFragmentUniforms:y,vertexTextures:z,maxSamples:P}}function Jp(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Si,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||i!==0||s;return s=p,i=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,m){const _=f.clippingPlanes,M=f.clipIntersection,g=f.clipShadows,u=n.get(f);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{const w=r?0:i,T=w*4;let y=u.clippingState||null;l.value=y,y=h(_,p,T,m);for(let z=0;z!==T;++z)y[z]=t[z];u.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,m,_){const M=f!==null?f.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const u=m+M*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<u)&&(g=new Float32Array(u));for(let T=0,y=m;T!==M;++T,y+=4)a.copy(f[T]).applyMatrix4(w,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,g}}function Zp(n){let e=new WeakMap;function t(a,o){return o===ka?a.mapping=is:o===za&&(a.mapping=ss),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ka||o===za)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new ld(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class $c extends Xc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const $i=4,Il=[.125,.215,.35,.446,.526,.582],Ti=20,ga=new $c,Dl=new Ye;let _a=null,xa=0,va=0,ya=!1;const bi=(1+Math.sqrt(5))/2,qi=1/bi,Ul=[new L(-bi,qi,0),new L(bi,qi,0),new L(-qi,0,bi),new L(qi,0,bi),new L(0,bi,-qi),new L(0,bi,qi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Nl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){_a=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ol(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_a,xa,va),this._renderer.xr.enabled=ya,e.scissorTest=!1,ur(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_a=this._renderer.getRenderTarget(),xa=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Us,format:vn,colorSpace:fs,depthBuffer:!1},s=Fl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=em(r,e,t)}return s}_compileMaterial(e){const t=new Ue(this._lodPlanes[0],e);this._renderer.compile(t,ga)}_sceneToCubeUV(e,t,i,s){const o=new nn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Dl),h.toneMapping=ci,h.autoClear=!1;const m=new kt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),_=new Ue(new ms,m);let M=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,M=!0):(m.color.copy(Dl),M=!0);for(let u=0;u<6;u++){const w=u%3;w===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):w===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const T=this._cubeSize;ur(s,w*T,u>2?T:0,T,T),h.setRenderTarget(s),M&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ol());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;ur(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ga)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ul[(s-r-1)%Ul.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Ue(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ti-1),M=r/_,g=isFinite(r)?1+Math.floor(h*M):Ti;g>Ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ti}`);const u=[];let w=0;for(let C=0;C<Ti;++C){const I=C/M,E=Math.exp(-I*I/2);u.push(E),C===0?w+=E:C<g&&(w+=2*E)}for(let C=0;C<u.length;C++)u[C]=u[C]/w;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:T}=this;p.dTheta.value=_,p.mipInt.value=T-i;const y=this._sizeLods[s],z=3*y*(s>T-$i?s-T+$i:0),P=4*(this._cubeSize-y);ur(t,z,P,3*y,2*y),l.setRenderTarget(t),l.render(f,ga)}}function Qp(n){const e=[],t=[],i=[];let s=n;const r=n-$i+1+Il.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-$i?l=Il[a-n+$i-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,_=6,M=3,g=2,u=1,w=new Float32Array(M*_*m),T=new Float32Array(g*_*m),y=new Float32Array(u*_*m);for(let P=0;P<m;P++){const C=P%3*2/3-1,I=P>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];w.set(E,M*_*P),T.set(p,g*_*P);const b=[P,P,P,P,P,P];y.set(b,u*_*P)}const z=new on;z.setAttribute("position",new wn(w,M)),z.setAttribute("uv",new wn(T,g)),z.setAttribute("faceIndex",new wn(y,u)),e.push(z),s>$i&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fl(n,e,t){const i=new Pi(n,e,t);return i.texture.mapping=Dr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ur(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function em(n,e,t){const i=new Float32Array(Ti),s=new L(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ti,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ol(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ro(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function kl(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ro(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Ro(){return`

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
	`}function tm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===ka||l===za,h=l===is||l===ss;if(c||h){let f=e.get(o);const p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Nl(n)),f=c?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new Nl(n)),f=c?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function nm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ws("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function im(n,e,t,i){const s={},r=new WeakMap;function a(f){const p=f.target;p.index!==null&&e.remove(p.index);for(const _ in p.attributes)e.remove(p.attributes[_]);for(const _ in p.morphAttributes){const M=p.morphAttributes[_];for(let g=0,u=M.length;g<u;g++)e.remove(M[g])}p.removeEventListener("dispose",a),delete s[p.id];const m=r.get(p);m&&(e.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,t.memory.geometries++),p}function l(f){const p=f.attributes;for(const _ in p)e.update(p[_],n.ARRAY_BUFFER);const m=f.morphAttributes;for(const _ in m){const M=m[_];for(let g=0,u=M.length;g<u;g++)e.update(M[g],n.ARRAY_BUFFER)}}function c(f){const p=[],m=f.index,_=f.attributes.position;let M=0;if(m!==null){const w=m.array;M=m.version;for(let T=0,y=w.length;T<y;T+=3){const z=w[T+0],P=w[T+1],C=w[T+2];p.push(z,P,P,C,C,z)}}else if(_!==void 0){const w=_.array;M=_.version;for(let T=0,y=w.length/3-1;T<y;T+=3){const z=T+0,P=T+1,C=T+2;p.push(z,P,P,C,C,z)}}else return;const g=new(Oc(p)?Gc:Vc)(p,1);g.version=M;const u=r.get(f);u&&e.remove(u),r.set(f,g)}function h(f){const p=r.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function sm(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,m){n.drawElements(i,m,r,p*a),t.update(m,i,1)}function c(p,m,_){_!==0&&(n.drawElementsInstanced(i,m,r,p*a,_),t.update(m,i,_))}function h(p,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,_);let g=0;for(let u=0;u<_;u++)g+=m[u];t.update(g,i,1)}function f(p,m,_,M){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)c(p[u]/a,m[u],M[u]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,p,0,M,0,_);let u=0;for(let w=0;w<_;w++)u+=m[w]*M[w];t.update(u,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function am(n,e,t){const i=new WeakMap,s=new dt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0;let p=i.get(o);if(p===void 0||p.count!==f){let b=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var m=b;p!==void 0&&p.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),g===!0&&(y=3);let z=o.attributes.position.count*y,P=1;z>e.maxTextureSize&&(P=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const C=new Float32Array(z*P*4*f),I=new zc(C,z,P,f);I.type=zn,I.needsUpdate=!0;const E=y*4;for(let R=0;R<f;R++){const B=u[R],D=w[R],W=T[R],O=z*P*4*R;for(let H=0;H<B.count;H++){const Z=H*E;_===!0&&(s.fromBufferAttribute(B,H),C[O+Z+0]=s.x,C[O+Z+1]=s.y,C[O+Z+2]=s.z,C[O+Z+3]=0),M===!0&&(s.fromBufferAttribute(D,H),C[O+Z+4]=s.x,C[O+Z+5]=s.y,C[O+Z+6]=s.z,C[O+Z+7]=0),g===!0&&(s.fromBufferAttribute(W,H),C[O+Z+8]=s.x,C[O+Z+9]=s.y,C[O+Z+10]=s.z,C[O+Z+11]=W.itemSize===4?s.w:1)}}p={count:f,texture:I,size:new Ae(z,P)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function om(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return f}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class jc extends Xt{constructor(e,t,i,s,r,a,o,l,c,h=Ji){if(h!==Ji&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ji&&(i=Ci),i===void 0&&h===as&&(i=rs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:yn,this.minFilter=l!==void 0?l:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Kc=new Xt,zl=new jc(1,1),Jc=new zc,Zc=new Xu,Qc=new Yc,Bl=[],Hl=[],Vl=new Float32Array(16),Gl=new Float32Array(9),Wl=new Float32Array(4);function gs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Bl[s];if(r===void 0&&(r=new Float32Array(s),Bl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Dt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ut(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Nr(n,e){let t=Hl[e];t===void 0&&(t=new Int32Array(e),Hl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2fv(this.addr,e),Ut(t,e)}}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dt(t,e))return;n.uniform3fv(this.addr,e),Ut(t,e)}}function um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4fv(this.addr,e),Ut(t,e)}}function dm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Wl.set(i),n.uniformMatrix2fv(this.addr,!1,Wl),Ut(t,i)}}function fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Gl.set(i),n.uniformMatrix3fv(this.addr,!1,Gl),Ut(t,i)}}function pm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Dt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Dt(t,i))return;Vl.set(i),n.uniformMatrix4fv(this.addr,!1,Vl),Ut(t,i)}}function mm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2iv(this.addr,e),Ut(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3iv(this.addr,e),Ut(t,e)}}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4iv(this.addr,e),Ut(t,e)}}function vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dt(t,e))return;n.uniform2uiv(this.addr,e),Ut(t,e)}}function Mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dt(t,e))return;n.uniform3uiv(this.addr,e),Ut(t,e)}}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dt(t,e))return;n.uniform4uiv(this.addr,e),Ut(t,e)}}function bm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zl.compareFunction=Fc,r=zl):r=Kc,t.setTexture2D(e||r,s)}function Em(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Zc,s)}function Tm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qc,s)}function wm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jc,s)}function Am(n){switch(n){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return ym;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}function Rm(n,e){n.uniform1fv(this.addr,e)}function Cm(n,e){const t=gs(e,this.size,2);n.uniform2fv(this.addr,t)}function Pm(n,e){const t=gs(e,this.size,3);n.uniform3fv(this.addr,t)}function Lm(n,e){const t=gs(e,this.size,4);n.uniform4fv(this.addr,t)}function Im(n,e){const t=gs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Dm(n,e){const t=gs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Um(n,e){const t=gs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nm(n,e){n.uniform1iv(this.addr,e)}function Fm(n,e){n.uniform2iv(this.addr,e)}function Om(n,e){n.uniform3iv(this.addr,e)}function km(n,e){n.uniform4iv(this.addr,e)}function zm(n,e){n.uniform1uiv(this.addr,e)}function Bm(n,e){n.uniform2uiv(this.addr,e)}function Hm(n,e){n.uniform3uiv(this.addr,e)}function Vm(n,e){n.uniform4uiv(this.addr,e)}function Gm(n,e,t){const i=this.cache,s=e.length,r=Nr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kc,r[a])}function Wm(n,e,t){const i=this.cache,s=e.length,r=Nr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Zc,r[a])}function Xm(n,e,t){const i=this.cache,s=e.length,r=Nr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qc,r[a])}function Ym(n,e,t){const i=this.cache,s=e.length,r=Nr(t,s);Dt(i,r)||(n.uniform1iv(this.addr,r),Ut(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jc,r[a])}function qm(n){switch(n){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Lm;case 35674:return Im;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return km;case 5125:return zm;case 36294:return Bm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}class $m{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Am(t.type)}}class jm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qm(t.type)}}class Km{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ma=/(\w+)(\])?(\[|\.)?/g;function Xl(n,e){n.seq.push(e),n.map[e.id]=e}function Jm(n,e,t){const i=n.name,s=i.length;for(Ma.lastIndex=0;;){const r=Ma.exec(i),a=Ma.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xl(t,c===void 0?new $m(o,n,e):new jm(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Km(o),Xl(t,f)),t=f}}}class Mr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Jm(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Yl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Zm=37297;let Qm=0;function e0(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ql=new He;function t0(n){et._getMatrix(ql,et.workingColorSpace,n);const e=`mat3( ${ql.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ur:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function $l(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+e0(n.getShaderSource(e),a)}else return s}function n0(n,e){const t=t0(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function i0(n,e){let t;switch(e){case xu:t="Linear";break;case vu:t="Reinhard";break;case yu:t="Cineon";break;case Mu:t="ACESFilmic";break;case bu:t="AgX";break;case Eu:t="Neutral";break;case Su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dr=new L;function s0(){et.getLuminanceCoefficients(dr);const n=dr.x.toFixed(4),e=dr.y.toFixed(4),t=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function a0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function o0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function As(n){return n!==""}function jl(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function mo(n){return n.replace(l0,h0)}const c0=new Map;function h0(n,e){let t=We[e];if(t===void 0){const i=c0.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return mo(t)}const u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(n){return n.replace(u0,d0)}function d0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zl(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function f0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Jh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===On&&(e="SHADOWMAP_TYPE_VSM"),e}function p0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case Dr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function m0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function g0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bc:e="ENVMAP_BLENDING_MULTIPLY";break;case gu:e="ENVMAP_BLENDING_MIX";break;case _u:e="ENVMAP_BLENDING_ADD";break}return e}function _0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function x0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=f0(t),c=p0(t),h=m0(t),f=g0(t),p=_0(t),m=r0(t),_=a0(r),M=s.createProgram();let g,u,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(As).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(As).join(`
`),u.length>0&&(u+=`
`)):(g=[Zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),u=[Zl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?We.tonemapping_pars_fragment:"",t.toneMapping!==ci?i0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,n0("linearToOutputTexel",t.outputColorSpace),s0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(As).join(`
`)),a=mo(a),a=jl(a,t),a=Kl(a,t),o=mo(o),o=jl(o,t),o=Kl(o,t),a=Jl(a),o=Jl(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",t.glslVersion===ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const T=w+g+a,y=w+u+o,z=Yl(s,s.VERTEX_SHADER,T),P=Yl(s,s.FRAGMENT_SHADER,y);s.attachShader(M,z),s.attachShader(M,P),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function C(R){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(M).trim(),D=s.getShaderInfoLog(z).trim(),W=s.getShaderInfoLog(P).trim();let O=!0,H=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,M,z,P);else{const Z=$l(s,z,"vertex"),Y=$l(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Z+`
`+Y)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(D===""||W==="")&&(H=!1);H&&(R.diagnostics={runnable:O,programLog:B,vertexShader:{log:D,prefix:g},fragmentShader:{log:W,prefix:u}})}s.deleteShader(z),s.deleteShader(P),I=new Mr(s,M),E=o0(s,M)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,Zm)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qm++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=z,this.fragmentShader=P,this}let v0=0;class y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new M0(e),t.set(e,i)),i}}class M0{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}}function S0(n,e,t,i,s,r,a){const o=new Bc,l=new y0,c=new Set,h=[],f=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(E){return c.add(E),E===0?"uv":`uv${E}`}function g(E,b,R,B,D){const W=B.fog,O=D.geometry,H=E.isMeshStandardMaterial?B.environment:null,Z=(E.isMeshStandardMaterial?t:e).get(E.envMap||H),Y=Z&&Z.mapping===Dr?Z.image.height:null,le=_[E.type];E.precision!==null&&(m=s.getMaxPrecision(E.precision),m!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",m,"instead."));const me=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,we=me!==void 0?me.length:0;let Ve=0;O.morphAttributes.position!==void 0&&(Ve=1),O.morphAttributes.normal!==void 0&&(Ve=2),O.morphAttributes.color!==void 0&&(Ve=3);let st,J,ae,be;if(le){const ot=bn[le];st=ot.vertexShader,J=ot.fragmentShader}else st=E.vertexShader,J=E.fragmentShader,l.update(E),ae=l.getVertexShaderID(E),be=l.getFragmentShaderID(E);const ue=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),ke=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,bt=!!E.map,Ze=!!E.matcap,At=!!Z,k=!!E.aoMap,ln=!!E.lightMap,je=!!E.bumpMap,Ke=!!E.normalMap,Ce=!!E.displacementMap,_t=!!E.emissiveMap,Re=!!E.metalnessMap,A=!!E.roughnessMap,v=E.anisotropy>0,V=E.clearcoat>0,ee=E.dispersion>0,ie=E.iridescence>0,K=E.sheen>0,Ee=E.transmission>0,de=v&&!!E.anisotropyMap,_e=V&&!!E.clearcoatMap,Qe=V&&!!E.clearcoatNormalMap,se=V&&!!E.clearcoatRoughnessMap,xe=ie&&!!E.iridescenceMap,Pe=ie&&!!E.iridescenceThicknessMap,Ne=K&&!!E.sheenColorMap,ve=K&&!!E.sheenRoughnessMap,Je=!!E.specularMap,Ge=!!E.specularColorMap,pt=!!E.specularIntensityMap,U=Ee&&!!E.transmissionMap,he=Ee&&!!E.thicknessMap,$=!!E.gradientMap,te=!!E.alphaMap,ge=E.alphaTest>0,fe=!!E.alphaHash,ze=!!E.extensions;let Tt=ci;E.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Tt=n.toneMapping);const zt={shaderID:le,shaderType:E.type,shaderName:E.name,vertexShader:st,fragmentShader:J,defines:E.defines,customVertexShaderID:ae,customFragmentShaderID:be,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:m,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:ke,instancingColor:ke&&D.instanceColor!==null,instancingMorph:ke&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:fs,alphaToCoverage:!!E.alphaToCoverage,map:bt,matcap:Ze,envMap:At,envMapMode:At&&Z.mapping,envMapCubeUVHeight:Y,aoMap:k,lightMap:ln,bumpMap:je,normalMap:Ke,displacementMap:p&&Ce,emissiveMap:_t,normalMapObjectSpace:Ke&&E.normalMapType===Ru,normalMapTangentSpace:Ke&&E.normalMapType===Nc,metalnessMap:Re,roughnessMap:A,anisotropy:v,anisotropyMap:de,clearcoat:V,clearcoatMap:_e,clearcoatNormalMap:Qe,clearcoatRoughnessMap:se,dispersion:ee,iridescence:ie,iridescenceMap:xe,iridescenceThicknessMap:Pe,sheen:K,sheenColorMap:Ne,sheenRoughnessMap:ve,specularMap:Je,specularColorMap:Ge,specularIntensityMap:pt,transmission:Ee,transmissionMap:U,thicknessMap:he,gradientMap:$,opaque:E.transparent===!1&&E.blending===Ki&&E.alphaToCoverage===!1,alphaMap:te,alphaTest:ge,alphaHash:fe,combine:E.combine,mapUv:bt&&M(E.map.channel),aoMapUv:k&&M(E.aoMap.channel),lightMapUv:ln&&M(E.lightMap.channel),bumpMapUv:je&&M(E.bumpMap.channel),normalMapUv:Ke&&M(E.normalMap.channel),displacementMapUv:Ce&&M(E.displacementMap.channel),emissiveMapUv:_t&&M(E.emissiveMap.channel),metalnessMapUv:Re&&M(E.metalnessMap.channel),roughnessMapUv:A&&M(E.roughnessMap.channel),anisotropyMapUv:de&&M(E.anisotropyMap.channel),clearcoatMapUv:_e&&M(E.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&M(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&M(E.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&M(E.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&M(E.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&M(E.sheenColorMap.channel),sheenRoughnessMapUv:ve&&M(E.sheenRoughnessMap.channel),specularMapUv:Je&&M(E.specularMap.channel),specularColorMapUv:Ge&&M(E.specularColorMap.channel),specularIntensityMapUv:pt&&M(E.specularIntensityMap.channel),transmissionMapUv:U&&M(E.transmissionMap.channel),thicknessMapUv:he&&M(E.thicknessMap.channel),alphaMapUv:te&&M(E.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ke||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!O.attributes.uv&&(bt||te),fog:!!W,useFog:E.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:De,skinning:D.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,decodeVideoTexture:bt&&E.map.isVideoTexture===!0&&et.getTransfer(E.map.colorSpace)===ut,decodeVideoTextureEmissive:_t&&E.emissiveMap.isVideoTexture===!0&&et.getTransfer(E.emissiveMap.colorSpace)===ut,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===sn,flipSided:E.side===Jt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:ze&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&E.extensions.multiDraw===!0||Xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function u(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)b.push(R),b.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(w(b,E),T(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function w(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function T(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const b=_[E.type];let R;if(b){const B=bn[b];R=sd.clone(B.uniforms)}else R=E.uniforms;return R}function z(E,b){let R;for(let B=0,D=h.length;B<D;B++){const W=h[B];if(W.cacheKey===b){R=W,++R.usedTimes;break}}return R===void 0&&(R=new x0(n,b,E,r),h.push(R)),R}function P(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function C(E){l.remove(E)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:z,releaseProgram:P,releaseShaderCache:C,programs:h,dispose:I}}function b0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function E0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Ql(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ec(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,p,m,_,M,g){let u=n[e];return u===void 0?(u={id:f.id,object:f,geometry:p,material:m,groupOrder:_,renderOrder:f.renderOrder,z:M,group:g},n[e]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=m,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=M,u.group=g),e++,u}function o(f,p,m,_,M,g){const u=a(f,p,m,_,M,g);m.transmission>0?i.push(u):m.transparent===!0?s.push(u):t.push(u)}function l(f,p,m,_,M,g){const u=a(f,p,m,_,M,g);m.transmission>0?i.unshift(u):m.transparent===!0?s.unshift(u):t.unshift(u)}function c(f,p){t.length>1&&t.sort(f||E0),i.length>1&&i.sort(p||Ql),s.length>1&&s.sort(p||Ql)}function h(){for(let f=e,p=n.length;f<p;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function T0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ec,n.set(i,[a])):s>=r.length?(a=new ec,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function w0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function A0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let R0=0;function C0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function P0(n){const e=new w0,t=A0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new St,a=new St;function o(c){let h=0,f=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let m=0,_=0,M=0,g=0,u=0,w=0,T=0,y=0,z=0,P=0,C=0;c.sort(C0);for(let E=0,b=c.length;E<b;E++){const R=c[E],B=R.color,D=R.intensity,W=R.distance,O=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*D,f+=B.g*D,p+=B.b*D;else if(R.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(R.sh.coefficients[H],D);C++}else if(R.isDirectionalLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,Y=t.get(R);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=R.shadow.matrix,w++}i.directional[m]=H,m++}else if(R.isSpotLight){const H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(B).multiplyScalar(D),H.distance=W,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,i.spot[M]=H;const Z=R.shadow;if(R.map&&(i.spotLightMap[z]=R.map,z++,Z.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[M]=Z.matrix,R.castShadow){const Y=t.get(R);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=O,y++}M++}else if(R.isRectAreaLight){const H=e.get(R);H.color.copy(B).multiplyScalar(D),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=H,g++}else if(R.isPointLight){const H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){const Z=R.shadow,Y=t.get(R);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=O,i.pointShadowMatrix[_]=R.shadow.matrix,T++}i.point[_]=H,_++}else if(R.isHemisphereLight){const H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(D),H.groundColor.copy(R.groundColor).multiplyScalar(D),i.hemi[u]=H,u++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;const I=i.hash;(I.directionalLength!==m||I.pointLength!==_||I.spotLength!==M||I.rectAreaLength!==g||I.hemiLength!==u||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==y||I.numSpotMaps!==z||I.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=u,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=y+z-P,i.spotLightMap.length=z,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=C,I.directionalLength=m,I.pointLength=_,I.spotLength=M,I.rectAreaLength=g,I.hemiLength=u,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=y,I.numSpotMaps=z,I.numLightProbes=C,i.version=R0++)}function l(c,h){let f=0,p=0,m=0,_=0,M=0;const g=h.matrixWorldInverse;for(let u=0,w=c.length;u<w;u++){const T=c[u];if(T.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(T.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(T.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(T.width*.5,0,0),y.halfHeight.set(0,T.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(T.matrixWorld),y.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){const y=i.hemi[M];y.direction.setFromMatrixPosition(T.matrixWorld),y.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:i}}function tc(n){const e=new P0(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function L0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new tc(n),e.set(s,[o])):r>=a.length?(o=new tc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class I0 extends ks{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class D0 extends ks{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const U0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N0=`uniform sampler2D shadow_pass;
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
}`;function F0(n,e,t){let i=new Ao;const s=new Ae,r=new Ae,a=new dt,o=new I0({depthPacking:Au}),l=new D0,c={},h=t.maxTextureSize,f={[ui]:Jt,[Jt]:ui,[sn]:sn},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:U0,fragmentShader:N0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new on;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ue(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let u=this.type;this.render=function(P,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;const E=n.getRenderTarget(),b=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(li),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const D=u!==On&&this.type===On,W=u===On&&this.type!==On;for(let O=0,H=P.length;O<H;O++){const Z=P[O],Y=Z.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const le=Y.getFrameExtents();if(s.multiply(le),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,Y.mapSize.y=r.y)),Y.map===null||D===!0||W===!0){const we=this.type!==On?{minFilter:yn,magFilter:yn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Pi(s.x,s.y,we),Y.map.texture.name=Z.name+".shadowMap",Y.camera.updateProjectionMatrix()}n.setRenderTarget(Y.map),n.clear();const me=Y.getViewportCount();for(let we=0;we<me;we++){const Ve=Y.getViewport(we);a.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),B.viewport(a),Y.updateMatrices(Z,we),i=Y.getFrustum(),y(C,I,Y.camera,Z,this.type)}Y.isPointLightShadow!==!0&&this.type===On&&w(Y,I),Y.needsUpdate=!1}u=this.type,g.needsUpdate=!1,n.setRenderTarget(E,b,R)};function w(P,C){const I=e.update(M);p.defines.VSM_SAMPLES!==P.blurSamples&&(p.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Pi(s.x,s.y)),p.uniforms.shadow_pass.value=P.map.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(C,null,I,p,M,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(C,null,I,m,M,null)}function T(P,C,I,E){let b=null;const R=I.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)b=R;else if(b=I.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=b.uuid,D=C.uuid;let W=c[B];W===void 0&&(W={},c[B]=W);let O=W[D];O===void 0&&(O=b.clone(),W[D]=O,C.addEventListener("dispose",z)),b=O}if(b.visible=C.visible,b.wireframe=C.wireframe,E===On?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:f[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=n.properties.get(b);B.light=I}return b}function y(P,C,I,E,b){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===On)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,P.matrixWorld);const D=e.update(P),W=P.material;if(Array.isArray(W)){const O=D.groups;for(let H=0,Z=O.length;H<Z;H++){const Y=O[H],le=W[Y.materialIndex];if(le&&le.visible){const me=T(P,le,E,b);P.onBeforeShadow(n,P,C,I,D,me,Y),n.renderBufferDirect(I,null,D,me,P,Y),P.onAfterShadow(n,P,C,I,D,me,Y)}}}else if(W.visible){const O=T(P,W,E,b);P.onBeforeShadow(n,P,C,I,D,O,null),n.renderBufferDirect(I,null,D,O,P,null),P.onAfterShadow(n,P,C,I,D,O,null)}}const B=P.children;for(let D=0,W=B.length;D<W;D++)y(B[D],C,I,E,b)}function z(P){P.target.removeEventListener("dispose",z);for(const I in c){const E=c[I],b=P.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const O0={[La]:Ia,[Da]:Fa,[Ua]:Oa,[ns]:Na,[Ia]:La,[Fa]:Da,[Oa]:Ua,[Na]:ns};function k0(n,e){function t(){let U=!1;const he=new dt;let $=null;const te=new dt(0,0,0,0);return{setMask:function(ge){$!==ge&&!U&&(n.colorMask(ge,ge,ge,ge),$=ge)},setLocked:function(ge){U=ge},setClear:function(ge,fe,ze,Tt,zt){zt===!0&&(ge*=Tt,fe*=Tt,ze*=Tt),he.set(ge,fe,ze,Tt),te.equals(he)===!1&&(n.clearColor(ge,fe,ze,Tt),te.copy(he))},reset:function(){U=!1,$=null,te.set(-1,0,0,0)}}}function i(){let U=!1,he=!1,$=null,te=null,ge=null;return{setReversed:function(fe){if(he!==fe){const ze=e.get("EXT_clip_control");he?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const Tt=ge;ge=null,this.setClear(Tt)}he=fe},getReversed:function(){return he},setTest:function(fe){fe?ue(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(fe){$!==fe&&!U&&(n.depthMask(fe),$=fe)},setFunc:function(fe){if(he&&(fe=O0[fe]),te!==fe){switch(fe){case La:n.depthFunc(n.NEVER);break;case Ia:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case Ua:n.depthFunc(n.EQUAL);break;case Na:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}te=fe}},setLocked:function(fe){U=fe},setClear:function(fe){ge!==fe&&(he&&(fe=1-fe),n.clearDepth(fe),ge=fe)},reset:function(){U=!1,$=null,te=null,ge=null,he=!1}}}function s(){let U=!1,he=null,$=null,te=null,ge=null,fe=null,ze=null,Tt=null,zt=null;return{setTest:function(ot){U||(ot?ue(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(ot){he!==ot&&!U&&(n.stencilMask(ot),he=ot)},setFunc:function(ot,fn,Pn){($!==ot||te!==fn||ge!==Pn)&&(n.stencilFunc(ot,fn,Pn),$=ot,te=fn,ge=Pn)},setOp:function(ot,fn,Pn){(fe!==ot||ze!==fn||Tt!==Pn)&&(n.stencilOp(ot,fn,Pn),fe=ot,ze=fn,Tt=Pn)},setLocked:function(ot){U=ot},setClear:function(ot){zt!==ot&&(n.clearStencil(ot),zt=ot)},reset:function(){U=!1,he=null,$=null,te=null,ge=null,fe=null,ze=null,Tt=null,zt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},f={},p=new WeakMap,m=[],_=null,M=!1,g=null,u=null,w=null,T=null,y=null,z=null,P=null,C=new Ye(0,0,0),I=0,E=!1,b=null,R=null,B=null,D=null,W=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,Z=0;const Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=Z>=2);let le=null,me={};const we=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),st=new dt().fromArray(we),J=new dt().fromArray(Ve);function ae(U,he,$,te){const ge=new Uint8Array(4),fe=n.createTexture();n.bindTexture(U,fe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<$;ze++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,te,0,n.RGBA,n.UNSIGNED_BYTE,ge):n.texImage2D(he+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ge);return fe}const be={};be[n.TEXTURE_2D]=ae(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(ns),je(!1),Ke(rl),ue(n.CULL_FACE),k(li);function ue(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function De(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function ke(U,he){return f[U]!==he?(n.bindFramebuffer(U,he),f[U]=he,U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Xe(U,he){let $=m,te=!1;if(U){$=p.get(he),$===void 0&&($=[],p.set(he,$));const ge=U.textures;if($.length!==ge.length||$[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,ze=ge.length;fe<ze;fe++)$[fe]=n.COLOR_ATTACHMENT0+fe;$.length=ge.length,te=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,te=!0);te&&n.drawBuffers($)}function bt(U){return _!==U?(n.useProgram(U),_=U,!0):!1}const Ze={[Ei]:n.FUNC_ADD,[Qh]:n.FUNC_SUBTRACT,[eu]:n.FUNC_REVERSE_SUBTRACT};Ze[tu]=n.MIN,Ze[nu]=n.MAX;const At={[iu]:n.ZERO,[su]:n.ONE,[ru]:n.SRC_COLOR,[Ca]:n.SRC_ALPHA,[uu]:n.SRC_ALPHA_SATURATE,[cu]:n.DST_COLOR,[ou]:n.DST_ALPHA,[au]:n.ONE_MINUS_SRC_COLOR,[Pa]:n.ONE_MINUS_SRC_ALPHA,[hu]:n.ONE_MINUS_DST_COLOR,[lu]:n.ONE_MINUS_DST_ALPHA,[du]:n.CONSTANT_COLOR,[fu]:n.ONE_MINUS_CONSTANT_COLOR,[pu]:n.CONSTANT_ALPHA,[mu]:n.ONE_MINUS_CONSTANT_ALPHA};function k(U,he,$,te,ge,fe,ze,Tt,zt,ot){if(U===li){M===!0&&(De(n.BLEND),M=!1);return}if(M===!1&&(ue(n.BLEND),M=!0),U!==Zh){if(U!==g||ot!==E){if((u!==Ei||y!==Ei)&&(n.blendEquation(n.FUNC_ADD),u=Ei,y=Ei),ot)switch(U){case Ki:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case al:n.blendFunc(n.ONE,n.ONE);break;case ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ki:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case al:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ll:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,T=null,z=null,P=null,C.set(0,0,0),I=0,g=U,E=ot}return}ge=ge||he,fe=fe||$,ze=ze||te,(he!==u||ge!==y)&&(n.blendEquationSeparate(Ze[he],Ze[ge]),u=he,y=ge),($!==w||te!==T||fe!==z||ze!==P)&&(n.blendFuncSeparate(At[$],At[te],At[fe],At[ze]),w=$,T=te,z=fe,P=ze),(Tt.equals(C)===!1||zt!==I)&&(n.blendColor(Tt.r,Tt.g,Tt.b,zt),C.copy(Tt),I=zt),g=U,E=!1}function ln(U,he){U.side===sn?De(n.CULL_FACE):ue(n.CULL_FACE);let $=U.side===Jt;he&&($=!$),je($),U.blending===Ki&&U.transparent===!1?k(li):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const te=U.stencilWrite;o.setTest(te),te&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),_t(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function je(U){b!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),b=U)}function Ke(U){U!==jh?(ue(n.CULL_FACE),U!==R&&(U===rl?n.cullFace(n.BACK):U===Kh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),R=U}function Ce(U){U!==B&&(H&&n.lineWidth(U),B=U)}function _t(U,he,$){U?(ue(n.POLYGON_OFFSET_FILL),(D!==he||W!==$)&&(n.polygonOffset(he,$),D=he,W=$)):De(n.POLYGON_OFFSET_FILL)}function Re(U){U?ue(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+O-1),le!==U&&(n.activeTexture(U),le=U)}function v(U,he,$){$===void 0&&(le===null?$=n.TEXTURE0+O-1:$=le);let te=me[$];te===void 0&&(te={type:void 0,texture:void 0},me[$]=te),(te.type!==U||te.texture!==he)&&(le!==$&&(n.activeTexture($),le=$),n.bindTexture(U,he||be[U]),te.type=U,te.texture=he)}function V(){const U=me[le];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ee(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(U){st.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),st.copy(U))}function ve(U){J.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),J.copy(U))}function Je(U,he){let $=c.get(he);$===void 0&&($=new WeakMap,c.set(he,$));let te=$.get(U);te===void 0&&(te=n.getUniformBlockIndex(he,U.name),$.set(U,te))}function Ge(U,he){const te=c.get(he).get(U);l.get(he)!==te&&(n.uniformBlockBinding(he,te,U.__bindingPointIndex),l.set(he,te))}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},le=null,me={},f={},p=new WeakMap,m=[],_=null,M=!1,g=null,u=null,w=null,T=null,y=null,z=null,P=null,C=new Ye(0,0,0),I=0,E=!1,b=null,R=null,B=null,D=null,W=null,st.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:De,bindFramebuffer:ke,drawBuffers:Xe,useProgram:bt,setBlending:k,setMaterial:ln,setFlipSided:je,setCullFace:Ke,setLineWidth:Ce,setPolygonOffset:_t,setScissorTest:Re,activeTexture:A,bindTexture:v,unbindTexture:V,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:xe,texImage3D:Pe,updateUBOMapping:Je,uniformBlockBinding:Ge,texStorage2D:Qe,texStorage3D:se,texSubImage2D:K,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:_e,scissor:Ne,viewport:ve,reset:pt}}function nc(n,e,t,i){const s=z0(i);switch(t){case Rc:return n*e;case Pc:return n*e;case Lc:return n*e*2;case Ic:return n*e/s.components*s.byteLength;case bo:return n*e/s.components*s.byteLength;case Dc:return n*e*2/s.components*s.byteLength;case Eo:return n*e*2/s.components*s.byteLength;case Cc:return n*e*3/s.components*s.byteLength;case vn:return n*e*4/s.components*s.byteLength;case To:return n*e*4/s.components*s.byteLength;case gr:case _r:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xr:case vr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:case Wa:return Math.max(n,16)*Math.max(e,8)/4;case Ha:case Ga:return Math.max(n,8)*Math.max(e,8)/2;case Xa:case Ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ja:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ka:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case to:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case no:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case io:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case so:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ro:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case oo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case yr:case lo:case co:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uc:case ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uo:case fo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function z0(n){switch(n){case Gn:case Tc:return{byteLength:1,components:1};case Ls:case wc:case Us:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case Ci:case yo:case zn:return{byteLength:4,components:1};case Ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function B0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,h=new WeakMap;let f;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(A,v){return m?new OffscreenCanvas(A,v):Er("canvas")}function M(A,v,V){let ee=1;const ie=Re(A);if((ie.width>V||ie.height>V)&&(ee=V/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const K=Math.floor(ee*ie.width),Ee=Math.floor(ee*ie.height);f===void 0&&(f=_(K,Ee));const de=v?_(K,Ee):f;return de.width=K,de.height=Ee,de.getContext("2d").drawImage(A,0,0,K,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+K+"x"+Ee+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function g(A){return A.generateMipmaps}function u(A){n.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,v,V,ee,ie=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let K=v;if(v===n.RED&&(V===n.FLOAT&&(K=n.R32F),V===n.HALF_FLOAT&&(K=n.R16F),V===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.R8UI),V===n.UNSIGNED_SHORT&&(K=n.R16UI),V===n.UNSIGNED_INT&&(K=n.R32UI),V===n.BYTE&&(K=n.R8I),V===n.SHORT&&(K=n.R16I),V===n.INT&&(K=n.R32I)),v===n.RG&&(V===n.FLOAT&&(K=n.RG32F),V===n.HALF_FLOAT&&(K=n.RG16F),V===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RG8UI),V===n.UNSIGNED_SHORT&&(K=n.RG16UI),V===n.UNSIGNED_INT&&(K=n.RG32UI),V===n.BYTE&&(K=n.RG8I),V===n.SHORT&&(K=n.RG16I),V===n.INT&&(K=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGB8UI),V===n.UNSIGNED_SHORT&&(K=n.RGB16UI),V===n.UNSIGNED_INT&&(K=n.RGB32UI),V===n.BYTE&&(K=n.RGB8I),V===n.SHORT&&(K=n.RGB16I),V===n.INT&&(K=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),V===n.UNSIGNED_INT&&(K=n.RGBA32UI),V===n.BYTE&&(K=n.RGBA8I),V===n.SHORT&&(K=n.RGBA16I),V===n.INT&&(K=n.RGBA32I)),v===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),v===n.RGBA){const Ee=ie?Ur:et.getTransfer(ee);V===n.FLOAT&&(K=n.RGBA32F),V===n.HALF_FLOAT&&(K=n.RGBA16F),V===n.UNSIGNED_BYTE&&(K=Ee===ut?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(A,v){let V;return A?v===null||v===Ci||v===rs?V=n.DEPTH24_STENCIL8:v===zn?V=n.DEPTH32F_STENCIL8:v===Ls&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ci||v===rs?V=n.DEPTH_COMPONENT24:v===zn?V=n.DEPTH_COMPONENT32F:v===Ls&&(V=n.DEPTH_COMPONENT16),V}function z(A,v){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==yn&&A.minFilter!==En?Math.log2(Math.max(v.width,v.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?v.mipmaps.length:1}function P(A){const v=A.target;v.removeEventListener("dispose",P),I(v),v.isVideoTexture&&h.delete(v)}function C(A){const v=A.target;v.removeEventListener("dispose",C),b(v)}function I(A){const v=i.get(A);if(v.__webglInit===void 0)return;const V=A.source,ee=p.get(V);if(ee){const ie=ee[v.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&E(A),Object.keys(ee).length===0&&p.delete(V)}i.remove(A)}function E(A){const v=i.get(A);n.deleteTexture(v.__webglTexture);const V=A.source,ee=p.get(V);delete ee[v.__cacheKey],a.memory.textures--}function b(A){const v=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let ie=0;ie<v.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(v.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)n.deleteFramebuffer(v.__webglFramebuffer[ee]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const V=A.textures;for(let ee=0,ie=V.length;ee<ie;ee++){const K=i.get(V[ee]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(V[ee])}i.remove(A)}let R=0;function B(){R=0}function D(){const A=R;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),R+=1,A}function W(A){const v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function O(A,v){const V=i.get(A);if(A.isVideoTexture&&Ce(A),A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){const ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,A,v);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function H(A,v){const V=i.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function Z(A,v){const V=i.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function Y(A,v){const V=i.get(A);if(A.version>0&&V.__version!==A.version){ae(V,A,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}const le={[Sr]:n.REPEAT,[wi]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},me={[yn]:n.NEAREST,[Tu]:n.NEAREST_MIPMAP_NEAREST,[Ys]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[qr]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},we={[Cu]:n.NEVER,[Nu]:n.ALWAYS,[Pu]:n.LESS,[Fc]:n.LEQUAL,[Lu]:n.EQUAL,[Uu]:n.GEQUAL,[Iu]:n.GREATER,[Du]:n.NOTEQUAL};function Ve(A,v){if(v.type===zn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===En||v.magFilter===qr||v.magFilter===Ys||v.magFilter===Ai||v.minFilter===En||v.minFilter===qr||v.minFilter===Ys||v.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,le[v.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,le[v.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,le[v.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,me[v.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,me[v.minFilter]),v.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,we[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===yn||v.minFilter!==Ys&&v.minFilter!==Ai||v.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function st(A,v){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,v.addEventListener("dispose",P));const ee=v.source;let ie=p.get(ee);ie===void 0&&(ie={},p.set(ee,ie));const K=W(v);if(K!==A.__cacheKey){ie[K]===void 0&&(ie[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ie[K].usedTimes++;const Ee=ie[A.__cacheKey];Ee!==void 0&&(ie[A.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(v)),A.__cacheKey=K,A.__webglTexture=ie[K].texture}return V}function J(A,v,V){let ee=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=n.TEXTURE_3D);const ie=st(A,v),K=v.source;t.bindTexture(ee,A.__webglTexture,n.TEXTURE0+V);const Ee=i.get(K);if(K.version!==Ee.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);const de=et.getPrimaries(et.workingColorSpace),_e=v.colorSpace===ii?null:et.getPrimaries(v.colorSpace),Qe=v.colorSpace===ii||de===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let se=M(v.image,!1,s.maxTextureSize);se=_t(v,se);const xe=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type);let Ne=T(v.internalFormat,xe,Pe,v.colorSpace,v.isVideoTexture);Ve(ee,v);let ve;const Je=v.mipmaps,Ge=v.isVideoTexture!==!0,pt=Ee.__version===void 0||ie===!0,U=K.dataReady,he=z(v,se);if(v.isDepthTexture)Ne=y(v.format===as,v.type),pt&&(Ge?t.texStorage2D(n.TEXTURE_2D,1,Ne,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ne,se.width,se.height,0,xe,Pe,null));else if(v.isDataTexture)if(Je.length>0){Ge&&pt&&t.texStorage2D(n.TEXTURE_2D,he,Ne,Je[0].width,Je[0].height);for(let $=0,te=Je.length;$<te;$++)ve=Je[$],Ge?U&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,xe,Pe,ve.data):t.texImage2D(n.TEXTURE_2D,$,Ne,ve.width,ve.height,0,xe,Pe,ve.data);v.generateMipmaps=!1}else Ge?(pt&&t.texStorage2D(n.TEXTURE_2D,he,Ne,se.width,se.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,xe,Pe,se.data)):t.texImage2D(n.TEXTURE_2D,0,Ne,se.width,se.height,0,xe,Pe,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ge&&pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Ne,Je[0].width,Je[0].height,se.depth);for(let $=0,te=Je.length;$<te;$++)if(ve=Je[$],v.format!==vn)if(xe!==null)if(Ge){if(U)if(v.layerUpdates.size>0){const ge=nc(ve.width,ve.height,v.format,v.type);for(const fe of v.layerUpdates){const ze=ve.data.subarray(fe*ge/ve.data.BYTES_PER_ELEMENT,(fe+1)*ge/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,fe,ve.width,ve.height,1,xe,ze)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ve.width,ve.height,se.depth,xe,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,Ne,ve.width,ve.height,se.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,ve.width,ve.height,se.depth,xe,Pe,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,Ne,ve.width,ve.height,se.depth,0,xe,Pe,ve.data)}else{Ge&&pt&&t.texStorage2D(n.TEXTURE_2D,he,Ne,Je[0].width,Je[0].height);for(let $=0,te=Je.length;$<te;$++)ve=Je[$],v.format!==vn?xe!==null?Ge?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,$,Ne,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?U&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,ve.width,ve.height,xe,Pe,ve.data):t.texImage2D(n.TEXTURE_2D,$,Ne,ve.width,ve.height,0,xe,Pe,ve.data)}else if(v.isDataArrayTexture)if(Ge){if(pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Ne,se.width,se.height,se.depth),U)if(v.layerUpdates.size>0){const $=nc(se.width,se.height,v.format,v.type);for(const te of v.layerUpdates){const ge=se.data.subarray(te*$/se.data.BYTES_PER_ELEMENT,(te+1)*$/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,se.width,se.height,1,xe,Pe,ge)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,xe,Pe,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ne,se.width,se.height,se.depth,0,xe,Pe,se.data);else if(v.isData3DTexture)Ge?(pt&&t.texStorage3D(n.TEXTURE_3D,he,Ne,se.width,se.height,se.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,xe,Pe,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ne,se.width,se.height,se.depth,0,xe,Pe,se.data);else if(v.isFramebufferTexture){if(pt)if(Ge)t.texStorage2D(n.TEXTURE_2D,he,Ne,se.width,se.height);else{let $=se.width,te=se.height;for(let ge=0;ge<he;ge++)t.texImage2D(n.TEXTURE_2D,ge,Ne,$,te,0,xe,Pe,null),$>>=1,te>>=1}}else if(Je.length>0){if(Ge&&pt){const $=Re(Je[0]);t.texStorage2D(n.TEXTURE_2D,he,Ne,$.width,$.height)}for(let $=0,te=Je.length;$<te;$++)ve=Je[$],Ge?U&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe,Pe,ve):t.texImage2D(n.TEXTURE_2D,$,Ne,xe,Pe,ve);v.generateMipmaps=!1}else if(Ge){if(pt){const $=Re(se);t.texStorage2D(n.TEXTURE_2D,he,Ne,$.width,$.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Pe,se)}else t.texImage2D(n.TEXTURE_2D,0,Ne,xe,Pe,se);g(v)&&u(ee),Ee.__version=K.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function ae(A,v,V){if(v.image.length!==6)return;const ee=st(A,v),ie=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+V);const K=i.get(ie);if(ie.version!==K.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);const Ee=et.getPrimaries(et.workingColorSpace),de=v.colorSpace===ii?null:et.getPrimaries(v.colorSpace),_e=v.colorSpace===ii||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const Qe=v.isCompressedTexture||v.image[0].isCompressedTexture,se=v.image[0]&&v.image[0].isDataTexture,xe=[];for(let te=0;te<6;te++)!Qe&&!se?xe[te]=M(v.image[te],!0,s.maxCubemapSize):xe[te]=se?v.image[te].image:v.image[te],xe[te]=_t(v,xe[te]);const Pe=xe[0],Ne=r.convert(v.format,v.colorSpace),ve=r.convert(v.type),Je=T(v.internalFormat,Ne,ve,v.colorSpace),Ge=v.isVideoTexture!==!0,pt=K.__version===void 0||ee===!0,U=ie.dataReady;let he=z(v,Pe);Ve(n.TEXTURE_CUBE_MAP,v);let $;if(Qe){Ge&&pt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Je,Pe.width,Pe.height);for(let te=0;te<6;te++){$=xe[te].mipmaps;for(let ge=0;ge<$.length;ge++){const fe=$[ge];v.format!==vn?Ne!==null?Ge?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,0,0,fe.width,fe.height,Ne,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,Je,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,0,0,fe.width,fe.height,Ne,ve,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge,Je,fe.width,fe.height,0,Ne,ve,fe.data)}}}else{if($=v.mipmaps,Ge&&pt){$.length>0&&he++;const te=Re(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,he,Je,te.width,te.height)}for(let te=0;te<6;te++)if(se){Ge?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,xe[te].width,xe[te].height,Ne,ve,xe[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,xe[te].width,xe[te].height,0,Ne,ve,xe[te].data);for(let ge=0;ge<$.length;ge++){const ze=$[ge].image[te].image;Ge?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,0,0,ze.width,ze.height,Ne,ve,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,Je,ze.width,ze.height,0,Ne,ve,ze.data)}}else{Ge?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ne,ve,xe[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Je,Ne,ve,xe[te]);for(let ge=0;ge<$.length;ge++){const fe=$[ge];Ge?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,0,0,Ne,ve,fe.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ge+1,Je,Ne,ve,fe.image[te])}}}g(v)&&u(n.TEXTURE_CUBE_MAP),K.__version=ie.version,v.onUpdate&&v.onUpdate(v)}A.__version=v.version}function be(A,v,V,ee,ie,K){const Ee=r.convert(V.format,V.colorSpace),de=r.convert(V.type),_e=T(V.internalFormat,Ee,de,V.colorSpace),Qe=i.get(v),se=i.get(V);if(se.__renderTarget=v,!Qe.__hasExternalTextures){const xe=Math.max(1,v.width>>K),Pe=Math.max(1,v.height>>K);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,K,_e,xe,Pe,v.depth,0,Ee,de,null):t.texImage2D(ie,K,_e,xe,Pe,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ke(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ie,se.__webglTexture,0,je(v)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ie,se.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(A,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,A),v.depthBuffer){const ee=v.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,K=y(v.stencilBuffer,ie),Ee=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=je(v);Ke(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,K,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,K,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,K,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,A)}else{const ee=v.textures;for(let ie=0;ie<ee.length;ie++){const K=ee[ie],Ee=r.convert(K.format,K.colorSpace),de=r.convert(K.type),_e=T(K.internalFormat,Ee,de,K.colorSpace),Qe=je(v);V&&Ke(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,_e,v.width,v.height):Ke(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,_e,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,_e,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(A,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(v.depthTexture);ee.__renderTarget=v,(!ee.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),O(v.depthTexture,0);const ie=ee.__webglTexture,K=je(v);if(v.depthTexture.format===Ji)Ke(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(v.depthTexture.format===as)Ke(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function ke(A){const v=i.get(A),V=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){const ee=A.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){const ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=ee}if(A.depthTexture&&!v.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");De(v.__webglFramebuffer,A)}else if(V){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=n.createRenderbuffer(),ue(v.__webglDepthbuffer[ee],A,!1);else{const ie=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,K)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),ue(v.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,ie)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(A,v,V){const ee=i.get(A);v!==void 0&&be(ee.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&ke(A)}function bt(A){const v=A.texture,V=i.get(A),ee=i.get(v);A.addEventListener("dispose",C);const ie=A.textures,K=A.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(Ee||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=v.version,a.memory.textures++),K){V.__webglFramebuffer=[];for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[de]=[];for(let _e=0;_e<v.mipmaps.length;_e++)V.__webglFramebuffer[de][_e]=n.createFramebuffer()}else V.__webglFramebuffer[de]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)V.__webglFramebuffer[de]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let de=0,_e=ie.length;de<_e;de++){const Qe=i.get(ie[de]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Ke(A)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let de=0;de<ie.length;de++){const _e=ie[de];V.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[de]);const Qe=r.convert(_e.format,_e.colorSpace),se=r.convert(_e.type),xe=T(_e.internalFormat,Qe,se,_e.colorSpace,A.isXRRenderTarget===!0),Pe=je(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,xe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,V.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),Ve(n.TEXTURE_CUBE_MAP,v);for(let de=0;de<6;de++)if(v.mipmaps&&v.mipmaps.length>0)for(let _e=0;_e<v.mipmaps.length;_e++)be(V.__webglFramebuffer[de][_e],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,_e);else be(V.__webglFramebuffer[de],A,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);g(v)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,_e=ie.length;de<_e;de++){const Qe=ie[de],se=i.get(Qe);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),Ve(n.TEXTURE_2D,Qe),be(V.__webglFramebuffer,A,Qe,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),g(Qe)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ee.__webglTexture),Ve(de,v),v.mipmaps&&v.mipmaps.length>0)for(let _e=0;_e<v.mipmaps.length;_e++)be(V.__webglFramebuffer[_e],A,v,n.COLOR_ATTACHMENT0,de,_e);else be(V.__webglFramebuffer,A,v,n.COLOR_ATTACHMENT0,de,0);g(v)&&u(de),t.unbindTexture()}A.depthBuffer&&ke(A)}function Ze(A){const v=A.textures;for(let V=0,ee=v.length;V<ee;V++){const ie=v[V];if(g(ie)){const K=w(A),Ee=i.get(ie).__webglTexture;t.bindTexture(K,Ee),u(K),t.unbindTexture()}}}const At=[],k=[];function ln(A){if(A.samples>0){if(Ke(A)===!1){const v=A.textures,V=A.width,ee=A.height;let ie=n.COLOR_BUFFER_BIT;const K=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(A),de=v.length>1;if(de)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Qe=i.get(v[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,V,ee,0,0,V,ee,ie,n.NEAREST),l===!0&&(At.length=0,k.length=0,At.push(n.COLOR_ATTACHMENT0+_e),A.depthBuffer&&A.resolveDepthBuffer===!1&&(At.push(K),k.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,At))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[_e]);const Qe=i.get(v[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const v=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function je(A){return Math.min(s.maxSamples,A.samples)}function Ke(A){const v=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(A){const v=a.render.frame;h.get(A)!==v&&(h.set(A,v),A.update())}function _t(A,v){const V=A.colorSpace,ee=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==fs&&V!==ii&&(et.getTransfer(V)===ut?(ee!==vn||ie!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),v}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=B,this.setTexture2D=O,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=Y,this.rebindTextures=Xe,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=Ze,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Ke}function H0(n,e){function t(i,s=ii){let r;const a=et.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Mo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===So)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ac)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tc)return n.BYTE;if(i===wc)return n.SHORT;if(i===Ls)return n.UNSIGNED_SHORT;if(i===yo)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Us)return n.HALF_FLOAT;if(i===Rc)return n.ALPHA;if(i===Cc)return n.RGB;if(i===vn)return n.RGBA;if(i===Pc)return n.LUMINANCE;if(i===Lc)return n.LUMINANCE_ALPHA;if(i===Ji)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Ic)return n.RED;if(i===bo)return n.RED_INTEGER;if(i===Dc)return n.RG;if(i===Eo)return n.RG_INTEGER;if(i===To)return n.RGBA_INTEGER;if(i===gr||i===_r||i===xr||i===vr)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ha||i===Va||i===Ga||i===Wa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xa||i===Ya||i===qa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xa||i===Ya)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===$a||i===ja||i===Ka||i===Ja||i===Za||i===Qa||i===eo||i===to||i===no||i===io||i===so||i===ro||i===ao||i===oo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$a)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ja)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ka)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ja)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qa)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===to)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===no)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===io)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===so)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ro)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ao)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===oo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yr||i===lo||i===co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yr)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uc||i===ho||i===uo||i===fo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===yr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class V0 extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Le extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}}const G0={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const g=t.getJointPose(M,i),u=this._getHandJoint(c,M);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`;class Y0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Xt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:W0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ue(new Rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class q0 extends ps{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,p=null,m=null,_=null;const M=new Y0,g=t.getContextAttributes();let u=null,w=null;const T=[],y=[],z=new Ae;let P=null;const C=new nn;C.viewport=new dt;const I=new nn;I.viewport=new dt;const E=[C,I],b=new V0;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ae=T[J];return ae===void 0&&(ae=new Sa,T[J]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(J){let ae=T[J];return ae===void 0&&(ae=new Sa,T[J]=ae),ae.getGripSpace()},this.getHand=function(J){let ae=T[J];return ae===void 0&&(ae=new Sa,T[J]=ae),ae.getHandSpace()};function D(J){const ae=y.indexOf(J.inputSource);if(ae===-1)return;const be=T[ae];be!==void 0&&(be.update(J.inputSource,J.frame,c||a),be.dispatchEvent({type:J.type,data:J.inputSource}))}function W(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",O);for(let J=0;J<T.length;J++){const ae=y[J];ae!==null&&(y[J]=null,T[J].disconnect(ae))}R=null,B=null,M.reset(),e.setRenderTarget(u),m=null,p=null,f=null,s=null,w=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(z.width,z.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",W),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){const ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Pi(m.framebufferWidth,m.framebufferHeight,{format:vn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ae=null,be=null,ue=null;g.depth&&(ue=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?as:Ji,be=g.stencil?rs:Ci);const De={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=new XRWebGLBinding(s,t),p=f.createProjectionLayer(De),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new Pi(p.textureWidth,p.textureHeight,{format:vn,type:Gn,depthTexture:new jc(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function O(J){for(let ae=0;ae<J.removed.length;ae++){const be=J.removed[ae],ue=y.indexOf(be);ue>=0&&(y[ue]=null,T[ue].disconnect(be))}for(let ae=0;ae<J.added.length;ae++){const be=J.added[ae];let ue=y.indexOf(be);if(ue===-1){for(let ke=0;ke<T.length;ke++)if(ke>=y.length){y.push(be),ue=ke;break}else if(y[ke]===null){y[ke]=be,ue=ke;break}if(ue===-1)break}const De=T[ue];De&&De.connect(be)}}const H=new L,Z=new L;function Y(J,ae,be){H.setFromMatrixPosition(ae.matrixWorld),Z.setFromMatrixPosition(be.matrixWorld);const ue=H.distanceTo(Z),De=ae.projectionMatrix.elements,ke=be.projectionMatrix.elements,Xe=De[14]/(De[10]-1),bt=De[14]/(De[10]+1),Ze=(De[9]+1)/De[5],At=(De[9]-1)/De[5],k=(De[8]-1)/De[0],ln=(ke[8]+1)/ke[0],je=Xe*k,Ke=Xe*ln,Ce=ue/(-k+ln),_t=Ce*-k;if(ae.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(_t),J.translateZ(Ce),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),De[10]===-1)J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse);else{const Re=Xe+Ce,A=bt+Ce,v=je-_t,V=Ke+(ue-_t),ee=Ze*bt/A*Re,ie=At*bt/A*Re;J.projectionMatrix.makePerspective(v,V,ee,ie,Re,A),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function le(J,ae){ae===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ae.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ae=J.near,be=J.far;M.texture!==null&&(M.depthNear>0&&(ae=M.depthNear),M.depthFar>0&&(be=M.depthFar)),b.near=I.near=C.near=ae,b.far=I.far=C.far=be,(R!==b.near||B!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,B=b.far),C.layers.mask=J.layers.mask|2,I.layers.mask=J.layers.mask|4,b.layers.mask=C.layers.mask|I.layers.mask;const ue=J.parent,De=b.cameras;le(b,ue);for(let ke=0;ke<De.length;ke++)le(De[ke],ue);De.length===2?Y(b,C,I):b.projectionMatrix.copy(C.projectionMatrix),me(J,b,ue)};function me(J,ae,be){be===null?J.matrix.copy(ae.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(ae.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ae.projectionMatrix),J.projectionMatrixInverse.copy(ae.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=po*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(J){l=J,p!==null&&(p.fixedFoveation=J),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=J)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let we=null;function Ve(J,ae){if(h=ae.getViewerPose(c||a),_=ae,h!==null){const be=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ue=!1;be.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let ke=0;ke<be.length;ke++){const Xe=be[ke];let bt=null;if(m!==null)bt=m.getViewport(Xe);else{const At=f.getViewSubImage(p,Xe);bt=At.viewport,ke===0&&(e.setRenderTargetTextures(w,At.colorTexture,p.ignoreDepthValues?void 0:At.depthStencilTexture),e.setRenderTarget(w))}let Ze=E[ke];Ze===void 0&&(Ze=new nn,Ze.layers.enable(ke),Ze.viewport=new dt,E[ke]=Ze),Ze.matrix.fromArray(Xe.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Xe.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(bt.x,bt.y,bt.width,bt.height),ke===0&&(b.matrix.copy(Ze.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(Ze)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){const ke=f.getDepthInformation(be[0]);ke&&ke.isValid&&ke.texture&&M.init(e,ke,s.renderState)}}for(let be=0;be<T.length;be++){const ue=y[be],De=T[be];ue!==null&&De!==void 0&&De.update(ue,ae,c||a)}we&&we(J,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}const st=new qc;st.setAnimationLoop(Ve),this.setAnimationLoop=function(J){we=J},this.dispose=function(){}}}const Mi=new Rn,$0=new St;function j0(n,e){function t(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Wc(n)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,w,T,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),h(g,u)):u.isMeshStandardMaterial?(r(g,u),p(g,u),u.isMeshPhysicalMaterial&&m(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),M(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(a(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,w,T):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,t(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Jt&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,t(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Jt&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,t(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,t(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const w=e.get(u),T=w.envMap,y=w.envMapRotation;T&&(g.envMap.value=T,Mi.copy(y),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),g.envMapRotation.value.setFromMatrix4($0.makeRotationFromEuler(Mi)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,g.aoMapTransform))}function a(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,w,T){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*w,g.scale.value=T*.5,u.map&&(g.map.value=u.map,t(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,t(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,t(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,w){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Jt&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function M(g,u){const w=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function K0(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,T){const y=T.program;i.uniformBlockBinding(w,y)}function c(w,T){let y=s[w.id];y===void 0&&(_(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",g));const z=T.program;i.updateUBOMapping(w,z);const P=e.render.frame;r[w.id]!==P&&(p(w),r[w.id]=P)}function h(w){const T=f();w.__bindingPointIndex=T;const y=n.createBuffer(),z=w.__size,P=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,z,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,y),y}function f(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(w){const T=s[w.id],y=w.uniforms,z=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let P=0,C=y.length;P<C;P++){const I=Array.isArray(y[P])?y[P]:[y[P]];for(let E=0,b=I.length;E<b;E++){const R=I[E];if(m(R,P,E,z)===!0){const B=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let W=0;for(let O=0;O<D.length;O++){const H=D[O],Z=M(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,B+W,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,W),W+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(w,T,y,z){const P=w.value,C=T+"_"+y;if(z[C]===void 0)return typeof P=="number"||typeof P=="boolean"?z[C]=P:z[C]=P.clone(),!0;{const I=z[C];if(typeof P=="number"||typeof P=="boolean"){if(I!==P)return z[C]=P,!0}else if(I.equals(P)===!1)return I.copy(P),!0}return!1}function _(w){const T=w.uniforms;let y=0;const z=16;for(let C=0,I=T.length;C<I;C++){const E=Array.isArray(T[C])?T[C]:[T[C]];for(let b=0,R=E.length;b<R;b++){const B=E[b],D=Array.isArray(B.value)?B.value:[B.value];for(let W=0,O=D.length;W<O;W++){const H=D[W],Z=M(H),Y=y%z,le=Y%Z.boundary,me=Y+le;y+=le,me!==0&&z-me<Z.storage&&(y+=z-me),B.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=Z.storage}}}const P=y%z;return P>0&&(y+=z-P),w.__size=y,w.__cache={},this}function M(w){const T={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(T.boundary=4,T.storage=4):w.isVector2?(T.boundary=8,T.storage=8):w.isVector3||w.isColor?(T.boundary=16,T.storage=12):w.isVector4?(T.boundary=16,T.storage=16):w.isMatrix3?(T.boundary=48,T.storage=48):w.isMatrix4?(T.boundary=64,T.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),T}function g(w){const T=w.target;T.removeEventListener("dispose",g);const y=a.indexOf(T.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function u(){for(const w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:u}}class J0{constructor(e={}){const{canvas:t=Ou(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),M=new Int32Array(4);let g=null,u=null;const w=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=ci,this.toneMappingExposure=1;const y=this;let z=!1,P=0,C=0,I=null,E=-1,b=null;const R=new dt,B=new dt;let D=null;const W=new Ye(0);let O=0,H=t.width,Z=t.height,Y=1,le=null,me=null;const we=new dt(0,0,H,Z),Ve=new dt(0,0,H,Z);let st=!1;const J=new Ao;let ae=!1,be=!1;const ue=new St,De=new St,ke=new L,Xe=new dt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function At(){return I===null?Y:1}let k=i;function ln(S,N){return t.getContext(S,N)}try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vo}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",ge,!1),t.addEventListener("webglcontextcreationerror",fe,!1),k===null){const N="webgl2";if(k=ln(N,S),k===null)throw ln(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let je,Ke,Ce,_t,Re,A,v,V,ee,ie,K,Ee,de,_e,Qe,se,xe,Pe,Ne,ve,Je,Ge,pt,U;function he(){je=new nm(k),je.init(),Ge=new H0(k,je),Ke=new Kp(k,je,e,Ge),Ce=new k0(k,je),Ke.reverseDepthBuffer&&p&&Ce.buffers.depth.setReversed(!0),_t=new rm(k),Re=new b0,A=new B0(k,je,Ce,Re,Ke,Ge,_t),v=new Zp(y),V=new tm(y),ee=new ud(k),pt=new $p(k,ee),ie=new im(k,ee,_t,pt),K=new om(k,ie,ee,_t),Ne=new am(k,Ke,A),se=new Jp(Re),Ee=new S0(y,v,V,je,Ke,pt,se),de=new j0(y,Re),_e=new T0,Qe=new L0(je),Pe=new qp(y,v,V,Ce,K,m,l),xe=new F0(y,K,Ke),U=new K0(k,_t,Ke,Ce),ve=new jp(k,je,_t),Je=new sm(k,je,_t),_t.programs=Ee.programs,y.capabilities=Ke,y.extensions=je,y.properties=Re,y.renderLists=_e,y.shadowMap=xe,y.state=Ce,y.info=_t}he();const $=new q0(y,k);this.xr=$,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const S=je.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=je.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(S){S!==void 0&&(Y=S,this.setSize(H,Z,!1))},this.getSize=function(S){return S.set(H,Z)},this.setSize=function(S,N,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=S,Z=N,t.width=Math.floor(S*Y),t.height=Math.floor(N*Y),G===!0&&(t.style.width=S+"px",t.style.height=N+"px"),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(H*Y,Z*Y).floor()},this.setDrawingBufferSize=function(S,N,G){H=S,Z=N,Y=G,t.width=Math.floor(S*G),t.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(we)},this.setViewport=function(S,N,G,X){S.isVector4?we.set(S.x,S.y,S.z,S.w):we.set(S,N,G,X),Ce.viewport(R.copy(we).multiplyScalar(Y).round())},this.getScissor=function(S){return S.copy(Ve)},this.setScissor=function(S,N,G,X){S.isVector4?Ve.set(S.x,S.y,S.z,S.w):Ve.set(S,N,G,X),Ce.scissor(B.copy(Ve).multiplyScalar(Y).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(S){Ce.setScissorTest(st=S)},this.setOpaqueSort=function(S){le=S},this.setTransparentSort=function(S){me=S},this.getClearColor=function(S){return S.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(S=!0,N=!0,G=!0){let X=0;if(S){let F=!1;if(I!==null){const re=I.texture.format;F=re===To||re===Eo||re===bo}if(F){const re=I.texture.type,pe=re===Gn||re===Ci||re===Ls||re===rs||re===Mo||re===So,ye=Pe.getClearColor(),Me=Pe.getClearAlpha(),Fe=ye.r,Be=ye.g,Se=ye.b;pe?(_[0]=Fe,_[1]=Be,_[2]=Se,_[3]=Me,k.clearBufferuiv(k.COLOR,0,_)):(M[0]=Fe,M[1]=Be,M[2]=Se,M[3]=Me,k.clearBufferiv(k.COLOR,0,M))}else X|=k.COLOR_BUFFER_BIT}N&&(X|=k.DEPTH_BUFFER_BIT),G&&(X|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",ge,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),_e.dispose(),Qe.dispose(),Re.dispose(),v.dispose(),V.dispose(),K.dispose(),pt.dispose(),U.dispose(),Ee.dispose(),$.dispose(),$.removeEventListener("sessionstart",Jo),$.removeEventListener("sessionend",Zo),mi.stop()};function te(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function ge(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const S=_t.autoReset,N=xe.enabled,G=xe.autoUpdate,X=xe.needsUpdate,F=xe.type;he(),_t.autoReset=S,xe.enabled=N,xe.autoUpdate=G,xe.needsUpdate=X,xe.type=F}function fe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ze(S){const N=S.target;N.removeEventListener("dispose",ze),Tt(N)}function Tt(S){zt(S),Re.remove(S)}function zt(S){const N=Re.get(S).programs;N!==void 0&&(N.forEach(function(G){Ee.releaseProgram(G)}),S.isShaderMaterial&&Ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,G,X,F,re){N===null&&(N=bt);const pe=F.isMesh&&F.matrixWorld.determinant()<0,ye=kh(S,N,G,X,F);Ce.setMaterial(X,pe);let Me=G.index,Fe=1;if(X.wireframe===!0){if(Me=ie.getWireframeAttribute(G),Me===void 0)return;Fe=2}const Be=G.drawRange,Se=G.attributes.position;let tt=Be.start*Fe,mt=(Be.start+Be.count)*Fe;re!==null&&(tt=Math.max(tt,re.start*Fe),mt=Math.min(mt,(re.start+re.count)*Fe)),Me!==null?(tt=Math.max(tt,0),mt=Math.min(mt,Me.count)):Se!=null&&(tt=Math.max(tt,0),mt=Math.min(mt,Se.count));const xt=mt-tt;if(xt<0||xt===1/0)return;pt.setup(F,X,ye,G,Me);let qt,rt=ve;if(Me!==null&&(qt=ee.get(Me),rt=Je,rt.setIndex(qt)),F.isMesh)X.wireframe===!0?(Ce.setLineWidth(X.wireframeLinewidth*At()),rt.setMode(k.LINES)):rt.setMode(k.TRIANGLES);else if(F.isLine){let Te=X.linewidth;Te===void 0&&(Te=1),Ce.setLineWidth(Te*At()),F.isLineSegments?rt.setMode(k.LINES):F.isLineLoop?rt.setMode(k.LINE_LOOP):rt.setMode(k.LINE_STRIP)}else F.isPoints?rt.setMode(k.POINTS):F.isSprite&&rt.setMode(k.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)rt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))rt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Te=F._multiDrawStarts,Ln=F._multiDrawCounts,at=F._multiDrawCount,pn=Me?ee.get(Me).bytesPerElement:1,Di=Re.get(X).currentProgram.getUniforms();for(let Zt=0;Zt<at;Zt++)Di.setValue(k,"_gl_DrawID",Zt),rt.render(Te[Zt]/pn,Ln[Zt])}else if(F.isInstancedMesh)rt.renderInstances(tt,xt,F.count);else if(G.isInstancedBufferGeometry){const Te=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ln=Math.min(G.instanceCount,Te);rt.renderInstances(tt,xt,Ln)}else rt.render(tt,xt)};function ot(S,N,G){S.transparent===!0&&S.side===sn&&S.forceSinglePass===!1?(S.side=Jt,S.needsUpdate=!0,Xs(S,N,G),S.side=ui,S.needsUpdate=!0,Xs(S,N,G),S.side=sn):Xs(S,N,G)}this.compile=function(S,N,G=null){G===null&&(G=S),u=Qe.get(G),u.init(N),T.push(u),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),S!==G&&S.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(u.pushLight(F),F.castShadow&&u.pushShadow(F))}),u.setupLights();const X=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const re=F.material;if(re)if(Array.isArray(re))for(let pe=0;pe<re.length;pe++){const ye=re[pe];ot(ye,G,F),X.add(ye)}else ot(re,G,F),X.add(re)}),T.pop(),u=null,X},this.compileAsync=function(S,N,G=null){const X=this.compile(S,N,G);return new Promise(F=>{function re(){if(X.forEach(function(pe){Re.get(pe).currentProgram.isReady()&&X.delete(pe)}),X.size===0){F(S);return}setTimeout(re,10)}je.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let fn=null;function Pn(S){fn&&fn(S)}function Jo(){mi.stop()}function Zo(){mi.start()}const mi=new qc;mi.setAnimationLoop(Pn),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(S){fn=S,$.setAnimationLoop(S),S===null?mi.stop():mi.start()},$.addEventListener("sessionstart",Jo),$.addEventListener("sessionend",Zo),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,N,I),u=Qe.get(S,T.length),u.init(N),T.push(u),De.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),J.setFromProjectionMatrix(De),be=this.localClippingEnabled,ae=se.init(this.clippingPlanes,be),g=_e.get(S,w.length),g.init(),w.push(g),$.enabled===!0&&$.isPresenting===!0){const re=y.xr.getDepthSensingMesh();re!==null&&Yr(re,N,-1/0,y.sortObjects)}Yr(S,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(le,me),Ze=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ze&&Pe.addToRenderList(g,S),this.info.render.frame++,ae===!0&&se.beginShadows();const G=u.state.shadowsArray;xe.render(G,S,N),ae===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(u.setupLights(),N.isArrayCamera){const re=N.cameras;if(F.length>0)for(let pe=0,ye=re.length;pe<ye;pe++){const Me=re[pe];el(X,F,S,Me)}Ze&&Pe.render(S);for(let pe=0,ye=re.length;pe<ye;pe++){const Me=re[pe];Qo(g,S,Me,Me.viewport)}}else F.length>0&&el(X,F,S,N),Ze&&Pe.render(S),Qo(g,S,N);I!==null&&(A.updateMultisampleRenderTarget(I),A.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(y,S,N),pt.resetDefaultState(),E=-1,b=null,T.pop(),T.length>0?(u=T[T.length-1],ae===!0&&se.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Yr(S,N,G,X){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)u.pushLight(S),S.castShadow&&u.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||J.intersectsSprite(S)){X&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(De);const pe=K.update(S),ye=S.material;ye.visible&&g.push(S,pe,ye,G,Xe.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||J.intersectsObject(S))){const pe=K.update(S),ye=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Xe.copy(pe.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(De)),Array.isArray(ye)){const Me=pe.groups;for(let Fe=0,Be=Me.length;Fe<Be;Fe++){const Se=Me[Fe],tt=ye[Se.materialIndex];tt&&tt.visible&&g.push(S,pe,tt,G,Xe.z,Se)}}else ye.visible&&g.push(S,pe,ye,G,Xe.z,null)}}const re=S.children;for(let pe=0,ye=re.length;pe<ye;pe++)Yr(re[pe],N,G,X)}function Qo(S,N,G,X){const F=S.opaque,re=S.transmissive,pe=S.transparent;u.setupLightsView(G),ae===!0&&se.setGlobalState(y.clippingPlanes,G),X&&Ce.viewport(R.copy(X)),F.length>0&&Ws(F,N,G),re.length>0&&Ws(re,N,G),pe.length>0&&Ws(pe,N,G),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function el(S,N,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new Pi(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?Us:Gn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const re=u.state.transmissionRenderTarget[X.id],pe=X.viewport||R;re.setSize(pe.z,pe.w);const ye=y.getRenderTarget();y.setRenderTarget(re),y.getClearColor(W),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Ze&&Pe.render(G);const Me=y.toneMapping;y.toneMapping=ci;const Fe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),ae===!0&&se.setGlobalState(y.clippingPlanes,X),Ws(S,G,X),A.updateMultisampleRenderTarget(re),A.updateRenderTargetMipmap(re),je.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Se=0,tt=N.length;Se<tt;Se++){const mt=N[Se],xt=mt.object,qt=mt.geometry,rt=mt.material,Te=mt.group;if(rt.side===sn&&xt.layers.test(X.layers)){const Ln=rt.side;rt.side=Jt,rt.needsUpdate=!0,tl(xt,G,X,qt,rt,Te),rt.side=Ln,rt.needsUpdate=!0,Be=!0}}Be===!0&&(A.updateMultisampleRenderTarget(re),A.updateRenderTargetMipmap(re))}y.setRenderTarget(ye),y.setClearColor(W,O),Fe!==void 0&&(X.viewport=Fe),y.toneMapping=Me}function Ws(S,N,G){const X=N.isScene===!0?N.overrideMaterial:null;for(let F=0,re=S.length;F<re;F++){const pe=S[F],ye=pe.object,Me=pe.geometry,Fe=X===null?pe.material:X,Be=pe.group;ye.layers.test(G.layers)&&tl(ye,N,G,Me,Fe,Be)}}function tl(S,N,G,X,F,re){S.onBeforeRender(y,N,G,X,F,re),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(y,N,G,X,S,re),F.transparent===!0&&F.side===sn&&F.forceSinglePass===!1?(F.side=Jt,F.needsUpdate=!0,y.renderBufferDirect(G,N,X,F,S,re),F.side=ui,F.needsUpdate=!0,y.renderBufferDirect(G,N,X,F,S,re),F.side=sn):y.renderBufferDirect(G,N,X,F,S,re),S.onAfterRender(y,N,G,X,F,re)}function Xs(S,N,G){N.isScene!==!0&&(N=bt);const X=Re.get(S),F=u.state.lights,re=u.state.shadowsArray,pe=F.state.version,ye=Ee.getParameters(S,F.state,re,N,G),Me=Ee.getProgramCacheKey(ye);let Fe=X.programs;X.environment=S.isMeshStandardMaterial?N.environment:null,X.fog=N.fog,X.envMap=(S.isMeshStandardMaterial?V:v).get(S.envMap||X.environment),X.envMapRotation=X.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",ze),Fe=new Map,X.programs=Fe);let Be=Fe.get(Me);if(Be!==void 0){if(X.currentProgram===Be&&X.lightsStateVersion===pe)return il(S,ye),Be}else ye.uniforms=Ee.getUniforms(S),S.onBeforeCompile(ye,y),Be=Ee.acquireProgram(ye,Me),Fe.set(Me,Be),X.uniforms=ye.uniforms;const Se=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Se.clippingPlanes=se.uniform),il(S,ye),X.needsLights=Bh(S),X.lightsStateVersion=pe,X.needsLights&&(Se.ambientLightColor.value=F.state.ambient,Se.lightProbe.value=F.state.probe,Se.directionalLights.value=F.state.directional,Se.directionalLightShadows.value=F.state.directionalShadow,Se.spotLights.value=F.state.spot,Se.spotLightShadows.value=F.state.spotShadow,Se.rectAreaLights.value=F.state.rectArea,Se.ltc_1.value=F.state.rectAreaLTC1,Se.ltc_2.value=F.state.rectAreaLTC2,Se.pointLights.value=F.state.point,Se.pointLightShadows.value=F.state.pointShadow,Se.hemisphereLights.value=F.state.hemi,Se.directionalShadowMap.value=F.state.directionalShadowMap,Se.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Se.spotShadowMap.value=F.state.spotShadowMap,Se.spotLightMatrix.value=F.state.spotLightMatrix,Se.spotLightMap.value=F.state.spotLightMap,Se.pointShadowMap.value=F.state.pointShadowMap,Se.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Be,X.uniformsList=null,Be}function nl(S){if(S.uniformsList===null){const N=S.currentProgram.getUniforms();S.uniformsList=Mr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function il(S,N){const G=Re.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function kh(S,N,G,X,F){N.isScene!==!0&&(N=bt),A.resetTextureUnits();const re=N.fog,pe=X.isMeshStandardMaterial?N.environment:null,ye=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:fs,Me=(X.isMeshStandardMaterial?V:v).get(X.envMap||pe),Fe=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Be=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Se=!!G.morphAttributes.position,tt=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color;let xt=ci;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=y.toneMapping);const qt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=qt!==void 0?qt.length:0,Te=Re.get(X),Ln=u.state.lights;if(ae===!0&&(be===!0||S!==b)){const cn=S===b&&X.id===E;se.setState(X,S,cn)}let at=!1;X.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Ln.state.version||Te.outputColorSpace!==ye||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==Me||X.fog===!0&&Te.fog!==re||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==se.numPlanes||Te.numIntersection!==se.numIntersection)||Te.vertexAlphas!==Fe||Te.vertexTangents!==Be||Te.morphTargets!==Se||Te.morphNormals!==tt||Te.morphColors!==mt||Te.toneMapping!==xt||Te.morphTargetsCount!==rt)&&(at=!0):(at=!0,Te.__version=X.version);let pn=Te.currentProgram;at===!0&&(pn=Xs(X,N,F));let Di=!1,Zt=!1,xs=!1;const vt=pn.getUniforms(),Sn=Te.uniforms;if(Ce.useProgram(pn.program)&&(Di=!0,Zt=!0,xs=!0),X.id!==E&&(E=X.id,Zt=!0),Di||b!==S){Ce.buffers.depth.getReversed()?(ue.copy(S.projectionMatrix),zu(ue),Bu(ue),vt.setValue(k,"projectionMatrix",ue)):vt.setValue(k,"projectionMatrix",S.projectionMatrix),vt.setValue(k,"viewMatrix",S.matrixWorldInverse);const jn=vt.map.cameraPosition;jn!==void 0&&jn.setValue(k,ke.setFromMatrixPosition(S.matrixWorld)),Ke.logarithmicDepthBuffer&&vt.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&vt.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Zt=!0,xs=!0)}if(F.isSkinnedMesh){vt.setOptional(k,F,"bindMatrix"),vt.setOptional(k,F,"bindMatrixInverse");const cn=F.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),vt.setValue(k,"boneTexture",cn.boneTexture,A))}F.isBatchedMesh&&(vt.setOptional(k,F,"batchingTexture"),vt.setValue(k,"batchingTexture",F._matricesTexture,A),vt.setOptional(k,F,"batchingIdTexture"),vt.setValue(k,"batchingIdTexture",F._indirectTexture,A),vt.setOptional(k,F,"batchingColorTexture"),F._colorsTexture!==null&&vt.setValue(k,"batchingColorTexture",F._colorsTexture,A));const vs=G.morphAttributes;if((vs.position!==void 0||vs.normal!==void 0||vs.color!==void 0)&&Ne.update(F,G,pn),(Zt||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,vt.setValue(k,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Sn.envMap.value=Me,Sn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&N.environment!==null&&(Sn.envMapIntensity.value=N.environmentIntensity),Zt&&(vt.setValue(k,"toneMappingExposure",y.toneMappingExposure),Te.needsLights&&zh(Sn,xs),re&&X.fog===!0&&de.refreshFogUniforms(Sn,re),de.refreshMaterialUniforms(Sn,X,Y,Z,u.state.transmissionRenderTarget[S.id]),Mr.upload(k,nl(Te),Sn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Mr.upload(k,nl(Te),Sn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&vt.setValue(k,"center",F.center),vt.setValue(k,"modelViewMatrix",F.modelViewMatrix),vt.setValue(k,"normalMatrix",F.normalMatrix),vt.setValue(k,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const cn=X.uniformsGroups;for(let jn=0,Kn=cn.length;jn<Kn;jn++){const sl=cn[jn];U.update(sl,pn),U.bind(sl,pn)}}return pn}function zh(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Bh(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,N,G){Re.get(S.texture).__webglTexture=N,Re.get(S.depthTexture).__webglTexture=G;const X=Re.get(S);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,N){const G=Re.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,G=0){I=S,P=N,C=G;let X=!0,F=null,re=!1,pe=!1;if(S){const Me=Re.get(S);if(Me.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(k.FRAMEBUFFER,null),X=!1;else if(Me.__webglFramebuffer===void 0)A.setupRenderTarget(S);else if(Me.__hasExternalTextures)A.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Se=S.depthTexture;if(Me.__boundDepthTexture!==Se){if(Se!==null&&Re.has(Se)&&(S.width!==Se.image.width||S.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(S)}}const Fe=S.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(pe=!0);const Be=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Be[N])?F=Be[N][G]:F=Be[N],re=!0):S.samples>0&&A.useMultisampledRTT(S)===!1?F=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(Be)?F=Be[G]:F=Be,R.copy(S.viewport),B.copy(S.scissor),D=S.scissorTest}else R.copy(we).multiplyScalar(Y).floor(),B.copy(Ve).multiplyScalar(Y).floor(),D=st;if(Ce.bindFramebuffer(k.FRAMEBUFFER,F)&&X&&Ce.drawBuffers(S,F),Ce.viewport(R),Ce.scissor(B),Ce.setScissorTest(D),re){const Me=Re.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,G)}else if(pe){const Me=Re.get(S.texture),Fe=N||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Me.__webglTexture,G||0,Fe)}E=-1},this.readRenderTargetPixels=function(S,N,G,X,F,re,pe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){Ce.bindFramebuffer(k.FRAMEBUFFER,ye);try{const Me=S.texture,Fe=Me.format,Be=Me.type;if(!Ke.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-X&&G>=0&&G<=S.height-F&&k.readPixels(N,G,X,F,Ge.convert(Fe),Ge.convert(Be),re)}finally{const Me=I!==null?Re.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(k.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,X,F,re,pe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&pe!==void 0&&(ye=ye[pe]),ye){const Me=S.texture,Fe=Me.format,Be=Me.type;if(!Ke.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=S.width-X&&G>=0&&G<=S.height-F){Ce.bindFramebuffer(k.FRAMEBUFFER,ye);const Se=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.bufferData(k.PIXEL_PACK_BUFFER,re.byteLength,k.STREAM_READ),k.readPixels(N,G,X,F,Ge.convert(Fe),Ge.convert(Be),0);const tt=I!==null?Re.get(I).__webglFramebuffer:null;Ce.bindFramebuffer(k.FRAMEBUFFER,tt);const mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ku(k,mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Se),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,re),k.deleteBuffer(Se),k.deleteSync(mt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,N=null,G=0){S.isTexture!==!0&&(ws("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,S=arguments[1]);const X=Math.pow(2,-G),F=Math.floor(S.image.width*X),re=Math.floor(S.image.height*X),pe=N!==null?N.x:0,ye=N!==null?N.y:0;A.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,pe,ye,F,re),Ce.unbindTexture()},this.copyTextureToTexture=function(S,N,G=null,X=null,F=0){S.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,S=arguments[1],N=arguments[2],F=arguments[3]||0,G=null);let re,pe,ye,Me,Fe,Be,Se,tt,mt;const xt=S.isCompressedTexture?S.mipmaps[F]:S.image;G!==null?(re=G.max.x-G.min.x,pe=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,Me=G.min.x,Fe=G.min.y,Be=G.isBox3?G.min.z:0):(re=xt.width,pe=xt.height,ye=xt.depth||1,Me=0,Fe=0,Be=0),X!==null?(Se=X.x,tt=X.y,mt=X.z):(Se=0,tt=0,mt=0);const qt=Ge.convert(N.format),rt=Ge.convert(N.type);let Te;N.isData3DTexture?(A.setTexture3D(N,0),Te=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(A.setTexture2DArray(N,0),Te=k.TEXTURE_2D_ARRAY):(A.setTexture2D(N,0),Te=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);const Ln=k.getParameter(k.UNPACK_ROW_LENGTH),at=k.getParameter(k.UNPACK_IMAGE_HEIGHT),pn=k.getParameter(k.UNPACK_SKIP_PIXELS),Di=k.getParameter(k.UNPACK_SKIP_ROWS),Zt=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Me),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Be);const xs=S.isDataArrayTexture||S.isData3DTexture,vt=N.isDataArrayTexture||N.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){const Sn=Re.get(S),vs=Re.get(N),cn=Re.get(Sn.__renderTarget),jn=Re.get(vs.__renderTarget);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,jn.__webglFramebuffer);for(let Kn=0;Kn<ye;Kn++)xs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,F,Be+Kn),S.isDepthTexture?(vt&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Re.get(N).__webglTexture,F,mt+Kn),k.blitFramebuffer(Me,Fe,re,pe,Se,tt,re,pe,k.DEPTH_BUFFER_BIT,k.NEAREST)):vt?k.copyTexSubImage3D(Te,F,Se,tt,mt+Kn,Me,Fe,re,pe):k.copyTexSubImage2D(Te,F,Se,tt,mt+Kn,Me,Fe,re,pe);Ce.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else vt?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(Te,F,Se,tt,mt,re,pe,ye,qt,rt,xt.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(Te,F,Se,tt,mt,re,pe,ye,qt,xt.data):k.texSubImage3D(Te,F,Se,tt,mt,re,pe,ye,qt,rt,xt):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,Se,tt,re,pe,qt,rt,xt.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,Se,tt,xt.width,xt.height,qt,xt.data):k.texSubImage2D(k.TEXTURE_2D,F,Se,tt,re,pe,qt,rt,xt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ln),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at),k.pixelStorei(k.UNPACK_SKIP_PIXELS,pn),k.pixelStorei(k.UNPACK_SKIP_ROWS,Di),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Zt),F===0&&N.generateMipmaps&&k.generateMipmap(Te),Ce.unbindTexture()},this.copyTextureToTexture3D=function(S,N,G=null,X=null,F=0){return S.isTexture!==!0&&(ws("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,S=arguments[2],N=arguments[3],F=arguments[4]||0),ws('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,N,G,X,F)},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&A.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Ce.unbindTexture()},this.resetState=function(){P=0,C=0,I=null,Ce.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Fr{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new Fr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Or extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Z0 extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],p=i[s+1]-h,m=(a-h)/p;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ae:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new L,s=[],r=[],a=[],o=new L,l=new St;for(let m=0;m<=e;m++){const _=m/e;s[m]=this.getTangentAt(_,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Vt(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Vt(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class eh extends $n{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*h-m*f+this.aX,c=p*f+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Q0 extends eh{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Co(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let p=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+f)+(l-o)/f;p*=h,m*=h,s(a,o,p,m)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const fr=new L,ba=new Co,Ea=new Co,Ta=new Co;class th extends $n{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fr.subVectors(s[0],s[1]).add(s[0]),c=fr);const f=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(h),m);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),ba.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,_,M,g),Ea.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,_,M,g),Ta.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,_,M,g)}else this.curveType==="catmullrom"&&(ba.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Ea.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),Ta.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(ba.calc(l),Ea.calc(l),Ta.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ic(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function eg(n,e){const t=1-n;return t*t*e}function tg(n,e){return 2*(1-n)*n*e}function ng(n,e){return n*n*e}function Cs(n,e,t,i){return eg(n,e)+tg(n,t)+ng(n,i)}function ig(n,e){const t=1-n;return t*t*t*e}function sg(n,e){const t=1-n;return 3*t*t*n*e}function rg(n,e){return 3*(1-n)*n*n*e}function ag(n,e){return n*n*n*e}function Ps(n,e,t,i,s){return ig(n,e)+sg(n,t)+rg(n,i)+ag(n,s)}class og extends $n{constructor(e=new Ae,t=new Ae,i=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ae){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ps(e,s.x,r.x,a.x,o.x),Ps(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class lg extends $n{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ps(e,s.x,r.x,a.x,o.x),Ps(e,s.y,r.y,a.y,o.y),Ps(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cg extends $n{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hg extends $n{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ug extends $n{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Cs(e,s.x,r.x,a.x),Cs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends $n{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Cs(e,s.x,r.x,a.x),Cs(e,s.y,r.y,a.y),Cs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dg extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(ic(o,l.x,c.x,h.x,f.x),ic(o,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}}var fg=Object.freeze({__proto__:null,ArcCurve:Q0,CatmullRomCurve3:th,CubicBezierCurve:og,CubicBezierCurve3:lg,EllipseCurve:eh,LineCurve:cg,LineCurve3:hg,QuadraticBezierCurve:ug,QuadraticBezierCurve3:nh,SplineCurve:dg});class Tr extends on{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){const m=i+f/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[p]/e+1)/2,h.y=(a[p+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class zs extends on{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],f=[],p=[],m=[];let _=0;const M=[],g=i/2;let u=0;w(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(m,2));function w(){const y=new L,z=new L;let P=0;const C=(t-e)/i;for(let I=0;I<=r;I++){const E=[],b=I/r,R=b*(t-e)+e;for(let B=0;B<=s;B++){const D=B/s,W=D*l+o,O=Math.sin(W),H=Math.cos(W);z.x=R*O,z.y=-b*i+g,z.z=R*H,f.push(z.x,z.y,z.z),y.set(O,C,H).normalize(),p.push(y.x,y.y,y.z),m.push(D,1-b),E.push(_++)}M.push(E)}for(let I=0;I<s;I++)for(let E=0;E<r;E++){const b=M[E][I],R=M[E+1][I],B=M[E+1][I+1],D=M[E][I+1];(e>0||E!==0)&&(h.push(b,R,D),P+=3),(t>0||E!==r-1)&&(h.push(R,B,D),P+=3)}c.addGroup(u,P,0),u+=P}function T(y){const z=_,P=new Ae,C=new L;let I=0;const E=y===!0?e:t,b=y===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*b,0),p.push(0,b,0),m.push(.5,.5),_++;const R=_;for(let B=0;B<=s;B++){const W=B/s*l+o,O=Math.cos(W),H=Math.sin(W);C.x=E*H,C.y=g*b,C.z=E*O,f.push(C.x,C.y,C.z),p.push(0,b,0),P.x=O*.5+.5,P.y=H*.5*b+.5,m.push(P.x,P.y),_++}for(let B=0;B<s;B++){const D=z+B,W=R+B;y===!0?h.push(W,W+1,D):h.push(W+1,W,D),I+=3}c.addGroup(u,I,y===!0?1:2),u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class kr extends zs{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new kr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends on{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let f=e;const p=(t-e)/s,m=new L,_=new Ae;for(let M=0;M<=s;M++){for(let g=0;g<=i;g++){const u=r+g/i*a;m.x=f*Math.cos(u),m.y=f*Math.sin(u),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,h.push(_.x,_.y)}f+=p}for(let M=0;M<s;M++){const g=M*(i+1);for(let u=0;u<i;u++){const w=u+g,T=w,y=w+i+1,z=w+i+2,P=w+1;o.push(T,y,P),o.push(y,z,P)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class zr extends on{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],f=new L,p=new L,m=[],_=[],M=[],g=[];for(let u=0;u<=i;u++){const w=[],T=u/i;let y=0;u===0&&a===0?y=.5/t:u===i&&l===Math.PI&&(y=-.5/t);for(let z=0;z<=t;z++){const P=z/t;f.x=-e*Math.cos(s+P*r)*Math.sin(a+T*o),f.y=e*Math.cos(a+T*o),f.z=e*Math.sin(s+P*r)*Math.sin(a+T*o),_.push(f.x,f.y,f.z),p.copy(f).normalize(),M.push(p.x,p.y,p.z),g.push(P+y,1-T),w.push(c++)}h.push(w)}for(let u=0;u<i;u++)for(let w=0;w<t;w++){const T=h[u][w+1],y=h[u][w],z=h[u+1][w],P=h[u+1][w+1];(u!==0||a>0)&&m.push(T,y,P),(u!==i-1||l<Math.PI)&&m.push(y,z,P)}this.setIndex(m),this.setAttribute("position",new yt(_,3)),this.setAttribute("normal",new yt(M,3)),this.setAttribute("uv",new yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fi extends on{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,f=new L,p=new L;for(let m=0;m<=i;m++)for(let _=0;_<=s;_++){const M=_/s*r,g=m/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(M),f.y=(e+t*Math.cos(g))*Math.sin(M),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),p.subVectors(f,h).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=s;_++){const M=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,u=(s+1)*(m-1)+_,w=(s+1)*m+_;a.push(M,g,w),a.push(g,u,w)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Po extends on{constructor(e=new nh(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new Ae;let h=new L;const f=[],p=[],m=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new yt(f,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(m,2));function M(){for(let T=0;T<t;T++)g(T);g(r===!1?t:0),w(),u()}function g(T){h=e.getPointAt(T/t,h);const y=a.normals[T],z=a.binormals[T];for(let P=0;P<=s;P++){const C=P/s*Math.PI*2,I=Math.sin(C),E=-Math.cos(C);l.x=E*y.x+I*z.x,l.y=E*y.y+I*z.y,l.z=E*y.z+I*z.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function u(){for(let T=1;T<=t;T++)for(let y=1;y<=s;y++){const z=(s+1)*(T-1)+(y-1),P=(s+1)*T+(y-1),C=(s+1)*T+y,I=(s+1)*(T-1)+y;_.push(z,P,I),_.push(P,C,I)}}function w(){for(let T=0;T<=t;T++)for(let y=0;y<=s;y++)c.x=T/t,c.y=y/s,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Po(new fg[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Li extends ks{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Br extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Hr extends Br{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wa=new St,sc=new L,rc=new L;class ih{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ao,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;sc.setFromMatrixPosition(e.matrixWorld),t.position.copy(sc),rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rc),t.updateMatrixWorld(),wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ac=new St,Ts=new L,Aa=new L;class pg extends ih{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Ts.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ts),Aa.copy(i.position),Aa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Aa),i.updateMatrixWorld(),s.makeTranslation(-Ts.x,-Ts.y,-Ts.z),ac.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ac)}}class Lo extends Br{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class mg extends ih{constructor(){super(new $c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sh extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new mg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rh extends Br{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vo);const j={leeStart:{x:-13,z:13,yaw:.35,pitch:-.04},yuliaStart:{x:13,z:13,yaw:-.35,pitch:-.04},leeFlag:{x:-9,z:-6},yuliaFlag:{x:9,z:-6},centre:{x:0,z:-12},gate:{x:0,z:-21},gateLee:{x:-2.4,z:-21},gateYulia:{x:2.4,z:-21},river:{x:16.5,z:3}},Rs={x:[-24,24],z:[-26,17]},gg={x:[-5.6,5.6],z:[-4.2,4.6]},Ft={floor:{x:-2.6,z:-1.4},boxes:{x:4.4,z:-2.9},chairs:{x:-4,z:-2.7},tray:{x:-3.1,z:-2.4},lamp:{x:4,z:2},soup:{x:2.2,z:3},jar:{x:.9,z:-3.5},window:{x:-4.9,z:.2},records:{x:3.4,z:-3.6},mug:{x:-1.4,z:1.6},phone:{x:.4,z:1.1}},Io={x:0,z:3.4,yaw:0,pitch:-.05},_g={x:[-5.6,5.6],z:[-4.2,4.6]},wt={plants:{x:-4.3,z:-2.9},kitten:{x:1.7,z:.1},scarf:{x:4.3,z:-2.6},garland:{x:0,z:-3.3},passport:{x:1.6,z:2.5},airportlist:{x:.9,z:2.5},window:{x:-5,z:.3},radiator:{x:-2.2,z:-3.7},phone:{x:.2,z:1.1},teacup:{x:-.9,z:1.6}},Do={x:0,z:3.4,yaw:0,pitch:-.05},xg={x:[-19,19],z:[-2.5,11]},Vr={x:[-19,19],z:[-13,11]},Wn={x:0,z:-10.5},pr=-13.5,ah={x:0,z:9.5,yaw:0,pitch:-.03},vg=3812147;function It(n,e=.85,t={}){return new Li({color:n,roughness:e,metalness:.02,...t})}function ne(n,e,t,i,s=0,r=0,a=0,o=.85){const l=new Ue(new ms(n,e,t),It(i,o));return l.position.set(s,r,a),l}function Oe(n,e,t,i,s=0,r=0,a=0,o=18){const l=new Ue(new zs(n,e,t,o),It(i));return l.position.set(s,r,a),l}function lt(n,e,t=0,i=0,s=0){const r=new Ue(new zr(n,20,16),It(e,.7));return r.position.set(t,i,s),r}function Xn(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);const s=new Z0(i);return s.colorSpace=Kt,s.anisotropy=4,s}function Lt(n,e,t=4,i=1.1,s="#241d33",r="#ffe6b8"){const a=Xn(1024,280,(l,c,h)=>{l.fillStyle=s,l.fillRect(0,0,c,h),l.strokeStyle=r,l.lineWidth=10,l.strokeRect(14,14,c-28,h-28),l.fillStyle=r,l.textAlign="center",l.textBaseline="middle",l.font="900 92px system-ui,sans-serif",l.fillText(n,c/2,e?h/2-34:h/2),e&&(l.font="700 52px system-ui,sans-serif",l.fillStyle="#ffffffd9",l.fillText(e,c/2,h/2+76))});return new Ue(new Rt(t,i),new kt({map:a,transparent:!1}))}function Uo(n,e,t=!1){return Xn(512,512,(i,s,r)=>{if(i.fillStyle=n,i.fillRect(0,0,s,r),t){i.strokeStyle="rgba(58,38,24,.45)",i.lineWidth=4;for(let a=0;a<=4;a++)i.beginPath(),i.moveTo(0,a*128),i.lineTo(s,a*128),i.stroke();i.fillStyle="rgba(255,240,200,.10)";for(let a=0;a<60;a++)i.fillRect(a*67%s,a*41%r,46,5)}else{i.fillStyle=e;for(let a=0;a<900;a++)i.globalAlpha=.05+a*7%10/120,i.beginPath(),i.arc((a*173+41)%s,(a*97+13)%r,1+a%4,0,7),i.fill();i.globalAlpha=1}})}function No(n,e=1,t=1,i=.95){const s=n.clone();return s.needsUpdate=!0,s.wrapS=s.wrapT=Sr,s.repeat.set(e,t),new Li({map:s,roughness:i})}function oh(n){return Xn(512,384,(e,t,i)=>{if(n==="leith"){const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#31405e"),s.addColorStop(1,"#101827"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#0c1220";for(const[r,a,o]of[[0,110,190],[95,80,140],[175,120,215],[300,90,160],[395,120,230]])e.fillRect(r,i-o,a,o);e.fillStyle="#ffd98c";for(let r=0;r<70;r++)e.fillRect((r*53+20)%t,120+r*37%190,7,10);e.strokeStyle="rgba(190,220,255,.75)",e.lineWidth=2;for(let r=0;r<110;r++){const a=r*47%t,o=r*71%i;e.beginPath(),e.moveTo(a,o),e.lineTo(a-22,o+30),e.stroke()}e.fillStyle="#ffe6b8",e.font="900 30px system-ui",e.textAlign="center",e.fillText("LEITH · RAIN",t/2,38)}else{const s=e.createLinearGradient(0,0,0,i);s.addColorStop(0,"#bcd9ee"),s.addColorStop(.55,"#e8f3fb"),s.addColorStop(1,"#8fb4cc"),e.fillStyle=s,e.fillRect(0,0,t,i),e.fillStyle="#ffffffd9",e.beginPath(),e.ellipse(t/2,i*.72,280,60,0,0,7),e.fill(),e.fillStyle="#dfeef8",e.beginPath(),e.ellipse(t/2,i*.78,300,55,0,0,7),e.fill(),e.strokeStyle="rgba(120,160,190,.6)",e.lineWidth=3;for(let r=0;r<7;r++)e.beginPath(),e.moveTo(40,i*.66+r*10),e.lineTo(t-40,i*.66+r*10),e.stroke();e.fillStyle="#5f87a3",e.font="900 30px system-ui",e.textAlign="center",e.fillText("ANGARA · MIST",t/2,40),e.fillStyle="#ffffff";for(let r=0;r<40;r++)e.beginPath(),e.arc(r*61%t,r*43%150,3,0,7),e.fill()}e.strokeStyle="rgba(255,255,255,.35)",e.lineWidth=6,e.strokeRect(8,8,t-16,i-16)})}function ai(n="lee",e={}){const t=new Le,i=e.coat??(n==="lee"?3104058:9059149),s=e.trousers??3553629,r=e.skin??(n==="lee"?14988187:15515812),a=e.hair??(n==="yulia"?3023132:4863016);t.add(ne(.17,.62,.2,s,-.13,.38,0)),t.add(ne(.17,.62,.2,s,.13,.38,0)),t.add(ne(.22,.12,.3,4863016,-.13,.06,.04)),t.add(ne(.22,.12,.3,4863016,.13,.06,.04)),n==="yulia"&&e.longHair!==!1&&t.add(ne(.4,.62,.1,a,0,1.32,-.14));const o=Oe(.26,.34,.78,i,0,1.02,0,20);t.add(o);const l=Oe(.06,.055,.58,i,-.34,1.08,0,12);l.rotation.z=.16,t.add(l);const c=Oe(.06,.055,.58,i,.34,1.08,0,12);if(c.rotation.z=-.16,t.add(c),t.add(lt(.075,r,-.39,.78,0)),t.add(lt(.075,r,.39,.78,0)),e.wave&&(l.rotation.z=2.5,l.position.set(-.42,1.52,0)),e.scarf){const h=new Ue(new fi(.17,.06,10,20),It(e.scarf));h.rotation.x=Math.PI/2,h.position.y=1.44,t.add(h),t.add(ne(.13,.3,.05,e.scarf,.16,1.28,.3))}else n==="lee"&&t.add(ne(.2,.3,.05,14274488,0,1.3,.28));if(e.backpack){const h=e.backpack==="battered"?9676745:e.backpack;t.add(ne(.14,.52,.12,h,-.3,1.08,.08)),t.add(ne(.14,.52,.12,h,.3,1.08,.08));const f=ne(.46,.6,.2,h,0,1.08,-.3);if(t.add(f),e.backpack==="battered"){const p=ne(.18,.14,.03,12802936,-.1,.95,-.41);t.add(p);const m=ne(.34,.07,.03,15918e3,.02,1.22,-.41);m.rotation.z=.5,t.add(m);const _=ne(.16,.12,.03,12802936,0,1.02,.35);t.add(_)}}if(t.add(lt(.21,r,0,1.62,0)),e.hat){const h=Oe(.3,.3,.05,e.hat,0,1.76,0,20);t.add(h),t.add(Oe(.19,.21,.18,e.hat,0,1.87,0,20)),t.add(lt(.07,e.bobble||15918024,0,2,0))}else if(!e.helmet){const h=lt(.22,a,0,1.68,-.03);h.scale.set(1,.72,1),t.add(h),n==="lee"&&t.add(lt(.09,a,.1,1.8,.08))}if(e.helmet){const h=lt(.24,9411504,0,1.66,0);h.scale.set(1,.75,1),t.add(h);const f=Oe(.26,.26,.05,e.shield||3112271,-.42,1.05,.18,24);f.rotation.x=Math.PI/2,f.rotation.z=.4,t.add(f)}if(e.suitcase){t.add(ne(.42,.58,.18,e.suitcase,.52,.34,.1));const h=ne(.24,.05,.05,vg,.52,.72,.1);t.add(h)}return t.userData.parts={armL:l,armR:c},t}function yg(){const n=new Le,e=lt(.3,15249528,0,.22,0);e.scale.set(1.25,.8,1),n.add(e);const t=lt(.24,15912862,0,.46,.16);n.add(t);for(const r of[-1,1]){const a=new Ue(new kr(.1,.18,4),It(15249528));a.position.set(r*.16,.66,.14),a.rotation.y=Math.PI/4,n.add(a);const o=lt(.09,15912862,r*.18,.1,.28);o.scale.set(1,.6,1.3),n.add(o)}const i=new Ue(new fi(.2,.045,8,16,Math.PI*1.2),It(14259802));i.position.set(.4,.3,-.05),i.rotation.set(.4,.4,-.8),n.add(i),n.userData.tail=i,n.userData.head=t;const s=Oe(.48,.52,.12,12802936,0,.05,0,24);return n.add(s),n}function oc(n,e,t="stripe"){const i=new Le,s=Oe(n,n,.06,e,0,0,0,28);s.rotation.x=Math.PI/2,i.add(s);const r=new Ue(new fi(n*.99,n*.09,8,28),It(6113858));if(i.add(r),t==="heart"){const a=Xn(128,128,l=>{l.fillStyle="#fff3d6",l.font="900 92px system-ui",l.textAlign="center",l.textBaseline="middle",l.fillText("♥",64,70)}),o=new Ue(new Rt(n*1.3,n*1.3),new kt({map:a,transparent:!0}));o.position.z=.05,i.add(o)}else{const a=ne(n*1.5,n*.18,.02,3812147,0,0,.05);i.add(a)}return i}function lc(n,e){const t=new Le;t.add(Oe(.05,.06,2.6,6113858,0,1.3,0,10));const i=ne(1.15,.65,.04,n,.6,2.2,0);t.add(i);const s=Lt(e,"",1.1,.34,"#ffffff","#3a2b33");s.position.set(.62,2.2,.05),t.add(s),t.add(lt(.09,16770744,0,2.66,0));const r=new Ue(new ls(1.7,2,40),new kt({color:16771496,transparent:!0,opacity:.85,side:sn}));return r.rotation.x=-Math.PI/2,r.position.y=.03,t.add(r),t.userData.ring=r,t}function Mg(n=1){const e=new Le;e.add(Oe(.09*n,.13*n,.9*n,7031860,0,.45*n,0,10)),e.add(lt(.75*n,6130267,0,1.5*n,0)),e.add(lt(.5*n,7315557,-.4*n,1.25*n,.15*n)),e.add(lt(.45*n,7315557,.42*n,1.3*n,-.1*n));for(const[t,i,s]of[[-.3,1.7,.4],[.25,1.95,.3],[.4,1.45,.45]])e.add(lt(.07*n,15247544,t*n,i*n,s*n));return e}function Sg(){const n=new Le;n.add(lt(.26,8101979,0,.3,0));for(const e of[-1,1]){const t=new Ue(new kr(.09,.3,6),It(8101979));t.position.set(e*.18,.58,0),t.rotation.z=-e*.5,n.add(t)}return n.add(lt(.045,2102819,-.09,.34,.23)),n.add(lt(.045,2102819,.09,.34,.23)),n}function lh(n,e,t,i,s){const r=new Le,a=new Ue(new Rt(n,e),No(s,n/2.4,e/2.4));a.rotation.x=-Math.PI/2,r.add(a);const o=new Ue(new Rt(n,e),It(15919320));o.rotation.x=Math.PI/2,o.position.y=t,r.add(o);const l=(c,h,f,p)=>{const m=new Ue(new Rt(c,t),It(i));m.position.set(h,t/2,f),m.rotation.y=p,r.add(m)};return l(n,0,-e/2,0),l(n,0,e/2,Math.PI),l(e,-n/2,0,Math.PI/2),l(e,n/2,0,-Math.PI/2),r.add(ne(n,.14,.05,9071178,0,.07,-e/2+.03)),r.add(ne(n,.05,.04,9071178,0,t-.35,-e/2+.03)),r}function ch(n,e=1.9,t=1.5){const i=new Le,s=new Ue(new Rt(e,t),new kt({map:n}));return i.add(s),i.add(ne(e+.16,.09,.08,15919320,0,t/2+.04,.03)),i.add(ne(e+.16,.09,.08,15919320,0,-t/2-.04,.03)),i.add(ne(.09,t,.08,15919320,-e/2-.04,0,.03)),i.add(ne(.09,t,.08,15919320,e/2+.04,0,.03)),i.add(ne(.06,t,.05,15919320,0,0,.03)),i.add(ne(e,.06,.05,15919320,0,0,.03)),i}function hh(n){const e=new Le;e.add(ne(1.7,.08,.8,9070668,0,.78,0));for(const[s,r]of[[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]])e.add(ne(.08,.78,.08,6113843,s,.39,r));const t=new Le;t.add(ne(.34,.62,.04,2102819,0,0,0));const i=new Ue(new Rt(.3,.56),new kt({map:n}));return i.position.z=.025,t.add(i),t.position.set(.25,1.12,-.1),t.rotation.x=-.22,t.rotation.y=-.35,e.add(t),e.add(ne(.5,.06,.5,3880277,-.45,.86,.05)),e.add(ne(.44,.05,.44,12802936,-.45,.92,.05)),e.add(Oe(.09,.08,.14,15918024,-.05,.9,.22,16)),e.userData.phone=t,e.userData.screen=i,e}function cs(n="lee",e="idle"){return Xn(256,480,(t,i,s)=>{if(t.fillStyle=n==="lee"?"#20331f":"#331f2c",t.fillRect(0,0,i,s),e==="game"){t.fillStyle="#90b878",t.fillRect(0,0,i,s),t.fillStyle="#c9e5f1",t.fillRect(0,0,i,150),t.fillStyle="#d4bd95",t.beginPath(),t.moveTo(0,240),t.quadraticCurveTo(i/2,180,i,240),t.lineTo(i,s),t.lineTo(0,s),t.fill(),t.fillStyle="#547c50";for(const[a,o,l]of[[34,212,30],[218,205,38],[122,185,22]])t.beginPath(),t.arc(a,o,l,0,7),t.fill();t.fillStyle="#9d314c",t.fillRect(88,265,80,12),t.fillStyle="#f1d9a4",t.fillRect(118,246,22,40),t.fillStyle="#fff7ee",t.textAlign="center",t.font="900 30px system-ui",t.fillText("SAME GAME",i/2,45),t.font="800 22px system-ui",t.fillText("VOICE CHAT · ONLINE",i/2,78),t.fillStyle="#ffffffd9",t.font="700 20px system-ui",t.fillText(n==="lee"?"SCOTLAND · 00:10":"IRKUTSK · 08:10",i/2,112);return}const r=n==="lee";if(t.fillStyle=r?"#e4b39b":"#ecc0a4",t.beginPath(),t.arc(i/2,168,72,0,7),t.fill(),t.fillStyle=r?"#4a3428":"#2e211c",t.beginPath(),t.arc(i/2,140,74,Math.PI,0),t.fill(),r||t.fillRect(i/2-78,120,156,150),t.fillStyle="#201623",t.beginPath(),t.arc(i/2-26,168,7,0,7),t.fill(),t.beginPath(),t.arc(i/2+26,168,7,0,7),t.fill(),t.strokeStyle="#8b4c54",t.lineWidth=5,t.beginPath(),t.arc(i/2,186,26,.15*Math.PI,.85*Math.PI),t.stroke(),r){t.fillStyle="#a86a4a";for(const[a,o]of[[-20,182],[-8,188],[6,184],[18,190]])t.beginPath(),t.arc(i/2+a,o,2.4,0,7),t.fill()}t.fillStyle=r?"#2f5d3a":"#8a3b4d",t.fillRect(i/2-62,244,124,110),t.fillStyle="#fff7ee",t.textAlign="center",t.font="900 30px system-ui",t.fillText(r?"Lee":"Yulia",i/2,392),t.font="700 22px system-ui",t.fillStyle="#ffe0a1",t.fillText(e==="call"?"● VIDEO CALL · 00:10 / 08:10":r?"00:10 · Scotland":"08:10 · Irkutsk",i/2,426),e==="call"&&(t.fillStyle="#ff5b7a",t.beginPath(),t.arc(i/2,448,13,0,7),t.fill())})}function bg(){const n=new Or;n.background=new Ye(10470361),n.fog=new Fr(11061465,34,85),n.add(new Hr(14676735,7178839,1.05));const e=new sh(16770744,1.5);e.position.set(14,26,10),n.add(e);const t={},i=new Ue(new Rt(64,56),No(Uo("#7fa463","#eaf5c8"),10,9));i.rotation.x=-Math.PI/2,i.position.set(0,0,-4),n.add(i);const s=[new L(0,.02,16),new L(-2,.02,4),new L(2,.02,-6),new L(0,.02,-13),new L(0,.02,-22)],r=new Ue(new Po(new th(s),32,1.15,6,!1),It(14271645));r.scale.y=.12,n.add(r);const a=Oe(.09,.11,3,6113843,-3.4,1.5,3,10);n.add(a);const o=Oe(.09,.11,3,6113843,3.4,1.5,3,10);n.add(o);const l=Lt("TWO LAPTOPS · ONE GAME","voice chat on — Lee in Scotland, Yulia in Irkutsk",7.2,1.25,"#241d33","#ffe6b8");l.position.set(0,2.75,3),n.add(l);const c=(R,B,D,W,O,H,Z)=>{const Y=new Le;Y.position.set(B,0,D),Y.rotation.y=Z,Y.add(ne(2.45,1.65,.13,2366771,0,1.62,0));const le=new Ue(new Rt(2.2,1.4),new kt({map:cs(R,"game")}));le.position.set(0,1.62,.08),Y.add(le);const me=ne(2.6,.12,.1,5325914,0,.78,.02);Y.add(me);const we=ne(2.7,.12,1.15,7167328,0,.7,.52);Y.add(we);for(let st=0;st<9;st++)Y.add(ne(.18,.018,.035,3090743,-.78+st*.195,.77,.25));const Ve=Lt(W,O,2.9,.7,H,"#ffffff");return Ve.position.set(0,2.8,.02),Y.add(Ve),n.add(Y),Y};c("lee",-14,7,"LEE · 00:10","SCOTLAND · LAPTOP","#20331f",-.18),c("yulia",14,7,"YULIA · 08:10","IRKUTSK · LAPTOP","#331f2c",.18);const h=new Ue(new Tr(3.4,36),It(8369865,.25));h.rotation.x=-Math.PI/2,h.position.set(j.river.x+2.4,.03,j.river.z),n.add(h);const f=new Ue(new Tr(2.2,32),It(11130596,.25));f.rotation.x=-Math.PI/2,f.position.set(j.river.x+3.4,.045,j.river.z-1),n.add(f);for(let R=0;R<9;R++){const B=R/9*Math.PI*1.5+.4,D=lt(.16+R%3*.07,R%2?13350298:11048056,j.river.x+2.4+Math.cos(B)*3.5,.1,j.river.z+Math.sin(B)*3.5);D.scale.y=.55,n.add(D)}const p=Lt("SHORE","~ a pocket for Yulia ~",2.6,.7,"#3d5a4a","#ffffff");p.position.set(j.river.x-1.4,1.5,j.river.z-1.6),p.rotation.y=-.6,n.add(p),t.leeFlag=lc(3112271,"LEE"),t.leeFlag.position.set(j.leeFlag.x,0,j.leeFlag.z),n.add(t.leeFlag),t.yuliaFlag=lc(12802936,"YULIA"),t.yuliaFlag.position.set(j.yuliaFlag.x,0,j.yuliaFlag.z),n.add(t.yuliaFlag);const m=new Ue(new ls(1.9,2.2,48),new kt({color:16774102,transparent:!0,opacity:.95,side:sn}));m.rotation.x=-Math.PI/2,m.position.set(j.centre.x,.04,j.centre.z),n.add(m),t.centreRing=m;const _=Lt("BACK TO BACK","voice chat · laptops apart",3.4,.85,"#5d4a42","#ffe9a8");_.position.set(j.centre.x,1.4,j.centre.z-2.6),n.add(_);const M=Lt("VOICE CHAT","“raid in 3… 2…”",2.6,.7,"#20331f","#ffffff");M.position.set(j.leeFlag.x-2.2,1.35,j.leeFlag.z-1.8),M.rotation.y=.35,n.add(M);const g=Lt("VOICE CHAT","“that shield = optimism”",2.8,.7,"#331f2c","#ffffff");g.position.set(j.yuliaFlag.x+2.2,1.35,j.yuliaFlag.z-1.8),g.rotation.y=-.35,n.add(g);const u=new Le;u.position.set(j.yuliaFlag.x+2.5,0,j.yuliaFlag.z+.7),u.add(ne(.35,.12,.35,8215112,0,.08,0)),u.add(Oe(.08,.12,.65,9070668,0,.42,0));const w=new Ue(new zr(.34,14,10,0,Math.PI*2,0,Math.PI*.58),It(15778387,.35,{metalness:.3}));w.position.y=.92,u.add(w),u.add(lt(.1,9264934,0,1.14,0));const T=Lt("DECOY BELL","Yulia’s laptop · Irkutsk",2.7,.7,"#331f2c","#ffe6b8");T.position.set(0,1.8,0),u.add(T),n.add(u),t.decoyBell=u;const y=new Le;y.position.set(j.leeFlag.x-2.2,0,j.leeFlag.z+.9),y.add(ne(1.45,.58,1,10120002,0,.9,0)),y.add(ne(1.18,.18,.82,14263361,0,1.28,0));for(const R of[-.52,.52])for(const B of[-.42,.42]){const D=Oe(.2,.2,.12,3945524,R,.38,B,12);D.rotation.z=Math.PI/2,y.add(D)}y.add(ne(1.2,.12,.12,7294518,0,.42,.62)),y.add(lt(.16,14263361,-.32,1.48,-.1)),y.add(lt(.16,15778387,.12,1.49,.1));const z=Lt("BISCUIT CART","raid target · Lee’s laptop",2.8,.7,"#20331f","#ffe6b8");z.position.set(0,2,0),y.add(z),n.add(y),t.biscuitCart=y;const P=new Le;P.position.set(j.gate.x,0,j.gate.z),P.add(ne(.45,3.1,.45,8215112,-1.7,1.55,0)),P.add(ne(.45,3.1,.45,8215112,1.7,1.55,0)),P.add(ne(3.9,.5,.45,9070668,0,3.15,0));const C=Lt("PEACE SHIELDS","logged off together",3.6,.95);C.position.set(0,3.15,.26),P.add(C);const I=oc(.62,15918024,"heart");I.position.set(-1.1,1.9,.3),P.add(I);const E=oc(.62,15918024,"heart");E.position.set(1.1,1.9,.3),P.add(E),t.gateShields=[I,E],n.add(P);for(const[R,B,D]of[[-17,-4,12802936],[18,-5,5873310],[-19,7,14263361]]){const W=new Le;W.position.set(R,0,B);const O=new Ue(new zs(.01,1.5,1.7,4,1),It(D));O.rotation.y=Math.PI/4,O.position.y=.85,O.scale.z=1.5,W.add(O),W.add(ne(.7,1,.08,2760984,0,.5,.95)),n.add(W)}for(const[R,B,D]of[[-20,-14,1.5],[20,-16,1.7],[-21,2,1.2],[21,9,1.3],[-8,-19,1.1],[9,-20,1.2],[-16,14,1.4],[17,14,1.5]]){const W=Mg(D);W.position.set(R,0,B),n.add(W)}for(let R=0;R<26;R++){const B=-22+R*37%44,D=-22+R*53%38,W=lt(.09,R%3?15247544:16771496,B,.16,D);n.add(W),n.add(Oe(.02,.02,.18,4880957,B,.08,D,6))}for(const[R,B,D]of[[-26,-34,12],[4,-40,16],[28,-34,11]]){const W=lt(D,8232586,R,-D*.55,B);W.scale.y=.62,n.add(W)}t.leeLeader=ai("lee",{helmet:!0,shield:3112271}),n.add(t.leeLeader),t.yuliaLeader=ai("yulia",{helmet:!0,shield:12802936,scarf:12729166}),n.add(t.yuliaLeader),t.leeFollowers=[],t.yuliaFollowers=[];for(let R=0;R<4;R++){const B=ai("lee",{helmet:!0,shield:3112271});B.scale.setScalar(.82),n.add(B),t.leeFollowers.push(B);const D=ai("yulia",{helmet:!0,shield:12802936});D.scale.setScalar(.82),n.add(D),t.yuliaFollowers.push(D)}t.gremlins=[];for(let R=0;R<6;R++){const B=Sg();n.add(B),t.gremlins.push(B)}const b=(R=1.9)=>{const B=new Ue(new ls(R-.18,R,44),new kt({color:16771496,transparent:!0,opacity:.9,side:sn}));return B.rotation.x=-Math.PI/2,B.position.y=.05,n.add(B),B};return t.rings={leeFlag:b(2),yuliaFlag:b(2),gateLee:b(1.7),gateYulia:b(1.7)},t.rings.leeFlag.position.set(j.leeFlag.x,.05,j.leeFlag.z),t.rings.yuliaFlag.position.set(j.yuliaFlag.x,.05,j.yuliaFlag.z),t.rings.gateLee.position.set(j.gateLee.x,.05,j.gateLee.z),t.rings.gateYulia.position.set(j.gateYulia.x,.05,j.gateYulia.z),{scene:n,refs:t}}function Eg(){const n=new Or;n.background=new Ye(1909816),n.add(new Hr(16769720,3359070,1.5)),n.add(new rh(16771276,.45));const e=new Lo(16763274,14,9,1.8);e.position.set(4,1.9,2.9),n.add(e);const t={},i=Uo("#7a5638","#fff",!0);t.root=lh(12,9.6,3.1,5925757,i),n.add(t.root);const s=ch(oh("leith"),2,1.6);s.position.set(-5.94,1.75,.2),s.rotation.y=Math.PI/2,n.add(s),t.windowGlow=s;const r=new Le;r.position.set(Ft.floor.x,0,Ft.floor.z);for(let D=0;D<5;D++)r.add(ne(2.2,.07,.3,D%2?10122314:9070656,D%2*.3-.15,.08,-.5+D*.28));r.add(ne(1.6,.06,.26,11569752,.5,.16,.75));const a=ne(.5,.1,.3,14271645,-.8,.1,.85);r.add(a),n.add(r),t.boards=r;const o=new Le;o.position.set(Ft.boxes.x,0,Ft.boxes.z),o.add(ne(.9,.7,.8,11569752,0,.35,0)),o.add(ne(.75,.6,.7,10122314,.12,1,0)),o.children[1].rotation.y=.3,o.add(ne(.8,.65,.7,13213802,.85,.32,.35));const l=ai("yulia",{coat:11040318,longHair:!1});l.scale.setScalar(.32),l.position.set(.1,1.28,0),l.rotation.x=-.3,o.add(l),n.add(o);const c=new Le;c.position.set(-3.4,0,-2.6);for(let D=0;D<3;D++){const W=new Le;W.position.set(-.7+D*.15,D*.42,0),W.rotation.y=.28*D,W.add(ne(.55,.06,.5,7031860,0,.45,0)),W.add(ne(.55,.55,.06,8017464,0,.75,-.24));for(const[O,H]of[[-.22,-.2],[.22,-.2],[-.22,.2],[.22,.2]])W.add(ne(.06,.45,.06,4863016,O,.22,H));c.add(W)}c.add(Oe(.55,.55,.06,9070668,.95,.78,.2,24)),c.add(Oe(.06,.06,.75,4863016,.95,.38,.2,10));const h=Oe(.34,.34,.04,14277081,.95,.86,.2,24);c.add(h),c.add(Oe(.08,.07,.12,15918024,.85,.95,.12,14)),c.add(Oe(.08,.07,.12,12802936,1.08,.95,.3,14)),n.add(c),t.cafe=c;const f=new Le;f.position.set(3.2,0,3.15),f.add(ne(3.2,.95,.9,7176076,.4,.48,0)),f.add(ne(3.35,.08,1,14271645,.4,.99,0));const p=new Le;p.position.set(1.4,1.03,-.15),p.add(Oe(.16,.2,.06,4863016,0,.03,0,16)),p.add(Oe(.035,.035,.55,4863016,0,.3,0,10));const m=Oe(.22,.34,.34,16767372,0,.68,0,20);m.material=new Li({color:16767372,emissive:9067040,emissiveIntensity:.35,roughness:.7}),p.add(m),f.add(p),t.lampShade=m;const _=new Le;_.position.set(-.9,1.03,.05),_.add(Oe(.34,.3,.34,12174540,0,.17,0,22));const M=Oe(.3,.3,.04,14256714,0,.35,0,22);_.add(M);const g=ne(.05,.5,.05,9070668,.22,.5,0);g.rotation.z=-.5,_.add(g),f.add(_),t.soupPot=_,t.spoon=g,n.add(f);const u=new Le;u.position.set(Ft.jar.x,0,Ft.jar.z+.35),u.add(ne(2.4,.08,.5,9070668,0,1.25,0)),u.add(ne(2.4,.08,.5,9070668,0,1.85,0));const w=new Le;w.position.set(0,1.29,0);const T=Oe(.24,.26,.52,13625589,0,.28,0,24);T.material=new Li({color:13625589,transparent:!0,opacity:.35,roughness:.15}),w.add(T);const y=Oe(.21,.22,.4,15251581,0,.2,0,20);w.add(y),w.add(Oe(.27,.27,.08,12802936,0,.58,0,24));const z=Lt("CHINA JAR","",.62,.2,"#ffe6b8","#5a4230");z.position.set(0,.3,.27),w.add(z),u.add(w),t.jarCoins=y,t.jarGlass=T;for(let D=0;D<5;D++)u.add(ne(.09,.55,.38,[12802936,3104107,14263361,6130267,9059149][D],-.85+D*.13,1.58,0));const P=Oe(.2,.2,.03,2102819,.85,1.58,0,26);P.rotation.x=Math.PI/2-.25,u.add(P),n.add(u);const C=new Le;C.position.set(-2.8,0,2.7),C.rotation.y=.5,C.add(ne(2,.45,.85,4873597,0,.45,0)),C.add(ne(2,.7,.2,4281198,0,.9,-.36)),C.add(ne(.22,.6,.85,4873597,-.95,.7,0)),C.add(ne(.22,.6,.85,4873597,.95,.7,0)),C.add(ne(.45,.18,.45,14263361,-.4,.72,.05)),C.add(ne(.45,.18,.45,12802936,.35,.72,.05)),n.add(C);const I=new Le;I.position.set(Ft.mug.x,.82,Ft.mug.z),I.add(ne(.9,.08,.6,9070668,0,0,0));for(const[D,W]of[[-.38,-.22],[.38,-.22],[-.38,.22],[.38,.22]])I.add(ne(.06,.8,.06,6113843,D,-.42,W));I.add(Oe(.11,.1,.15,15918024,.1,.12,0,16)),I.add(ne(.4,.06,.32,3880277,-.15,.08,0)),n.add(I);const E=new Le;E.position.set(-1.6,2.15,-4.72);const b=Lt("00:10","EDINBURGH",1.15,.5,"#ffffff","#2b3a55");b.position.x=-.75,E.add(b);const R=Lt("08:10","IRKUTSK",1.15,.5,"#ffffff","#7d2b3f");R.position.x=.75,E.add(R),n.add(E),t.phoneTexLee=cs("yulia","idle");const B=hh(t.phoneTexLee);return B.position.set(Ft.phone.x,0,Ft.phone.z),B.rotation.y=0,n.add(B),t.desk=B,t.highlightAnchorZ=-4.2,{scene:n,refs:t}}function Tg(){const n=new Or;n.background=new Ye(2240586),n.add(new Hr(14479103,5916210,1.5)),n.add(new rh(16773341,.4));const e=new Lo(16757611,12,10,1.8);e.position.set(-2.2,1.4,-3.4),n.add(e);const t={},i=Uo("#6d4c34","#fff",!0);t.root=lh(12,9.6,3.1,8227488,i),n.add(t.root);const s=ch(oh("angara"),2.1,1.6);s.position.set(-5.94,1.8,.3),s.rotation.y=Math.PI/2,n.add(s);const r=new Le;r.position.set(-5.55,0,.3),r.rotation.y=Math.PI/2,r.add(ne(2,.7,.16,15262420,0,.5,0)),t.radiatorCoils=[];for(let O=0;O<5;O++){const H=Oe(.07,.07,.58,16751181,-.8+O*.4,.5,.12,12);H.material=new Li({color:14252597,emissive:8010248,emissiveIntensity:.7}),r.add(H),t.radiatorCoils.push(H)}n.add(r);const a=new Le;a.position.set(wt.plants.x,0,wt.plants.z),a.add(ne(1.7,.55,.5,9070668,0,.55,0));for(const[O,H]of[[-.7,-.18],[.7,-.18],[-.7,.18],[.7,.18]])a.add(ne(.08,.55,.08,6113843,O,.27,H));t.plantPots=[];for(let O=0;O<3;O++){const H=-.55+O*.55;a.add(Oe(.17,.13,.28,O%2?12802936:4881003,H,.97,0,16));const Z=lt(.3,6130267,H,1.3,0);Z.scale.set(1.15,.8,1),a.add(Z),a.add(lt(.2,7315557,H+.15,1.45,.1))}n.add(a);const o=new Le;o.position.set(wt.kitten.x,0,wt.kitten.z+.55),o.rotation.y=0,o.add(ne(2.1,.08,.95,9070668,0,.82,0));for(const[O,H]of[[-.95,-.38],[.95,-.38],[-.95,.38],[.95,.38]])o.add(ne(.08,.82,.08,6113843,O,.41,H));o.add(ne(.95,.05,.34,3028040,-.25,.89,.12));for(let O=0;O<3;O++)for(let H=0;H<8;H++)o.add(ne(.09,.02,.07,15262420,-.62+H*.11,.93,.02+O*.1));const l=yg();l.position.set(-.25,.92,.08),l.rotation.y=.3,o.add(l),t.kitten=l;const c=Xn(256,320,(O,H,Z)=>{O.fillStyle="#fffaf0",O.fillRect(0,0,H,Z),O.fillStyle="#d9c8ae",O.fillRect(14,12,H-28,Z-72),O.fillStyle="#e8b078",O.beginPath(),O.ellipse(H/2,150,62,48,0,0,7),O.fill(),O.fillStyle="#f2cf9e",O.beginPath(),O.arc(H/2,104,44,0,7),O.fill(),O.fillStyle="#201623",O.beginPath(),O.arc(H/2-16,104,5,0,7),O.fill(),O.beginPath(),O.arc(H/2+16,104,5,0,7),O.fill(),O.fillStyle="#5a4a3a",O.font="900 24px system-ui",O.textAlign="center",O.fillText("PRINTED PHOTO",H/2,Z-26)}),h=new Le;h.position.set(.62,1.08,-.18),h.rotation.x=-.18,h.rotation.y=-.35,h.add(ne(.52,.66,.04,6113843,0,0,0));const f=new Ue(new Rt(.44,.56),new kt({map:c}));f.position.z=.025,h.add(f),o.add(h),t.framed=h,o.add(Oe(.09,.08,.13,12802936,.85,.93,.25,14)),n.add(o);const p=new Le;p.position.set(0,2.55,-4.68);const m=new Ue(new fi(2.6,.02,6,40,Math.PI),It(3033658));m.rotation.z=Math.PI,m.scale.y=.35,p.add(m),t.garlandBulbs=[];for(let O=0;O<18;O++){const H=O/17,Z=-2.6+5.2*H,Y=-Math.sin(H*Math.PI)*.55,le=lt(.075,9413560,Z,Y-.12,.06);le.material=new Li({color:9413560,emissive:0,roughness:.4}),p.add(le),t.garlandBulbs.push(le),p.add(Oe(.018,.018,.1,3033658,Z,Y-.02,.04,6))}n.add(p);const _=new Le;_.position.set(wt.scarf.x,0,wt.scarf.z),_.add(ne(.95,.62,.34,9059149,0,.34,0)),_.add(ne(.99,.1,.37,7154493,0,.45,0));const M=new Ue(new fi(.3,.09,10,22),It(12729166));M.position.set(-.15,.72,.1),M.rotation.x=1.2,_.add(M),_.add(ne(.16,.5,.05,12729166,.08,.55,.22)),n.add(_),t.suitcase=_;const g=new Le;g.position.set(3.1,0,2.2),g.rotation.y=-.5,g.add(ne(1.9,.95,.7,4018798,0,.5,0)),g.add(ne(.7,.22,.45,14542058,.45,1.08,0)),g.add(ne(.5,.03,.3,16777215,.45,1.22,.1));const u=Xn(640,300,(O,H,Z)=>{O.fillStyle="#101c2e",O.fillRect(0,0,H,Z),O.fillStyle="#ffe6b8",O.font="900 44px system-ui",O.textAlign="left",O.fillText("DEPARTURES",28,58),O.font="700 34px system-ui",O.fillStyle="#ffffff",[["GUANGZHOU","02 FEB"],["EDINBURGH","00:10"],["IRKUTSK","08:10"]].forEach((le,me)=>{O.fillText(le[0],28,128+me*56),O.fillStyle="#9fe8b0",O.fillText(le[1],430,128+me*56),O.fillStyle="#ffffff"})}),w=new Ue(new Rt(1.7,.8),new kt({map:u}));w.position.set(0,2.05,-.4),g.add(w),g.add(ne(1.8,.9,.06,2102819,0,2.05,-.44)),n.add(g),t.departureBoard=w;const T=new Le;T.position.set(1.2,0,2.6),T.rotation.y=.35,T.add(ne(1.7,.07,.8,9070668,0,.8,0));for(const[O,H]of[[-.75,-.3],[.75,-.3],[-.75,.3],[.75,.3]])T.add(ne(.07,.8,.07,6113843,O,.4,H));const y=ne(.34,.04,.24,3029611,.45,.87,0);T.add(y);const z=Lt("PASSPORT","",.4,.12,"#2e3a6b","#ffffff");z.position.set(.45,.9,.13),z.rotation.x=-1.1,T.add(z);const P=ne(.55,.02,.42,16777215,-.35,.85,0);P.rotation.y=.2,T.add(P);const C=Lt("OUR LIST","",.6,.16,"#ffffff","#5a4230");C.position.set(-.35,.87,.24),C.rotation.x=-1.1,T.add(C);const I=Oe(.09,.08,.13,8369865,-.05,.9,-.2,14);T.add(I),n.add(T);const E=new Le;E.position.set(-3.4,0,2.4),E.rotation.y=2.6,E.add(ne(1,.4,.8,10115691,0,.4,0)),E.add(ne(1,.75,.18,9063774,0,.85,-.34)),E.add(ne(.18,.55,.8,10115691,-.5,.65,0)),E.add(ne(.18,.55,.8,10115691,.5,.65,0)),n.add(E);const b=new Ue(new Rt(3.4,2.4),It(12159626));b.rotation.x=-Math.PI/2,b.position.set(0,.015,.6),n.add(b);const R=new Le;R.position.set(2.2,2.2,-4.72);const B=Lt("08:10","IRKUTSK",1.15,.5,"#ffffff","#7d2b3f");B.position.x=-.75,R.add(B);const D=Lt("00:10","EDINBURGH",1.15,.5,"#ffffff","#2b3a55");D.position.x=.75,R.add(D),n.add(R),t.phoneTexYulia=cs("lee","idle");const W=hh(t.phoneTexYulia);return W.position.set(wt.phone.x,0,wt.phone.z),W.rotation.y=0,n.add(W),t.desk=W,{scene:n,refs:t}}function wg(){const n=new Or;n.background=new Ye(16243104),n.fog=new Fr(15978394,40,95),n.add(new Hr(16773848,9075302,1.1));const e=new sh(16767372,1.7);e.position.set(-10,22,14),n.add(e);const t={},i=Xn(512,512,(u,w,T)=>{u.fillStyle="#cbb59a",u.fillRect(0,0,w,T),u.strokeStyle="rgba(90,70,50,.5)",u.lineWidth=4;for(let y=0;y<=4;y++)u.beginPath(),u.moveTo(y*128,0),u.lineTo(y*128,T),u.stroke(),u.beginPath(),u.moveTo(0,y*128),u.lineTo(w,y*128),u.stroke();u.fillStyle="rgba(255,225,160,.16)";for(let y=0;y<40;y++)u.fillRect(y*67%w,y*41%T,60,8)}),s=new Ue(new Rt(56,40),No(i,9,7));s.rotation.x=-Math.PI/2,s.position.set(0,0,0),n.add(s);const r=new Le;r.position.set(0,0,pr),r.add(ne(44,5.2,.5,15260868,0,2.6,-.3));const a=new Ue(new Rt(40,2.2),new kt({color:16768926}));a.position.set(0,4,-.02),r.add(a);for(let u=0;u<6;u++)r.add(ne(.18,2.2,.1,9075302,-15+u*6,4,.02));t.doors=[];for(const u of[-4.5,0,4.5]){const w=new Le;w.position.set(u,0,0),w.add(ne(2.6,3,.12,10474728,-.68,1.5,0)),w.add(ne(2.6,3,.12,10474728,.68,1.5,0)),w.children[0].material=new Li({color:10474728,transparent:!0,opacity:.55,roughness:.15}),w.children[1].material=w.children[0].material,w.position.z=.15,r.add(w),t.doors.push(w)}const o=new Ue(new Rt(44,10),It(15908984));o.rotation.x=-Math.PI/2,o.position.set(0,-.02,pr-6),n.add(o);for(const[u,w]of[[-14,4],[-6,5],[5,4.5],[13,5.5]]){const T=ne(4.5,w,1,14256714,u,w/2+.5,pr-9);n.add(T)}n.add(r);const l=Lt("BEIJING ARRIVALS","北京首都机场",9,1.6,"#8a2b3f","#ffffff");l.position.set(0,5.6,pr+.3),n.add(l);const c=Xn(1024,512,(u,w,T)=>{u.fillStyle="#16233c",u.fillRect(0,0,w,T),u.fillStyle="#ffe6b8",u.font="900 64px system-ui",u.textAlign="center",u.fillText("ARRIVALS",w/2,78),u.font="700 44px system-ui",u.fillStyle="#ffffff",[["EDINBURGH","00:10"],["IRKUTSK","08:10"],["BEIJING","16:10"]].forEach((z,P)=>{u.textAlign="left",u.fillText(z[0],70,190+P*100),u.textAlign="right",u.fillStyle="#9fe8b0",u.fillText(z[1],w-70,190+P*100),u.fillStyle="#ffffff"})}),h=new Le;h.position.set(-9,2.6,-8),h.rotation.y=.35,h.add(ne(4.6,2.3,.12,2102819,0,0,0));const f=new Ue(new Rt(4.4,2.1),new kt({map:c}));f.position.z=.08,h.add(f),h.add(Oe(.09,.09,2.6,6113858,-1.8,-1.9,0,10)),h.add(Oe(.09,.09,2.6,6113858,1.8,-1.9,0,10)),n.add(h);const p=h.clone();p.position.set(10.5,2.6,-9),p.rotation.y=-.3,n.add(p),t.barrierZ=-2.2;for(const[u,w]of[[-10.5,17],[10.5,17]]){const T=new Le;T.position.set(u,0,t.barrierZ),T.add(ne(w,.09,.09,9411504,0,.95,0)),T.add(ne(w,.09,.09,9411504,0,.45,0));for(let y=0;y<6;y++)T.add(Oe(.04,.04,.95,7176076,-w/2+1.2+y*(w-2.4)/5,.48,0,8));n.add(T)}const m=Lt("MEETING POINT","",3.4,.8,"#2f5d3a","#ffffff");m.position.set(0,2.6,t.barrierZ-.4),n.add(m),n.add(Oe(.05,.05,1.8,6113858,-1.5,1.2,t.barrierZ-.4,8)),n.add(Oe(.05,.05,1.8,6113858,1.5,1.2,t.barrierZ-.4,8));const _=new Ue(new ls(1.4,1.65,44),new kt({color:16765286,transparent:!0,opacity:.95,side:sn}));_.rotation.x=-Math.PI/2,_.position.set(Wn.x,.04,Wn.z),n.add(_),t.spotRing=_;for(const u of[-17,17])for(const w of[-6,2,9])n.add(Oe(.45,.55,6.5,15260868,u,3.25,w,16));for(const[u,w]of[[-15,6],[15,6],[-15,-1],[15,-1]]){const T=new Le;T.position.set(u,0,w),T.add(ne(2.6,.12,.6,9070668,0,.48,0)),T.add(ne(2.6,.5,.1,8017464,0,.85,-.3)),n.add(T)}t.crowd=[];const M=[4877194,9067067,6126938,8211051,3885661,11040318,7031354,3104107];for(let u=0;u<17;u++){const w=u%3===0?"yulia":"lee",T=ai(w,{coat:M[u%M.length],longHair:w==="yulia",suitcase:u%4===0?12802936:null,hat:u%5===2?14263361:null});T.scale.setScalar(.95),n.add(T),t.crowd.push(T)}t.lee=ai("lee",{coat:2831428,backpack:"battered",scarf:null}),t.lee.scale.setScalar(1),n.add(t.lee),t.yuliaVenue=ai("yulia",{coat:9059149,scarf:12729166,suitcase:5873310}),n.add(t.yuliaVenue);const g=new Lo(16767372,10,30,1.6);return g.position.set(0,5,-10),n.add(g),{scene:n,refs:t}}class Ag{constructor(e){this.available=!1;try{this.renderer=new J0({canvas:e,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"})}catch{return}this.renderer&&(this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.outputColorSpace=Kt,this.camera=new nn(72,1,.08,220),this.camera.rotation.order="YXZ",this.scenes={},this.current=null,this.highlight=null,this.buildViewmodel(),this.available=!0)}buildViewmodel(){const e=this.camera,t=new Le,i=cs("lee","idle");this.vmTex=i;const s=new Le;s.add(ne(.16,.3,.018,2102819,0,0,0,.4));const r=new Ue(new Rt(.145,.275),new kt({map:i}));r.position.z=.011,s.add(r),s.position.set(.12,-.23,-.5),s.rotation.set(-.35,-.12,.06),t.add(s),this.vmPhone=s,this.vmScreen=r;const a=lt(.055,14988187,.14,-.34,-.45);a.scale.set(1.1,.7,1.4),t.add(a);const o=lt(.033,14988187,.045,-.3,-.48);o.scale.set(.65,1.35,.7),o.rotation.z=.25,t.add(o);const l=Oe(.075,.085,.14,9059149,.2,-.44,-.38,14);l.rotation.x=1.1,t.add(l);const c=Oe(.07,.08,.12,3104058,-.17,-.42,-.44,14);c.rotation.x=1,t.add(c),e.add(t),this.viewmodel=t,this.highlight=new Ue(new fi(.55,.05,10,36),new kt({color:16771496})),this.highlight.rotation.x=Math.PI/2,this.highlight.visible=!1}ensureScene(e){if(!this.available)return null;if(!this.scenes[e]){const t=e==="act1"?bg():e==="lee"?Eg():e==="yulia"?Tg():wg();t.scene.add(this.camera),t.scene.add(this.highlight),this.scenes[e]=t}return this.current=this.scenes[e],this.current}resize(e,t){this.available&&(this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix())}setLook(e,t,i){this.available&&(this.camera.position.set(e.x,1.62+(e.y||0),e.z),this.camera.rotation.set(i,t,0))}setViewmodelWho(e,t){if(!this.available)return;const s=cs(e==="lee"?"yulia":"lee",t==="call"?"call":"idle");this.vmScreen.material.map=s,this.vmScreen.material.needsUpdate=!0,this.vmTex=s}render(e){if(!this.available)return!1;const t=this.ensureScene(e);return this.renderer.render(t.scene,this.camera),!0}capture(){if(!this.available)return"";try{return this.renderer.render(this.current.scene,this.camera),this.renderer.domElement.toDataURL("image/jpeg",.75)}catch{return""}}}function Rg(n,e,t){const r=document.createElement("canvas");r.width=480,r.height=560;const a=r.getContext("2d"),o=n==="lee",l={act1:["#7fa463","#dcefe0"],lee:["#31405e","#5a6b7d"],yulia:["#bcd9ee","#7d8aa0"],airport:["#ffdf9e","#b98a5a"]}[e]||["#888","#ccc"],c=a.createLinearGradient(0,0,0,560);if(c.addColorStop(0,l[0]),c.addColorStop(1,l[1]),a.fillStyle=c,a.fillRect(0,0,480,560),a.globalAlpha=.5,a.fillStyle="#ffffff",e==="act1")for(const[h,f,p]of[[60,90,60],[410,80,80],[240,60,50]])a.beginPath(),a.arc(h,f,p,0,7),a.fill();e==="airport"&&a.fillRect(30,60,420,90),(e==="lee"||e==="yulia")&&(a.fillRect(40,50,180,150),a.fillRect(270,70,160,120)),a.globalAlpha=1,a.fillStyle=o?"#2f5d3a":"#8a3b4d",a.beginPath(),a.ellipse(480/2,600,200,240,0,Math.PI,0),a.fill(),a.fillRect(480/2-200,350,400,220),o?(a.fillStyle="#d9cfb8",a.fillRect(480/2-40,375,80,90)):(a.fillStyle="#c23b4e",a.fillRect(480/2-70,370,140,34),a.fillRect(480/2+30,400,34,90)),a.fillStyle=o?"#e4b39b":"#ecc0a4",a.beginPath(),a.ellipse(480/2,225,105,118,0,0,7),a.fill(),a.fillStyle=o?"#4a3428":"#2e211c",o?(a.beginPath(),a.ellipse(480/2,150,108,62,0,Math.PI,0),a.fill(),a.fillRect(480/2-108,130,216,26)):(a.fillRect(480/2-122,120,34,250),a.fillRect(480/2+88,120,34,250),a.beginPath(),a.ellipse(480/2,150,110,64,0,Math.PI,0),a.fill()),e==="act1"&&(a.fillStyle="#8f9bb0",a.beginPath(),a.ellipse(480/2,158,118,66,0,Math.PI,0),a.fill(),a.fillRect(480/2-118,150,236,16)),a.fillStyle="#201623";for(const h of[-38,38])a.beginPath(),a.arc(480/2+h,225,9,0,7),a.fill();a.strokeStyle="#8b4c54",a.lineWidth=6,a.beginPath(),a.arc(480/2,258,34,.15*Math.PI,.85*Math.PI),a.stroke(),a.strokeStyle="#5a4230",a.lineWidth=5;for(const h of[-56,56])a.beginPath(),a.moveTo(480/2+h-22,202),a.lineTo(480/2+h+22,198),a.stroke();if(o){a.fillStyle="#a86a4a";for(const[h,f]of[[-26,244],[-12,252],[4,248],[18,254],[30,246],[-34,256]])a.beginPath(),a.arc(480/2+h,f,3,0,7),a.fill()}else{a.fillStyle="#e8a0a0",a.globalAlpha=.55;for(const h of[-62,62])a.beginPath(),a.ellipse(480/2+h,248,20,13,0,0,7),a.fill();a.globalAlpha=1}return e==="airport"&&o&&(a.fillStyle="#93a7c9",a.fillRect(480/2-150,360,44,150),a.fillStyle="#c35b78",a.fillRect(480/2-142,440,28,22)),a.save(),a.translate(388,482),a.rotate(-.16),a.fillStyle="#201623",a.fillRect(-42,-78,84,150),a.fillStyle=o?"#331f2c":"#20331f",a.fillRect(-36,-70,72,136),a.fillStyle="#ffe6b8",a.font="900 21px system-ui",a.textAlign="center",a.fillText(o?"08:10":"00:10",0,-18),a.font="700 15px system-ui",a.fillStyle="#fff",a.fillText(o?"Yulia":"Lee",0,8),a.font="700 13px system-ui",a.fillStyle="#ffd98c",a.fillText(o?"Иркутск":"Scotland",0,32),a.restore(),a.fillStyle="rgba(20,16,40,.82)",a.fillRect(0,508,480,52),a.fillStyle="#fff7ee",a.font="800 19px system-ui",a.textAlign="center",a.fillText(t.slice(0,52),480/2,541),r.toDataURL("image/jpeg",.78)}const jt=n=>440*Math.pow(2,(n-69)/12),cc={1:[50,57,52,55],2:[48,55,50,53],3:[50,55,57,50]},hc={main:[69,null,74,null,71,null,69,null,66,null,69,null,71,null,69,null,67,null,71,null,74,null,71,null,69,null,66,null,62,null,null,null],soft:[64,null,67,null,69,null,67,null,65,null,64,null,62,null,null,null,64,null,67,null,72,null,71,null,69,null,67,null,64,null,null,null]},Cg={1:100,2:78,3:92};class Pg{constructor(){this.ctx=null,this.master=null,this.timer=null,this.step=0,this.nextTime=0,this.act=1,this.on=!0,this.started=!1}ensure(){if(this.ctx)return this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),!0;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=this.on?.55:0;const t=this.ctx.createDynamicsCompressor();return this.master.connect(t),t.connect(this.ctx.destination),!0}start(e){return this.act=e,this.ensure()?(this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.started||(this.started=!0,this.step=0,this.nextTime=this.ctx.currentTime+.08,this.timer=setInterval(()=>this.schedule(),90)),!0):!1}setAct(e){this.act=e}setOn(e){this.on=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?.55:0,this.ctx.currentTime,.05)}stop(){this.timer&&(clearInterval(this.timer),this.timer=null,this.started=!1)}tone(e,t,i,s,r,a=null,o=null){const l=this.ctx;if(!l)return;const c=l.createOscillator();c.type=s,c.frequency.setValueAtTime(e,t),a&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),t+i);const h=l.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(r,t+.015),h.gain.exponentialRampToValueAtTime(1e-4,t+i);let f=c;if(o){const p=l.createBiquadFilter();p.type="lowpass",p.frequency.value=o,c.connect(p),f=p}f.connect(h),h.connect(this.master),c.start(t),c.stop(t+i+.05)}fiddle(e,t,i,s){const r=this.ctx;if(!r)return;const a=r.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(e*.985,t),a.frequency.exponentialRampToValueAtTime(e,t+Math.min(.12,i*.4));const o=r.createOscillator();o.frequency.value=5.2;const l=r.createGain();l.gain.value=e*.006,o.connect(l),l.connect(a.frequency);const c=r.createBiquadFilter();c.type="lowpass",c.frequency.value=2200,c.Q.value=.7;const h=r.createGain();h.gain.setValueAtTime(0,t),h.gain.linearRampToValueAtTime(s,t+.07),h.gain.setValueAtTime(s,Math.max(t,t+i-.08)),h.gain.linearRampToValueAtTime(1e-4,t+i),a.connect(c),c.connect(h),h.connect(this.master),a.start(t),a.stop(t+i+.05),o.start(t),o.stop(t+i+.05)}drum(e,t){const i=this.ctx;if(!i)return;const s=i.createOscillator();s.type="sine",s.frequency.setValueAtTime(t?110:190,e),s.frequency.exponentialRampToValueAtTime(t?55:90,e+.09);const r=i.createGain();r.gain.setValueAtTime(t?.22:.1,e),r.gain.exponentialRampToValueAtTime(1e-4,e+.12),s.connect(r),r.connect(this.master),s.start(e),s.stop(e+.15)}schedule(){if(!this.ctx||!this.on){this.ctx&&(this.nextTime=Math.max(this.nextTime,this.ctx.currentTime+.1));return}const e=60/(Cg[this.act]||92)/2;for(;this.nextTime<this.ctx.currentTime+.35;)this.playStep(this.step,this.nextTime),this.nextTime+=e,this.step=(this.step+1)%32}playStep(e,t){const s=(cc[this.act]||cc[1])[Math.floor(e/8)%4],r=(this.act===2?hc.soft:hc.main)[e];e%8===0&&this.tone(jt(s-12),t,.5,"triangle",.2),e%8===4&&this.tone(jt(s-5),t,.4,"triangle",.12),e%4===2&&this.drum(t,!0),this.act===1&&e%2===0&&this.drum(t,!1),r&&(this.act===1?(this.tone(jt(r),t,.32,"triangle",.2),this.fiddle(jt(r-4),t,.55,.055),e%2===0&&this.tone(jt(r-12),t+.02,.18,"triangle",.07)):this.act===2?(this.tone(jt(r),t,.5,"sine",.17),this.tone(jt(r),t,.12,"triangle",.1),e%2===1&&this.tone(jt(r+7),t,.1,"square",.045,null,3e3)):(this.tone(jt(r),t,.45,"sine",.15),this.tone(jt(r),t,.14,"triangle",.13),this.tone(jt(r+7),t,.1,"square",.05,null,3200),this.fiddle(jt(r-4),t,.6,.075),this.tone(jt(r-12),t,.25,"triangle",.09))),this.act===2&&e%4===0&&this.tone(jt(s+12),t,.3,"sine",.05)}}const Q=n=>document.querySelector(n),uh="two-clocks-three-acts-v1",pi=Q("#game"),Lg=new URLSearchParams(location.search);let qe=null;try{qe=new Ag(pi)}catch{qe=null}let $e=Lg.has("fallback")||!qe||!qe.available;const Ii=new Pg,Ie=(n,e)=>Math.hypot(n.x-e.x,n.z-e.z),Yt=(n,e,t)=>Math.max(e,Math.min(t,n)),Ri=(n,e,t)=>n+(e-n)*t,dh=n=>{for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n},dn=(n,e)=>Math.atan2(-(e.x-n.x),-(e.z-n.z)),Bs=(n,e)=>Math.abs(dh(n-e));function wr(n="en"){return{v:1,lang:n,act:1,phase:"intro",musicOn:!0,actor:"lee",sideFocus:"lee",selectedJob:null,poses:{lee:{...j.leeStart},yulia:{...j.yuliaStart}},flags:{leeFlag:!1,yuliaFlag:!1,comboIntro:!1,decoy:!1,raid:!1,gate:!1},gremlins:[[-5,-10],[4,-14],[10,-3],[-12,2],[0,-19],[14,9]].map(([e,t],i)=>({x:e,z:t,seed:i*1.7})),cycle:1,jobProgress:{},coins:0,garlandPresses:0,crowd:[],leePos:null,leeWaving:!1,met:!1,scanLook:-1,walkT:0,listDone:[],keepsakes:[],photos:[],talked:{},phraseDone:!1}}let d=wr(),Gt=!1;const an=new Set,Tn={x:0,y:0,id:null};let go=null,Et=null,nt=null,Fo=!1,Ar=!1,uc=null,ht="",Hn="",Qi="",Is="",_o="",Mn=null,tn=null;const q=n=>n?n[d.lang]??n.en??"":"",Rr=n=>n?d.lang==="en"?n.ru??"":n.en??"":"",fh=n=>n==="L"?d.lang==="ru"?"Ли":"Lee":d.lang==="ru"?"Юлия":"Yulia";function Ig(n,e){if(n==="N")return d.lang==="ru"?"История":"Story";const t=n==="L"?d.lang==="ru"?"Ли · Горец":"Lee · Highlander":d.lang==="ru"?"Юлия · Медвежонок":"Yulia · Little Bear",i=e?q(e):"",s=fh(n);return i&&(i===s||i.startsWith(s+" ·")||i.startsWith(s+","))?i:t}function Dg(n){return n==="L"||n==="Y"?fh(n)+": ":""}function An(n){d.listDone.includes(n)||(d.listDone.push(n),it())}function Gr(n){d.keepsakes.includes(n)||d.keepsakes.push(n)}function oe(n){return d.poses[n==="yulia"?"yulia":"lee"]}function gt(){return d.act===1?d.actor:d.act===2?d.sideFocus:"yulia"}function Wr(){return d.act===1?"act1":d.act===2?d.sideFocus==="lee"?"lee":"yulia":"airport"}function Ug(){return d.act===1?Rs:d.act===2?d.sideFocus==="lee"?gg:_g:d.phase==="scan"?xg:Vr}function ph(n){const e=Ug();return n.x=Yt(n.x,e.x[0],e.x[1]),n.z=Yt(n.z,e.z[0],e.z[1]),n.yaw=n.yaw||0,n.pitch=Yt(n.pitch||0,-.95,.95),n}function it(){try{const n=JSON.parse(JSON.stringify(d,(e,t)=>e.startsWith("_")?void 0:t));localStorage.setItem(uh,JSON.stringify(n))}catch{}}function Ng(n){var t,i;const e={...wr(n.lang||"en"),...n};if(e.listDone=Array.isArray(n.listDone)?n.listDone:[],e.keepsakes=Array.isArray(n.keepsakes)?n.keepsakes:[],e.photos=Array.isArray(n.photos)?n.photos:[],e.jobProgress=n.jobProgress||{},e.talked=n.talked||{},e.flags={leeFlag:!1,yuliaFlag:!1,comboIntro:!1,decoy:!1,raid:!1,gate:!1,...n.flags||{}},!n.poses||!n.poses.lee||!n.poses.yulia){const s={lee:[[j.leeStart,{x:170,y:470}],[j.leeFlag,{x:215,y:325}],[j.centre,{x:480,y:305}],[j.gateLee,{x:425,y:165}]],yulia:[[j.yuliaStart,{x:790,y:470}],[j.yuliaFlag,{x:745,y:325}],[j.centre,{x:480,y:305}],[j.gateYulia,{x:535,y:165}]]},r=(a,o)=>{if(!o)return oe(a);let l=s[a][0][0],c=1e9;for(const[h,f]of s[a]){const p=Math.hypot(f.x-o.x,f.y-o.y);p<c&&(c=p,l=h)}return{x:l.x,z:l.z,yaw:a==="lee"?.3:-.3,pitch:-.04}};e.poses={lee:r("lee",(t=n.leeSquad)==null?void 0:t.leader),yulia:r("yulia",(i=n.yuliaSquad)==null?void 0:i.leader)},e.act===2&&(e.poses.lee={...Io},e.poses.yulia={...Do}),e.act===3&&(e.poses.yulia={...ah},n.leePos&&(e.leePos={x:0,z:-1.5}),(e.phase==="reunion"||e.phase==="walkout")&&(e.poses.yulia={x:0,z:-.5,yaw:0,pitch:-.03},e.leePos||(e.leePos={x:.9,z:-1.5})),e.phase==="done"&&(e.poses.yulia={x:0,z:-12.6,yaw:0,pitch:-.03})),e.crowd=[],e.gremlins=wr().gremlins}return e.act===3&&!(e.crowd||[]).length&&e.phase==="scan"&&(e.crowd=Yo()),e.garlandPresses=e.jobProgress.garland||0,e}function Oo(){try{const n=localStorage.getItem(uh);if(!n)return null;const e=JSON.parse(n);return!e||e.v!==1?null:Ng(e)}catch{return null}}function ko(n){const e=Q("#toast");e.textContent=n,e.hidden=!1,clearTimeout(uc),uc=setTimeout(()=>{e.hidden=!0},2600)}const Mt=n=>ko(q(n)),Fg={listBtn:x("Our list","Наш список"),albumBtn:x("Album","Альбом"),menuBtn:x("Menu","Меню"),nowLabel:x("NOW","СЕЙЧАС"),jarLabel:x("China Savings Jar","Банка на Китай"),newBtn:x("New game","Новая игра"),storyModeBtn:x("Story mode","Режим истории"),howBtn:x("How to play","Как играть"),menuListBtn:x("Our list","Наш список"),menuAlbumBtn:x("Photo album","Фотоальбом"),panelClose:x("Close","Закрыть"),dialogueClose:x("Close","Закрыть"),dialogueNext:x("Continue","Продолжить"),shutterBtn:x("Take picture","Сделать фото"),photoCancel:x("Cancel","Отмена"),flipBtn:x("Flip: selfie / scene","Переключить: селфи / сцена"),menuBlurb:x("A 3D first-person story in three close-ups. Act I — two laptops, far apart: Lee in Scotland and Yulia in Irkutsk play the same Viking game together on voice chat, causing havoc on screen. Act II — two homes: odd jobs, coins into the China Savings Jar, and video calls. Act III — one imagined Beijing arrivals hall, where Yulia scans the crowd for one dark jacket and one battered backpack. Take photos of yourself and the other side of the call anywhere.","3D-история от первого лица в трёх приближениях. Акт I — два ноутбука, далеко друг от друга: Ли в Шотландии и Юлия в Иркутске играют в одну игру викингов в голосовом чате и творят бедлам на экране. Акт II — два дома: подработки, монеты в Банку на Китай и видеозвонки. Акт III — один воображаемый зал прилёта в Пекине, где Юлия высматривает тёмную куртку и потрёпанный рюкзак. Фотографируйте себя и другую сторону звонка где угодно."),menuNote:x("The final meeting is imagined in-story. No timers, no fail state — just their list, finished one small moment at a time. Story mode (buttons) is always there if 3D is unavailable.","Финальная встреча — воображаемая внутри истории. Никаких таймеров и проигрыша — только их список, по одному маленькому моменту. Режим истории (кнопки) всегда под рукой, если 3D недоступно.")};function mh(){for(const[e,t]of Object.entries(Fg)){const i=document.getElementById(e);i&&(i.textContent=q(t))}const n=Q("#howPanel");n.innerHTML=d.lang==="ru"?"<p><strong>Взгляд и движение:</strong> ведите пальцем по экрану, чтобы осмотреться; джойстик — идти, W A S D — идти/бок, стрелки влево/вправо — поворот, вверх/вниз — наклон. Телефон с часами в вашей руке — вы тот самый человек.</p><p><strong>Действие</strong> (E / Пробел или кнопка «Действие»): подойдите к предмету и посмотрите на него — работа, звонок или осмотр. <em>Сменить</em> (Q) — другой человек или дом. <em>Фото</em> (F) открывает камеру: <em>Переключить</em> меняет сцену и селфи — фотографируйте себя, дом, котёнка, банку, море и звонок.</p><p><strong>Акт I — два ноутбука:</strong> Ли в Шотландии, Юлия в Иркутске — каждый играет на своём ноутбуке, голосовой чат включён. Доведите оба отряда до флагов; затем Юлия включает приманку на своём ноутбуке, а Ли начинает рейд на тележку с печеньем со своего. Переключайтесь между ноутбуками, поставьте оба аватара в центр для комбо щитов и маршируйте к мирным воротам.</p><p><strong>Акт II:</strong> один вид от первого лица за раз — дом Ли в Шотландии или квартира Юлии в Иркутске. Закончите работу дня, сядьте к телефону — и останьтесь на звонок.</p><p><strong>Акт III:</strong> за Юлию осматривайте толпу взглядом. Нажмите «Найти Ли», когда он по центру экрана, подойдите к нему у ограждения, сфотографируйтесь у дверей и выйдите вместе.</p><p><strong>Застряли?</strong> Нажмите большую жёлтую кнопку действия — она развернёт вас к следующей цели (или сменит человека/дом), затем удерживайте джойстик вверх. Верхняя подсказка всегда говорит, кто вы, где вы и что делать дальше.</p><p><strong>Режим истории:</strong> те же события кнопками — без ходьбы, если 3D недоступно.</p>":"<p><strong>Look &amp; move:</strong> drag on screen to look around; joystick to walk, WASD to walk/strafe, arrow keys turn and tilt. The phone with two clocks in your hand means you are that person.</p><p><strong>Interact</strong> (E / Space or the Interact button): walk up and look at a prop — work, call, inspect. <em>Switch</em> (Q) changes person or home. <em>Photo</em> (F) opens the camera: <em>Flip</em> swaps scene and selfie — photograph yourself, the homes, the kitten, the jar, the shore and the call.</p><p><strong>Act I — two laptops:</strong> Lee is in Scotland and Yulia is in Irkutsk, each playing on their own laptop over voice chat. Walk each squad to its flag; then Yulia rings a decoy bell on her laptop and Lee launches a biscuit-cart raid from his. Switch between laptops for the teamwork, bring both avatars to the centre for the shield combo, then march to the peace gate.</p><p><strong>Act II — two homes:</strong> screens off. One first-person home at a time — Lee’s Scotland flat or Yulia’s Irkutsk flat. Finish the day’s work, settle at the phone, and stay for the call.</p><p><strong>Act III:</strong> as Yulia, sweep the crowd with your gaze. Press Spot Lee while he is centred, walk to him at the barrier, take the photo by the doors, and walk out together.</p><p><strong>Stuck?</strong> Tap the big yellow action button — it turns you toward the next goal (or switches person/home), then hold the joystick up. The top HUD always says who you are, where you are, and what to do next.</p><p><strong>Story mode:</strong> the same beats as friendly buttons — no walking needed if 3D is unavailable.</p>",gh(),_h(),ct(!0)}function gh(){Q("#musicBtn").textContent=d.musicOn?q(x("Music on","Музыка вкл")):q(x("Music off","Музыка выкл"))}function Cr(n){return q(x(["Act I","Act II","Act III"][n-1],["Акт I","Акт II","Акт III"][n-1]))}function _h(){var t,i;const n=Oo(),e=Q("#continueBtn");if(n&&(n.act>1||n.phase!=="intro"||(t=n.photos)!=null&&t.length||(i=n.listDone)!=null&&i.length)){e.hidden=!1;const s=n.cycle&&rn[n.cycle-1]?q(rn[n.cycle-1].title):"";e.textContent=q(x(`Continue — ${Cr(n.act)}${n.act===2?" · "+s:""} · ${n.coins||0}/${ts}`,`Продолжить — ${Cr(n.act)}${n.act===2?" · "+s:""} · ${n.coins||0}/${ts}`)),Q("#saveNote").textContent=q(x("Progress is saved in this browser.","Прогресс сохраняется в этом браузере."))}else e.hidden=!0,Q("#saveNote").textContent=""}function Cn(n,e){nt={lines:n,idx:0,onDone:e||null,finished:!1,bark:null,phraseIdx:0},Fo=!1,Q("#dialogue").hidden=!1,Bo()}function Pt(){return nt&&!Q("#dialogue").hidden}function zo(){if(!nt||nt.finished)return;nt.finished=!0;const n=nt.onDone;nt=null,Q("#dialogue").hidden=!0,it(),n&&n()}function Bo(){if(!nt)return;const n=nt.lines[nt.idx];if(!n){zo();return}const e=Q("#speakerAvatar");e.textContent=n.who==="L"?"L":n.who==="Y"?"Y":"✿",e.style.background=n.who==="L"?"#9ec49a":n.who==="Y"?"#ffb3c2":"#ffe0a1",Q("#speakerName").textContent=Ig(n.who,n.sub),Q("#dialogueSub").textContent=n.sub?Rr(n.sub):"",Q("#dialogueText").textContent=q(n.text),Q("#dialogueRu").textContent=Rr(n.text);const t=Q("#barkText");t.textContent="",t.style.display="";const i=Q("#choiceArea");i.innerHTML="";const s=Q("#phraseArea");s.hidden=!0,s.innerHTML="";const r=Q("#dialogueNext");if(r.hidden=!0,n.special==="phrase"){vh();return}if(n.choices&&n.choices.length){for(const a of n.choices){const o=document.createElement("button");o.type="button",o.textContent=q(a.label),o.addEventListener("click",()=>{var l;nt.bark={who:a.who,bark:a.bark},xh(),i.innerHTML="",r.hidden=!1,(l=r.focus)==null||l.call(r)}),i.appendChild(o)}return}r.hidden=!1}function xh(){if(!nt||!nt.bark)return;const n=nt.bark;Q("#barkText").textContent=Dg(n.who)+q(n.bark)+(Rr(n.bark)?" · "+Rr(n.bark):"")}function vh(n){const e=Q("#phraseArea");e.hidden=!1,e.innerHTML="";const t=document.createElement("div");t.className="phrase-target";const i=mr.slice(0,nt.phraseIdx).map(r=>q(r)).join(" ");t.textContent=i||q(x("Tap the words in order…","Нажимайте слова по порядку…")),e.appendChild(t);const s=[3,0,5,1,6,2,4];for(const r of s){const a=mr[r],o=document.createElement("button");o.type="button",o.className="word-chip",o.textContent=q(a),r<nt.phraseIdx&&(o.classList.add("used"),o.disabled=!0),r===nt.phraseIdx&&o.classList.add("next"),o.addEventListener("click",()=>{if(r!==nt.phraseIdx){Mt(x("Not yet — follow the glowing word.","Ещё не то — следуйте за светящимся словом."));return}nt.phraseIdx++,nt.phraseIdx>=mr.length?(Fo=!0,d.phraseDone=!0,nt.bark={who:"Y",bark:x("Again, slower — repeat this word with me.” He said it like he meant it.","«Снова, медленнее — повтори это слово со мной». Он сказал это так, будто правда хотел.")},e.innerHTML="",xh(),Q("#dialogueNext").hidden=!1,it()):vh()}),e.appendChild(o)}}function yh(){if(!nt)return;const n=nt.lines[nt.idx];n&&n.choices&&!nt.bark||n&&n.special==="phrase"&&nt.phraseIdx<mr.length||(nt.idx++,nt.bark=null,nt.phraseIdx=0,nt.idx>=nt.lines.length?zo():Bo())}function hs(n,e){Q("#panelTitle").textContent=n,Q("#panelBody").innerHTML=e,Q("#panelOverlay").hidden=!1}function ji(){Q("#panelOverlay").hidden=!0}function Mh(){const n=Xo(),e=Hh.map(t=>{const i=d.listDone.includes(t.id);return`<div class="list-item ${i?"done":""}"><div class="tick">${i?"✓":""}</div><div><div>${q(t)}</div>${i?"":`<div class="next-hint">${q(x("Still to come","Ещё впереди"))}</div>`}</div></div>`}).join("")+`<p class="small">${q(x("Now: ","Сейчас: "))}${n}</p>`;hs(q(x("Our list — the list we never finished","Наш список — список, который мы так и не закончили")),e)}function Sh(){if(!d.photos.length){hs(q(x("Photo album","Фотоальбом")),`<p>${q(x("No photos yet. Press Take photo anywhere — flip between scene and a selfie of yourself.","Пока нет фото. Нажмите «Фото» где угодно — переключайте сцену и селфи с собой."))}</p>`);return}const n='<div class="album-grid">'+d.photos.map((e,t)=>`<figure><img src="${e.src}" alt=""><figcaption><span>${q(e.caption)}</span><a href="${e.src}" download="two-clocks-photo-${t+1}.jpg">${q(x("Save","Сохранить"))}</a></figcaption></figure>`).join("")+"</div>";hs(q(x("Photo album","Фотоальбом")),n)}function Og(){const n=d.lang==="ru";hs(q(x("How to play","Как играть")),n?"<p><strong>Кто вы:</strong> надпись сверху всегда говорит, за кого вы играете и где вы находитесь. Строка NOW — следующий шаг, со стрелкой-подсказкой направления.</p><p><strong>Идти:</strong> джойстик вверх (или W). <strong>Осмотреться:</strong> вести пальцем по экрану (или стрелки). <strong>Сменить</strong> — другой человек или дом.</p><p><strong>Действие:</strong> большая жёлтая кнопка всегда делает следующее нужное дело. Если вы далеко от цели, она развернёт вас к ней (или сменит человека) — потом удерживайте джойстик вверх. У предмета достаточно смотреть на него и нажимать «Действие».</p><p><strong>Фото:</strong> кнопка фото открывает камеру. Оставьте «сцену» для сюжетных фото, переключите на селфи — для фото с собой. Селфи работает где угодно.</p><p><strong>Застряли?</strong> Нажмите «Действие» — игра сама покажет, куда идти. Прогресс сохраняется в браузере.</p>":"<p><strong>Who you are:</strong> the top line always says who you are and where you are. The NOW line is your next step, with a turn-left/turn-right hint.</p><p><strong>Walk:</strong> hold the joystick up (or W). <strong>Look:</strong> drag on screen (or arrow keys). <strong>Switch</strong> changes person or home.</p><p><strong>Interact:</strong> the big yellow button always does the next useful thing. If you are far from the goal it turns you toward it (or switches person) — then hold the joystick up. At a prop, just look at it and tap Interact.</p><p><strong>Photos:</strong> the photo button opens the camera. Keep “scene” for story photos; flip to selfie for a photo of yourself. Selfies work anywhere.</p><p><strong>Stuck?</strong> Tap the big action button — the game shows you where to go. Progress saves in this browser.</p>")}function kg(){hs(q(x("Menu","Меню")),`<div class="menu-buttons">
    <button id="mResume" type="button">${q(x("Back to the story","Назад к истории"))}</button>
    <button id="mStory" type="button">${q($e?x("Use 3D first person","Использовать 3D от первого лица"):x("Use story mode buttons","Кнопки режима истории"))}</button>
    <button id="mMusic" type="button">${d.musicOn?q(x("Music off","Выключить музыку")):q(x("Music on","Включить музыку"))}</button>
    <button id="mRestart" type="button">${q(x("Restart from Act I","Начать заново с Акта I"))}</button></div>`),Q("#mResume").addEventListener("click",ji),Q("#mStory").addEventListener("click",()=>{Ko(!$e),ji()}),Q("#mMusic").addEventListener("click",()=>{jo(),ji()}),Q("#mRestart").addEventListener("click",()=>{ji(),Ph()})}function bh(n,e,t,i,s,r){var a,o;Q("#completeKicker").textContent=q(n),Q("#completeTitle").textContent=q(e),Q("#completeText").textContent=q(t),Q("#completeKeepsake").textContent=i?q(i):"",Q("#nextChapterBtn").textContent=q(s),go=r||null,Q("#completeOverlay").hidden=!1,(o=(a=Q("#nextChapterBtn")).focus)==null||o.call(a)}const zg={kittenhello:"kitten"},Xr=(n,e)=>(n==="lee"?Ft:wt)[zg[e]||e]||null;function si(n,e,t=.55){const i=Ie(n,e);return i<1.8?!0:i<5.2&&Bs(n.yaw||0,dn(n,e))<t}function kn(n,e,t){n.yaw=dn(n,{x:e,z:t}),n.pitch=Yt(n.pitch||0,-.35,.25)}function Eh(){const n=oe(gt());return Yn().filter(t=>t.side===(d.act===2?d.sideFocus:gt())&&(d.jobProgress[t.id]||0)<t.steps).map(t=>({job:t,pt:Xr(t.side,t.id)})).filter(t=>t.pt).map(t=>({...t,d:Ie(n,t.pt)})).filter(t=>t.d<3).sort((t,i)=>t.d-i.d)[0]||null}function Pr(){const n=[];if(d.act===1){for(const e of["lee","yulia"]){const t=oe(e==="lee"?"yulia":"lee");n.push({id:"squad-"+e,kind:"squad",who:e,x:t.x,z:t.z})}return n.push({id:"river",kind:"photo",x:j.river.x+2.4,z:j.river.z,label:x("Game shore — a pocket of shore to send her","Берег в игре — кусочек берега ей")}),n.push({id:"flag-lee",kind:"place",x:j.leeFlag.x,z:j.leeFlag.z,label:x("Lee’s flag in the game (Lee’s laptop)","Флаг Ли в игре (ноутбук Ли)")}),n.push({id:"flag-yulia",kind:"place",x:j.yuliaFlag.x,z:j.yuliaFlag.z,label:x("Yulia’s flag in the game (Yulia’s laptop)","Флаг Юлии в игре (ноутбук Юлии)")}),n}if(d.act===2){const e=d.sideFocus,t=e==="lee"?Ft:wt;if(d.phase==="tasks")for(const s of Yn()){if(s.side!==e)continue;const r=d.jobProgress[s.id]||0;if(r>=s.steps)continue;const a=Xr(e,s.id);a&&n.push({id:"job-"+s.id,kind:"job",jobId:s.id,side:e,x:a.x,z:a.z,label:s.name,step:r,total:s.steps})}d.phase==="callphoto"&&n.push({id:"phone",kind:"phone",side:e,x:t.phone.x,z:t.phone.z,label:x("Propped phone — take the call photo","Телефон на подставке — фото звонка")});const i=e==="lee"?[["window",x("Rainy Leith window","Дождливое окно в Лейте"),x("Horizontal rain again. Leith showing off.","Снова горизонтальный дождь. Лейт красуется.")],["jar",x("China Savings Jar","Банка на Китай"),x("Coins for China, ringing softly on the shelf.","Монеты на Китай тихо звенят на полке.")],["records",x("Vinyl records & books","Винил и книги"),x("The phone-prop stack. Very professional.","Стопка-подставка для телефона. Очень профессионально.")],["mug",x("Chipped mug","Щербатая кружка"),x("Still warm. Still chipped. Still his.","Ещё тёплая. Всё ещё щербатая. Всё ещё его.")],["phone",x("Phone desk","Стол с телефоном"),x("Propped on vinyl, pointing at Irkutsk.","Стоит на виниле и смотрит в Иркутск.")]]:[["window",x("Frosted Angara window","Морозное окно на Ангару"),x("Mist over the Angara, frost drawing itself.","Туман над Ангарой, мороз рисует сам себя.")],["kitten",x("Live kitten supervisor","Живой котёнок-смотритель"),x("Live, today, on the keyboard. Not the framed photo.","Живая, сегодня, на клавиатуре. Не фото в рамке.")],["garland",x("Garland — lit section by section","Гирлянда — участки по одному"),x("Sacred glow, section by section.","Святое свечение, участок за участком.")],["radiator",x("Hissing radiator","Шипящий радиатор"),x("Click, hiss, warmth. Siberian central heating, doing its best.","Щелчок, шипение, тепло. Сибирское отопление старается.")],["plants",x("Window plants","Растения у окна"),x("The dramatic fern forgives being photographed.","Драматичный папоротник прощает фотографию.")],["phone",x("Phone desk","Стол с телефоном"),x("Propped up, eight hours from Scotland.","Стоит и смотрит в Шотландию — восемь часов.")]];for(const[s,r,a]of i){const o=t[s];o&&n.push({id:"inspect-"+s,kind:"inspect",key:s,side:e,x:o.x,z:o.z,label:r,note:a})}return n}if(d.phase==="scan"&&d.crowd)for(const e of d.crowd)n.push({id:"crowd-"+e.id,kind:"crowd",crowdId:e.id,x:e.x,z:e.z,label:e.id==="lee"?x("Dark jacket, battered backpack?","Тёмная куртка, потрёпанный рюкзак?"):x("Traveller","Путешественник")});return d.leePos&&d.phase!=="done"&&n.push({id:"lee",kind:"lee",x:d.leePos.x,z:d.leePos.z,label:x("Lee","Ли")}),n.push({id:"board",kind:"photo",x:-9,z:-8,label:x("Arrivals board — 00:10 / 08:10","Табло прибытия — 00:10 / 08:10")}),n.push({id:"doors",kind:"photo",x:0,z:Vr.z[0]+.5,label:x("Sliding doors","Раздвижные двери")}),n}function Hs(){if(!Gt||$e)return null;const n=oe(gt());let e=null,t=1e9;for(const s of Pr())s.kind==="job"&&si(n,s,.85)?(s.step<t||s.id===(Mn==null?void 0:Mn.id))&&(t=Ie(n,s),e=s):s.kind==="phone"&&si(n,s,.85)?(e=s,t=Ie(n,s)):(s.kind==="inspect"||s.kind==="photo")&&si(n,s,.55)?e||(e=s,t=Ie(n,s)):s.kind==="lee"&&si(n,s,.5)&&(e=e&&e.kind==="job"?e:s);const i=Pr().filter(s=>s.kind==="job"&&si(n,s,.85));return i.length?(i.sort((s,r)=>Ie(n,s)-Ie(n,r)),i[0]):e}function Ho(){const n=Mn||Hs();if(!n){if(d.act===2&&d.phase==="tasks"){const e=Eh();if(e){Ds(e.job.id);return}const t=Vs();if(t){if(t.side!==d.sideFocus){Mt(x(`That job is in the other home — tap Switch to ${t.side==="lee"?"Lee":"Yulia"}.`,`Это работа в другом доме — нажмите «Сменить» на ${t.side==="lee"?"Ли":"Юлию"}.`));return}const i=Xr(t.side,t.id);i&&(kn(oe(gt()),i.x,i.z),Mt(x(`Turned you toward: ${q(t.name)}. Now hold the joystick up to walk there.`,`Развернули к: ${q(t.name)}. Теперь удерживайте джойстик вверх — идите туда.`)))}}else if(!$e){const e=es();e&&e.who===gt()?(kn(oe(gt()),e.x,e.z),Mt(x(`Turned you toward ${q(e.label)}. Hold the joystick up to walk.`,`Развернули к цели: ${q(e.label)}. Удерживайте джойстик вверх.`))):e&&Mt(x(`Next: ${q(e.label)}. Tap Switch first (${e.who==="lee"?"Lee":"Yulia"}).`,`Дальше: ${q(e.label)}. Сначала «Сменить» (${e.who==="lee"?"Ли":"Юлия"}).`))}return}n.kind==="job"?Ds(n.jobId):n.kind==="inspect"?Mt(n.note):n.kind==="phone"?oi():n.kind}function Bg(){if(!$e&&qe&&qe.available&&qe.ensureScene(Wr()))return qe.capture()||"";try{const n=document.createElement("canvas");n.width=640,n.height=400;const e=n.getContext("2d"),t=e.createLinearGradient(0,0,0,400),i=d.act===1?["#8fae7d","#d9c49d"]:d.act===2?d.sideFocus==="lee"?["#31405e","#d9a441"]:["#bcd9ee","#e07a4d"]:["#f7d9a0","#8a2b3f"];return t.addColorStop(0,i[0]),t.addColorStop(1,i[1]),e.fillStyle=t,e.fillRect(0,0,640,400),e.fillStyle="#fff7ee",e.font="900 30px system-ui",e.textAlign="center",e.fillText(d.act===1?"ACT I · TWO LAPTOPS, ONE GAME":d.act===2?d.sideFocus==="lee"?"SCOTLAND · 00:10":"IRKUTSK · 08:10":"BEIJING ARRIVALS",320,200),e.font="700 20px system-ui",e.fillText(q(Wo()),320,238),n.toDataURL("image/jpeg",.72)}catch{return""}}function us(){const n=oe(gt());if(d.act===1&&(d.phase==="muster"||d.phase==="combo"||d.phase==="march")&&(Ie(oe("lee"),{x:j.river.x,z:j.river.z})<6.5||Ie(oe("yulia"),{x:j.river.x,z:j.river.z})<6.5))return{id:"shore",caption:x("A pocket of shore, sent to her","Кусочек берега — ей"),cb:()=>{An("shore"),Gr("shore"),it()}};if(d.act===2){if(d.cycle===1&&d.phase==="tasks"&&d.sideFocus==="yulia"&&(d.jobProgress.kittenhello||0)>=2&&(si(n,wt.kitten,.85)||Ie(n,wt.kitten)<2.4)&&!si(n,wt.phone,.55))return{id:"kitten",caption:x("Today’s live kitten supervisor (not the printed photo)","Сегодняшний живой котёнок-смотритель (не фото в рамке)"),cb:()=>{}};if(d.phase==="callphoto"){const t={c1:x("The kitten ended the call","Котёнок закончил звонок"),c2:x("Repeat this word with me","Повтори это слово со мной"),c3:x("Stay awake, laugh anyway","Не спать — и всё равно смеяться")},i=(d.sideFocus==="lee"?Ft:wt).phone;return $e||d.phase==="callphoto"||si(n,i,.95)||Ie(n,i)<6.5?{id:"callphoto",caption:t[rn[d.cycle-1].id],cb:()=>Zg()}:{id:"callphoto-far",caption:t[rn[d.cycle-1].id],far:!0}}}if(d.act===3&&d.phase==="reunion"&&d.met&&Ie(n,Wn)<4.5)return{id:"reunion",caption:x("The same room, imagined together","Одна комната — воображаемо вместе"),cb:()=>t_()};const e=Hs();return e&&(e.kind==="inspect"||e.kind==="photo"||e.kind==="lee")?{id:"free",caption:e.label,subject:e.key||e.id}:null}function Th(){const n=gt(),e=d.act===1?n==="lee"?x("Lee on his laptop in Scotland · 00:10 — in-game view","Ли за ноутбуком в Шотландии · 00:10 — вид в игре"):x("Yulia on her laptop in Irkutsk · 08:10 — in-game view","Юлия за ноутбуком в Иркутске · 08:10 — вид в игре"):d.act===2?n==="lee"?x("Lee · Scotland 00:10","Ли · Шотландия 00:10"):x("Yulia · Irkutsk 08:10","Юлия · Иркутск 08:10"):x("Yulia · Beijing arrivals (imagined)","Юлия · Прилёт в Пекин (воображаемо)");return x(`Selfie — ${q(e)}`,`Селфи — ${q(e)}`)}function Hg(){var t,i;const n=us();Et={mode:n&&!n.far||n&&n.far?"scene":"selfie",pc:n&&!n.far?n:null,farPc:n&&n.far?n:null},wh(),Q("#photoOverlay").hidden=!1,(i=(t=Q("#shutterBtn")).focus)==null||i.call(t)}function wh(){var t;if(!Et)return;const n=Et.mode==="selfie"?Th():((t=Et.pc||Et.farPc)==null?void 0:t.caption)||x("This moment, framed","Этот момент — в кадре");Q("#photoCaption").textContent=(Et.mode==="selfie"?"🤳 ":"📷 ")+q(n),Q("#flipBtn").textContent=q(Et.mode==="selfie"?x("Show scene","Показать сцену"):x("Flip to selfie","Селфи"));const e=Q("#photoHint");e&&(e.hidden=!1,e.textContent=Et.mode==="selfie"?q(x("Selfie of you — Flip shows the scene in front of you","Селфи с вами — «Сцена» покажет вид перед вами")):Et.pc?q(x("Scene photo — this one counts for the story. Shutter when ready!","Фото сцены — это засчитается в историю. Нажмите спуск!")):q(x("Scene photo","Фото сцены")))}function Vg(){Et&&(Et.mode=Et.mode==="selfie"?"scene":"selfie",wh())}function Gg(){var r;if(!Et)return;const n=Et.mode;let e="",t;n==="selfie"?(t=Th(),e=Rg(gt(),Wr(),q(t))):(t=((r=Et.pc||Et.farPc)==null?void 0:r.caption)||x("This moment, framed","Этот момент — в кадре"),e=Bg()),e&&d.photos.push({src:e,caption:t,act:d.act,kind:n});const i=n==="scene"?Et.pc:null;Et=null,Q("#photoOverlay").hidden=!0,it(),ht="",ct(!0),Mt(n==="selfie"?x("Selfie saved — sent to the other clock.","Селфи сохранено — отправлено на другие часы."):x("Photo saved to the album.","Фото сохранено в альбом.")),i!=null&&i.cb&&i.cb();const s={shore:x("Yulia: “A pocket of shore. Mine now. Thank you, Highlander.”","Юлия: «Кусочек берега. Теперь мой. Спасибо, Горец»."),kitten:x("Lee: “Supervisor approved. Live version wins.”","Ли: «Смотритель одобряет. Живая версия побеждает»."),callphoto:x("The call photo lands on both phones at once.","Фото звонка прилетает на оба телефона сразу."),reunion:x("No screens now. Just walk.","Теперь без экранов. Просто идите.")};i&&s[i.id]&&setTimeout(()=>Mt(s[i.id]),900)}function oi(){if(!$e){const e=oe(gt());if(d.act===1&&(d.phase==="muster"||d.phase==="combo"||d.phase==="march")&&Ie(e,j.river)<9)kn(e,j.river.x+2.4,j.river.z);else if(d.act===2&&d.phase==="callphoto"){const t=(d.sideFocus==="lee"?Ft:wt).phone;kn(e,t.x,t.z)}else if(d.act===2&&d.cycle===1&&d.sideFocus==="yulia"&&(d.jobProgress.kittenhello||0)>=2&&d.phase==="tasks"&&Ie(e,wt.kitten)<5)kn(e,wt.kitten.x,wt.kitten.z);else if(d.act===2&&d.phase==="callphoto"){const t=(d.sideFocus==="lee"?Ft:wt).phone;kn(e,t.x,t.z)}else d.act===3&&d.phase==="reunion"&&d.met&&kn(e,Wn.x,Wn.z+3)}const n=us();n&&n.far&&Mt(x("Turned you to the propped phone — either home’s phone will do. Now take the photo!","Развернули к телефону на подставке — подойдёт любой дом. Теперь фотографируйте!")),Hg()}function Vo(){return d.act===1?d.actor==="lee"?x("You are Lee at his laptop in Scotland · 00:10 — walk his squad in the game on screen","Вы — Ли за ноутбуком в Шотландии · 00:10 — ведите его отряд в игре на экране"):x("You are Yulia at her laptop in Irkutsk · 08:10 — walk her squad in the game on screen","Вы — Юлия за ноутбуком в Иркутске · 08:10 — ведите её отряд в игре на экране"):d.act===2?d.sideFocus==="lee"?x("You are Lee at home in Scotland · 00:10 — rainy Leith flat","Вы — Ли дома в Шотландии · 00:10 — дождливая квартира в Лейте"):x("You are Yulia at home in Irkutsk · 08:10 — frosted flat by the Angara","Вы — Юлия дома в Иркутске · 08:10 — морозная квартира у Ангары"):x("You are Yulia at Beijing arrivals (imagined) · looking for Lee","Вы — Юлия в аэропорту Пекина (воображаемо) · ищете Ли")}function es(){if(d.act===1){if(d.phase==="muster")return d.flags.leeFlag?d.flags.yuliaFlag?{who:d.actor,x:j.centre.x,z:j.centre.z,label:x("the centre circle in the game","центральный круг в игре")}:{who:"yulia",x:j.yuliaFlag.x,z:j.yuliaFlag.z,label:x("Yulia’s flag in the game (Yulia’s laptop, Irkutsk)","Флаг Юлии в игре (ноутбук Юлии, Иркутск)")}:{who:"lee",x:j.leeFlag.x,z:j.leeFlag.z,label:x("Lee’s flag in the game (Lee’s laptop, Scotland)","Флаг Ли в игре (ноутбук Ли, Шотландия)")};if(d.phase==="mischief"){if(!d.flags.decoy)return{who:"yulia",x:j.yuliaFlag.x,z:j.yuliaFlag.z,label:x("Yulia’s decoy bell — her Irkutsk laptop","Приманка Юлии — её ноутбук в Иркутске")};if(!d.flags.raid)return{who:"lee",x:j.leeFlag.x,z:j.leeFlag.z,label:x("Lee’s biscuit-cart raid — his Scotland laptop","Рейд Ли на тележку с печеньем — его ноутбук в Шотландии")}}return d.phase==="combo"?Ie(oe("lee"),j.centre)>=2.2?{who:"lee",x:j.centre.x,z:j.centre.z,label:x("the centre circle — Lee’s avatar","центральный круг — аватар Ли")}:Ie(oe("yulia"),j.centre)>=2.2?{who:"yulia",x:j.centre.x,z:j.centre.z,label:x("the centre circle — Yulia’s avatar","центральный круг — аватар Юлии")}:{who:d.actor,x:j.centre.x,z:j.centre.z,label:x("Shield combo — you are both in place!","Комбо щитов — оба на месте!")}:d.phase==="march"?Ie(oe("lee"),j.gateLee)>=2.2?{who:"lee",x:j.gateLee.x,z:j.gateLee.z,label:x("the peace gate in the game — Lee’s avatar (left ring)","мирные ворота в игре — аватар Ли (левый круг)")}:Ie(oe("yulia"),j.gateYulia)>=2.2?{who:"yulia",x:j.gateYulia.x,z:j.gateYulia.z,label:x("the peace gate in the game — Yulia’s avatar (right ring)","мирные ворота в игре — аватар Юлии (правый круг)")}:{who:d.actor,x:j.gate.x,z:j.gate.z,label:x("the peace gate in the game","мирные ворота в игре")}:{who:d.actor,x:j.centre.x,z:j.centre.z,label:x("the flags in the game — start with Lee’s laptop","флаги в игре — начните с ноутбука Ли")}}if(d.act===2){if(d.phase==="tasks"){const n=Vs();if(!n)return null;const e=Xr(n.side,n.id);return e?{who:n.side,x:e.x,z:e.z,label:n.name,job:n}:null}if(d.phase==="callphoto"){const n=(d.sideFocus==="lee"?Ft:wt).phone;return{who:d.sideFocus,x:n.x,z:n.z,label:x("the propped phone for the call photo","телефон на подставке для фото звонка")}}return{who:d.sideFocus,x:(d.sideFocus==="lee"?Ft:wt).phone.x,z:(d.sideFocus==="lee"?Ft:wt).phone.z,label:x("the phone — video call time","телефон — время видеозвонка")}}if(d.phase==="scan"){const n=qn();return n?{who:"yulia",x:n.x,z:n.z,label:x("Lee in the crowd — dark jacket, battered backpack","Ли в толпе — тёмная куртка, потрёпанный рюкзак"),scan:!0}:null}return d.phase==="reunion"?!d.met&&d.leePos?{who:"yulia",x:d.leePos.x,z:d.leePos.z,label:x("Lee, just through the barrier gap","Ли — за проходом в ограждении")}:{who:"yulia",x:Wn.x,z:Wn.z,label:x("the glowing photo spot by the doors","светящееся место для фото у дверей")}:d.phase==="walkout"?{who:"yulia",x:0,z:-13.5,label:x("out through the sliding doors, together","наружу через раздвижные двери — вместе")}:null}function Wg(n,e){const t=Ie(n,e);if(t<1.7)return x("you are here","вы уже здесь");const i=dh(dn(n,e)-(n.yaw||0)),s=i<-.35?x("turn right","поверните направо"):i>.35?x("turn left","поверните налево"):x("straight ahead","прямо перед вами"),r=t<3?x("just a few steps","всего несколько шагов"):t<8?x("a short walk","недалеко идти"):t<16?x("a longer walk","идти дольше"):x("a long walk","долгий путь");return x(`${q(s)} · ${q(r)}`,`${q(s)} · ${q(r)}`)}function Go(){const n=es();if(d.act===3&&d.phase==="scan"){const a=qn(),o=oe("yulia");return a&&Bs(o.yaw||0,dn(o,a))<.38&&Ie(o,a)<34?q(x("That dark jacket, battered backpack — that’s Lee! Tap Spot Lee now.","Эта тёмная куртка и потрёпанный рюкзак — это Ли! Нажмите «Найти Ли» сейчас.")):q(x("Drag to look slowly across the crowd. When the dark jacket with the battered backpack is centred, tap Spot Lee.","Медленно ведите пальцем по толпе. Когда тёмная куртка с потрёпанным рюкзаком окажется по центру — нажмите «Найти Ли»."))}if(!n)return q(Wo());const e=q(n.label),t=n.who||gt(),i=oe(t),s=t!==gt()&&d.act!==3,r=q(Wg(i,n));if(d.act===2&&d.phase==="tasks"&&n.job){const a=n.job,o=d.jobProgress[a.id]||0,l=a.side==="lee"?x("Lee · Scotland","Ли · Шотландия"):x("Yulia · Irkutsk","Юлия · Иркутск");return q(s?x(`Next (${q(l)}): ${e} (${o}/${a.steps}) — tap Switch to go to that home`,`Дальше (${q(l)}): ${e} (${o}/${a.steps}) — нажмите «Сменить» для этого дома`):x(`Do: ${e} (${o}/${a.steps}) — ${r}. Look at it, tap Interact, repeat if needed.`,`Делайте: ${e} (${o}/${a.steps}) — ${r}. Посмотрите на него, нажмите «Действие», повторите при нужде.`))}return s?q(x(`Next: ${e} (${t==="lee"?"Lee’s laptop":"Yulia’s laptop"} first) — ${r}. Tap Switch laptop, then walk.`,`Дальше: ${e} (сначала ноутбук ${t==="lee"?"Ли":"Юлии"}) — ${r}. Нажмите «Сменить ноутбук», затем идите.`)):d.act===1&&d.phase==="combo"&&Ie(oe("lee"),j.centre)<2.2&&Ie(oe("yulia"),j.centre)<2.2?q(x("Both in the centre circle — tap Shield combo!","Оба в центральном круге — нажмите «Комбо щитов»!")):d.act===2&&d.phase==="callphoto"?q(x(`Call photo: ${e} — ${r}. Tap Photo, keep Scene, shutter.`,`Фото звонка: ${e} — ${r}. Нажмите «Фото», оставьте сцену, нажмите спуск.`)):d.act===3&&d.phase==="reunion"?q(x(`${e} — ${r}. Just walk there together.`,`${e} — ${r}. Просто идите туда вместе.`)):q(x(`Go to ${e} — ${r}.`,`Идите к цели: ${e} — ${r}.`))}function Wo(){return d.act===1?d.phase==="intro"?x("Listen first: two laptops, one game — then Lee’s flag","Сначала послушайте: два ноутбука, одна игра — затем флаг Ли"):d.phase==="muster"?d.flags.leeFlag?d.flags.yuliaFlag?x("Both flags up on screen — put both avatars back to back in the centre circle","Оба флага подняты на экране — поставьте оба аватара спина к спине в центральный круг"):x("Step 2 · Switch laptop to Yulia (Irkutsk): walk her squad to her flag","Шаг 2 · Смените ноутбук на Юлию (Иркутск): доведите её отряд до её флага"):x("Step 1 · Lee’s laptop (Scotland): walk Lee’s squad to Lee’s flag","Шаг 1 · Ноутбук Ли (Шотландия): доведите отряд Ли до флага Ли"):d.phase==="combo"?Ie(oe("lee"),j.centre)>=2.2?x("Lee’s avatar to the centre circle — tap Switch laptop if needed","Аватар Ли — в центральный круг; при нужде смените ноутбук"):Ie(oe("yulia"),j.centre)>=2.2?x("Yulia’s avatar to the centre circle — tap Switch laptop if needed","Аватар Юлии — в центральный круг; при нужде смените ноутбук"):x("Both avatars back to back in the game — tap Shield combo","Оба аватара спина к спине в игре — нажмите «Комбо щитов»"):d.phase==="march"?Ie(oe("lee"),j.gateLee)>=2.2?x("March Lee’s avatar to the left peace-gate ring","Маршируйте с аватаром Ли к левому кругу мирных ворот"):Ie(oe("yulia"),j.gateYulia)>=2.2?x("Switch laptop, then march Yulia’s avatar to the right peace-gate ring","Смените ноутбук и маршируйте с аватаром Юлии к правому кругу мирных ворот"):x("Both peace shields at the gate in the game","Оба щита мира у ворот в игре"):x("Act I complete","Акт I завершён"):d.act===2?d.phase==="intro2"?x("Two clocks, one hallway","Двое часов — один коридор"):d.phase==="tasks"?x("Finish today’s jobs, then the video call","Закончите сегодняшние дела, затем видеозвонок"):d.phase==="call"?x("Stay for the video call","Оставайтесь на видеозвонок"):d.phase==="callphoto"?x("Take the call photo at the propped phone","Сделайте фото звонка у телефона на подставке"):x("Act II complete","Акт II завершён"):d.phase==="scan"?x("As Yulia, look across the crowd and Spot Lee: dark jacket + battered backpack","За Юлию смотрите по толпе и найдите Ли: тёмная куртка + потрёпанный рюкзак"):d.phase==="reunion"?d.met?x("Walk together to the glowing photo spot by the doors","Идите вместе к светящемуся месту для фото у дверей"):x("Walk Yulia through the barrier gap to Lee","Доведите Юлию через проход в ограждении до Ли"):d.phase==="walkout"?x("Walk out together","Выйти вместе"):x("The End (imagined)","Конец (воображаемо)")}function Xo(){return Go()}function un(){const n=es();if(!n){ko(q(Wo()));return}n.who&&n.who!==gt()&&d.act!==3?(_s(),Mt(x(`Now you are ${n.who==="lee"?"Lee":"Yulia"}. Turned toward ${q(n.label)} — hold the joystick up to walk.`,`Теперь вы — ${n.who==="lee"?"Ли":"Юлия"}. Развернули к цели: ${q(n.label)}. Удерживайте джойстик вверх.`))):(kn(oe(gt()),n.x,n.z),Mt(x(`Turned you toward ${q(n.label)}. Hold the joystick up (or W) to walk there.`,`Развернули к цели: ${q(n.label)}. Удерживайте джойстик вверх (или W).`)))}function Lr(){if(d.act===1){if(d.phase==="mischief"){const e=d.flags.decoy?"lee":"yulia",t=d.flags.decoy?j.leeFlag:j.yuliaFlag,i=d.flags.decoy?x("Launch biscuit-cart raid · Lee’s laptop","Начать рейд на тележку с печеньем · ноутбук Ли"):x("Ring decoy bell · Yulia’s laptop","Нажать колокольчик-приманку · ноутбук Юлии");return d.actor!==e&&!$e?{label:x(`Switch laptop to ${e==="lee"?"Lee · Scotland":"Yulia · Irkutsk"}`,`Сменить ноутбук: ${e==="lee"?"Ли · Шотландия":"Юлия · Иркутск"}`),enabled:!0,run:_s}:!$e&&Ie(oe(e),t)>=2.2?{label:x(`Head to ${q(i)}`,`К цели: ${q(i)}`),enabled:!0,run:un}:{label:i,enabled:!0,run:xo}}if(d.phase==="combo"){if(Ie(oe("lee"),j.centre)<2.2&&Ie(oe("yulia"),j.centre)<2.2)return{label:x("Shield combo","Комбо щитов"),enabled:!0,run:Ah};const t=es();return{label:t&&t.who!==d.actor?x(`Switch laptop to ${t.who==="lee"?"Lee":"Yulia"}`,`Сменить ноутбук: ${t.who==="lee"?"Ли":"Юлия"}`):x("Head to the centre circle in the game","К центральному кругу в игре"),enabled:!0,run:un}}const n=es();return d.phase==="march"&&n?{label:n.who!==d.actor?x(`Switch laptop to ${n.who==="lee"?"Lee":"Yulia"}`,`Сменить ноутбук: ${n.who==="lee"?"Ли":"Юлия"}`):x("Head to the peace gate in the game","К мирным воротам в игре"),enabled:!0,run:un}:d.phase==="muster"&&n?{label:n.who!==d.actor?x(`Switch laptop to ${n.who==="lee"?"Lee":"Yulia"}`,`Сменить ноутбук: ${n.who==="lee"?"Ли":"Юлия"}`):x(`Head to ${q(n.label)}`,`К цели: ${q(n.label)}`),enabled:!0,run:un}:{label:x("Start: Lee’s squad to his flag","Начать: отряд Ли к его флагу"),enabled:!0,run:un}}if(d.act===2){if(d.phase==="tasks"){const n=Mn||Hs();if(n&&n.kind==="job")return{label:n.label,enabled:!0,run:()=>Ds(n.jobId)};const e=Eh();if(e)return{label:e.job.name,enabled:!0,run:()=>Ds(e.job.id)};if(n&&n.kind==="inspect")return{label:x("Look closer","Посмотреть ближе"),enabled:!0,run:()=>Mt(n.note)};const t=Vs();return t?t.side!==d.sideFocus?{label:x(`Switch to ${t.side==="lee"?"Lee’s":"Yulia’s"} home`,`Сменить дом: ${t.side==="lee"?"Ли":"Юлии"}`),enabled:!0,run:un}:{label:x(`Head to: ${q(t.name)}`,`К делу: ${q(t.name)}`),enabled:!0,run:un}:{label:x("Today done","День готов"),enabled:!0,run:un}}return d.phase==="callphoto"?{label:x("Take photo (F)","Фото (F)"),enabled:!0,run:oi}:d.phase==="call"?{label:x("Stay on the line","Оставаться на линии"),enabled:!0,run:()=>Mt(x("Stay on the line — the call dialogue is playing.","Оставайтесь на линии — идёт диалог звонка."))}:{label:x("Head to the phone","К телефону"),enabled:!0,run:un}}if(d.phase==="scan"){const n=qn(),e=oe("yulia");return{label:n&&Bs(e.yaw||0,dn(e,n))<.38&&Ie(e,n)<34?x("Spot Lee — that’s him!","Найти Ли — это он!"):x("Spot Lee","Найти Ли"),enabled:!0,run:qo}}return d.phase==="reunion"?(es(),{label:d.met?x("Head to the photo spot","К месту для фото"):x("Head to Lee","К Ли"),enabled:!0,run:un}):d.phase==="walkout"?{label:x("Walk out together","Выйти вместе"),enabled:!0,run:un}:{label:x("Together","Вместе"),enabled:!0,run:un}}function ct(n=!1){var f;if(!Gt)return;const e=Xo(),t=`${Cr(d.act)} — ${d.act===1?q(x("Two laptops, one game","Два ноутбука — одна игра")):d.act===2?`${q(x("Two homes","Два дома"))} · ${q(((f=rn[d.cycle-1])==null?void 0:f.title)||x("Days","Дни"))}`:q(x("One imagined arrivals hall","Один воображаемый зал прилёта"))}`,i=Lr(),s=oe(gt()),r=[t,e,d.lang,d.actor,d.sideFocus,d.act,d.phase,d.coins,JSON.stringify(d.jobProgress),d.met,i.enabled?"1":"0",q(i.label),(Mn==null?void 0:Mn.id)||"",!!us(),Math.round(s.x*2),Math.round(s.z*2),Math.round((s.yaw||0)*3),qn()?Math.round(qn().x*2):""].join("|");if(!n&&r===ht)return;ht=r,Q("#actTitle").textContent=t,Q("#objectiveText").textContent=e;const a=Q("#guideLine");a&&(a.textContent=q(Vo())+($e?q(x(" · Story mode: tap the buttons below."," · Режим истории: нажимайте кнопки ниже.")):"")),Q("#jarChip").hidden=d.act!==2,Q("#jarCount").textContent=`${d.coins}/${ts}`,Q("#jarFill").style.width=`${Yt(d.coins/ts,0,1)*100}%`;const o=Lr(),l=Q("#actionBtn");l.textContent=q(o.label),l.disabled=!o.enabled;const c=Q("#switchBtn");d.act===3?(c.disabled=!0,c.textContent=q(x("Yulia","Юлия"))):(c.disabled=d.phase==="call"||d.phase==="callphoto",c.textContent=d.act===1?d.actor==="lee"?q(x("Switch laptop: Yulia · Irkutsk","Сменить ноутбук: Юлия · Иркутск")):q(x("Switch laptop: Lee · Scotland","Сменить ноутбук: Ли · Шотландия")):d.sideFocus==="lee"?q(x("Switch to Yulia's home","Сменить на дом Юлии")):q(x("Switch to Lee's home","Сменить на дом Ли")));const h=Q("#lookHint");h.hidden=!1,h.textContent=d.act===1?q(x("Drag to look · joystick / WASD walks your avatar · Switch laptop jumps home to home · F camera (flip for selfie)","Ведите по экрану — взгляд · джойстик / WASD ведёт аватар · «Сменить ноутбук» — между домами · F — камера (селфи)")):d.act===2?d.phase==="tasks"?q(x("Walk to a prop and look at it · E does it by hand · Q switches home · F photos & selfies","Подойдите к предмету и посмотрите на него · E — действие · Q — другой дом · F — фото и селфи")):q(x("Video call — stay on the line, then photo the phone","Видеозвонок — оставайтесь на линии, затем сфотографируйте телефон")):d.phase==="scan"?q(x("Drag / arrows to look · WASD or joystick walks · Spot Lee when he is centred","Ведите по экрану / стрелки — взгляд · WASD или джойстик — ходьба · «Найти Ли», когда он по центру")):q(x("Walk Yulia — Lee will follow","Ведите Юлию — Ли пойдёт следом")),$g(),$e&&Gs()}function Xg(){const n=Q("#lookPrompt"),e=Q("#crosshair");if(!Gt||$e||hi()){n.hidden=!0,e.hidden=!0;return}e.hidden=!1;const t=Hs();Mn=t,e.classList.toggle("hot",!!t);let i="";t&&(t.kind==="job"?i=`${q(x("Interact","Действие"))} · ${q(t.label)} (${t.step+1}/${t.total})`:t.kind==="inspect"?i=`${q(t.label)} — ${q(x("E looks closer · F photographs it","E — ближе · F — сфотографировать"))}`:t.kind==="phone"?i=q(t.label):t.kind==="lee"?i=q(x("Lee — walk to him","Ли — подойдите к нему")):t.kind==="crowd"&&t.crowdId==="lee"?i=q(x("Dark jacket, battered backpack — Spot Lee","Тёмная куртка, потрёпанный рюкзак — «Найти Ли»")):t.kind==="photo"&&(i=q(t.label))),i!==Is&&(Is=i,n.textContent=i),n.hidden=!i,Yg(t)}function Yg(n){if(!qe||!qe.available||!qe.current)return;const e=qe.highlight;if(!e)return;if(!n||$e){e.visible=!1;return}e.visible=d.act!==3||n.kind!=="crowd",e.position.set(n.x,.08,n.z);const t=Ie(oe(gt()),n),s=(n.kind==="job"?1:.8)*Math.min(1,Math.max(.35,t*.45));e.scale.set(s,s,s)}function Yn(){const n=rn[d.cycle-1];return[...n.leeJobs.map(e=>({...e,side:"lee"})),...n.yuliaTasks.map(e=>({...e,side:"yulia"}))]}function qg(n){return Yn().find(e=>e.id===n)||null}function Vs(){const n=Yn().filter(e=>(d.jobProgress[e.id]||0)<e.steps);if(d.selectedJob){const e=n.find(t=>t.id===d.selectedJob);if(e)return e}return n.find(e=>e.side===d.sideFocus)||n[0]||null}function $g(){var r;const n=Q("#taskPanel"),e=d.act===2&&d.phase==="tasks"&&Gt;if(n.hidden=!e,!e){Hn="";return}const t=JSON.stringify([d.cycle,d.jobProgress,d.sideFocus,d.selectedJob,d.lang,d.coins]);if(t===Hn)return;Hn=t;const i=rn[d.cycle-1];Q("#taskPanelTitle").textContent=q(i.title),Q("#taskSideLabel").textContent=d.sideFocus==="lee"?q(x("Lee · Scotland","Ли · Шотландия")):q(x("Yulia · Irkutsk","Юлия · Иркутск"));const s=Q("#taskList");s.innerHTML="";for(const a of Yn()){const o=d.jobProgress[a.id]||0,l=document.createElement("button");l.type="button",l.className=(o>=a.steps?"done ":"")+((d.selectedJob||((r=Vs())==null?void 0:r.id))===a.id?"focused":""),l.innerHTML=`<span>${o>=a.steps?"✓ ":""}${q(a.name)}</span><span class="task-prog">${o}/${a.steps}${a.side==="lee"?" · +"+a.coins:""}</span>`,l.disabled=o>=a.steps,l.addEventListener("click",()=>{d.sideFocus=a.side,d.selectedJob=a.id,Hn="",ht="",ct(!0)}),s.appendChild(l)}}function xo(){if(d.phase!=="mischief")return;const n=!d.flags.decoy,e=n?"yulia":"lee",t=n?j.yuliaFlag:j.leeFlag;if(!$e&&d.actor!==e){_s(),Mt(n?x("Yulia’s laptop in Irkutsk — now ring the decoy bell.","Ноутбук Юлии в Иркутске — теперь нажмите колокольчик-приманку."):x("Lee’s laptop in Scotland — now launch the raid.","Ноутбук Ли в Шотландии — теперь начинайте рейд."));return}if(!$e&&Ie(oe(e),t)>=2.2){kn(oe(e),t.x,t.z),Mt(x("Turned you toward the team move. Walk up, then press the big button.","Развернули к командному ходу. Подойдите и нажмите большую кнопку."));return}n?(d.flags.decoy=!0,it(),Cn([ft("Y","Decoy bell on my laptop — Irkutsk side. The gremlins are chasing my very convincing empty biscuit tin.","Колокольчик-приманка на моём ноутбуке — сторона Иркутска. Озорники гонятся за моей очень убедительной пустой коробкой из-под печенья.",x("Yulia · Little Bear — Irkutsk laptop","Юлия · Медвежонок — ноутбук в Иркутске")),ft("L","I can see them turn on my screen. Scotland squad, wait for it…","Вижу, как они разворачиваются у меня на экране. Отряд Шотландии, ждём…",x("Lee · Highlander — Scotland laptop","Ли · Горец — ноутбук в Шотландии"))],()=>{ht="",ct(!0)})):(d.flags.raid=!0,it(),Cn([ft("L","Raid launched from my laptop! We stole the biscuit cart and left the gremlins a strongly worded note.","Рейд с моего ноутбука начался! Увели тележку с печеньем и оставили озорникам строгое письмо.",x("Lee · Highlander — Scotland laptop","Ли · Горец — ноутбук в Шотландии")),ft("Y","Perfect teamwork, Highlander. I distracted them eight hours ahead; you stole imaginary biscuits right on cue.","Идеальная командная работа, Горец. Я отвлекла их на восемь часов вперёд, а ты вовремя украл воображаемое печенье.",x("Yulia · Little Bear — Irkutsk laptop","Юлия · Медвежонок — ноутбук в Иркутске")),ft("N","Two separate laptops, one perfectly timed bit of harmless havoc. The shield combo is ready.","Два разных ноутбука — один идеально рассчитанный безобидный бедлам. Теперь готово комбо щитов.")],()=>{d.phase="combo",Gr("biscuit-raid-note"),it(),ht="",ct(!0)}))}function Ah(){Ie(oe("lee"),j.centre)<2.2&&Ie(oe("yulia"),j.centre)<2.2&&(oe("lee").yaw=dn(oe("lee"),oe("yulia"))+Math.PI,oe("yulia").yaw=dn(oe("yulia"),oe("lee"))+Math.PI,Cn(Gh(),()=>{d.phase="march",d.flags.centre=!0,Gr("twin-shields"),it(),ht="",ct(!0),Mt(x("Twin peace shields raised. March!","Подняты парные щиты мира. Марш!"))}))}function Rh(){Pt()||(d.phase==="muster"?(d.flags.leeFlag=Ie(oe("lee"),j.leeFlag)<2.2,d.flags.yuliaFlag=Ie(oe("yulia"),j.yuliaFlag)<2.2,d.flags.leeFlag&&d.flags.yuliaFlag&&!d.flags.comboIntro&&(d.flags.comboIntro=!0,it(),Cn([ft("N","Both flags are up — on two distant laptops. Lee’s avatar and Yulia’s avatar are teammates in the same game, and the centre circle is next.","Оба флага подняты — на двух далёких ноутбуках. Аватар Ли и аватар Юлии — одна команда в одной игре, дальше центральный круг."),ft("Y","Before the shield combo: I ring a decoy on my Irkutsk laptop, then you raid from Scotland. Ready, Highlander?","Перед комбо щитов: я включу приманку на ноутбуке в Иркутске, потом ты устроишь рейд из Шотландии. Готов, Горец?",x("Yulia · Little Bear — Irkutsk laptop","Юлия · Медвежонок — ноутбук в Иркутске"))],()=>{d.phase="mischief",ht="",ct(!0)}))):d.phase==="march"&&Ie(oe("lee"),j.gateLee)<2.2&&Ie(oe("yulia"),j.gateYulia)<2.2&&!d.flags.gate&&(d.flags.gate=!0,it(),Cn(Wh(),()=>{bh(x("ACT I COMPLETE","АКТ I ЗАВЕРШЁН"),x("Log off together — then ordinary days","Выйти из игры вместе — затем обычные дни"),x("They logged off laughing: two laptops dark, two homes awake to very different hours. Screens off now — the real jobs, coins and calls begin.","Они вышли из игры, смеясь: два ноутбука погасли, а два дома бодрствуют в очень разные часы. Теперь экраны выключены — начинаются настоящие дела, монеты и звонки."),x("Keepsake: twin peace shields.","Сувенир: парные щиты мира."),x("Begin Act II","Начать Акт II"),()=>Qg())})))}function jg(n){for(const e of["lee","yulia"]){const t=oe(e),i={x:-Math.sin(t.yaw||0),z:-Math.cos(t.yaw||0)},s={x:Math.cos(t.yaw||0),z:-Math.sin(t.yaw||0)},r=[[-.9,1.4],[.9,1.4],[-.5,2.3],[.5,2.3]];d["followers_"+e]=d["followers_"+e]||r.map(([a,o])=>({x:t.x-i.x*o+s.x*a,z:t.z-i.z*o+s.z*a})),d["followers_"+e].forEach((a,o)=>{const l=t.x-i.x*r[o][1]+s.x*r[o][0],c=t.z-i.z*r[o][1]+s.z*r[o][0],h=1-Math.exp(-n*7);a.x=Ri(a.x,l,h),a.z=Ri(a.z,c,h)})}for(const e of d.gremlins){let t=0,i=0;if(d.phase==="mischief"&&d.flags.decoy&&!d.flags.raid){const s=j.yuliaFlag.x-e.x,r=j.yuliaFlag.z-e.z,a=Math.hypot(s,r)||1;t=s/a*2.1,i=r/a*2.1}else for(const s of["lee","yulia"]){const r=oe(s),a=e.x-r.x,o=e.z-r.z,l=Math.hypot(a,o);l<4&&l>.01&&(t+=a/l*2.6,i+=o/l*2.6)}e.x=Yt(e.x+(t+Math.sin(performance.now()/900+e.seed)*.5)*n,Rs.x[0],Rs.x[1]),e.z=Yt(e.z+(i+Math.cos(performance.now()/1100+e.seed)*.5)*n,Rs.z[0],Rs.z[1])}Rh()}function Ds(n){const e=qg(n);if(!e)return;const t=d.jobProgress[n]||0;if(t>=e.steps)return;const i=t+1;if(d.jobProgress[n]=i,d.selectedJob=n,d.sideFocus=e.side,n==="garland"&&(d.garlandPresses=i),i<e.steps){const s={garland:[x("One section first. Biscuits can wait — glow is sacred.","Сначала один участок. Печенье подождёт — свет святое."),x("Second section lit. The whole street is pretending it is not cold.","Второй участок горит. Вся улица делает вид, что не холодно."),x("Third section lit. Sacred glow: nearly official.","Третий участок горит. Святое свечение почти официально.")][i-1],soup:[x("Stir one. Confidently wrong.","Помешать раз. Уверенно и неправильно."),x("Stir two. Still wrong, now officially soup.","Помешать два. Всё ещё неправильно — теперь официально суп.")][i-1]}[n];Mt(s||x("Done — keep going.","Готово — продолжайте."))}else ko(q(e.done)),e.side==="lee"&&(d.coins+=e.coins,d.coins>=ts&&An("jar")),n==="garland"&&An("garland"),n==="soup"&&An("stay");it(),ht="",ct(!0),Jg()}function Kg(){return Yn().every(n=>(d.jobProgress[n.id]||0)>=n.steps)}function Ch(){Cn(Xh(rn[d.cycle-1].id),()=>{rn[d.cycle-1].id==="c1"&&An("kitten"),rn[d.cycle-1].id==="c2"&&Fo&&An("phrase"),rn[d.cycle-1].id==="c3"&&An("stay"),d.phase="callphoto",it(),ht="",ct(!0),Mt(x("Look at the propped phone in either home, then Take photo.","Посмотрите на телефон на подставке в любом доме, затем «Фото»."))})}function Jg(){d.act!==2||d.phase!=="tasks"||!Kg()||(d.phase="call",d.selectedJob=null,it(),ht="",ct(!0),Ch())}function Zg(){const n=rn[d.cycle-1],e=Yh(n.id),t=d.cycle>=rn.length;bh(x("DAY WRITTEN","ДЕНЬ ЗАПИСАН"),e.title,e.text,e.keepsake,t?x("Begin Act III — arrivals","Начать Акт III — прилёт"):x("Next day","Следующий день"),()=>{if(t){i_();return}d.cycle++,d.phase="tasks",d.selectedJob=null,d.sideFocus="lee",d.poses.lee={...Io},d.poses.yulia={...Do},it(),ht="",ct(!0),Mt(x("A new ordinary day. The jar believes in you.","Новый обычный день. Банка в вас верит."))})}function Qg(){d.act=2,d.phase="intro2",d.cycle=d.cycle||1,d.jobProgress||(d.jobProgress={}),d.poses.lee={...Io},d.poses.yulia={...Do},d.sideFocus=d.sideFocus||"lee",Ii.setAct(2),it(),ht="",Hn="",ct(!0),Cn(Mc(),()=>{An("clocks"),d.phase="tasks",it(),ht="",ct(!0)})}const dc=[x("a traveller in a grey coat pulling a small suitcase","путешественник в сером пальто с маленьким чемоданом"),x("a traveller in a blue jacket and a red hat","путешественник в синей куртке и красной шапке"),x("a traveller in a green coat with a tote bag","путешественник в зелёном пальто с сумкой"),x("a traveller in a plum coat, scarf flying","путешественник в сливовом пальто, шарф развевается"),x("a traveller in a mustard coat with a shopping bag","путешественник в горчичном пальто с пакетом"),x("a traveller in navy with a yellow beanie","путешественник в тёмно-синем и жёлтой шапке"),x("a traveller in brown, carrying flowers","путешественник в коричневом, с букетом"),x("a traveller in teal with a rolling case","путешественник в бирюзовом, с чемоданом на колёсах")];function Yo(){const n=[-11,-8.5,-6.2,-4.2],e=[];for(let t=0;t<15;t++){const i=t%n.length;e.push({id:"crowd"+t,x:-18+t*7.3%36,z:n[i],lane:i,speed:(i%2?-1:1)*(.7+t%4*.18),desc:dc[t%dc.length]})}return e.push({id:"lee",x:-9,z:-6.2,lane:2,speed:1.05,desc:x("dark jacket, battered backpack with a tape patch","тёмная куртка, потрёпанный рюкзак с заплаткой")}),e}function qn(){return(d.crowd||[]).find(n=>n.id==="lee")||null}function e_(){const n=d.leePos||qn();return n?Bs(oe("yulia").yaw||0,dn(oe("yulia"),n)):99}function qo(){if(d.act!==3||d.phase!=="scan")return;const n=qn();if(!n)return;const e=oe("yulia"),t=Ie(e,n);Bs(e.yaw||0,dn(e,n))<.38&&t<34?(d.leePos={x:n.x,z:n.z},d.leeWaving=!0,d.met=!1,Cn(qh(),()=>{d.phase="reunion",it(),ht="",ct(!0),Mt(x("He turned around. Walk through the barrier gap to him.","Он обернулся. Идите через проход в ограждении к нему."))})):Mt(x("Not him yet — dark jacket, battered backpack with a tape patch. Sweep slowly.","Ещё не он — тёмная куртка, потрёпанный рюкзак с заплаткой. Смотрите медленно."))}function t_(){d.phase="walkout",d.walkT=0,An("walkout"),Gr("walkout"),it(),ht="",ct(!0)}function n_(){if(Ar)return;Ar=!0;const n=$h();hs(q(n.title),`<p>${q(n.text)}</p><p class="keepsake-line">${q(x("Keepsakes: twin peace shields · China Savings Jar · the framed supervisor photo, beside today’s live kitten.","Сувениры: парные щиты мира · Банка на Китай · фото смотрительницы в рамке рядом с сегодняшним живым котёнком."))}</p><div class="menu-buttons"><button id="endClose" type="button">${q(x("The End (imagined)","Конец (воображаемо)"))}</button></div>`),Q("#endClose").addEventListener("click",ji)}function fc(n){const e=oe("yulia");if(d.phase==="scan"){for(const t of d.crowd||[])t.x+=t.speed*n,t.x<-21&&(t.x=21),t.x>21&&(t.x=-21);return}if(d.phase==="reunion"&&d.leePos){const t=Yt(d.leePos.x,-1.2,1.2),i=-1.4,s=1-Math.exp(-n*1.1);d.leePos.x=Ri(d.leePos.x,t,s),d.leePos.z=Ri(d.leePos.z,i,s),!d.met&&Ie(e,d.leePos)<2.2&&(d.met=!0,it(),ht="",Mt(x("No screens now. Walk together to the glowing doors spot.","Теперь без экранов. Идите вместе к светящемуся месту у дверей.")))}if(d.phase==="walkout"){if(d.walkT+=n,e.z=Math.max(Vr.z[0],e.z-1.55*n),d.leePos){const t=1-Math.exp(-n*4);d.leePos.x=Ri(d.leePos.x,e.x+.95,t),d.leePos.z=Ri(d.leePos.z,e.z,t)}(e.z<=-12.7||d.walkT>9)&&(d.phase="done",it(),ht="",ct(!0),n_())}}function i_(){d.act=3,d.phase="scan",d.poses.yulia={...ah},d.crowd=Yo(),d.leePos=null,d.leeWaving=!1,d.met=!1,d.scanLook=-1,d.walkT=0,Ii.setAct(3),it(),ht="",ct(!0),Mt(x("Beijing arrivals — imagined. Find the battered backpack.","Прилёт в Пекин — воображаемо. Найдите потрёпанный рюкзак."))}function Ir(n){return qe&&qe.scenes[n]?qe.scenes[n].refs:null}function pc(n,e,t){n&&(n.position.set(e.x,0,e.z),n.rotation.y=(e.yaw??0)+Math.PI)}function s_(n,e){const t=Ir("act1");if(!t)return;const i=oe("lee"),s=oe("yulia"),r=oe(gt());pc(t.leeLeader,i),t.leeLeader.visible=d.actor!=="lee"&&Ie(r,i)>1.5,pc(t.yuliaLeader,s),t.yuliaLeader.visible=d.actor!=="yulia"&&Ie(r,s)>1.5;const a=[[-.9,1.4],[.9,1.4],[-.5,2.3],[.5,2.3]];for(const[c,h]of[["lee",t.leeFollowers],["yulia",t.yuliaFollowers]]){const f=oe(c),p=d["followers_"+c]||a.map(([m,_])=>({x:f.x+m,z:f.z+_}));h.forEach((m,_)=>{p[_]&&(m.position.set(p[_].x,Math.abs(Math.sin(e*6+_*1.7+(c==="lee"?0:2)))*.05,p[_].z),m.rotation.y=(f.yaw||0)+Math.PI)})}(d.gremlins||[]).forEach((c,h)=>{const f=t.gremlins[h];f&&f.position.set(c.x,Math.abs(Math.sin(e*3.2+h*1.8))*.18,c.z)});const o=1+Math.sin(e*3)*.08;if(t.rings){const c=d.phase==="muster";t.rings.leeFlag.visible=c,t.rings.yuliaFlag.visible=c,t.rings.gateLee.visible=d.phase==="march",t.rings.gateYulia.visible=d.phase==="march";for(const h of Object.values(t.rings))h.visible&&h.scale.set(o,o,o)}if(t.centreRing){t.centreRing.visible=d.phase==="combo"||d.phase==="muster";const c=1+Math.sin(e*2.4)*.05;t.centreRing.scale.set(c,c,c)}const l=d.phase==="mischief";t.decoyBell&&(t.decoyBell.visible=l,t.decoyBell.rotation.z=d.flags.decoy?Math.sin(e*18)*.16:0),t.biscuitCart&&(t.biscuitCart.visible=l,t.biscuitCart.position.x=Ri(t.biscuitCart.position.x,d.flags.raid?j.leeFlag.x+1.2:j.leeFlag.x-2.2,1-Math.exp(-n*2.5))),t.gateShields&&t.gateShields.forEach((c,h)=>{c.rotation.z=Math.sin(e*1.4+h*2)*.08}),t.leeFlag&&(t.leeFlag.rotation.z=Math.sin(e*2)*.03),t.yuliaFlag&&(t.yuliaFlag.rotation.z=Math.cos(e*2)*.03)}function r_(n){const e=Ir("lee");if(e){const i=Yt(d.coins/ts,.05,1);e.jarCoins&&(e.jarCoins.scale.y=i,e.jarCoins.position.y=.02+.2*i),e.lampShade&&(e.lampShade.material.emissiveIntensity=(d.jobProgress.lamp||0)>=4?.85:.35),e.spoon&&(e.spoon.rotation.z=-.5+Math.sin(n*(d.jobProgress.soup?3:.8))*.12),mc(e,"lee")}const t=Ir("yulia");if(t){t.kitten&&(t.kitten.rotation.y=.3+Math.sin(n*.9)*.12,t.kitten.position.y=.92+Math.abs(Math.sin(n*1.3))*.015,t.kitten.userData.tail&&(t.kitten.userData.tail.rotation.z=-.8+Math.sin(n*2.2)*.25));const i=d.jobProgress.garland||0;if(t.garlandBulbs){const s=Math.round(i/3*t.garlandBulbs.length);t.garlandBulbs.forEach((r,a)=>{const o=a<s;r.material.emissive.setHex(o?a%3===0?13392437:a%3===1?13408814:5081677:0),r.material.emissiveIntensity=o?1.4:0,r.material.color.setHex(o?16767392:9413560)})}mc(t,"yulia")}}function mc(n,e){var r,a;if(!((a=(r=n.desk)==null?void 0:r.userData)!=null&&a.screen))return;const t=d.phase==="call"||d.phase==="callphoto"?"call":"idle",i=e+t;if(n._phoneKey===i)return;n._phoneKey=i;const s=e==="lee"?"yulia":"lee";n.desk.userData.screen.material.map=a_(s,t),n.desk.userData.screen.material.needsUpdate=!0}const Ra={};function a_(n,e){const t=n+e;return Ra[t]||(Ra[t]=cs(n,e)),Ra[t]}function o_(n){const e=Ir("airport");if(e){if((d.crowd||[]).forEach((t,i)=>{const s=e.crowd[i];if(s){if(t.id==="lee"&&d.phase!=="scan"){s.visible=!1;return}s.visible=!0,s.position.set(t.x,Math.abs(Math.sin(n*5+i))*.04,t.z),s.rotation.y=t.speed>=0?Math.PI/2:-Math.PI/2}}),e.lee)if(d.leePos){e.lee.visible=!0,e.lee.position.set(d.leePos.x,0,d.leePos.z),e.lee.rotation.y=d.phase==="walkout"?Math.PI:0;const t=e.lee.userData.parts;t!=null&&t.armL&&(t.armL.rotation.z=d.leeWaving?2.5:.16,t.armL.position.set(d.leeWaving?-.42:-.34,d.leeWaving?1.52:1.08,0))}else if(d.phase==="scan"){const t=qn();t&&(e.lee.visible=!0,e.lee.position.set(t.x,Math.abs(Math.sin(n*5))*.04,t.z),e.lee.rotation.y=Math.PI/2)}else e.lee.visible=!1;if(e.yuliaVenue&&(d.phase==="reunion"&&d.met&&d.leePos?(e.yuliaVenue.visible=!0,e.yuliaVenue.position.set(d.leePos.x-.85,0,d.leePos.z+.25),e.yuliaVenue.rotation.y=0):e.yuliaVenue.visible=!1),e.spotRing){const t=1+Math.sin(n*3)*.07;e.spotRing.scale.set(t,t,t),e.spotRing.visible=d.phase==="reunion"}e.doors&&e.doors.forEach(t=>{const i=d.phase==="walkout"||d.phase==="done"?.85:.12;t.children[0]&&(t.children[0].position.x=-.68-i),t.children[1]&&(t.children[1].position.x=.68+i)})}}function $o(){Gt=!0,Q("#menuOverlay").hidden=!0,Q("#hud").hidden=!1,Q("#controls").hidden=$e,Q("#fallback").hidden=!$e,pi.style.display=$e?"none":"block",Ii.setAct(d.act),d.musicOn&&Ii.start(d.act),!$e&&(qe!=null&&qe.available)&&qe.resize(innerWidth,innerHeight),l_(),ht="",ct(!0),$e&&Gs(!0)}function l_(){d.act===1?d.phase==="intro"?(d.talked.act1Intro=!0,Cn(Vh(),()=>{d.phase="muster",it(),ht="",ct(!0)})):d.phase==="muster"&&d.flags.comboIntro?d.flags.comboIntro=!1:d.phase==="march"&&d.flags.gate&&(d.flags.gate=!1):d.act===2?d.phase==="intro2"?Cn(Mc(),()=>{An("clocks"),d.phase="tasks",it(),ht="",ct(!0)}):d.phase==="call"&&Ch():d.act===3&&d.phase==="scan"&&d.leePos&&(d.leePos=null,d.leeWaving=!1)}function Ph(){const n=d.lang||"en";d=wr(n),Ar=!1,ht="",Hn="",Qi="",Is="",_o="",it(),$o()}function c_(){const n=Oo();n&&(d=n),Ar=d.phase==="done",d.act===3&&d.phase==="scan"&&!(d.crowd||[]).length&&(d.crowd=Yo()),$o()}function jo(){d.musicOn=!d.musicOn,Ii.setOn(d.musicOn),d.musicOn&&Ii.start(d.act),gh(),it()}function Ko(n){$e=n,n===!1&&(!qe||!qe.available)&&($e=!0),Q("#controls").hidden=$e||!Gt,Q("#fallback").hidden=!$e||!Gt,pi.style.display=$e?"none":"block",Qi="",Hn="",$e?Gs(!0):(qe!=null&&qe.available&&qe.resize(innerWidth,innerHeight),ct(!0))}function _s(){if(d.act===1)d.actor=d.actor==="lee"?"yulia":"lee";else if(d.act===2)d.sideFocus=d.sideFocus==="lee"?"yulia":"lee",d.selectedJob=null;else return;Mn=null,Is="",ht="",Hn="",ct(!0)}function gc(n,e){const t=oe(n);t.x=e.x,t.z=e.z,t.yaw=0,t.pitch=-.04,d.actor=n,Rh(),it(),ht="",ct(!0)}function Gs(n=!1){if(!$e||!Gt)return;const e=JSON.stringify([d.act,d.phase,d.lang,d.actor,d.sideFocus,d.cycle,d.jobProgress,d.coins,d.met,d.scanLook,d.flags,Pt(),Math.round(oe("yulia").x*10),Math.round(oe("lee").x*10),Math.round(oe("yulia").z*10),!!us()]);if(!n&&e===Qi)return;Qi=e,Q("#fallbackTitle").textContent=`${Cr(d.act)}`,Q("#fallbackObjective").textContent=Xo();const t=Q("#fallbackActions");t.innerHTML="";const i=document.createElement("div");i.className="fb-note",i.id="fbNote";let s=`${q(Vo())}. ${Go()}`;if(d.act===1&&(s+=" "+q(x("Inside the game on screen: Lee plays from Scotland, Yulia from Irkutsk. Switch laptop = jump to the other home.","Внутри игры на экране: Ли играет из Шотландии, Юлия — из Иркутска. «Сменить ноутбук» — перейти в другой дом."))),d.act===2&&d.phase==="tasks"){const o=Yn().filter(c=>(d.jobProgress[c.id]||0)>=c.steps).map(c=>q(c.name));o.length&&(s+=" "+q(x(`Done today: ${o.join(" · ")}.`,`Готово сегодня: ${o.join(" · ")}.`))),Vs()&&(s+=" "+q(x("Tap “Next step” once per press — repeat until it disappears. Lee’s jobs earn coins; Yulia’s jobs tend her home.","Нажимайте «Следующий шаг» по одному разу — повторяйте, пока не исчезнет. Работы Ли дают монеты; Юлии — ведут дом.")))}if(d.act===3&&d.phase==="scan"){const o=d.crowd||[],l=d.scanLook>=0&&o[d.scanLook]||null;l?l.id==="lee"?s+=" "+q(x("That one is Lee — dark jacket, battered backpack! Tap Spot Lee now.","Вот он, Ли — тёмная куртка, потрёпанный рюкзак! Нажмите «Найти Ли» сейчас.")):s+=" "+q(x(`Looking at ${q(l.desc||x("a traveller","путешественник"))} — not Lee. Keep sweeping.`,`Смотрите на: ${q(l.desc||x("путешественник","путешественник"))} — не Ли. Продолжайте осматривать.`)):s+=" "+q(x("Tap “Sweep the crowd” to look at the next traveller — it describes each one.","Нажимайте «Осмотреть толпу», чтобы посмотреть на следующего — каждый будет описан."))}d.act===1&&d.phase==="mischief"&&(s+=" "+q(d.flags.decoy?x("Yulia’s decoy is active on the Irkutsk laptop. Now press Lee’s Scotland raid button — no timer.","Приманка Юлии на ноутбуке в Иркутске работает. Теперь нажмите кнопку рейда Ли в Шотландии — таймера нет."):x("Remote teamwork: Yulia rings the decoy from Irkutsk; then Lee launches the raid from Scotland. Switch between laptops. No timer.","Командная игра на расстоянии: Юлия включает приманку из Иркутска, затем Ли начинает рейд из Шотландии. Переключайтесь между ноутбуками. Таймера нет."))),d.act===1&&d.phase==="combo"&&!(Ie(oe("lee"),j.centre)<2.2&&Ie(oe("yulia"),j.centre)<2.2)&&(s+=" "+q(x("Shield combo unlocks when both squads are standing in the centre circle.","«Комбо щитов» откроется, когда оба отряда будут стоять в центральном круге."))),i.textContent=s,t.appendChild(i);const r=(o,l,c=!1)=>{const h=document.createElement("button");return h.type="button",h.textContent=q(o),h.disabled=c,h.addEventListener("click",()=>{l()}),t.appendChild(h),h},a=us();if(d.act===1)if(d.phase==="mischief")r(d.flags.decoy?x("✓ Yulia rings decoy bell — Irkutsk laptop","✓ Юлия нажала приманку — ноутбук в Иркутске"):x("Yulia · Irkutsk laptop: ring the decoy bell","Юлия · ноутбук в Иркутске: нажать колокольчик-приманку"),()=>{d.actor="yulia",xo()},Pt()||d.flags.decoy),r(d.flags.raid?x("✓ Lee launches biscuit-cart raid — Scotland laptop","✓ Ли начал рейд на тележку — ноутбук в Шотландии"):x("Lee · Scotland laptop: launch the biscuit-cart raid","Ли · ноутбук в Шотландии: начать рейд на тележку с печеньем"),()=>{if(!d.flags.decoy){Mt(x("First let Yulia ring her decoy bell.","Сначала пусть Юлия нажмёт колокольчик-приманку."));return}d.actor="lee",xo()},Pt()||!d.flags.decoy||d.flags.raid),r(x("Continue to shield combo","Перейти к комбо щитов"),()=>{d.flags.raid&&(d.phase="combo"),ct(!0)},Pt()||!d.flags.raid),r(x("Take photo","Сделать фото"),()=>oi(),Pt());else{const o=d.phase==="muster"?{lee:j.leeFlag,yulia:j.yuliaFlag}:d.phase==="combo"?{lee:j.centre,yulia:j.centre}:{lee:j.gateLee,yulia:j.gateYulia},l=d.phase==="muster"?[x("Walk Lee squad to his flag — Lee’s laptop (Scotland)","Отряд Ли — к его флагу — ноутбук Ли (Шотландия)"),x("Walk Yulia squad to her flag — Yulia’s laptop (Irkutsk)","Отряд Юлии — к её флагу — ноутбук Юлии (Иркутск)")]:d.phase==="combo"?[x("Stand Lee back to back in the centre — Lee’s avatar","Ли — спина к спине в центр — аватар Ли"),x("Stand Yulia back to back in the centre — Yulia’s avatar","Юлия — спина к спине в центр — аватар Юлии")]:[x("March Lee to the peace gate — in the game","Ли — к мирным воротам — в игре"),x("March Yulia to the peace gate — в игре","Юлия — к мирным воротам — в игре")],c=Ie(oe("lee"),o.lee)<2.2,h=Ie(oe("yulia"),o.yulia)<2.2;r(c?x(l[0].en+" ✓",l[0].ru+" ✓"):l[0],()=>gc("lee",o.lee),Pt()||c),r(h?x(l[1].en+" ✓",l[1].ru+" ✓"):l[1],()=>gc("yulia",o.yulia),Pt()||h),r(x("Shield combo","Комбо щитов"),()=>Ah(),!(d.phase==="combo"&&Ie(oe("lee"),j.centre)<2.2&&Ie(oe("yulia"),j.centre)<2.2)||Pt()),r(x("Take the shore photo","Сделать фото берега"),()=>{oe(d.actor).x=j.river.x,oe(d.actor).z=j.river.z,oi()},Pt())}else if(d.act===2){if(d.phase==="tasks")for(const o of Yn()){const l=d.jobProgress[o.id]||0;l>=o.steps||r(x(`Next step: ${q(o.name)} (${l}/${o.steps})`,`Следующий шаг: ${q(o.name)} (${l}/${o.steps})`),()=>{d.sideFocus=o.side,Ds(o.id)},Pt())}d.phase==="callphoto"&&r(x("Take the call photo","Сделать фото звонка"),()=>oi(),Pt())}else if(d.act===3)if(d.phase==="scan"){const o=d.scanLook>=0&&(d.crowd||[])[d.scanLook]||null;r(x(`Sweep the crowd (look closer) — traveller ${Math.max(0,d.scanLook+1)}/${(d.crowd||[]).length}`,`Осмотреть толпу (ближе) — путешественник ${Math.max(0,d.scanLook+1)}/${(d.crowd||[]).length}`),()=>{const l=d.crowd||[];d.scanLook=((d.scanLook+1)%l.length+l.length)%l.length;const c=l[d.scanLook];if(c){const h=oe("yulia");h.yaw=dn(h,c),h.pitch=-.03}Qi="",Gs(!0)},Pt()),r(o&&o.id==="lee"?x("Spot Lee — that’s him!","Найти Ли — это он!"):x("Spot Lee","Найти Ли"),()=>qo(),Pt())}else d.phase==="reunion"?(r(x("Walk Yulia to Lee","Довести Юлию до Ли"),()=>{d.leePos&&(oe("yulia").x=d.leePos.x,oe("yulia").z=d.leePos.z+1.6,oe("yulia").yaw=Math.PI),d.met=!0,it(),ht="",ct(!0)},Pt()||d.met),r(x("Walk together to the photo spot","Идти вместе к месту для фото"),()=>{oe("yulia").x=Wn.x,oe("yulia").z=Wn.z,d.met=!0,it(),ht="",ct(!0)},Pt()||!d.met)):d.phase==="walkout"&&r(x("Finish the walk-out","Завершить выход"),()=>{oe("yulia").z=Vr.z[0]+.4},!1);r(a?x("Take photo","Сделать фото"):x("Take photo (selfie works anywhere)","Фото (селфи — где угодно)"),()=>oi(),Pt()),r(d.sideFocus==="lee"?x("Switch to Yulia","Переключить на Юлию"):x("Switch to Lee","Переключить на Ли"),()=>_s(),d.act===3||Pt())}function hi(){return!Gt||!Q("#menuOverlay").hidden||!Q("#panelOverlay").hidden||!Q("#completeOverlay").hidden||!Q("#photoOverlay").hidden||Pt()}function h_(){let n=0,e=0;an.has("KeyW")&&(n+=1),an.has("KeyS")&&(n-=1),an.has("KeyD")&&(e+=1),an.has("KeyA")&&(e-=1);const t=-Tn.y,i=Tn.x;let s=Yt(n+t,-1,1),r=Yt(e+i,-1,1);const a=Math.hypot(s,r);return a>1&&(s/=a,r/=a),{f:s,s:r}}function u_(n){const e=oe(gt());an.has("ArrowLeft")&&(e.yaw+=1.9*n),an.has("ArrowRight")&&(e.yaw-=1.9*n),an.has("ArrowUp")&&(e.pitch=Yt((e.pitch||0)+1.2*n,-.95,.95)),an.has("ArrowDown")&&(e.pitch=Yt((e.pitch||0)-1.2*n,-.95,.95));const{f:t,s:i}=h_();if(!t&&!i)return;const s=d.act===1?4.3:d.act===2?2.7:3.4,r=-Math.sin(e.yaw||0),a=-Math.cos(e.yaw||0),o=Math.cos(e.yaw||0),l=-Math.sin(e.yaw||0);e.x+=(r*t+o*i)*s*n,e.z+=(a*t+l*i)*s*n,ph(e)}let _c=performance.now();function Lh(n){requestAnimationFrame(Lh);const e=Math.min(.05,(n-_c)/1e3);_c=n;const t=n/1e3;if(Gt&&!hi()&&!$e){if(d.act!==3||d.phase!=="walkout")u_(e);else{const s=oe("yulia");an.has("ArrowLeft")&&(s.yaw+=1.9*e),an.has("ArrowRight")&&(s.yaw-=1.9*e)}d.act===1?jg(e):d.act===3?fc(e):d.act}if($e&&d.act===3&&d.phase==="walkout"&&!hi()&&fc(e),!$e&&qe&&qe.available){const s=Wr(),r=oe(gt());qe.setLook(r,r.yaw||0,r.pitch||0);const a=gt()+"|"+(d.phase==="call"||d.phase==="callphoto"?"call":"idle")+"|"+d.act;a!==_o&&(_o=a,qe.setViewmodelWho(gt(),d.phase==="call"||d.phase==="callphoto"?"call":"idle")),d.act===1?s_(e,t):d.act===2?r_(t):o_(t),qe.render(s),Xg()}Gt&&!hi()?ct():Gt&&$e&&Gs()}function Ih(){qe&&qe.available&&qe.resize(innerWidth,innerHeight)}addEventListener("resize",Ih);const ds=Q("#stick"),Dh=Q("#stickKnob");function Uh(n){const e=ds.getBoundingClientRect();let t=(n.clientX-(e.left+e.width/2))/(e.width/2),i=(n.clientY-(e.top+e.height/2))/(e.height/2);const s=Math.hypot(t,i);s>1&&(t/=s,i/=s),Tn.x=t,Tn.y=i,Dh.style.transform=`translate(${t*26}px,${i*26}px)`}ds.addEventListener("pointerdown",n=>{Tn.id=n.pointerId,ds.setPointerCapture(n.pointerId),Uh(n)});ds.addEventListener("pointermove",n=>{Tn.id===n.pointerId&&Uh(n)});const Nh=n=>{Tn.id===n.pointerId&&(Tn.id=null,Tn.x=0,Tn.y=0,Dh.style.transform="")};ds.addEventListener("pointerup",Nh);ds.addEventListener("pointercancel",Nh);pi.addEventListener("pointerdown",n=>{if(!(hi()||$e)){d.musicOn&&Ii.start(d.act),tn={id:n.pointerId,x:n.clientX,y:n.clientY,moved:0,t:performance.now()};try{pi.setPointerCapture(n.pointerId)}catch{}}});pi.addEventListener("pointermove",n=>{if(!tn||tn.id!==n.pointerId)return;const e=n.clientX-tn.x,t=n.clientY-tn.y;tn.x=n.clientX,tn.y=n.clientY,tn.moved+=Math.abs(e)+Math.abs(t);const i=oe(gt());i.yaw=(i.yaw||0)-e*.005,i.pitch=Yt((i.pitch||0)-t*.004,-.95,.95)});const Fh=n=>{if(!tn||tn.id!==n.pointerId)return;const e=tn.moved<12&&performance.now()-tn.t<450;tn=null,e&&Gt&&!hi()&&!$e&&Ho()};pi.addEventListener("pointerup",Fh);pi.addEventListener("pointercancel",Fh);addEventListener("keydown",n=>{if(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(n.code)&&Gt&&!hi()&&n.preventDefault(),an.add(n.code),!n.repeat){if(!Q("#photoOverlay").hidden&&n.code==="Escape"){Et=null,Q("#photoOverlay").hidden=!0;return}if(Pt()){(n.code==="Enter"||n.code==="Space")&&!Q("#dialogueNext").hidden&&document.activeElement===document.body&&yh();return}if(!hi())if(n.code==="Space"||n.code==="KeyE"){n.preventDefault();const t=Lr();t.enabled?t.run():Ho()}else n.code==="KeyQ"||n.code==="Tab"?(n.code==="Tab"&&n.preventDefault(),_s()):n.code==="KeyF"?oi():n.code==="KeyM"&&jo()}});addEventListener("keyup",n=>an.delete(n.code));addEventListener("blur",()=>an.clear());document.addEventListener("visibilitychange",()=>{document.hidden&&it()});Q("#newBtn").addEventListener("click",()=>{Ph()});Q("#continueBtn").addEventListener("click",()=>{c_()});Q("#storyModeBtn").addEventListener("click",()=>{Ko(!0),Gt?Q("#menuOverlay").hidden=!0:(Gt=!0,$o())});Q("#howBtn").addEventListener("click",()=>{const n=Q("#howPanel");n.hidden=!n.hidden});Q("#menuListBtn").addEventListener("click",Mh);Q("#menuAlbumBtn").addEventListener("click",Sh);Q("#listBtn").addEventListener("click",Mh);Q("#albumBtn").addEventListener("click",Sh);Q("#menuBtn").addEventListener("click",kg);const xc=Q("#helpBtn");xc&&xc.addEventListener("click",Og);const vc=Q("#taskPanelHead");vc&&vc.addEventListener("click",()=>{const n=Q("#taskList");n&&(n.hidden=!n.hidden)});Q("#panelClose").addEventListener("click",ji);Q("#menuLangBtn").addEventListener("click",()=>Q("#langBtn").click());Q("#langBtn").addEventListener("click",()=>{d.lang=d.lang==="en"?"ru":"en",document.documentElement.lang=d.lang,it(),mh(),ht="",Hn="",Qi="",Is="",nt&&Bo(),ct(!0)});Q("#musicBtn").addEventListener("click",jo);Q("#actionBtn").addEventListener("click",()=>{const n=Lr();n.enabled?n.run():Ho()});Q("#switchBtn").addEventListener("click",_s);Q("#photoBtn").addEventListener("click",oi);Q("#flipBtn").addEventListener("click",Vg);Q("#dialogueNext").addEventListener("click",yh);Q("#dialogueClose").addEventListener("click",zo);Q("#shutterBtn").addEventListener("click",Gg);Q("#photoCancel").addEventListener("click",()=>{Et=null,Q("#photoOverlay").hidden=!0});Q("#nextChapterBtn").addEventListener("click",()=>{Q("#completeOverlay").hidden=!0;const n=go;go=null,n&&n(),ht="",ct(!0)});addEventListener("beforeunload",it);function d_(n,e,t){const i=oe(t||gt());return i.yaw=dn(i,{x:n,z:e}),i.pitch=Yt(i.pitch||0,-.95,.95),{...i}}function f_(n,e,t,i=1.3){const s=oe(t||gt()),r=dn({x:n,z:e},s),a=-Math.sin(r),o=-Math.cos(r);return s.x=n-a*i,s.z=e-o*i,s.yaw=r,ph(s),{...s}}const Oh={state:()=>JSON.parse(JSON.stringify(d,(n,e)=>n.startsWith("_")?void 0:e)),act:()=>d.act,phase:()=>d.phase,chapterId:()=>d.act===1?"act1":d.act===2?"act2":"act3",lang:()=>d.lang,setLang:n=>{d.lang!==n&&Q("#langBtn").click()},fallbackMode:()=>$e,setFallback:n=>Ko(!!n),povAvailable:()=>!!(qe&&qe.available),guide:()=>Go(),where:()=>q(Vo()),crowdDesc:()=>(d.crowd||[]).map(n=>({id:n.id,desc:n.desc?q(n.desc):""})),scanLook:()=>d.scanLook,sceneKey:()=>Wr(),actor:()=>d.actor,sideFocus:()=>d.sideFocus,pose:n=>({...oe(n||gt())}),playerPose:()=>({...oe(gt())}),squadPos:n=>{const e=oe(n);return{x:e.x,z:e.z,yaw:e.yaw}},yuliaPos:()=>{const n=oe("yulia");return{x:n.x,z:n.z,yaw:n.yaw}},lookToward:d_,teleportNear:f_,interactables:()=>Pr().map(n=>({id:n.id,kind:n.kind,jobId:n.jobId||null,side:n.side||null,x:n.x,z:n.z,label:n.label?q(n.label):n.id})),highlighted:()=>{const n=Mn||Hs();return n?{id:n.id,kind:n.kind,jobId:n.jobId||null,x:n.x,z:n.z}:null},crowd:()=>(d.crowd||[]).map(n=>({id:n.id,x:n.x,z:n.z})),leeCrowdPos:()=>{const n=qn();return n?{x:n.x,z:n.z}:null},leePos:()=>d.leePos?{...d.leePos}:null,leeVisibleFront:()=>!!d.leePos&&d.phase!=="scan",angleToLee:()=>e_(),trySpot:()=>qo(),coins:()=>d.coins,garlandPresses:()=>d.garlandPresses,jobs:()=>Yn().map(n=>({id:n.id,side:n.side,done:d.jobProgress[n.id]||0,steps:n.steps})),hotspots:()=>Pr().filter(n=>n.kind==="job").map(n=>({jobId:n.jobId,side:n.side,step:n.step,total:n.total,x:n.x,z:n.z})),photoActive:()=>!!us(),photoMode:()=>(Et==null?void 0:Et.mode)||null,listDone:()=>[...d.listDone],photos:()=>d.photos.map(n=>({caption:n.caption,act:n.act,kind:n.kind||"scene"}))};window.__threeActs=Oh;window.__tcPOV=Oh;const yc=Oo();yc&&(d={...d,lang:yc.lang||"en"});document.documentElement.lang=d.lang;mh();_h();Ih();requestAnimationFrame(Lh);
