
const KEY='morada_demo_v3', PASSWORD='Morada123';
const $=(q,base=document)=>base.querySelector(q);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const demo=[
{id:'demo-1',title:'Casa com quintal no Centro',purpose:'alugar',type:'Casa',price:1800,address:'Rua das Acácias, 120 (endereço fictício)',district:'Centro',rooms:3,baths:2,parking:2,area:145,lat:-23.0362,lng:-49.1648,contact:'14996186625',owner:'Demonstração',email:'',description:'Casa ilustrativa com ambientes amplos e quintal. Anúncio fictício para testes.',photos:['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900'],status:'publicado'},
{id:'demo-2',title:'Apartamento iluminado',purpose:'alugar',type:'Apartamento',price:1250,address:'Rua das Palmeiras, 85 (endereço fictício)',district:'Centro',rooms:2,baths:1,parking:1,area:68,lat:-23.0389,lng:-49.1681,contact:'14996186625',owner:'Demonstração',email:'',description:'Apartamento ilustrativo perto de serviços. Anúncio fictício para testes.',photos:['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000'],status:'publicado'},
{id:'demo-3',title:'Casa espaçosa com garagem',purpose:'comprar',type:'Casa',price:320000,address:'Rua dos Ipês, 210 (endereço fictício)',district:'Vila Nova',rooms:3,baths:2,parking:2,area:175,lat:-23.0328,lng:-49.1703,contact:'14996186625',owner:'Demonstração',email:'',description:'Imóvel ilustrativo para venda, com garagem e área externa. Endereço e anúncio fictícios.',photos:['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000'],status:'publicado'}];
const normalizeText = v => String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const CITY='Cerqueira César', CENTER=[-23.0356,-49.1661];
const hasCoords=p=>p.lat!==null&&p.lng!==null&&p.lat!==undefined&&p.lng!==undefined&&String(p.lat).trim()!==''&&String(p.lng).trim()!==''&&Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lng))&&Math.abs(Number(p.lat))<=90&&Math.abs(Number(p.lng))<=180&&!(Number(p.lat)===0&&Number(p.lng)===0);
function normalize(p){
 const statusMap={published:'publicado',publicada:'publicado',ativo:'publicado',pending:'pendente',paused:'oculto',pausado:'oculto',rejected:'reprovado',rejeitado:'reprovado'};
 const status=normalizeText(p.status);
 const purpose=normalizeText(p.purpose);
 return {...p,status:statusMap[status]||status||'pendente',purpose:['comprar','vender','venda'].includes(purpose)?'comprar':'alugar',
 rooms:Number(p.rooms)||0,baths:Number(p.baths)||0,parking:Number(p.parking)||0,area:Number(p.area)||0,
 locationStatus:p.locationStatus||(hasCoords(p)?(String(p.id).startsWith('demo-')?'demo':'existente'):'pendente')};
}
function all(){try{let x=localStorage.getItem(KEY);let a=x?JSON.parse(x):structuredClone(demo);return (Array.isArray(a)?a:structuredClone(demo)).filter(p=>p&&typeof p==='object').map(normalize)}catch(e){return structuredClone(demo).map(normalize)}}
function publicPin(p){return hasCoords(p)&&p.locationStatus!=='pendente'&&p.locationStatus!=='sugerido'}
function locationLabel(p){return ({demo:'Exemplo fictício',confirmado:'Confirmada no mapa',automatico:'Localizada pelo endereço — confira',existente:'Localização cadastrada',sugerido:'Aguardando confirmação',pendente:'Localização pendente'})[p.locationStatus]||'Localização pendente'}
function splitAddress(p){if(p.street!==undefined)return [p.street,p.number||''];let a=String(p.address||'');let m=a.match(/^(.*?),\s*(\d+[A-Za-z0-9/-]*)(.*)$/);return m?[m[1],m[2]+m[3]]:[a,'']}
function addressText(p){return [p.street,p.number].filter(Boolean).join(', ')||p.address||''}

function save(a){try{localStorage.setItem(KEY,JSON.stringify(a));window.dispatchEvent(new Event('morada-changed'));return true}catch(e){alert('O armazenamento local ficou cheio. Reduza a quantidade/tamanho das fotos ou configure o Supabase.');return false}}
function money(v){return Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
function label(p){return p.purpose==='comprar'?'Venda':'Aluguel'}
function imageOf(p){return (p.photos||[])[0]||'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900'}
function wa(p){let n=String(p.contact||'14996186625').replace(/\D/g,'');if(n.startsWith('55'))n=n.slice(2);return 'https://wa.me/55'+n+'?text='+encodeURIComponent('Olá! Vi o imóvel '+p.title+' no Morada e gostaria de mais informações.')}
function card(p){return `<a class="property" href="imovel.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener"><img src="${esc(imageOf(p))}" alt="Foto ilustrativa do imóvel" loading="lazy"><div class="content"><span class="tag">${label(p)}</span><div class="price">${money(p.price)}${p.purpose==='alugar'?'<small class="muted">/mês</small>':''}</div><b>${esc(p.title)}</b><div class="muted">${esc(p.address)} · ${esc(p.district)}</div><div class="muted">${esc(p.type)}${publicPin(p)?'':' · Localização pendente'}</div><div class="muted">${p.rooms} quartos · ${p.baths} banheiros · ${p.parking} vagas · ${p.area} m²</div></div></a>`}
function getParam(n){return new URLSearchParams(location.search).get(n)}
function photoPicker(el,preview){let images=[];const render=()=>{preview.innerHTML=images.map((s,i)=>`<div class="thumb"><img src="${esc(s)}" alt="Foto selecionada"><button type="button" data-remove="${i}" aria-label="Remover foto">×</button></div>`).join('');preview.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{images.splice(+b.dataset.remove,1);render()})};el.addEventListener('change',async()=>{let files=[...el.files];if(images.length+files.length>10){alert('Limite de 10 fotografias por anúncio.');return}for(const f of files){if(!f.type.startsWith('image/'))continue;try{images.push(await compress(f))}catch(e){alert('Não foi possível processar '+f.name)}}el.value='';render()});return{get:()=>images,set:x=>{images=[...(x||[])];render()}}}
function compress(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{const scale=Math.min(1,1200/img.width,1200/img.height);const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.72))};img.src=reader.result};reader.readAsDataURL(file)})}
function fields(p={}){const [street,number]=splitAddress(p);return `<div class="formgrid">
<div><label>Nome do anunciante *</label><input name="owner" required value="${esc(p.owner||'')}"></div>
<div><label>WhatsApp com DDD *</label><input name="contact" required value="${esc(p.contact||'')}" placeholder="14996186625"></div>
<div><label>E-mail (opcional)</label><input name="email" type="email" value="${esc(p.email||'')}"></div>
<div><label>Finalidade *</label><select name="purpose"><option value="alugar" ${p.purpose==='alugar'?'selected':''}>Alugar</option><option value="comprar" ${p.purpose==='comprar'?'selected':''}>Vender</option></select></div>
<div><label>Tipo *</label><select name="type">${['Casa','Apartamento','Terreno','Comercial','Chácara'].map(x=>`<option ${p.type===x?'selected':''}>${x}</option>`).join('')}</select></div>
<div><label>Preço (R$) *</label><input name="price" type="number" min="1" required value="${esc(p.price||'')}"></div>
<div class="wide"><label>Título do anúncio *</label><input name="title" required value="${esc(p.title||'')}" placeholder="Casa com 3 quartos"></div>
<div><label for="cep">CEP (opcional)</label><div class="input-action"><input id="cep" name="cep" inputmode="numeric" maxlength="9" placeholder="00000-000" value="${esc(p.cep||'')}"><button type="button" id="cep-search" class="btn light">Buscar CEP</button></div><small id="cep-message" role="status" class="muted"></small></div>
<div><label>Rua / Avenida *</label><input name="street" required autocomplete="address-line1" value="${esc(street)}"></div>
<div><label>Número *</label><input name="number" required value="${esc(number)}" placeholder="Ex.: 120"></div>
<div><label>Bairro *</label><input name="district" required value="${esc(p.district||'')}"></div><div><label>Município / UF</label><input value="Cerqueira César - SP" readonly></div>
<div><label>Área (m²)</label><input name="area" type="number" min="0" value="${esc(p.area??'')}"></div>
<div><label>Quartos</label><input name="rooms" type="number" min="0" value="${esc(p.rooms??'')}"></div>
<div><label>Banheiros</label><input name="baths" type="number" min="0" value="${esc(p.baths??'')}"></div>
<div><label>Vagas de garagem</label><input name="parking" type="number" min="0" value="${esc(p.parking??'')}"></div>
<div class="wide"><label>Localização no mapa</label><p class="muted">Busque pelo endereço completo ou clique no mapa para indicar a posição exata. Se o endereço não for encontrado, você ainda poderá salvar o anúncio para revisão.</p><div id="location-preview" class="location-preview"></div><div class="actions location-actions"><button type="button" class="btn secondary" id="locate-address">Localizar endereço</button><button type="button" class="btn light" id="confirm-location" disabled>Confirmar posição</button><a class="btn light" id="open-google" href="https://www.google.com/maps/search/?api=1&query=Cerqueira+C%C3%A9sar+SP" target="_blank" rel="noopener">Conferir no Google Maps ↗</a></div><p id="location-message" role="status" class="muted"></p><small class="muted">Consulta de CEP: ViaCEP · Busca de endereço: Photon / OpenStreetMap. Somente dados de teste neste piloto.</small></div>
<div class="wide"><label>Fotografias (até 10)</label><input type="file" id="photos-input" accept="image/*" multiple><p class="muted">As imagens são reduzidas antes de salvar. No modo demonstrativo, ficam apenas neste navegador.</p><div id="photos-preview" class="photos"></div></div>
<div class="wide"><label>Descrição</label><textarea name="description">${esc(p.description||'')}</textarea></div></div>`}
function readForm(f,photos,old={}){const fd=new FormData(f);let obj={...old};for(let [k,v] of fd.entries())obj[k]=v;for(let k of ['price','area','rooms','baths','parking'])obj[k]=Number(obj[k]||0);obj.street=String(obj.street||'').trim();obj.number=String(obj.number||'').trim();obj.district=String(obj.district||'').trim();obj.address=addressText(obj);obj.photos=photos.get();return obj}

const GEOCODER='https://photon.komoot.io/api/';
const geocodeCache=new Map();
async function fetchJSON(url){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),9000);try{const response=await fetch(url,{signal:controller.signal});if(!response.ok)throw Error('Serviço indisponível.');return await response.json()}finally{clearTimeout(timer)}}
function addressParts(form){const f=new FormData(form);return {street:String(f.get('street')||'').trim(),number:String(f.get('number')||'').trim(),district:String(f.get('district')||'').trim(),cep:String(f.get('cep')||'').replace(/\D/g,'')}}
function addressQuery(a){return [a.street,a.number,a.district,CITY,'São Paulo',a.cep,'Brasil'].filter(Boolean).join(', ')}
function addressKey(form){return normalizeText(addressQuery(addressParts(form)))}
async function geocodeAddress(form){
 const a=addressParts(form);
 if(!a.street||!a.number||!a.district)throw Error('Preencha rua, número e bairro.');
 const q=addressQuery(a), key=normalizeText(q);
 if(geocodeCache.has(key))return geocodeCache.get(key);
 const url=new URL(GEOCODER);url.search=new URLSearchParams({q,limit:'5',lat:String(CENTER[0]),lon:String(CENTER[1]),bbox:'-49.46,-23.29,-48.93,-22.83',countrycode:'BR'}).toString();
 const data=await fetchJSON(url);
 const candidates=(data.features||[]).flatMap(f=>{
  const props=f.properties||{}, [lng,lat]=f.geometry?.coordinates||[];
  if(!hasCoords({lat,lng})||Math.abs(lat-CENTER[0])>.25||Math.abs(lng-CENTER[1])>.27)return [];
  const city=[props.city,props.county,props.municipality,props.district].some(v=>normalizeText(v)===normalizeText(CITY));
  if(!city)return [];
  const street=normalizeText(props.street||props.name), matchStreet=street===normalizeText(a.street);
  if(!matchStreet)return [];
  const exact=!!props.housenumber&&normalizeText(props.housenumber)===normalizeText(a.number);
  return [{lat:Number(lat),lng:Number(lng),exact,description:[props.street||props.name,props.housenumber,props.city||CITY].filter(Boolean).join(', ')}];
 }).sort((a,b)=>Number(b.exact)-Number(a.exact));
 if(!candidates.length)throw Error('Endereço não encontrado em Cerqueira César. Confira os dados ou marque a posição no mapa.');
 const result=candidates[0];geocodeCache.set(key,result);return result;
}
function mapOn(el,zoom=14,onTilesError=()=>{}){
 if(!window.L||!el)return null;
 let map=null;
 try{
  map=L.map(el,{scrollWheelZoom:false}).setView(CENTER,zoom);
  let errors=0;
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',maxZoom:19})
    .on('tileerror',()=>{if(++errors===2)onTilesError()})
    .addTo(map);
  return map;
 }catch(e){if(map)try{map.remove()}catch{};return null}
}
function locationPicker(form,old={}){
 let coords=null,locatedKey='',state='pendente',map=null,marker=null,request=null,disposed=false,tilesFailed=false;
 const box=$('#location-preview',form),button=$('#locate-address',form),msg=$('#location-message',form),confirm=$('#confirm-location',form),google=$('#open-google',form);
 const cep=$('#cep',form),cepMsg=$('#cep-message',form),cepButton=$('#cep-search',form);
 map=mapOn(box,14,()=>{tilesFailed=true;msg.textContent='As ruas do mapa não carregaram. Você pode salvar e revisar depois ou conferir no Google Maps.';confirm.disabled=true});
 if(!map){box.textContent='Mapa indisponível nesta conexão. A busca por endereço continua disponível.'}
 function updateLink(){google.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(addressQuery(addressParts(form)))}
 function reset(){coords=null;state='pendente';locatedKey='';if(marker){marker.remove();marker=null}confirm.disabled=true;msg.textContent='Localização ainda não conferida.';updateLink()}
 function set(c,s,focus=true){
  coords={lat:Number(c.lat),lng:Number(c.lng)};state=s;locatedKey=addressKey(form);
  if(map){
   if(marker)marker.setLatLng([coords.lat,coords.lng]);
   else {marker=L.marker([coords.lat,coords.lng],{draggable:true}).addTo(map);marker.on('dragend',()=>{const v=marker.getLatLng();set(v,'sugerido',false);msg.textContent='Marcador ajustado. Confirme a posição.'})}
   if(focus)map.setView([coords.lat,coords.lng],17);
  }
  confirm.disabled=!map||tilesFailed;
 }
 function get(){if(coords&&locatedKey===addressKey(form))return {...coords,locationStatus:state};return null}
 if(map)map.on('click',e=>{if(tilesFailed||!addressParts(form).street||!addressParts(form).number)return;set(e.latlng,'sugerido',false);msg.textContent='Marcador definido. Confirme se está na posição exata.'});
 confirm.onclick=()=>{if(get()&&map&&!tilesFailed){state='confirmado';msg.textContent='Posição confirmada. Será salva com o anúncio.';confirm.disabled=true}};
 for(const field of ['cep','street','number','district'])form.elements[field].addEventListener('input',reset);
 updateLink();
 if(hasCoords(old)){set(old,old.locationStatus||'existente');msg.textContent=locationLabel(old)+'.'}
 async function lookupCEP(){
   const value=cep.value.replace(/\D/g,'');
   if(value.length!==8){cepMsg.textContent='Informe um CEP com 8 dígitos.';return}
   cepButton.disabled=true;cepMsg.textContent='Consultando CEP...';
   try{
    const data=await fetchJSON('https://viacep.com.br/ws/'+value+'/json/');
    if(disposed||cep.value.replace(/\D/g,'')!==value)return;
    if(data.erro)throw Error('CEP não encontrado.');
    if(normalizeText(data.localidade)!==normalizeText(CITY)||data.uf!=='SP')throw Error('O piloto aceita somente imóveis em Cerqueira César - SP.');
    cep.value=data.cep||value;
    if(data.logradouro)form.elements.street.value=data.logradouro;
    if(data.bairro)form.elements.district.value=data.bairro;
    reset();cepMsg.textContent=data.logradouro?'Endereço preenchido. Informe o número e localize no mapa.':'CEP geral do município. Preencha rua, número e bairro.';
   }catch(err){if(!disposed)cepMsg.textContent=err.message||'CEP indisponível. Preencha manualmente.'}
   finally{cepButton.disabled=false}
 }
 cepButton.onclick=lookupCEP;
 cep.addEventListener('change',()=>{if(cep.value.replace(/\D/g,'').length===8)lookupCEP()});
 async function locate(){
  const key=addressKey(form);if(request&&request.key===key)return request.promise;
  const promise=(async()=>{
   button.disabled=true;msg.textContent='Localizando endereço...';
   try{
    const c=await geocodeAddress(form);
    if(disposed||key!==addressKey(form))return null;
    set(c,c.exact?'automatico':'sugerido');
    msg.textContent=c.exact?'Endereço localizado pelo número: '+c.description+'. Confira o marcador.':'Localizada somente a rua. Ajuste o marcador e confirme a posição.';
    return get();
   }catch(e){if(!disposed&&key===addressKey(form)){reset();msg.textContent=(e.name==='AbortError'?'A consulta demorou demais.':e.message)+' Você pode indicar a posição no mapa ou salvar para revisão.'}return null}
   finally{if(!disposed)button.disabled=false}
  })();
  request={key,promise};try{return await promise}finally{if(request?.promise===promise)request=null}
 }
 button.onclick=locate;
 async function resolve(){return get()||await locate()||{lat:null,lng:null,locationStatus:'pendente'}}
 return {get,locate,resolve,reset,refresh:()=>{if(map)setTimeout(()=>{if(!disposed)map.invalidateSize()},80)},dispose:()=>{disposed=true;if(map)map.remove()}};
}
