const cfg=window.AMA_CONFIG||{};
const hasConfig=cfg.SUPABASE_URL&&!cfg.SUPABASE_URL.includes("TU-PROYECTO")&&cfg.SUPABASE_ANON_KEY&&!cfg.SUPABASE_ANON_KEY.includes("TU_CLAVE");
const db=hasConfig?window.supabase.createClient(cfg.SUPABASE_URL,cfg.SUPABASE_ANON_KEY):null;
const $=id=>document.getElementById(id);
const amenitiesList=["Pet friendly","Jacuzzi","Alberca","Rooftop","Gym","Coworking","Lavandería"];
let properties=[],showRented=false,isAdmin=false,activeAmenities=new Set();
$("year").textContent=new Date().getFullYear();
$("generalWhatsApp").href=`https://wa.me/${cfg.WHATSAPP||""}?text=${encodeURIComponent("Hola AMA Real Estate, estoy buscando una propiedad en renta.")}`;
$("amenityFilters").innerHTML=amenitiesList.map(a=>`<button class="amenity" data-a="${a}">${a}</button>`).join("");
$("amenityFilters").addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;const a=b.dataset.a;activeAmenities.has(a)?activeAmenities.delete(a):activeAmenities.add(a);b.classList.toggle("active");render()});
function money(n){return Number(n||0).toLocaleString("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0})}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function imageUrl(url){if(!url)return "";const m=url.match(/drive\.google\.com\/file\/d\/([^/]+)/);return m?`https://drive.google.com/thumbnail?id=${m[1]}&sz=w1000`:url}
async function load(){if(!db){$("cards").innerHTML='<div class="empty">El catálogo está preparado. Falta conectar Supabase: seguí los pasos del archivo INSTRUCCIONES.md.</div>';$("resultsCount").textContent="Configuración pendiente";return}
 const {data,error}=await db.from("properties").select("*").order("created_at",{ascending:false});
 if(error){$("cards").innerHTML=`<div class="empty">No se pudieron cargar las propiedades: ${esc(error.message)}</div>`;return}properties=data||[];render()}
function render(){
const term=$("search").value.toLowerCase();
const zone=$("zone").value.toLowerCase();
const bedrooms=$("bedroomsFilter").value;
const kind=$("kind").value;
const max=Number($("maxPrice").value||Infinity);
const pet=$("petFriendly").value;
const norm=s=>String(s||"").trim().toLowerCase();

let list=properties.filter(p=>
(showRented?p.status==="rented":p.status==="available")&&
(!zone||norm(p.zone).includes(zone))&&
(p.category==="largo")&&
(!bedrooms||p.bedrooms===bedrooms)&&
(!kind||p.kind===kind)&&
Number(p.price)<=max&&
(!pet||(p.amenities||[]).some(a=>norm(a)==="pet friendly"))&&
(!term||[p.name,p.zone,p.city,p.description,(p.amenities||[]).join(" ")].join(" ").toLowerCase().includes(term))&&
[...activeAmenities].every(a=>(p.amenities||[]).includes(a))
);

const order={"Estudio":0,"1 recámara":1,"2 recámaras":2,"3 recámaras":3,"4 recámaras":4};
list.sort((a,b)=>(order[a.bedrooms]??99)-(order[b.bedrooms]??99)||Number(a.price)-Number(b.price));

$("resultsCount").textContent=`${list.length} ${list.length===1?"propiedad":"propiedades"}`;
$("viewMode").textContent=showRented?"Propiedades rentadas":"Disponibles";

$("cards").innerHTML=list.length?list.map(p=>`<article class="property"><div class="property-image" data-images='${esc(JSON.stringify((p.cover_url||"").split(/\r?\n/).map(u=>imageUrl(u.trim())).filter(Boolean).slice(0,5)))}' style="background-image:url('${esc(imageUrl((p.cover_url||"").split(/\r?\n/)[0]?.trim())||"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80")}')">${p.badge?<span class="tag">${esc(p.badge)}</span>:""}${(p.cover_url||"").split(/\r?\n/).filter(u=>u.trim()).length>1?<button type="button" class="gallery-arrow gallery-prev">‹</button><button type="button" class="gallery-arrow gallery-next">›</button><span class="gallery-count">1 / ${(p.cover_url||"").split(/\r?\n/).filter(u=>u.trim()).length}</span>:""}</div><div class="property-body"><div class="property-meta">${esc(p.city)} · ${esc(p.zone)} · ${esc(p.kind)}${p.bedrooms?" · "+esc(p.bedrooms):""}</div><h3>${esc(p.name)}${p.unit?" · "+esc(p.unit):""}</h3><p>${esc(p.description||"Consultá para conocer más detalles.")}</p><div class="price">${money(p.price)} <small>/ mes</small></div><div class="chips">${(p.amenities||[]).slice(0,5).map(a=>`<span class="chip">${esc(a)}</span>`).join("")}</div>${p.services?`<p>Incluye: ${esc(p.services)}</p>`:""}<div class="property-actions"><a target="_blank" rel="noreferrer" href="https://wa.me/${esc(p.whatsapp||cfg.WHATSAPP||"")}?text=${encodeURIComponent("Hola, me interesa "+p.name+" en "+p.zone+". ¿Me compartís más información?")}"><svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true" style="width:18px;height:18px;vertical-align:middle;fill:currentColor"><path d="M20.52 3.48A11.87 11.87 0 0 0 12.04 0C5.48 0 .14 5.34.14 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.9 11.9 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.42-8.43ZM12.04 21.8a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.23-.38a9.86 9.86 0 1 1 8.37 4.64Zm5.42-7.39c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.88-.78-1.48-1.74-1.65-2.04-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg> Consultar por WhatsApp</a>${p.maps_url?`<a target="_blank" rel="noreferrer" href="${esc(p.maps_url)}">Ubicación ↗</a>`:""}${p.photos_url?`<a target="_blank" rel="noreferrer" href="${esc(p.photos_url)}">Fotos ↗</a>`:""}</div>${isAdmin?`<div class="admin-actions"><button data-edit="${p.id}">Editar</button><button data-delete="${p.id}">Eliminar</button></div>`:""}</div></article>`).join(""):'<div class="empty">No encontramos propiedades con esos filtros. Probá modificar tu búsqueda.</div>';

const avail=properties.filter(p=>p.status==="available");
$("availableCount").textContent=avail.length;
$("cityCount").textContent=new Set(avail.map(p=>p.zone).filter(Boolean)).size;
$("fromPrice").textContent=avail.length?money(Math.min(...avail.map(p=>Number(p.price)) )):"—";
}

["search","zone","bedroomsFilter","kind","maxPrice","petFriendly"].forEach(id=>$(id).addEventListener(id==="search"?"input":"change",render));
$("clearFilters").onclick=()=>{
$("search").value="";
$("zone").value="";
$("bedroomsFilter").value="";
$("kind").value="";
$("maxPrice").value="";
$("petFriendly").value="";
activeAmenities.clear();
document.querySelectorAll(".amenity").forEach(b=>b.classList.remove("active"));
render();
};
$("rentedToggle").onclick=()=>{showRented=!showRented;$("rentedToggle").textContent=showRented?"Ver disponibles":"Ver rentados";render()};
$("adminOpen").onclick=()=>isAdmin?($("adminBar").classList.toggle("hidden")):$("authDialog").showModal();
$("loginForm").onsubmit=async e=>{e.preventDefault();if(!db){$("loginError").textContent="Primero configurá Supabase en config.js.";return}const {error}=await db.auth.signInWithPassword({email:$("email").value,password:$("password").value});if(error){$("loginError").textContent="No se pudo iniciar sesión. Revisá tus datos.";return}isAdmin=true;$("authDialog").close();$("adminBar").classList.remove("hidden");render()};
$("logout").onclick=async()=>{await db?.auth.signOut();isAdmin=false;$("adminBar").classList.add("hidden");render()};
$("addProperty").onclick=()=>openEditor();$("editorClose").onclick=$("cancelEdit").onclick=()=>$("editorDialog").close();
function openEditor(p=null){$("propertyForm").reset();$("propertyId").value=p?.id||"";$("formTitle").textContent=p?"Editar propiedad":"Agregar propiedad";const fields={pName:"name",pUnit:"unit",pZone:"zone",pCity:"city",pKind:"kind",pBedrooms:"bedrooms",pPrice:"price",pDescription:"description",pAmenities:"amenities",pServices:"services",pPhotos:"photos_url",pCover:"cover_url",pMaps:"maps_url",pWhatsapp:"whatsapp",pCategory:"category",pStatus:"status",pBadge:"badge"};for(const [id,k] of Object.entries(fields)){let v=p?.[k]??(k==="city"?"Tulum":k==="kind"?"Departamento":k==="category"?"largo":k==="status"?"available":"");if(k==="amenities")v=(v||[]).join(", ");$(id).value=v} $("saveError").textContent="";$("editorDialog").showModal()}
$("cards").addEventListener("click",async e=>{
const arrow=e.target.closest(".gallery-arrow");
if(arrow){
const box=arrow.closest(".property-image");
const images=JSON.parse(box.dataset.images||"[]");
if(!images.length)return;
let index=Number(box.dataset.index||0);
index=(index+(arrow.classList.contains("gallery-next")?1:-1)+images.length)%images.length;
box.dataset.index=index;
box.style.backgroundImage=url("${images[index]}");
const count=box.querySelector(".gallery-count");
if(count)count.textContent=${index+1} / ${images.length};
return;
}
const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]");
if(edit){openEditor(properties.find(p=>p.id===edit.dataset.edit));}
if(del&&confirm("¿Eliminar esta propiedad? Esta acción no se puede deshacer.")){const {error}=await db.from("properties").delete().eq("id",del.dataset.delete);if(error)alert(error.message);else load()}
});
$("propertyForm").onsubmit=async e=>{e.preventDefault();const id=$("propertyId").value;const row={name:$("pName").value,unit:$("pUnit").value,zone:$("pZone").value,city:$("pCity").value,kind:$("pKind").value,bedrooms:$("pBedrooms").value,price:Number($("pPrice").value),description:$("pDescription").value,amenities:$("pAmenities").value.split(",").map(x=>x.trim()).filter(Boolean),services:$("pServices").value,photos_url:$("pPhotos").value,cover_url:$("pCover").value,maps_url:$("pMaps").value,whatsapp:$("pWhatsapp").value,category:$("pCategory").value,status:$("pStatus").value,badge:$("pBadge").value};
 const result=id?await db.from("properties").update(row).eq("id",id):await db.from("properties").insert(row);if(result.error){$("saveError").textContent=result.error.message;return}$("editorDialog").close();await load()};
(async()=>{if(db){const {data}=await db.auth.getSession();if(data.session){isAdmin=true;$("adminBar").classList.remove("hidden")}}await load()})();
