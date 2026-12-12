'use strict';
const escenarios={
 negocio:[
  ['What happens before your order is ready?','Open with a close-up of the finished product.','Cut to two steps in the process.','We pay attention to the details you don’t see.','End with the order ready to go.'],
  ['Here’s what we check first.','Show a team member at work in close-up.','Show the tool and what it does.','That’s how we know the order is ready.','Hold on the result without covering it up.']],
 educacion:[
  ['What happens when you learn by doing?','Show a finished exercise, then rewind to the beginning.','Film a close-up of your hand working through one key step.','An idea sticks when you put it to the test.','Show the result again in a clean shot.'],
  ['Try this next time a topic feels hard.','Write the topic in a notebook.','Sketch a real-life example.','If you can explain it with an example, you’re already making progress.','Show the finished sketch.']],
 gastronomia:[
  ['Listen to how this dish starts.','Open with the sound of the pan.','Cut from the fresh ingredient to it cooking.','The change in texture tells you when it’s ready.','Plate it in close-up.'],
  ['The finishing touch changes everything.','Frame the food just before plating.','Add the final ingredient without speeding up the shot.','Let the main flavor shine.','Turn the plate slightly toward the light.']],
 creacion:[
  ['Here’s where this idea started.','Show the finished piece for one second, then cut to the sketch.','Show how one choice in the sketch shaped the final piece.','One change made the message clearer.','End with the full piece centered in frame.'],
  ['This almost didn’t make it into the project.','Point out the detail in a close-up.','Show the before and after from the same angle.','We kept it because it makes the piece easier to understand.','Return to the detail in the finished piece.']]
};
const ctas={consultas:'Message me if you’d like to know more.',informar:'Save this to try later.',comunidad:'What would you do differently? Tell me below.'};
const $=id=>document.getElementById(id); let variante=0, texto='';
function mostrar(){
 const [gancho,apertura,desarrollo,frase,cierre]=escenarios[$('nicho').value][variante];
 const bloques=[['0–3 s','Hook',apertura,gancho],['3–11 s','Main shot',desarrollo,frase],['11–15 s','Closing shot',cierre,ctas[$('meta').value]]];
 $('guion').replaceChildren(...bloques.map(([tiempo,titulo,accion,linea])=>{
  const div=document.createElement('div');div.className='frame';
  const marca=document.createElement('b');marca.textContent=tiempo;
  const info=document.createElement('div'), nombre=document.createElement('strong'), plano=document.createElement('p'), voz=document.createElement('p');
  nombre.textContent=titulo;plano.textContent=accion;voz.textContent='Voice-over or text: “'+linea+'”';
  info.append(nombre,plano,voz);div.append(marca,info);return div;
 }));
 texto=bloques.map(([t,n,a,l])=>t+' | '+n+'\nShot: '+a+'\nVoice-over or text: “'+l+'”').join('\n\n');
 promptLines=bloques.map(row=>row[3]); resetPrompt();
 $('resultado').hidden=false;$('otra').disabled=false;$('aviso').textContent='';$('respaldo').hidden=true;
}
$('form').addEventListener('submit',e=>{e.preventDefault();variante=0;mostrar();});
$('otra').addEventListener('click',()=>{variante=1-variante;mostrar();});
$('copiar').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(texto);$('aviso').textContent='Script copied.';}
 catch{$('respaldo').hidden=false;$('respaldo').value=texto;$('respaldo').focus();$('respaldo').select();$('aviso').textContent='Select and copy the text.';}
});

let promptLines=[], promptTime=0, promptStart=null, promptFrame=0;
function paintPrompt(){
 const done=promptTime>=15, index=promptTime<3?0:promptTime<11?1:2;
 $('prompt-progress').value=promptTime;
 const line=promptLines[index]||'';
 if($('prompt-line').textContent!==line)$('prompt-line').textContent=line;
 const beat=['Hook','Main shot','Closing shot'][index]+' · '+Math.floor(promptTime)+' / 15 s';
 if($('prompt-beat').textContent!==beat)$('prompt-beat').textContent=beat;
 $('prompt-play').textContent=promptStart!==null?'Pause':done?'Replay':promptTime>0?'Resume':'Start';
}
function resetPrompt(){
 cancelAnimationFrame(promptFrame);promptStart=null;promptTime=0;
 $('prompt-status').textContent='';paintPrompt();
}
function pausePrompt(){
 if(promptStart===null)return;
 promptTime=Math.min(15,(performance.now()-promptStart)/1000);
 cancelAnimationFrame(promptFrame);promptStart=null;paintPrompt();
}
function tickPrompt(now){
 if(promptStart===null)return;
 promptTime=Math.min(15,Math.max(0,(now-promptStart)/1000));
 if(promptTime===15){promptStart=null;paintPrompt();$('prompt-status').textContent='Rehearsal complete.';return;}
 paintPrompt();promptFrame=requestAnimationFrame(tickPrompt);
}
$('toggle-prompter').addEventListener('click',()=>{
 const panel=$('prompter');panel.hidden=!panel.hidden;
 $('toggle-prompter').setAttribute('aria-expanded',String(!panel.hidden));
 $('toggle-prompter').textContent=panel.hidden?'Rehearse':'Hide teleprompter';
 if(panel.hidden)pausePrompt();else $('prompt-play').focus();
});
$('prompt-play').addEventListener('click',()=>{
 if(promptStart!==null){pausePrompt();return;}
 if(promptTime>=15)resetPrompt();
 $('prompt-status').textContent='';promptStart=performance.now()-promptTime*1000;
 paintPrompt();promptFrame=requestAnimationFrame(tickPrompt);
});
$('prompt-reset').addEventListener('click',resetPrompt);
$('prompt-mirror').addEventListener('click',()=>{
 const on=$('prompter').dataset.mirror!=='true';
 $('prompter').dataset.mirror=String(on);
 $('prompt-mirror').setAttribute('aria-pressed',String(on));
});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausePrompt();});
