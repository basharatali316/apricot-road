/* Skarduo shared data and helpers.
   GUIDES below are SAMPLE profiles (invented people). Replace each with a real guide's
   details, photo and written consent before going live. */

/* Where booking requests go. Paste your Formspree form URL here (https://formspree.io/f/xxxx)
   and requests will be emailed to you. Left empty, the site shows a copyable summary instead. */
const FORM_ENDPOINT = '';
/* Your WhatsApp number in international format, digits only (e.g. 923001234567). Empty hides WhatsApp buttons. */
const WHATSAPP = '';

const CUR={USD:{r:1,s:'US$',l:'en-US'},GBP:{r:.79,s:'£',l:'en-GB'},EUR:{r:.92,s:'€',l:'en-IE'},AUD:{r:1.52,s:'A$',l:'en-AU'},CAD:{r:1.38,s:'C$',l:'en-CA'}};
let cur='USD';try{const c=localStorage.getItem('ar-cur');if(CUR[c])cur=c}catch(e){}
const money=n=>{const c=CUR[cur],v=cur==='USD'?n:Math.round(n*c.r/5)*5;return c.s+Math.round(v).toLocaleString(c.l)};
const esc=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const $=id=>document.getElementById(id);

const AREAS=['Skardu','Shigar & Khaplu','Baltoro & K2','Hunza'];
const TYPES=['Culture & history','Food & villages','Trekking','Wildlife & jeep safari','Photography'];

const GUIDES=[
{id:'ali-hassan',name:'Ali Hassan',area:'Skardu',base:'Skardu town',hue:205,types:['Culture & history','Food & villages'],langs:['English','Urdu','Balti','Arabic'],years:9,rate:45,max:8,
 line:'Storyteller of Skardu\'s Buddhist and Balti past.',
 bio:'Ali grew up below Kharpocho Fort and studied history in Gilgit. He knows the story behind every carving on the Manthal Buddha Rock and every beam of the old forts, and he takes his guests to his aunt\'s orchard in Nangsoq for apricots straight from the tree.',
 days:[['Skardu in a day','Manthal Buddha Rock, Kharpocho Fort at sunrise and the Skardu bazaar, with Balti tea in a family home.',7,0],['Shangrila and the Kachura lakes','Lower Kachura\'s red-roofed resort, then a jeep up to Upper Kachura for a trout lunch by the water.',8,0],['Nangsoq organic village walk','Walk the Indus to the organic village for a farm lunch, jam-making and dried apricots.',5,0]]},
{id:'fatima-zehra',name:'Fatima Zehra',area:'Skardu',base:'Skardu and Shigar',hue:340,types:['Food & villages','Culture & history'],langs:['English','Urdu','Balti'],years:5,rate:50,max:6,women:true,
 line:'Women-led food and village days in Baltistan.',
 bio:'Fatima was one of the first women in Baltistan to train as a tourist guide. Her days are built around kitchens and courtyards: grinding apricot kernels, baking kisir bread and meeting the women who run Baltistan\'s orchards. Popular with solo women travellers and families.',
 days:[['Balti kitchen day','Market shopping, then cook and eat a Balti lunch with a Shigar family.',6,0],['Women of the valley','Visit a women\'s craft cooperative and the Nangsoq organic farms.',6,0],['Shigar Fort and Blind Lake','The fort, the carved Amburiq Mosque and a picnic at Blind Lake.',7,0]]},
{id:'muhammad-ibrahim',name:'Muhammad Ibrahim',area:'Baltoro & K2',base:'Askole',hue:195,types:['Trekking'],langs:['English','Urdu','Balti'],years:16,rate:70,max:10,
 line:'Sixteen seasons on the Baltoro Glacier.',
 bio:'Ibrahim started as a porter at 17 and has since led treks to Concordia and K2 base camp every summer. He is trained in high-altitude first aid and carries an oximeter on every trip. Guests say his calm on the glacier is what they remember most.',
 days:[['K2 base camp trek','Full expedition with porters, cook and permits arranged (about 18 days from Skardu).',18,1],['Gondogoro La crossing','The high pass to Hushe for experienced trekkers, with fixed ropes.',4,1],['Askole acclimatisation walks','Two easy days around Askole before a big trek.',2,0]]},
{id:'sajjad-hussain',name:'Sajjad Hussain',area:'Skardu',base:'Skardu',hue:40,types:['Wildlife & jeep safari','Photography'],langs:['English','Urdu','Balti','Shina'],years:11,rate:60,max:6,
 line:'Deosai jeep safaris and Himalayan brown bears.',
 bio:'Sajjad drives and guides on the Deosai plateau every summer and works with the park\'s bear monitoring team. He knows where the marmots, golden eagles and brown bears show themselves, and how to keep a respectful distance.',
 days:[['Deosai bear safari','Dawn departure onto the plateau, Sheosar Lake picnic and bear watching.',10,0],['Satpara and Deosai sunset','Satpara Lake, then the plateau in evening light.',7,0],['Basho Valley forests','Jeep into pine forest and meadows above the Indus.',6,0]]},
{id:'raza-ali',name:'Raza Ali',area:'Skardu',base:'Skardu',hue:265,types:['Photography','Wildlife & jeep safari'],langs:['English','Urdu','Balti'],years:7,rate:55,max:5,
 line:'Sunrise, star trails and the Katpana dunes.',
 bio:'Raza is a landscape photographer who guides small groups to Skardu\'s best light. He plans every shoot around the sun and the moon: Katpana\'s dunes at dawn, Upper Kachura\'s still water and the Milky Way over Deosai.',
 days:[['Katpana dunes at sunrise','Cold desert dunes under snow peaks, then breakfast in Skardu.',4,0],['Night sky over Deosai','Astrophotography on the plateau, with hot tea and blankets.',8,0],['Reflections at Upper Kachura','Morning reflections and orchards, with editing tips over lunch.',5,0]]},
{id:'hassan-shigri',name:'Hassan Shigri',area:'Shigar & Khaplu',base:'Shigar',hue:150,types:['Trekking','Culture & history'],langs:['English','Urdu','Balti','German'],years:13,rate:55,max:8,
 line:'Shigar, Khaplu and the Hushe Valley, in English or German.',
 bio:'Hassan grew up in Shigar and spent four years working in Germany before coming home to guide. He leads walks through the Hushe Valley below Masherbrum and knows the palaces of Shigar and Khaplu from the inside.',
 days:[['Khaplu Palace and Thoqsi Khar','The palace, the Chaqchan Mosque and a walk to the viewpoint at golden hour.',6,0],['Hushe Valley day walk','Stone villages and barley fields below Masherbrum.',8,0],['Shigar heritage walk','The fort, old lanes and the Amburiq Mosque.',4,0]]},
{id:'karim-khan',name:'Karim Khan',area:'Hunza',base:'Karimabad',hue:20,types:['Culture & history','Food & villages'],langs:['English','Urdu','Burushaski','Chinese'],years:10,rate:45,max:8,
 line:'Hunza\'s forts, orchards and the Eagle\'s Nest.',
 bio:'Karim\'s family has farmed the terraces below Baltit Fort for generations. He studied Chinese in Kashgar and guides in four languages. His sunrise walk to the Eagle\'s Nest ends with walnut bread at his mother\'s table.',
 days:[['Baltit and Altit forts','Both forts, the royal garden and the lanes of Ganish.',6,0],['Eagle\'s Nest sunrise','Sunrise over Rakaposhi and Ladyfinger, then breakfast with Karim\'s family.',4,0],['Hunza kitchen','Cook chapshuro and apricot soup with a Hunza family.',4,0]]},
{id:'nadia-baig',name:'Nadia Baig',area:'Hunza',base:'Passu, Upper Hunza',hue:180,types:['Trekking','Culture & history'],langs:['English','Urdu','Wakhi'],years:6,rate:50,max:8,women:true,
 line:'Glaciers, suspension bridges and Wakhi villages.',
 bio:'Nadia is from Passu, below the famous Cones. She leads hikes to the Passu and Batura glaciers and across the Hussaini bridge, and introduces guests to Wakhi village life in Upper Hunza.',
 days:[['Passu Glacier and Borith Lake','A full-day hike past the glacier to Borith Lake.',7,0],['Hussaini bridge and Attabad Lake','Cross the famous bridge, then a boat on turquoise Attabad.',5,0],['Khunjerab Pass','Drive to the China border at 4,693 m, watching for yaks and ibex.',8,0]]}
];

/* Drawn avatar: initials over a mountain silhouette. Replace with a real photo when you have one. */
function avatar(g,size){const i=g.name.split(' ').map(w=>w[0]).join('').slice(0,2);
 return `<svg class="ava" viewBox="0 0 100 100" width="${size||72}" height="${size||72}" role="img" aria-label="${esc(g.name)}"><defs><linearGradient id="av${g.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${g.hue} 60% 62%)"/><stop offset="1" stop-color="hsl(${g.hue} 55% 38%)"/></linearGradient></defs><rect width="100" height="100" fill="url(#av${g.id})"/><path d="M0 78L22 56 34 66 56 40 76 60 88 52 100 62V100H0z" fill="hsl(${g.hue} 40% 24%)" opacity=".55"/><path d="M56 40l-6 8 6-2 5 4z" fill="#fff" opacity=".8"/><text x="50" y="46" text-anchor="middle" dominant-baseline="middle" font-family="DM Serif Display,Georgia,serif" font-size="34" fill="#fff">${esc(i)}</text></svg>`}

/* Currency selector shared by every page */
function initCurrency(onChange){const s=$('cur');if(!s)return;s.value=cur;s.onchange=e=>{cur=e.target.value;try{localStorage.setItem('ar-cur',cur)}catch(x){}onChange&&onChange()}}

/* Sends a request: to Formspree if configured, otherwise shows the summary to copy. */
async function sendRequest(summary,data,out,note){
 out.querySelector('pre').textContent=summary;out.style.display='block';
 const wa=out.querySelector('.wa');if(wa){if(WHATSAPP){wa.href='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(summary);wa.style.display=''}else wa.style.display='none'}
 if(!FORM_ENDPOINT){note.textContent='Bookings are not switched on yet. Copy your request to keep it.';return}
 note.textContent='Sending…';
 try{const r=await fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...data,summary})});
  note.textContent=r.ok?'Request sent. We will reply within 24 hours.':'Sending failed. Copy your request and email it to us.'}
 catch(e){note.textContent='Sending failed. Copy your request and email it to us.'}
}
function copyBtn(btn,src,note){btn.onclick=()=>navigator.clipboard.writeText(src.textContent).then(()=>{note.textContent='Copied.'},()=>{note.textContent='Copy failed. Select the text above instead.'})}
