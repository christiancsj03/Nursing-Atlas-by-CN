const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const rows=t=>t.split("\n").map(l=>l.trim()).filter(l=>l&&!l.startsWith("//")).map(l=>l.split("|").map(x=>x.trim()));
const names=new Map(), files={}, problems=[];
const ids=COLLECTIONS.map(c=>c[0]);
for(const [p,n] of rows(FOLDERS)){
  if(!n||!/^[a-z0-9-]+(\/[a-z0-9-]+)+$/.test(p)) problems.push("Check this folder line: "+p);
  else if(names.has(p)) problems.push("Folder listed twice: "+p);
  else names.set(p,n);
}
for(const p of names.keys()){const up=p.slice(0,p.lastIndexOf("/"));
  if(!names.has(up)&&!ids.includes(up)) problems.push("Missing parent folder line for: "+p);}
for(const [p,f,t] of rows(FILES)){
  if(!f||/[\/\\]/.test(f)||!(names.has(p)||p==="tos")) problems.push("Check this file line: "+p+" | "+(f||""));
  else (files[p]=files[p]||[]).push([f,t||f]);
}
const kids=p=>[...names.keys()].filter(k=>k.slice(0,k.lastIndexOf("/"))===p);
const hidden=p=>names.get(p)==="-";
const shown=p=>kids(p).flatMap(k=>hidden(k)?shown(k):[k]);
const own=p=>[p,...kids(p).filter(hidden)].flatMap(q=>(files[q]||[]).map(([f,t])=>[q,f,t]));
const count=p=>(files[p]||[]).length+kids(p).reduce((n,k)=>n+count(k),0);
const path=(p,f)=>["references",...p.split("/"),f].map(encodeURIComponent).join("/");
const link=(p,f,from=p)=>/\.html?$/i.test(f)?"view.html?"+new URLSearchParams({file:["references",p,f].join("/"),from}):path(p,f);
const label=c=>c[0]==="tos"?"TOS":c[0]==="foundationals"?"Foundationals":c[0].toUpperCase();
const folder=(href,color,body,cls="")=>`<li class="${cls}"><a class="folder" href="${href}" style="--c:${color}">${body}</a></li>`;
const plural=(n,w)=>n+" "+w+(n===1?"":"s");
function render(first){
  const route=location.hash.replace(/^#\/?|\/$/g,""), parts=route.split("/");
  const c=COLLECTIONS.find(x=>x[0]===parts[0]);
  if(hidden(route)){location.replace("#/"+parts.slice(0,-1).join("/"));return}
  const known=c&&(route===c[0]||names.has(route));
  let html="",crumbs=[],title="Nursing Atlas by CN";
  if(!known){
    html=(problems.length?`<div class="empty" role="alert">Please check js/data.js:<br>${problems.map(esc).join("<br>")}</div>`:"")+
    `<h1 class="sr">Collections</h1><ul class="home">`+COLLECTIONS.map(x=>{
      const t=x[0]==="tos"&&files.tos; // one TOS file opens straight from the card
      return folder(t&&t.length===1?link("tos",t[0][0],""):"#/"+x[0],x[4],`<b class="id">${x[1]}</b><span><strong>${x[2]}</strong><small>${x[3]}</small></span>`,x[0])}).join("")+"</ul>";
  }else{
    crumbs=[["#/","Home"]];
    parts.forEach((_,i)=>{const p=parts.slice(0,i+1).join("/");if(!hidden(p))crumbs.push(["#/"+p,i?names.get(p)||p:label(c)])});
    crumbs[crumbs.length-1][0]=null;
    const name=route===c[0]?c[2]:names.get(route), sub=shown(route), list=own(route);
    title=name+" | "+title;
    html=`<h1>${esc(name)}</h1>`+(route===c[0]?`<p class="lead">${c[3]}</p>`:"");
    if(sub.length) html+=`<ul class="subjects">`+sub.map(k=>{const n=shown(k).length;
      return folder("#/"+k,c[4],`<span><strong>${esc(names.get(k))}</strong><small>${n?plural(n,"subfolder"):plural(count(k),"reference")}</small></span>`)}).join("")+"</ul>";
    if(list.length) html+=`<ul class="refs" style="--c:${c[4]}">`+list.map(([p,f,t])=>`<li><a href="${link(p,f,route)}" data-file="${path(p,f)}">${esc(t)}</a></li>`).join("")+"</ul>";
    if(!sub.length&&!list.length) html+=`<p class="empty" style="--c:${c[4]}">${route==="tos"?"No Table of Specifications file has been added yet.":"No reference materials in this folder yet."}</p>`;
  }
  document.getElementById("crumbs").innerHTML=crumbs.map(([h,t])=>h?`<a href="${h}">${esc(t)}</a>`:`<span aria-current="page">${esc(t)}</span>`).join("<i>/</i>");
  const v=document.getElementById("view");v.innerHTML=html;document.title=title;
  if(location.protocol.startsWith("http")) v.querySelectorAll("[data-file]").forEach(a=>fetch(a.dataset.file,{method:"HEAD"}).then(r=>{
    if(r.status===404){a.removeAttribute("href");a.append(" (file not found: check its name and folder)")}}).catch(()=>{}));
  if(first!==true){scrollTo(0,0);v.focus({preventScroll:true})}
}
addEventListener("hashchange",()=>render());render(true);
