(function(global){
"use strict";const relations=[];let sequence=0;
global.EvidenceRelations={
 createRelation(sourceId,targetId,note){
  const a=global.IdentityAnalyzer.getEntity(sourceId),b=global.IdentityAnalyzer.getEntity(targetId);
  if(!a||!b||sourceId===targetId)throw new Error("Choose two different existing entities");
  const relation={id:"relation-"+(++sequence),sourceId,targetId,note:String(note||"").trim().slice(0,500),createdAt:new Date().toISOString(),status:"user-linked"};
  relations.push(relation);return {...relation};
 },
 getRelations(){return relations.map(r=>({...r}));},
 clear(){relations.length=0;sequence=0;}
};
})(window);
