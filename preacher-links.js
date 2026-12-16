/* Clickable preacher names (flag link_preacher_names). Links a sermon's preacher to preachers.html#<slug> on pages drawn by JavaScript. */
(function(){
var M={"g":{"Pastor Anthony Rio":"anthony-rio","Pastor Mark Rathe":"mark-rathe","Pastor Jim Jessup":"jim-jessup","Pastor Chris Milbrath":"chris-milbrath","Pastor Chris Mibrath":"chris-mibrath","Pastor Lem Usita":"lem-usita","Pastor Ryan Leong":"ryan-leong","Pastor Daniel Wong":"daniel-wong","Pastor Greg Alderman":"greg-alderman","Greg Alderman":"greg-alderman","Pastor Louis Lee":"louis-lee","Pastor Ed Law":"ed-law","Pastor Sam Morgan":"sam-morgan","Pastor Joe Chang":"joe-chang","Pastor Michael Zotzman":"michael-zotzman","Pastor Earl Estes":"earl-estes","Pastor Jon Reyes":"jon-reyes","Pastor John Van Gorkom":"john-van-gorkom","Pastor John van Gorkom":"john-van-gorkom","Pastor Jonathan Reyes":"jonathan-reyes","Pastor John Reyes":"john-reyes","Pastor Sonny Wan":"sonny-wan","Pastor Earl Estep":"earl-estep","Pastor Beryl Bamks":"beryl-bamks","Pastor James Moi":"james-moi","Pastor Bill Oliver":"bill-oliver","Pastor Beryl Banks":"beryl-banks","Pastor Curtis Yee":"curtis-yee","Pastor Johnston Pablo":"johnston-pablo","Pastor Earl Estrep":"earl-estrep","Pastor Scott Shimada":"scott-shimada","Pastor Glenn Pon":"glenn-pon","Pastor Josh Lickter":"josh-lickter","Dr. Tom Fong":"tom-fong","Pastor Andrew Pak":"andrew-pak","Pastor Tim Tseng":"tim-tseng","Pastor Dennis Montzingo":"dennis-montzingo","Pastor Kevin Lee":"kevin-lee","Pastor Jill Sweet":"jill-sweet","Pastor Doman Lum":"doman-lum","Pastor David Lee":"david-lee","Pastor Howard Chang":"howard-chang","Pastor Karl Overbeek":"karl-overbeek","Rev. Karl Overbeek":"karl-overbeek","Pastor Tim Clements":"tim-clements","Pastor James Moy":"james-moy","Rev. Joshua Lickter":"joshua-lickter","Pastor Tyler Thompson":"tyler-thompson","Pastor Anthony Mateos":"anthony-mateos","Pastor Jamin Dunn":"jamin-dunn","Pastor Jerry Dykstra":"jerry-dykstra","Pastor Tyler Thomson":"tyler-thomson","Pastor Yvonne Nash":"yvonne-nash","Jon Talbert":"jon-talbert","Bill Olson":"bill-olson","Pastor Bill Olson":"bill-olson","Dan Perkins":"dan-perkins","Sam Talbert":"sam-talbert","Cliff Olson":"cliff-olson","Finny Abraham":"finny-abraham","Pastor Lee Graham":"lee-graham","Pastor Elvis Franco":"elvis-franco","Ryan Hall":"ryan-hall","Shane Miller":"shane-miller","Ty Davis":"ty-davis","Pastor Ty Davis":"ty-davis","Steve Duyst":"steve-duyst","Caleb Byron":"caleb-byron","John Fiscus":"john-fiscus","Pastor John Fiscus":"john-fiscus","Danny Carballo":"danny-carballo","Martin Mora":"martin-mora","Felix Theonugraha":"felix-theonugraha","Russ Siders":"russ-siders","Mario Flores":"mario-flores","Logan Beardsley":"logan-beardsley","Dr. Tim Brown":"tim-brown","Reverend Brett Dood":"brett-dood","Pastor Brett Dood":"brett-dood","Pastor Phil Krygsheld":"phil-krygsheld","Phil Krygsheld":"phil-krygsheld","Greg Cady":"greg-cady","Pastor Frank VanderZwan":"frank-vanderzwan","Pastor Frank Vander Zwan":"frank-vanderzwan","Todd Krygsheld":"todd-krygsheld","Pastor Ben De Ruiter":"ben-de-ruiter","Pastor John Hill":"john-hill","Pastor Spencer Conner":"spencer-conner","Pastor Zachary Fraley":"zachary-fraley","Pastor Thomas Cellilli":"thomas-cellilli","Pastor Jeff Atherton":"jeff-atherton","Brent Deffenbacher":"brent-deffenbacher","Pastor Brent Deffenbacher":"brent-deffenbacher","Scott Haagensen":"scott-haagensen","Jake Watkins":"jake-watkins","Pastor Chuck Atherton":"chuck-atherton","Scoot Haagensen":"scoot-haagensen","Larry Powell":"larry-powell","Pastor Derek Singer":"derek-singer","Pastor Dave Dick":"dave-dick","Pastor Pete VanDyke":"pete-vandyke","Pastor Pete Van Dyke":"pete-vandyke","Pastor Peter VanDyke":"peter-vandyke","Pastor David Dick":"david-dick","John Hollenbeck":"john-hollenbeck"},"c":{"Hope City Church":{"Pastor Anthony":"anthony-hope-city-church"},"Chinese Community Church":{"Pastor Chris":"chris-chinese-community-church","Pastor Mark":"mark-chinese-community-church","Pastor Louis":"louis-chinese-community-church"},"Christ's Community Church":{"Pastor Tyler":"tyler-christ-s-community-church"},"Calvary Reformed Church":{"Pastor Brett":"brett-calvary-reformed-church","Pastor Phil":"phil-calvary-reformed-church"},"Christ's Family Church":{"Pastor Zachary":"zachary-christ-s-family-church","Pastor Spencer":"spencer-christ-s-family-church"},"Pipeline Church":{"Pastor Jeff":"jeff-pipeline-church","Pastor Jake":"jake-pipeline-church","Pastor Thomas":"thomas-pipeline-church"},"Canyon Lake Community Church":{"Pastor Dave":"dave-canyon-lake-community-church","Pastor Pete":"pete-canyon-lake-community-church"}},"n":["Hope City Church","Grace Gospel Christian Church","Chinese Community Church","Christ's Community Church","Church of the Cross","Church of the Chimes","Faith Fighters","Tulare Community Church","Calvary Reformed Church","Canyon Lake Community Church","Christ's Family Church","Pipeline Church","Koinonia Fellowship"]},G=M.g,C=M.c;
var BASE=/\/(churches|songs|s)\/[^\/]*$/.test(location.pathname)?'../':'';
function slug(church,name){name=String(name||'').replace(/\s+/g,' ').trim();if(!name)return '';var V=[name,name.replace(/\u2019/g,"'"),name.replace(/'/g,'\u2019')];for(var i=0;i<V.length;i++){var nm=V[i];if(church&&C[church]&&C[church][nm])return C[church][nm];if(G[nm])return G[nm];}return '';}
function mk(sl,text){var a=document.createElement('a');a.className='plink';a.href=BASE+'preachers.html#'+sl;a.textContent=text;
  a.addEventListener('click',function(e){e.stopPropagation();});return a;}
function h1(){var t=document.querySelector('header h1');return t?t.textContent.trim():'';}
function churchOf(elm){
  var card=elm.closest?elm.closest('.rc,tr,li'):null;
  if(card){var c=card.querySelector('.rch,td.church');if(c&&c.textContent.trim())return c.textContent.trim();
    var sm=card.querySelector('small');if(sm){var ps=sm.textContent.split(' \u00b7 ');if(ps.length>=3)return ps[1].trim();}
    var g=card.closest('details.calgrp');if(g){var sb=g.querySelector('summary b');if(sb)return sb.textContent.trim();}}
  var d=elm.closest?elm.closest('details.ser'):null;
  if(d){var h=d.previousElementSibling;while(h&&h.tagName!=='H2')h=h.previousElementSibling;if(h)return h.textContent.trim();}
  if(/\/churches\/[^\/]*$/.test(location.pathname))return h1();
  return '';}
function linkRm(d){
  if(d.querySelector('a.plink')||d.className!=='rm')return;
  var f=d.firstChild;if(!f||f.nodeType!==3)return;
  var v=f.nodeValue,name,pre='';
  if(v.indexOf('Pastor: ')===0){pre='Pastor: ';name=v.slice(8);}
  else{name=v;var cut=name.indexOf(' \u00b7 ');if(cut>=0)name=name.slice(0,cut);}
  if(!name.trim())return;
  var sl=slug(churchOf(d),name);if(!sl)return;
  var rest=v.slice(pre.length+name.length),a=mk(sl,name);
  f.nodeValue=pre;
  if(rest){var rn=document.createTextNode(rest);d.insertBefore(rn,f.nextSibling);d.insertBefore(a,rn);}else d.insertBefore(a,f.nextSibling);
}
function linkTd(td){if(td.querySelector('a.plink'))return;var name=td.textContent;if(!name.trim()||td.childNodes.length!==1)return;
  var tr=td.parentNode,c=tr.querySelector?tr.querySelector('td.church'):null;var sl=slug(c?c.textContent.trim():'',name);if(!sl)return;
  td.textContent='';td.appendChild(mk(sl,name));}
function linkTail(elm,needChurch){
  if(elm.querySelector('a.plink')||elm.querySelector('a[href*="preachers.html#"]'))return;
  var last=elm.lastChild;if(!last||last.nodeType!==3)return;var v=last.nodeValue,i=v.lastIndexOf(' \u00b7 ');if(i<0)return;
  var name=v.slice(i+3);if(!name.trim())return;
  var ch='';if(needChurch){var a0=elm.querySelector('a[href*="churches/"]');ch=a0?a0.textContent.trim():'';}else ch=churchOf(elm);
  var sl=slug(ch,name);if(!sl)return;last.nodeValue=v.slice(0,i+3);elm.appendChild(mk(sl,name));}
function scan(root){if(!root||!root.querySelectorAll)return;var n,i;
  n=root.querySelectorAll('td.pastor');for(i=0;i<n.length;i++)linkTd(n[i]);
  n=root.querySelectorAll('div.rm');for(i=0;i<n.length;i++)linkRm(n[i]);
  n=root.querySelectorAll('ul.sgx li small');for(i=0;i<n.length;i++)linkTail(n[i],false);
  n=root.querySelectorAll('p.meta');for(i=0;i<n.length;i++)linkTail(n[i],true);}
var pend=false;function later(){if(pend)return;pend=true;setTimeout(function(){pend=false;try{scan(document);}catch(e){}},0);}
function start(){var st=document.createElement('style');
  st.textContent='a.plink{color:var(--link);text-decoration:underline;text-decoration-style:dotted;text-underline-offset:2px;-webkit-tap-highlight-color:rgba(128,128,128,.25)}a.plink:hover,a.plink:focus-visible{text-decoration-style:solid}';
  (document.head||document.documentElement).appendChild(st);
  try{scan(document);}catch(e){}
  if(window.MutationObserver)new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var a=ms[i].addedNodes;for(var j=0;j<a.length;j++){if(a[j].nodeType===1&&!(a[j].classList&&a[j].classList.contains('plink'))){later();return;}}}}).observe(document.body,{childList:true,subtree:true});}
function reveal(){if(!/preachers\.html$/.test(location.pathname)||!location.hash||location.hash.length<2)return;setTimeout(function(){var v=document.getElementById('view'),h=v&&v.querySelector('h2');
  if(!h||!/\u2014/.test(h.textContent))return;var r=h.getBoundingClientRect();if(r.top>window.innerHeight*0.4||r.top<0){try{h.scrollIntoView({block:'start'});window.scrollBy(0,-12);}catch(e){h.scrollIntoView();}}
  h.style.scrollMarginTop='12px';h.style.background='var(--soft)';h.style.borderRadius='8px';h.style.padding='4px 8px';h.style.marginLeft='-8px';h.setAttribute('tabindex','-1');},60);}
window.addEventListener('hashchange',reveal);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){start();reveal();});else{start();reveal();}
})();
