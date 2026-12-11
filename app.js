'use strict';
const escenarios={
 negocio:[
  ['¿Cómo llega tu pedido a estar listo?','Abra con un plano detalle del producto terminado.','Corte a dos pasos de preparación.','Aquí cuidamos hasta los detalles que no se ven.','Cierre con el producto listo para entregar.'],
  ['Esto es lo primero que revisamos.','Muestre una acción del equipo en primer plano.','Enseñe la herramienta y el resultado.','Así sabemos que podemos entregar el pedido.','Deje el resultado en pantalla, sin taparlo.']],
 educacion:[
  ['¿Qué pasa si aprendes haciendo?','Muestre un ejercicio ya resuelto y luego su inicio.','Grabe la mano haciendo una parte clave del ejercicio.','Una idea se recuerda mejor cuando la pones a prueba.','Repita el resultado con una toma limpia.'],
  ['Prueba esto para entender un tema difícil.','Escriba el tema en una libreta.','Dibuje un ejemplo que se vea en la vida diaria.','Si puedes explicarlo con un ejemplo, ya diste el primer paso.','Muestre el dibujo terminado.']],
 gastronomia:[
  ['Escucha cómo empieza este plato.','Arranque con el sonido real de la sartén.','Haga dos cortes: ingrediente fresco y cocción.','El cambio de textura te avisa cuándo está listo.','Sirva el plato en un plano cercano.'],
  ['El toque final cambia todo.','Encuadre el plato justo antes del emplatado.','Agregue un ingrediente, sin acelerar ese momento.','Deja espacio para que el sabor principal se note.','Gire el plato ligeramente hacia la luz.']],
 creacion:[
  ['Mira de dónde salió esta idea.','Muestre el resultado durante un segundo y cambie al boceto.','Compare una decisión del boceto con la pieza final.','Cambiar una decisión fue suficiente para aclarar el mensaje.','Cierre con el trabajo completo, centrado.'],
  ['Esto casi no entra en el proyecto.','Señale un detalle en primer plano.','Muestre el antes y el después con el mismo encuadre.','El detalle se quedó porque ayuda a entender la pieza.','Vuelva al detalle con el resultado final.']]
};
const ctas={consultas:'Si quieres saber más, escríbeme.',informar:'Guárdalo para probarlo después.',comunidad:'¿Tú qué harías distinto? Cuéntamelo.'};
const $=id=>document.getElementById(id); let variante=0, texto='';
function mostrar(){
 const [gancho,apertura,desarrollo,frase,cierre]=escenarios[$('nicho').value][variante];
 const bloques=[['0–3 s','Gancho',apertura,gancho],['3–11 s','Desarrollo',desarrollo,frase],['11–15 s','Cierre',cierre,ctas[$('meta').value]]];
 $('guion').replaceChildren(...bloques.map(([tiempo,titulo,accion,linea])=>{
  const div=document.createElement('div');div.className='frame';
  const marca=document.createElement('b');marca.textContent=tiempo;
  const info=document.createElement('div'), nombre=document.createElement('strong'), plano=document.createElement('p'), voz=document.createElement('p');
  nombre.textContent=titulo;plano.textContent=accion;voz.textContent='Voz o texto: «'+linea+'»';
  info.append(nombre,plano,voz);div.append(marca,info);return div;
 }));
 texto=bloques.map(([t,n,a,l])=>t+' | '+n+'\nToma: '+a+'\nVoz o texto: «'+l+'»').join('\n\n');
 $('resultado').hidden=false;$('otra').disabled=false;$('aviso').textContent='';$('respaldo').hidden=true;
}
$('form').addEventListener('submit',e=>{e.preventDefault();variante=0;mostrar();});
$('otra').addEventListener('click',()=>{variante=1-variante;mostrar();});
$('copiar').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(texto);$('aviso').textContent='Guion copiado.';}
 catch{$('respaldo').hidden=false;$('respaldo').value=texto;$('respaldo').focus();$('respaldo').select();$('aviso').textContent='Seleccione y copie el texto.';}
});
