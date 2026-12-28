(function(){
var $=function(i){return document.getElementById(i)};
var nv=$('nv'),mb=$('mb'),page=document.body.getAttribute('data-page')||'home';
var map={home:'/',about:'/about/',academics:'/academics/',admissions:'/admissions/',people:'/people/',life:'/life/',parents:'/parents/',contact:'/contact/'};
document.querySelectorAll('nav a').forEach(function(a){if(a.getAttribute('href')===map[page]&&!a.classList.contains('cta'))a.setAttribute('aria-current','page')});
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fd(s){var d=new Date(s);return isNaN(d)?esc(s):d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}
function card(i){return '<div class="card tilt"><span class="tag">'+esc(i.tag||'News')+'</span><small>'+fd(i.date)+'</small><h3>'+esc(i.title)+'</h3><p>'+esc(i.text)+'</p></div>'}
function put(id,h){var e=$(id);if(e)e.innerHTML=h}
function jget(f,fb){return fetch('/content/'+f+'.json',{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return fb})}
jget('news',window.NEWS||[]).then(function(N){
var none='<div class="card"><p>No announcements yet.</p></div>';
put('news-home',N.length?N.slice(0,3).map(card).join(''):none);put('news-all',N.length?N.map(card).join(''):none)});
jget('gallery',[]).then(function(G){if(!G.length)return;
put('gal',G.map(function(g){return '<figure class="gi tilt"><img loading="lazy" decoding="async" src="/uploads/gallery/'+esc(g.file)+'" alt="'+esc(g.caption||'Photo from Tenny International School System')+'">'+(g.caption?'<figcaption>'+esc(g.caption)+'</figcaption>':'')+'</figure>'}).join(''))});
jget('events',[]).then(function(E){var t=new Date().toISOString().slice(0,10);E=E.filter(function(e){return e.date>=t});if(!E.length)return;
put('cal',E.map(function(e){return '<p><b>'+fd(e.date)+'</b> \u2014 '+esc(e.title)+'</p>'}).join(''))});
jget('settings',{}).then(function(s){
if(/^https?:\/\//i.test(s.webmail||'')){var w=$('wm');if(w)w.href=s.webmail}
var dg=String(s.whatsapp||'').replace(/\D/g,'');if(dg.length>=8){['wab','wa2'].forEach(function(i){var e=$(i);if(e)e.href='https://wa.me/'+dg})}
if(s.handbook)put('hb','<h3>School handbook</h3><p>Updated '+fd(s.handbook_updated)+'</p><p><a class="btn" href="/uploads/handbook.pdf?v='+esc(s.handbook_v||s.handbook_updated)+'" download>Download (PDF)</a></p>');
if(s.fees&&s.fees.length&&$('fees-t')){var t=document.querySelector('#fees-h .tbc');if(t)t.remove();
put('fees-t','<tr><th>Level</th><th>Registration</th><th>Tuition per term</th></tr>'+s.fees.map(function(r){return '<tr><td>'+esc(r.level)+'</td><td>'+esc(r.reg||'\u2014')+'</td><td>'+esc(r.tuition||'\u2014')+'</td></tr>'}).join(''));
if(s.fees_note&&$('fees-n'))$('fees-n').textContent=s.fees_note}
if(s.refund&&$('fees-r')){var r=$('fees-r');r.innerHTML='<b>Refund policy:</b> ';r.appendChild(document.createTextNode(s.refund))}});
jget('staff',[]).then(function(S){
function ini(n){return esc(String(n).replace(/^(Dr|Prof|Mr|Mrs|Ms)\.?\s+/i,'').charAt(0).toUpperCase())}
function pc(p){return '<div class="card tilt">'+(p.photo?'<img class="ava avp" loading="lazy" src="/uploads/staff/'+esc(p.photo)+'" alt="'+esc(p.name)+'">':'<div class="ava">'+ini(p.name)+'</div>')+'<h3>'+esc(p.name)+'</h3><p>'+esc(p.role||'')+'</p></div>'}
[['Leadership','lead'],['Faculty','fac']].forEach(function(g){if(!$(g[1]))return;var L=S.filter(function(p){return p.group===g[0]});if(!L.length)return;
put(g[1],L.map(pc).join(''));var t=document.querySelector('#'+g[1]+'-h .tbc');if(t)t.remove()})});
document.documentElement.classList.add('js');
document.querySelectorAll('.pg h2,.chips span,.band,.msg,ol.steps li,.pq').forEach(function(n){n.classList.add('rv')});
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(n){io.observe(n)})}else document.querySelectorAll('.rv').forEach(function(n){n.classList.add('in')});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv&&nv.classList.contains('open')){nv.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.focus()}});
if(mb)mb.onclick=function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
document.addEventListener('pointermove',function(e){
var t=e.target.closest&&e.target.closest('.tilt');
if(!t||e.pointerType==='touch')return;
var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
t.style.transform='perspective(800px) rotateY('+(x*8)+'deg) rotateX('+(-y*8)+'deg) translateZ(8px)';t.style.setProperty('--gx',(x+.5)*100+'%');t.style.setProperty('--gy',(y+.5)*100+'%');
});
document.addEventListener('pointerout',function(e){var t=e.target.closest&&e.target.closest('.tilt');if(t)t.style.transform=''});
var f=$('f'),fm=$('fmsg');
if(f&&fm){
function rid(){var a=new Uint8Array(12);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(b){return('0'+b.toString(16)).slice(-2)}).join('')}
var t0=Date.now(),idem=rid();
function say(t,bad){fm.textContent=t;if(bad){f.classList.remove('shake');void f.offsetWidth;f.classList.add('shake')}}
function done(){fm.innerHTML='<div class="okc"><svg class="ck" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><div><b>Thank you. We have your enquiry.</b><br>The school will contact you using the details you gave.</div></div><div class="cf" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'}
f.onsubmit=function(e){e.preventDefault();var d=new FormData(f);d.append('el',Date.now()-t0);d.append('idem',idem);var b=f.querySelector('button');b.disabled=true;say('Sending\u2026');
fetch('/enquiry.php',{method:'POST',body:d}).then(function(r){return r.json().then(function(j){return{ok:r.ok&&j.ok,j:j}})}).then(function(x){
if(x.ok){f.reset();t0=Date.now();idem=rid();done()}else say(x.j.error||'Please check your details and try again.',true)})
.catch(function(){say('We could not send this online, so your email app will open instead.');location.href='mailto:info@tennyintss.org?subject='+encodeURIComponent('Admission enquiry - '+d.get('lv'))+'&body='+encodeURIComponent('Parent: '+d.get('n')+'\nPhone: '+d.get('p')+'\n\n'+d.get('m'))})
.then(function(){b.disabled=false})};
}
})();
