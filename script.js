(function(){
 var r=document.documentElement,b=document.getElementById('theme');
 try{var s=localStorage.getItem('theme');if(s)r.setAttribute('data-theme',s)}catch(e){}
 b.addEventListener('click',function(){
  var dark=r.getAttribute('data-theme')?r.getAttribute('data-theme')==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  var n=dark?'light':'dark';r.setAttribute('data-theme',n);
  try{localStorage.setItem('theme',n)}catch(e){}
 });
 document.getElementById('y').textContent=new Date().getFullYear();
 var f=document.getElementById('form'),msg=document.getElementById('msg');
 f.addEventListener('submit',function(e){
  e.preventDefault();
  var v=function(i){return document.getElementById(i).value.trim()},n=v('n'),c=v('c'),a=v('a'),m=v('m');
  if(!n||!c||!a||!m){msg.textContent='Completa todos los campos para continuar.';return}
  if(!/^\S+@\S+\.\S+$/.test(c)){msg.textContent='Revisa el formato del correo.';return}
  var body='Nombre: '+n+'\nCorreo: '+c+'\n\n'+m;
  location.href='mailto:antonioadolfo0827@gmail.com?subject='+encodeURIComponent('Proyecto: '+a)+'&body='+encodeURIComponent(body);
  msg.textContent='Se abrió tu aplicación de correo con el mensaje listo para enviar.';
 });
})();