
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
    function cover(x){
      var p={"design":["#ff7a45","#ffd166","設"],"dev":["#5eead4","#3b82f6","碼"],"marketing":["#ff5d8f","#ffb020","銷"],"video":["#8b7cff","#5eead4","影"],"research":["#5eead4","#a78bfa","研"],"roles":["#f472b6","#fbbf24","角"],"anthropic":["#ffd166","#fb923c","官"],"creative":["#fb923c","#a78bfa","創"],"tools":["#94a3b8","#ff7a45","器"],"apple":["#cbd5e1","#94a3b8","果"],"agents":["#22d3ee","#8b7cff","代"],"docs":["#facc15","#fb923c","文"],"email":["#60a5fa","#a78bfa","郵"],"notes":["#4ade80","#facc15","記"],"productivity":["#ffd166","#ff7a45","效"],"social":["#f472b6","#60a5fa","社"],"web":["#38bdf8","#818cf8","網"],"custom":["#e879f9","#fb923c","訂"]}[x.cat_slug]||["#94a3b8","#64748b","他"];
      return `<div class="cover sm"><svg viewBox="0 0 400 132" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g${x.slug}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p[0]}" stop-opacity=".55"/><stop offset=".6" stop-color="#0d111c" stop-opacity=".9"/><stop offset="1" stop-color="${p[1]}" stop-opacity=".35"/></linearGradient></defs><rect width="400" height="132" fill="url(#g${x.slug})"/><circle cx="330" cy="34" r="46" fill="none" stroke="${p[1]}" stroke-opacity=".35"/><text x="24" y="112" font-family="Noto Serif TC,Georgia,serif" font-size="110" font-weight="700" fill="${p[1]}" fill-opacity=".22">${p[2]}</text></svg></div>`;
    }
    function run(){
      var s=(q&&q.value||'').trim().toLowerCase();
      var c=catsel?catsel.value:'', a=authsel?authsel.value:'';
      var out=data.filter(x=>{
        if(c && x.cat!==c) return false;
        if(a && x.author!==a) return false;
        if(!s) return home? false : true;
        return (x.name+' '+x.cn+' '+x.one+' '+x.cat+' '+(x.kw||'')).toLowerCase().includes(s);
      });
      if(count) count.textContent=out.length+' 個結果';
      out=out.slice(0, home?9:400);
      res.innerHTML=out.map(x=>`<a class="skillcard" href="${x.url}">${cover(x)}<div class="body"><div class="t">${x.cn||x.name}</div><div class="d">${(x.one||'').replace(/</g,'&lt;')}</div><div class="chips"><span class="chip">${x.cat}</span></div></div></a>`).join('');
    }
    if(q) q.addEventListener('input',run);
    if(catsel) catsel.addEventListener('change',run);
    if(authsel) authsel.addEventListener('change',run);
    var p=new URLSearchParams(location.search).get('cat');
    if(p && catsel){catsel.value=decodeURIComponent(p)}
    run();
  });
})();
