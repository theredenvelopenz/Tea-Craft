(function(){
  var C=window.TC_CONFIG||{},R=document.getElementById('r'),bad=0;
  function row(ok,t,d,soft){if(!ok&&!soft)bad++;var li=document.createElement('li');li.className=ok?'ok':'bad';li.innerHTML='<b>'+(ok?'✓':'✗')+'</b><span>'+t+(d?'<small>'+d+'</small>':'')+'</span>';R.appendChild(li)}
  var keys=[C.SUPABASE_ANON_KEY,C.SUPABASE_ANON_KEY_ALT].filter(Boolean),U=C.SUPABASE_URL;
  row(true,'Website files loaded','You are looking at this page from '+location.host);
  row(!!(U&&keys.length),'Database address is set up',U||'missing');
  if(!U||!keys.length){fin();return}
  function get(path,k){return fetch(U+path,{headers:{apikey:k,Authorization:'Bearer '+k}}).then(function(r){return r.text().then(function(t){return{s:r.status,t:t}})})}
  var chain=Promise.resolve(null),good=null;
  keys.forEach(function(k,i){chain=chain.then(function(){return get('/rest/v1/site_info?select=id&limit=1',k).then(function(r){row(r.s===200,'Database accepts access key '+(i+1)+(i===0?' (main)':' (backup)'),'HTTP '+r.s+(r.s===200?'':' '+r.t.slice(0,90)),true);if(r.s===200&&!good)good=k}).catch(function(e){row(false,'Could not reach the database with key '+(i+1),String(e).slice(0,90),true)})})});
  chain.then(function(){
    if(!good){row(false,'No access key works','The website cannot read the database');return}
    return get('/rest/v1/menu_items?select=name,image_url&is_active=eq.true&order=sort_order',good).then(function(r){
      var list=[];try{list=JSON.parse(r.t)}catch(e){}
      row(r.s===200&&list.length>0,'Menu is readable by visitors',r.s===200?(list.length+' visible drinks: '+list.map(function(x){return x.name}).join(', ')):'HTTP '+r.s+' '+r.t.slice(0,90));
      return get('/rest/v1/events?select=title&is_active=eq.true&order=sort_order',good).then(function(er){var el=[];try{el=JSON.parse(er.t)}catch(e){}row(er.s===200,'Events are readable by visitors',er.s===200?(el.length+' visible events'):'HTTP '+er.s+' '+er.t.slice(0,90))}).then(function(){
      var withPic=list.filter(function(x){return x.image_url});
      if(!withPic.length)return;
      var u=withPic[0].image_url;if(!/^https?:/.test(u))u='/'+u.replace(/^\/+/,'');
      return fetch(u).then(function(p){row(p.ok,'A drink photo loads','HTTP '+p.status+' '+u.slice(0,90))}).catch(function(e){row(false,'A drink photo does not load',String(e).slice(0,90))});
    });
    });
  }).then(fin);
  function fin(){var s=document.getElementById('sum');s.className=bad?'fail':'good';s.textContent=bad?'Something needs fixing. Please send a screenshot of this page.':'Everything is working. Changes made in the admin will show on the website.'}
})();
