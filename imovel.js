const PHONE="5514996186625",KEY="morada_demo_imoveis_v1";
const seed=[
{id:"demo1",titulo:"Casa ensolarada com quintal",endereco:"Rua fictícia das Palmeiras, 120 — Centro",bairro:"Centro",tipo:"Casa",preco:1750,quartos:3,banheiros:2,garagem:2,area:130,lat:-23.0365,lng:-49.1662,descricao:"Casa espaçosa com quintal. Imóvel e localização fictícios.",status:"publicado"},
{id:"demo2",titulo:"Casa aconchegante",endereco:"Rua fictícia dos Ipês, 88 — Cerqueira César",bairro:"Residencial",tipo:"Casa",preco:1250,quartos:2,banheiros:1,garagem:1,area:85,lat:-23.040,lng:-49.172,descricao:"Casa compacta e funcional. Imóvel e localização fictícios.",status:"publicado"},
{id:"demo3",titulo:"Apartamento com varanda",endereco:"Rua fictícia dos Ipês, 88 — Cerqueira César",bairro:"Centro",tipo:"Apartamento",preco:2100,quartos:2,banheiros:2,garagem:1,area:92,lat:-23.032,lng:-49.161,descricao:"Apartamento bem iluminado. Imóvel e localização fictícios.",status:"publicado"}];
const photos=[
["photo-1600596542815-ffad4c1539a9","photo-1600607687939-ce8a6c25118c","photo-1600566753190-17f0baa2a6c3"],
["photo-1600047509807-ba8f99d2cdde","photo-1600566753086-00f18fb6b3ea","photo-1600607687920-4e2a09cf159d"],
["photo-1600607687920-4e2a09cf159d","photo-1600566752355-35792bedcfea","photo-1600607687644-c7171b42498f"]];
function safe(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
let data;try{data=JSON.parse(localStorage.getItem(KEY))||seed}catch{data=seed}
const id=new URLSearchParams(location.search).get("id");
const p=data.find(x=>x.id===id&&x.status==="publicado");
const el=document.getElementById("details");
if(!p){el.innerHTML="<h1>Imóvel não encontrado ou indisponível</h1><a href='index.html'>Voltar à busca</a>"}
else{
const idx=Math.max(0,seed.findIndex(x=>x.id===p.id));
const urls=photos[idx].map(x=>"https://images.unsplash.com/"+x+"?w=1100&q=80");
if(p.foto&&/^https:\/\//.test(p.foto))urls[0]=p.foto;
const msg="Olá! Vi o anúncio "+(p.titulo||p.tipo)+" no Morada e gostaria de mais informações.";
const wa="https://wa.me/"+PHONE+"?text="+encodeURIComponent(msg);
el.innerHTML=`<p class="muted">Cerqueira César, SP · Anúncio demonstrativo</p><h1>${safe(p.titulo||p.tipo+" para alugar")}</h1><p>${safe(p.endereco)}</p><div class="gallery"><img src="${safe(urls[0])}" alt="Foto ilustrativa principal"><div class="galleryaside"><img src="${safe(urls[1])}" alt="Foto ilustrativa 2"><img src="${safe(urls[2])}" alt="Foto ilustrativa 3"></div></div><div class="detailgrid"><div><section class="panel"><h2>Sobre o imóvel</h2><p>${safe(p.descricao||"Imóvel para locação.")}</p><p>🛏 ${+p.quartos||0} quartos &nbsp; 🚿 ${+p.banheiros||0} banheiros &nbsp; 🚗 ${+p.garagem||0} vagas &nbsp; 📐 ${+p.area||0} m²</p></section><section class="panel"><h2>Localização aproximada</h2><p class="muted">Pino ilustrativo, não corresponde a um endereço real.</p><div class="detailmap" id="detailmap"></div></section></div><aside class="panel"><p class="muted">Aluguel mensal</p><div class="price">${Number(p.preco).toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}</div><a class="whatsapp" href="${wa}" target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp</a><p class="muted">Número de teste configurado. O contato abrirá uma conversa real; não envie dados sensíveis durante a demonstração.</p></aside></div>`;
if(typeof L!=="undefined"&&Number.isFinite(+p.lat)&&Number.isFinite(+p.lng)&&p.lat!=null){try{let m=L.map("detailmap").setView([+p.lat,+p.lng],15);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap contributors"}).addTo(m);L.marker([+p.lat,+p.lng]).addTo(m)}catch(e){document.getElementById("detailmap").textContent="Mapa indisponível nesta conexão."}}
else document.getElementById("detailmap").textContent="Localização não cadastrada.";
}
