(function(){
  var WA='27826984950', MAIL='charles@lombkor.co.za';
  var $=function(s,r){return (r||document).querySelector(s)};

  var menu=$('.menu'), nav=$('nav');
  menu.addEventListener('click',function(){
    var open=nav.classList.toggle('open'); menu.setAttribute('aria-expanded',open); menu.textContent=open?'Close':'Menu';
  });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&nav.classList.contains('open')){menu.click();menu.focus();} });

  var strip=$('.strip');
  if(strip) $('.pause',strip).addEventListener('click',function(){
    var p=strip.classList.toggle('paused'); this.setAttribute('aria-label',p?'Play the sliding logos':'Pause the sliding logos');
  });

  /* Quick check: four questions, then a ready-written message for Charles. */
  var box=$('#check');
  if(box){
    var Q=[
      ['Who needs cover?','For',['Just me','Me and my partner','My family','My staff']],
      ['What do you need help with?','Help with',['Finding a medical aid','Paying less than I do now','Checking I\u2019m on the right option','Gap cover','A claim or authorisation','Something else']],
      ['Are you on a medical aid now?','Now',['Yes','No, not at the moment','No, I\u2019ve never had one','Yes, but I want to move']],
      ['Where do you live?','Area',['Pretoria','Johannesburg','Elsewhere in Gauteng','Outside Gauteng']]
    ], a=[], i=0;
    var el=function(t,c,x){var n=document.createElement(t); if(c)n.className=c; if(x)n.textContent=x; return n;};
    var draw=function(focus){
      box.textContent='';
      box.appendChild(el('h2','','What do you need help with?'));
      if(i<Q.length){
        box.appendChild(el('p','step','Question '+(i+1)+' of '+Q.length));
        var f=el('fieldset'), l=el('legend','',Q[i][0]); l.tabIndex=-1; f.appendChild(l);
        Q[i][2].forEach(function(t){var b=el('button','opt',t); b.type='button'; b.onclick=function(){a[i]=t;i++;draw(true)}; f.appendChild(b);});
        box.appendChild(f); if(focus) l.focus({preventScroll:true});
      } else {
        var p=el('p','step','Thanks. Send this to me and I\u2019ll know where to start.'); p.tabIndex=-1; box.appendChild(p);
        var d=el('dl'); Q.forEach(function(q,n){d.appendChild(el('dt','',q[0]));d.appendChild(el('dd','',a[n]));}); box.appendChild(d);
        var txt='Hi Charles, I did the quick check on your website.\n'+Q.map(function(q,n){return q[1]+': '+a[n]}).join('\n');
        var w=el('a','btn dark','Send on WhatsApp'); w.href='https://wa.me/'+WA+'?text='+encodeURIComponent(txt); w.target='_blank'; w.rel='noopener'; box.appendChild(w);
        var m=el('a','btn tint','Send by email'); m.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Quick check from your website')+'&body='+encodeURIComponent(txt); box.appendChild(m);
        if(focus) p.focus({preventScroll:true});
      }
      if(i){var k=el('button','back','Back'); k.type='button'; k.onclick=function(){i--;draw(true)}; box.appendChild(k);}
    };
    draw();
  }

  var form=$('#enquiry');
  if(form) form.addEventListener('submit',function(e){
    e.preventDefault();
    var ok=true, msg=$('.msg',form);
    ['name','phone','email'].forEach(function(n){
      var f=form.elements[n], er=$('#e-'+n), v=f.value.trim(), bad=n==='phone'?v.replace(/\D/g,'').length<9:n==='email'?!!v&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v):!v;
      er.hidden=!bad; f.setAttribute('aria-invalid',bad); if(bad&&ok){f.focus();ok=false;}
    });
    if(!ok) return;
    msg.hidden=false;
    if(!form.dataset.key){ msg.textContent='Preview only: the form works, but it isn\u2019t connected to Charles\u2019s email yet, so nothing was sent.'; return; }
    var b=$('button',form); b.disabled=true; msg.textContent='Sending\u2026';
    var data=new FormData(form); data.append('access_key',form.dataset.key); data.append('subject','Website enquiry from '+form.elements.name.value.trim()); data.append('from_name','My Medical Cover website');
    var mail=form.elements.email.value.trim(); if(mail){data.set('email',mail);data.append('replyto',mail);}else data.delete('email');
    fetch('https://api.web3forms.com/submit',{method:'POST',body:data}).then(function(r){return r.json()}).then(function(r){
      if(!r.success) throw 0; form.reset(); msg.textContent='Thank you. Your message has been sent and I\u2019ll be in touch.';
    }).catch(function(){ msg.textContent='Sorry, that didn\u2019t send. Please WhatsApp or call me on 082 698 4950.'; }).then(function(){b.disabled=false});
  });

  var pv=$('.pv');
  if(pv){
    var set=function(t){document.documentElement.dataset.theme=t; try{localStorage.setItem('lk-theme',t)}catch(e){} pv.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.value===t)})};
    var s; try{s=localStorage.getItem('lk-theme')}catch(e){}
    set(s||document.documentElement.dataset.theme); pv.addEventListener('click',function(e){if(e.target.value)set(e.target.value)});
  }
})();
