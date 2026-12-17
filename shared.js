
const KEY='morada_demo_v3', PASSWORD='Morada123';
const $=(q,base=document)=>base.querySelector(q);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const demo=[
{id:'demo-1',title:'Casa com quintal no Centro',purpose:'alugar',type:'Casa',price:1800,address:'Rua das Acácias, 120 (endereço fictício)',district:'Centro',rooms:3,baths:2,parking:2,area:145,lat:-23.0362,lng:-49.1648,contact:'14996186625',owner:'Demonstração',email:'',description:'Casa ilustrativa com ambientes amplos e quintal. Anúncio fictício para testes.',photos:['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900'],status:'publicado'},
{id:'demo-2',title:'Apartamento iluminado',purpose:'alugar',type:'Apartamento',price:1250,address:'Rua das Palmeiras, 85 (endereço fictício)',district:'Centro',rooms:2,baths:1,parking:1,area:68,lat:-23.0389,lng:-49.1681,contact:'14996186625',owner:'Demonstração',email:'',description:'Apartamento ilustrativo perto de serviços. Anúncio fictício para testes.',photos:['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000'],status:'publicado'},
{id:'demo-3',title:'Casa espaçosa com garagem',purpose:'comprar',type:'Casa',price:320000,address:'Rua dos Ipês, 210 (endereço fictício)',district:'Vila Nova',rooms:3,baths:2,parking:2,area:175,lat:-23.0328,lng:-49.1703,contact:'14996186625',owner:'Demonstração',email:'',description:'Imóvel ilustrativo para venda, com garagem e área externa. Endereço e anúncio fictícios.',photos:['https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000'],status:'publicado'}];
function all(){try{let x=localStorage.getItem(KEY);return x?JSON.parse(x):structuredClone(demo)}catch(e){return structuredClone(demo)}}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a));window.dispatchEvent(new Event('morada-changed'));return true}catch(e){alert('O armazenamento local ficou cheio. Reduza a quantidade/tamanho das fotos ou configure o Supabase.');return false}}
function money(v){return Number(v||0).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0})}
function label(p){return p.purpose==='comprar'?'Venda':'Aluguel'}
function imageOf(p){return (p.photos||[])[0]||'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=900'}
function wa(p){let n=String(p.contact||'14996186625').replace(/\D/g,'');if(n.startsWith('55'))n=n.slice(2);return 'https://wa.me/55'+n+'?text='+encodeURIComponent('Olá! Vi o imóvel '+p.title+' no Morada e gostaria de mais informações.')}
function card(p){return `<a class="property" href="imovel.html?id=${encodeURIComponent(p.id)}" target="_blank" rel="noopener"><img src="${esc(imageOf(p))}" alt="Foto ilustrativa do imóvel" loading="lazy"><div class="content"><span class="tag">${label(p)}</span><div class="price">${money(p.price)}${p.purpose==='alugar'?'<small class="muted">/mês</small>':''}</div><b>${esc(p.title)}</b><div class="muted">${esc(p.district)} · ${esc(p.type)}</div><div class="muted">${p.rooms} quartos · ${p.baths} banheiros · ${p.parking} vagas · ${p.area} m²</div></div></a>`}
function getParam(n){return new URLSearchParams(location.search).get(n)}
function photoPicker(el,preview){let images=[];const render=()=>{preview.innerHTML=images.map((s,i)=>`<div class="thumb"><img src="${s}" alt="Foto selecionada"><button type="button" data-remove="${i}" aria-label="Remover foto">×</button></div>`).join('');preview.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{images.splice(+b.dataset.remove,1);render()})};el.addEventListener('change',async()=>{let files=[...el.files];if(images.length+files.length>10){alert('Limite de 10 fotografias por anúncio.');return}for(const f of files){if(!f.type.startsWith('image/'))continue;try{images.push(await compress(f))}catch(e){alert('Não foi possível processar '+f.name)}}el.value='';render()});return{get:()=>images,set:x=>{images=[...(x||[])];render()}}}
function compress(file){return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>{const img=new Image();img.onerror=reject;img.onload=()=>{const scale=Math.min(1,1200/img.width,1200/img.height);const c=document.createElement('canvas');c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale));c.getContext('2d').drawImage(img,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',.72))};img.src=reader.result};reader.readAsDataURL(file)})}
function fields(p={}){return `<div class="formgrid">
<div><label>Nome do anunciante *</label><input name="owner" required value="${esc(p.owner||'')}"></div>
<div><label>WhatsApp com DDD *</label><input name="contact" required value="${esc(p.contact||'')}" placeholder="14996186625"></div>
<div><label>E-mail (opcional)</label><input name="email" type="email" value="${esc(p.email||'')}"></div>
<div><label>Finalidade *</label><select name="purpose"><option value="alugar" ${p.purpose==='alugar'?'selected':''}>Alugar</option><option value="comprar" ${p.purpose==='comprar'?'selected':''}>Vender</option></select></div>
<div><label>Tipo *</label><select name="type">${['Casa','Apartamento','Terreno','Comercial','Chácara'].map(x=>`<option ${p.type===x?'selected':''}>${x}</option>`).join('')}</select></div>
<div><label>Preço (R$) *</label><input name="price" type="number" min="1" required value="${esc(p.price||'')}"></div>
<div class="wide"><label>Título do anúncio *</label><input name="title" required value="${esc(p.title||'')}" placeholder="Casa com 3 quartos"></div>
<div><label>Endereço *</label><input name="address" required value="${esc(p.address||'')}"></div>
<div><label>Bairro *</label><input name="district" required value="${esc(p.district||'')}"></div>
<div><label>Área (m²)</label><input name="area" type="number" min="0" value="${esc(p.area??'')}"></div>
<div><label>Quartos</label><input name="rooms" type="number" min="0" value="${esc(p.rooms??'')}"></div>
<div><label>Banheiros</label><input name="baths" type="number" min="0" value="${esc(p.baths??'')}"></div>
<div><label>Vagas de garagem</label><input name="parking" type="number" min="0" value="${esc(p.parking??'')}"></div>
<div class="wide"><label>Localização no mapa</label><p class="muted">O endereço será localizado automaticamente ao enviar. Confira o marcador e ajuste-o no mapa, se necessário.</p><div id="location-preview" style="height:240px;border-radius:12px"></div><button type="button" class="btn light" id="locate-address">Conferir endereço no mapa</button><p id="location-message" role="status"></p></div>
<div class="wide"><label>Fotografias (até 10)</label><input type="file" id="photos-input" accept="image/*" multiple><p class="muted">As imagens são reduzidas antes de salvar. No modo demonstrativo, ficam apenas neste navegador.</p><div id="photos-preview" class="photos"></div></div>
<div class="wide"><label>Descrição</label><textarea name="description">${esc(p.description||'')}</textarea></div></div>`}
function readForm(f,photos,old={}){const fd=new FormData(f);let obj={...old};for(let [k,v] of fd.entries())obj[k]=v;for(let k of ['price','area','rooms','baths','parking'])obj[k]=Number(obj[k]||0);obj.photos=photos.get();return obj}

async function geocodeAddress(form){
 const fd=new FormData(form);
 const address=String(fd.get('address')||'').trim(),district=String(fd.get('district')||'').trim();
 if(!address||!district)throw Error('Preencha endereço e bairro.');
 const query=[address,district,'Cerqueira César','São Paulo','Brasil'].join(', ');
 const response=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=3&countrycodes=br&q='+encodeURIComponent(query),{headers:{'Accept':'application/json'}});
 if(!response.ok)throw Error('Serviço de localização indisponível. Tente novamente.');
 const results=await response.json();
 if(!results.length)throw Error('Endereço não localizado. Confira rua, número e bairro.');
 return {lat:Number(results[0].lat),lng:Number(results[0].lon)};
}
function locationPicker(form){
 let coords=null,map=null,marker=null;
 const box=form.querySelector('#location-preview'),button=form.querySelector('#locate-address'),msg=form.querySelector('#location-message');
 if(window.L&&box){
   map=L.map(box).setView([-23.036,-49.167],14);
   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19}).addTo(map);
 }
 function set(c){coords=c;if(map){if(marker)marker.setLatLng([c.lat,c.lng]);else{marker=L.marker([c.lat,c.lng],{draggable:true}).addTo(map);marker.on('dragend',()=>{let v=marker.getLatLng();coords={lat:v.lat,lng:v.lng}})}map.setView([c.lat,c.lng],17)}}
 async function locate(){msg.textContent='Localizando endereço...';try{let c=await geocodeAddress(form);set(c);msg.textContent='Confira o marcador. Arraste para corrigir a posição, se necessário.';return c}catch(e){msg.textContent=e.message;throw e}}
 if(button)button.onclick=()=>locate().catch(()=>{});
 return {locate,get:()=>coords,set,refresh:()=>{if(map)setTimeout(()=>map.invalidateSize(),100)}};
}
