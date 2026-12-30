
(function(){
  var q=document.getElementById('q'), res=document.getElementById('results')||document.getElementById('qres');
  var catsel=document.getElementById('cat'), authsel=document.getElementById('auth'), count=document.getElementById('count');
  if(!window.INDEX_URL) return;
  fetch(window.INDEX_URL+'?v='+Date.now()).then(r=>r.json()).then(data=>{
    function fill(sel, key){
      if(!sel) return;
      var vals=[...new Set(data.map(x=>x[key]))].sort();
      sel.innerHTML='<option value="">全部'+ (key==='cat'?'分類':'作者') +'</option>'+vals.map(v=>`<option value="${v}">${v}</option>`).join('');
    }
    fill(catsel,'cat'); fill(authsel,'author');
    var home=res && res.id==='qres';
    function href(x){ var dir = x.pending ? 'pending/' : 'skills/'; return ((home ? 'skills/' : '') + (x.pending ? '../pending/' : '') ) ? (home ? (x.pending ? 'pending/' : 'skills/') + x.slug + '.html' : (x.pending ? '../pending/' : '') + x.slug + '.html') : ''; }
    function run(){
      var s=(q&&q.value||'').trim().toLowerCase();
      var c=catsel?catsel.value:'', a=authsel?authsel.value:'';
      var out=data.filter(x=>{
        if(c && x.cat!==c) return false;
        if(a && x.author!==a) return false;
        if(!s) return home? false : true;
        return (x.name+' '+x.cn+' '+x.one+' '+x.cat+' '+(x.kw||'')).toLowerCase().includes(s);
      });
      if(count) count.textContent='共 '+out.length+' 個結果';
      out=out.slice(0, home?8:400);
      res.innerHTML=out.map(x=>`<a class="skillcard" href="${href(x)}"><div class="en">${x.name}</div><div class="t">${x.cn||x.name}</div><div class="d">${(x.one||'').replace(/</g,'&lt;')}</div><div class="chips"><span class="chip">${x.cat}</span></div></a>`).join('');
    }
    if(q) q.addEventListener('input',run);
    if(catsel) catsel.addEventListener('change',run);
    if(authsel) authsel.addEventListener('change',run);
    var p=new URLSearchParams(location.search).get('cat');
    if(p && catsel){catsel.value=decodeURIComponent(p)}
    run();
  });
})();
