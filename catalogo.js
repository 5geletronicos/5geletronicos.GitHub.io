(function(){var C=window.CATEGORIAS,P=window.PRODUTOS,cat=new URLSearchParams(location.search).get('cat')||'',q='',shown=24;
var nm={};C.forEach(function(c){nm[c.id]=c.nome});
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
var chips=document.getElementById('chips'),grid=document.getElementById('pgrid'),more=document.getElementById('more'),cnt=document.getElementById('cnt'),s=document.getElementById('busca');
function wa(p){var m='Olá! Vim pelo site da 5G Eletrônicos e gostaria de consultar o preço e a disponibilidade de: '+p.n+' ('+nm[p.c]+').';return 'https://wa.me/'+window.WA_NUM+'?text='+encodeURIComponent(m)}
function esc(t){return t.replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function draw(){chips.innerHTML='';[{id:'',nome:'Todos'}].concat(C).forEach(function(c){var b=document.createElement('button');b.className='chip'+(c.id===cat?' on':'');b.textContent=c.nome;b.onclick=function(){cat=c.id;shown=24;draw()};chips.appendChild(b)});
var l=P.filter(function(p){return(!cat||p.c===cat)&&(!q||norm(p.n+' '+nm[p.c]).indexOf(q)>-1)});cnt.textContent=l.length+' produto(s)';
grid.innerHTML=l.slice(0,shown).map(function(p){return '<article class="prod"><img src="'+p.i+'" alt="'+esc(p.n)+'" loading="lazy" width="420" height="420"><div class="b"><span class="cat">'+nm[p.c]+'</span><h3>'+esc(p.n)+'</h3><a class="btn" rel="noopener" href="'+wa(p)+'">CONSULTAR PREÇO NO WHATSAPP</a></div></article>'}).join('')||'<p style="color:#a7a7b0">Nenhum produto encontrado. Fale com a equipe pelo WhatsApp: nós temos muito mais itens do que os mostrados aqui.</p>';
more.style.display=l.length>shown?'inline-flex':'none'}
s.addEventListener('input',function(){q=norm(s.value.trim());shown=24;draw()});more.onclick=function(){shown+=24;draw()};draw()})();