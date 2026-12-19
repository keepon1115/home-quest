const law=id=>'https://laws.e-gov.go.jp/law/'+id;
const yao='https://www.city.yao.osaka.jp/';
const refs={
 地形:['国土地理院の地形判読','https://www.gsi.go.jp/bousaichiri/Photo_reading_00015.html'],
 地図:['地理院地図',maps],
 防災:['ハザードマップポータル','https://disaportal.gsi.go.jp/'],
 接道:['八尾市の接道・認定と許可',yao+'sangyou_business/kaihatsu_kenchiku/1012468/1008972/1012471.html'],
 後退:['八尾市の接道と中心後退',yao+'sangyou_business/kaihatsu_kenchiku/1012468/1008973/1012488.html'],
 用途:['近畿地方整備局の用途地域','https://www.kkr.mlit.go.jp/kensei/town/tosi/03yototiiki.html'],
 木造:['国交省の木造住宅耐震資料（PDF）','https://www.mlit.go.jp/common/001184898.pdf'],
 調査:['国交省の既存住宅状況調査資料（PDF）','https://www.mlit.go.jp/policy/shingikai/content/001384864.pdf#page=94'],
 断熱:['国交省の断熱改修資料（PDF）','https://www.mlit.go.jp/jutakukentiku/house/content/001751694.pdf#page=44'],
 取引:['国交省の不動産取引案内','https://www.mlit.go.jp/totikensangyo/const/1_6_bf_000013.html'],
 免許:['国交省の宅建業免許案内','https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000242.html'],
 税:['八尾市の固定資産税',yao+'kurashi_tetsuzuki/zeikin/1001776/1001777.html'],
 登録:['国税庁の登録免許税額表','https://www.nta.go.jp/taxes/shiraberu/taxanswer/inshi/7191.htm'],
 価格:['国交省の不動産情報ライブラリ','https://www.reinfolib.mlit.go.jp/landPrices/'],
 路線:['国税庁の路線価図','https://www.rosenka.nta.go.jp/docs/ref_prcf.htm'],
 融資:['住宅金融支援機構の返済例','https://www.flat35.com/hajimete/atoz/04.html'],
 譲渡:['国税庁の譲渡所得','https://www.nta.go.jp/taxes/shiraberu/shinkoku/tokushu/keisubetsu/fudousan.htm'],
 柏原:['柏原市の大和川学習資料','https://www.city.kashiwara.lg.jp/docs/2025050200017/'],
 新田:['柏原市の付け替え後の大和川','https://www.city.kashiwara.lg.jp/docs/2024122600052/'],
 八尾:['久宝寺寺内町ガイドライン',yao+'machidukuri_jinken_kankyou/toshikeikaku_keikan/1009080/1009065/1016828.html'],
 登記:['不動産登記法',law('416AC0000000123')],建築:['建築基準法',law('325AC0000000201')],
 都市:['都市計画法',law('343AC0000000100')],民法:['民法',law('129AC0000000089')],
 借地:['借地借家法',law('403AC0000000090')],区分:['区分所有法',law('337AC0000000069')],
 業法:['宅建業法',law('327AC1000000176')],農地:['農地法',law('327AC0000000229')]
};
const levels=['まだ知らない','なんとなくわかる','人に説明できる','物件で確認した'];
const routes=[3,2,32,48,11,13,33,40,93,21,36,50,84,7];
const groups=[[1,2,3,4,5,8,9,10,96,97],[6,7,19,99],[11,12,13,74,83],[14,15,16,17,18,19,79],[20,21,22,23,24,25],[26,27,30,31,32,33,38,39,58],[28,29,53,54],[34,35,36,37,51,57],[40,62,73,98],[41,42,43,44,49,55],[45,46,47,56],[48,49,50,82,100],[52,55,59,60,68],[61,62,63,64,74],[65,66,67,68,69,70,81],[71,72,73],[75,76,77,78,79,80,81,82,91],[84,85,87,95],[86,87,88,89,92],[90,91,92,93,94]];
const related=id=>[...new Set(groups.filter(g=>g.includes(id)).flat())].filter(x=>x!==id);
const state=id=>data.guide?.[id]||{};
function mark(id,patch){
 return save({guide:{...data.guide,[id]:{...state(id),...patch}}},!!(patch.read||patch.level));
}
const itemLink=id=>button(book[id].title,'openEntry('+id+')');
const icons=['⛰','⌖','⌂','☀','⚒','§','￥','◎'];
let criteria={query:'',cat:-1,filter:0},listY=0;
const filters=['すべて','★ お気に入り','最近開いた','未読','復習したい','AI相談メモ','現場で確認','読了'];
function library(){
 const done=entries.filter(e=>state(e.id).read).length;
 const pick=book[(index()*37+14)%entries.length+1];
 main.innerHTML=`<div class="row"><h2>住まいの図鑑</h2><small>読了 ${done} / ${entries.length}</small></div>
 <progress max="${entries.length}" value="${done}"></progress>
 <input id="find" type="search" aria-label="図鑑を検索" placeholder="用語や疑問で検索　例：接道、土地の値段" value="${esc(criteria.query)}" oninput="criteria.query=this.value;results()">
 <div id="browse"><button class="pick" onclick="openEntry(${pick.id})"><span>今日のおすすめ　/　${chapters[pick.cat]}</span><strong>${pick.title}　→</strong>${pick.intro}</button>
 <h3>分野から探す</h3><div class="tiles">${chapters.map((c,i)=>`<button onclick="selectCat(${i})"><span>${icons[i]}</span>${c}<small>${entries.filter(e=>e.cat===i).length}項目</small></button>`).join('')}</div>
 <details><summary>図から探す　家・土地・街並み</summary>${[0,1,2].map(scene).join('')}</details>
 <details><summary>街歩きの問い　14題</summary>${topics.map((t,i)=>'<details><summary>'+t[1]+'</summary>'+lesson(i)+'</details>').join('')}</details>
 <div class="wrap">${link(maps,'地理院地図')} ${link('https://laws.e-gov.go.jp/','法令検索')} ${link('https://takken-study-2027.keeponlabo.chatgpt.site','宅建探究ノート')}</div></div>
 <div class="row"><select aria-label="分野" onchange="selectCat(+this.value-1)" id="cat">${options(['全分野',...chapters],criteria.cat+1)}</select>
 <select aria-label="自分の図鑑" onchange="criteria.filter=+this.value;results()">${options(filters,criteria.filter)}</select></div>
 <div id="shelf"></div>`;
 results();
}
function selectCat(cat){
 criteria.cat=cat;
 document.querySelector('#cat').value=cat+1;
 results();window.scrollTo(0,0);
}
function results(){
 const {query,cat,filter}=criteria;
 const terms=query.normalize('NFKC').trim().toLowerCase().split(/\s+/);
 const active=query.trim()||cat!==-1||filter;
 document.querySelector('#browse').hidden=!!active;
 const found=entries.filter(e=>{
  const s=state(e.id);
  return (cat===-1||e.cat===cat)&&terms.every(t=>[...Object.values(e),chapters[e.cat],...(aliases[e.id]||[])].join(' ').normalize('NFKC').toLowerCase().includes(t))&&
  [true,s.star,s.time,!s.read,s.review,s.memo,s.level===3,s.read][filter];
 });
 if(filter===2)found.sort((a,b)=>state(b.id).time-state(a.id).time);
 document.querySelector('#shelf').innerHTML='<div class="row"><h3 aria-live="polite">'+found.length+'項目</h3>'+(active?button('条件をクリア','resetShelf()'):'')+'</div>'+found.map(e=>{
 const s=state(e.id);
 return `<button class="volume" onclick="listY=window.scrollY;openEntry(${e.id})"><small>${chapters[e.cat]}　${s.star?'★ ':''}${s.read?'読了 ':''}${s.level?levels[s.level]:''}</small><strong>${e.title}　›</strong>${e.intro}</button>`;
 }).join('')+(found.length?'':'<p>該当する項目がありません。検索語や条件を変えてみてください。</p>');
}
const aliases={3:['川の跡'],15:['せつどう','道幅'],17:['道路後退'],18:['建て替え'],19:['はたざお'],22:['建蔽率','建ペイ率'],32:['はり'],33:['すじかい'],36:['のき'],42:['二重窓'],59:['住宅診断'],74:['登記簿謄本'],79:['重説'],86:['土地価格','地価'],93:['利益計算']};
function resetShelf(){criteria={query:'',cat:-1,filter:0};listY=0;library();window.scrollTo(0,0)}
function backShelf(){show(3);window.scrollTo(0,listY)}
// 図の中のラベルを押すと対応する項目に移動
function scene(n){
 const shapes=[
 '<path fill="#fffaf0" d="M62 77L165 14 268 77V183H62Z"/><path stroke="#b55430" stroke-width="9" d="M39 89L165 12 291 89"/><path stroke-width="6" d="M62 80H268M165 80V180M62 177H268M65 82L162 176"/><path fill="#bcdedb" d="M190 109h55v45h-55Z"/><path stroke-width="10" d="M46 187H282"/>',
 '<path fill="#c7ded3" d="M16 16h94v133H16zM130 16h175v66h-140v67h-35z"/><path fill="#e2c7a7" d="M181 96h124v53H181z"/><path stroke="#627784" stroke-width="44" d="M0 171H330"/><path stroke="white" stroke-dasharray="12 9" d="M0 171H330"/><path stroke="#b34a20" stroke-width="7" d="M16 148h94M130 148h35"/>',
 '<path fill="#adc9a5" d="M0 128L99 52 133 77 241 10 330 95V195H0Z"/><path fill="#eed8ac" d="M0 105L330 144V197H0Z"/><path stroke="#69aabe" stroke-width="22" fill="none" d="M-5 102Q267 116 60 201"/><path fill="#fffbef" d="M165 113l35-25 35 25v37h-70zM235 113l35-25 35 25v37h-70z"/>'
 ];
 const labels=[
 [[165,46,34,'屋根'],[43,87,36,'軒'],[161,83,32,'梁・柱'],[92,130,33,'筋交い'],[218,130,42,'窓'],[165,185,30,'基礎']],
 [[64,63,13,'境界標'],[214,46,19,'旗竿地'],[63,144,15,'接道長'],[245,122,22,'建ぺい率'],[211,177,16,'道路']],
 [[236,46,99,'山麓'],[94,79,1,'扇状地'],[67,144,96,'大和川'],[233,126,40,'長屋'],[230,175,97,'新田']]
 ];
 return `<svg class="scene" aria-label="${['家の断面','土地の形','街並み'][n]}の模式図" viewBox="0 0 330 205"><g stroke="#74563e" stroke-width="2">${shapes[n]}</g>${labels[n].map(([x,y,i,t])=>`<a href="#guide-${i}" onclick="event.preventDefault();openEntry(${i})"><rect x="${x-36}" y="${y-15}" width="72" height="30" rx="9" fill="#17394b"/><text x="${x}" y="${y+5}" text-anchor="middle" fill="white" font-size="13">${t}</text></a>`).join('')}</svg>`;
}
function frontage(){
 return `<svg class="scene" role="img" aria-label="道路に接する辺を朱色で表示。左から3m、1.5m、旗竿地の例" viewBox="0 0 330 148">
 <path fill="#c2ddce" stroke="#367265" d="M18 12h78v82H18Z M136 12h39v82h-39Z M208 12h104v48h-52v34h-52Z"/>
 <path stroke="#596d77" stroke-width="34" d="M0 111H330"/><path stroke="#c34d21" stroke-width="6" d="M18 94h78m40 0h39m33 0h52"/>
 <g font-size="14" fill="white" text-anchor="middle"><text x="57" y="117">3 m</text><text x="155" y="117">1.5 m</text><text x="234" y="117">2 m</text></g><text x="235" y="40">旗竿地</text></svg>
 <small>緑が敷地、灰色が道路、朱色が接する長さ。中央は原則の2mに届きません。長さだけでは建築可否は決まりません。</small>`;
}
const modes=['もっと簡単に','そもそもなぜ？','身近な具体例','宅建対策','仕入れ実務','英語で学ぶ','自由に質問'];
const instructions=['小学生にもわかる言葉と例えで説明','成り立ちと背景を深掘り','八尾か柏原で観察できる具体例を紹介','関連する過去問を出典・年度・問番号つきで1問出し、私の解答を待って解説','中古住宅を仕入れて改修・再販する際の調査方法とリスクを説明','内見で使う自然な英文と和訳、語源を紹介','私の疑問に直接回答'];
const drafts={};
function openEntry(id){
 const e=book[id];
 if(!e)return;
 show(3);
 if(dirty)return;
 mark(id,{time:Date.now()});
 const s=state(id),draft=drafts[id]||{},[label,url]=refs[e.source];
 const topic=routes.indexOf(id);
 const n=[14,15,16,17,18,19].includes(id)?frontage():[26,30,31,32,33,34,36,42,58].includes(id)?scene(0):[1,40,96,97,99].includes(id)?scene(2):'';
 main.innerHTML=`<div class="row">${button('‹ 図鑑に戻る','backShelf()')}<small>${chapters[e.cat]}　No.${id}</small></div>
 <article class="reading"><small lang="en">${e.en}</small><h2>${e.title}</h2>
 <p class="lead">${e.intro}</p>${n}
 <h3>しくみと具体例</h3><p>${e.why}</p>
 <div class="field"><strong>現場で確かめる</strong><p>${e.field}</p></div>
 <div class="wrap">${button('英語の発音','pronounce('+id+')')}${e.q?button('関連分野を解く　令和7年 問'+e.q,'practice('+id+')'):''}</div>
 <small>関連資料　${link(url,label)}　${e.source==='接道'?link(refs.建築[1],'建築基準法'):''}</small>
 <small>編集日 2026年12月19日 ・ 入門用の要約です。法令・税制は適用日と試験年度の改正、個別物件は自治体や専門家にご確認ください。</small></article>
 <article><h3>AIと深掘りする</h3>
 <select aria-label="相談の切り口" id="mode" onchange="cacheDraft(${id})">${options(modes,draft.mode??0)}</select>
 <textarea id="doubt" aria-label="自分の疑問" placeholder="例：${e.title}について、内見で何を聞けばいい？" oninput="cacheDraft(${id})">${esc(draft.text??'')}</textarea>
 <small>解説と疑問をコピーして、AIに貼り付けてください。自動送信はしません。</small>
 <div class="wrap">${button('質問文をコピー','askGuide('+id+')',true)} ${link('https://chatgpt.com/','ChatGPTを開く')}</div>
 <label>AIの回答・自分の気づき<textarea id="reply" placeholder="残したい発見だけでもOK" oninput="cacheDraft(${id})">${esc(draft.answer??'')}</textarea></label>
 ${button('相談をノートに保存','remember('+id+')')}
 ${data.notes.filter(a=>a.guideId===id).map(a=>'<details><summary>'+esc(a.date)+'　'+esc(a.question||a.place)+'</summary><pre>'+esc(a.body)+'</pre><pre>'+esc(a.answer)+'</pre></details>').join('')}</article>
 <article><h3>自分の図鑑</h3><label>理解度<select onchange="mark(${id},{level:+this.value})">${options(levels,s.level||0)}</select></label>
 <div class="wrap">${[['read','読了にする','✓ 読了'],['star','☆ お気に入り','★ お気に入り'],['review','復習したい','✓ 復習したい']].map(([k,a,b])=>`<button aria-pressed="${!!s[k]}" onclick="toggleGuide(this,${id},'${k}','${a}','${b}')">${s[k]?b:a}</button>`).join('')}</div></article>
 ${topic<0?'':'<details><summary>'+topics[topic][1]+'</summary>'+lesson(topic)+'</details>'}
 <h3>関連する知識</h3><div class="wrap">${related(id).map(itemLink).join('')}</div>${button('‹ 図鑑に戻る','backShelf()')}`;
}
function toggleGuide(el,id,k,a,b){
 const on=!state(id)[k];
 if(mark(id,{[k]:on})){el.textContent=on?b:a;el.setAttribute('aria-pressed',on)}
}
function pronounce(id){
 if(!window.speechSynthesis)return say('読み上げに未対応です');
 const u=new SpeechSynthesisUtterance(book[id].en);u.lang='en-US';u.rate=.85;
 speechSynthesis.cancel();speechSynthesis.speak(u);
}
function practice(id){
 show(4);document.querySelector('#num').value=book[id].q;question();
 main.insertAdjacentHTML('afterbegin',button('‹ '+book[id].title+' に戻る','openEntry('+id+')'));
}
function cacheDraft(id){
 return drafts[id]={mode:+document.querySelector('#mode').value,text:document.querySelector('#doubt').value.trim(),answer:document.querySelector('#reply').value.trim()};
}
function askGuide(id){
 const e=book[id],d=cacheDraft(id);
 if(d.mode===6&&!d.text)return say('質問を入力してください');
 copy(['2027年の宅建を目指し、八尾・柏原の中古住宅の買取再販を学んでいます。',e.title,e.intro,e.why,e.field,refs[e.source][1],d.text,instructions[d.mode]+'してください。事実と仮説を分け、法令は公的資料のURLと適用時点を確認してください。'].join('\n'));
}
function remember(id){
 const d=cacheDraft(id),e=book[id];
 if(!d.text&&!d.answer)return say('疑問か気づきを入力してください');
 const note={type:'AI相談',guideId:id,topic:routes.indexOf(id)>=0?routes.indexOf(id):[0,5,2,3,8,5,8,0][e.cat],date:date(),place:e.title,question:d.text,body:modes[d.mode],answer:d.answer,url:'',img:''};
 if(save({notes:[note,...data.notes],guide:{...data.guide,[id]:{...state(id),memo:true}}})){
  delete drafts[id];openEntry(id);say('この項目とノートに保存しました');
 }
}
