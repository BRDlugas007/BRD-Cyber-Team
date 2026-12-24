(function(global){
"use strict";
const entities=[];let sequence=0;
function normalize(type,value){
 const raw=String(value||"").trim();if(!raw)return "";
 if(type==="email")return raw.toLowerCase();
 if(type==="phone")return raw.replace(/[\s().-]/g,"").replace(/^00/,"+");
 if(type==="username")return raw.replace(/^@/,"").toLowerCase();
 if(type==="name")return raw.normalize("NFKC").replace(/\s+/g," ").toLowerCase();
 return "";
}
global.IdentityAnalyzer={
 addFootprint(type,value){
  const normalized=normalize(type,value);if(!normalized)throw new Error("Invalid footprint");
  const found=entities.find(e=>e.type===type&&e.normalized===normalized);if(found)return {entity:{...found},created:false};
  const entity={id:"entity-"+(++sequence),type,value:String(value).trim(),normalized,createdAt:new Date().toISOString()};
  entities.push(entity);
  if(typeof global.dispatchEvent==="function"&&typeof global.CustomEvent==="function")global.dispatchEvent(new CustomEvent("brd:entityCreated",{detail:{entity:{...entity}}}));
  return {entity:{...entity},created:true};
 },
 getEntities(){return entities.map(e=>({...e}));},
 getEntity(id){const e=entities.find(item=>item.id===id);return e?{...e}:null;},
 clear(){entities.length=0;sequence=0;}
};
})(window);
