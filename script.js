(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var fa=function(n){return Number(n).toLocaleString('fa-IR',{useGrouping:false})};
var secs=$$('main > section');
/* TOC + rail */
var toc=$('#tocList'),rail=$('#rail');
secs.forEach(function(s,i){
  if(s.id!=='toc'&&s.id!=='cover'){
    var a=document.createElement('a');a.href='#'+s.id;
    var w=(s.innerText||'').trim().split(/\s+/).length,m=Math.max(1,Math.round(w/180));
    a.innerHTML='<i>'+fa(String(i-1).padStart(2,'0'))+'</i><span>'+s.dataset.t+'</span><em>'+s.dataset.f+' · '+fa(m)+' دقیقه</em>';
    toc.appendChild(a);
  }
  var d=document.createElement('a');d.href='#'+s.id;d.dataset.t=s.dataset.t;d.setAttribute('aria-label',s.dataset.t);rail.appendChild(d);
});
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
$$('.rv').forEach(function(el,i){el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
/* scroll status */
var rails=rail.children;
function upd(){
  var h=document.documentElement,max=h.scrollHeight-innerHeight,p=max>0?Math.min(1,scrollY/max):0;
  $('#rg').style.strokeDashoffset=100-p*100;
  $('#rn').textContent=fa(Math.round(p*100));
  var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<innerHeight*.4)cur=i});
  for(var i=0;i<rails.length;i++)rails[i].classList.toggle('on',i===cur);
}
addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
/* theme */
$('#theme').onclick=function(){var r=document.documentElement,d=r.dataset.theme==='dark'||(!r.dataset.theme&&matchMedia('(prefers-color-scheme:dark)').matches);r.dataset.theme=d?'light':'dark'};
/* cursor */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  var g=$('#glow'),gx=0,gy=0,c=$('#cur'),x=innerWidth/2,y=innerHeight/2,tx=x,ty=y,vals=[2,4,8,16,32,64,128,256,512,1024,2048],vi=0;
  document.body.classList.add('cc');
  addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;c.style.opacity=1;g.style.opacity=1;
    var t=e.target.closest&&e.target.closest('a,button,.card,.item,.t');c.classList.toggle('big',!!t);g.classList.toggle('big',!!t);
    if(t&&c.textContent==fa(vals[vi])&&false){}
  });
  (function loop(){x+=(tx-x)*.25;y+=(ty-y)*.25;c.style.left=x+'px';c.style.top=y+'px';gx+=(x-gx)*.12;gy+=(y-gy)*.12;g.style.left=gx+'px';g.style.top=gy+'px';requestAnimationFrame(loop)})();
  addEventListener('mousedown',function(e){c.classList.add('dn');
    vi=(vi+1)%vals.length;c.textContent=fa(vals[vi]);
    var cols=['#edc22e','#f67c5f','#f65e3b','#f2b179'];
    for(var i=0;i<8;i++){var s=document.createElement('i');s.className='sp-t';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
      var a=i/8*6.28;s.style.setProperty('--dx',Math.cos(a)*40+'px');s.style.setProperty('--dy',Math.sin(a)*40+'px');
      s.style.background=cols[i%4];document.body.appendChild(s);setTimeout(function(n){n.remove()},700,s)}
  });
  addEventListener('mouseup',function(){c.classList.remove('dn')});
  document.addEventListener('mouseleave',function(){c.style.opacity=0;g.style.opacity=0});
}
  /* back to top */
  var tt=$('#toTop');
  addEventListener('scroll',function(){tt.classList.toggle('show',scrollY>500)},{passive:true});
  tt.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
  /* save as pdf */
  $('#pdfBtn').onclick=function(){window.print()};
})();
