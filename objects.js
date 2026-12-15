self.gardenObjects=["cat","sleep","walk","mailcat","guide0","guide1","guide2","guide3","guide4","guide5","waffle","crepe","wrap","rice","lucky","camera","umbrella","tape","pencil","paper","paint","shell","acorn","bell","tea","backpack","chair","lamp","plant","table","cushion","shelf","clover","envelope","cottage","store","calendar","chest","map","album","journal","book","sea","forest","town","hill","gramophone","disc"];
// Keep the single embedded sheet for local files, where canvas cannot read sibling images.
if(typeof window!=='undefined'){
 if(location.protocol==='file:'){
  window.objectsReady=new Promise((resolve,reject)=>{
   const sheet=document.createElement('script')
   sheet.src='sprites.js';sheet.onload=resolve;sheet.onerror=reject;document.head.append(sheet)
  })
 }else{
  window.SPRITES=Object.fromEntries(gardenObjects.map(k=>[k,new URL('art/objects/'+k+'.webp',document.baseURI).href]))
 }
}
