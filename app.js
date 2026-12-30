(function(){
  var $=function(s){return document.querySelector(s)}, $$=function(s){return [].slice.call(document.querySelectorAll(s))};
  var top=$('#top'); addEventListener('scroll',function(){top.classList.toggle('scrolled',scrollY>8)},{passive:true});

  var nav=$('#nav'), burger=$('#burger');
  burger.onclick=function(){var o=nav.classList.toggle('open');burger.setAttribute('aria-expanded',o)};

  // 作品筛选（仅作品页有）
  var tabs=$$('.tabs button'), works=$$('#works .work');
  tabs.forEach(function(b){b.onclick=function(){
    tabs.forEach(function(t){t.setAttribute('aria-pressed',t===b)});
    works.forEach(function(w){w.hidden=b.dataset.f!=='all'&&w.dataset.c!==b.dataset.f});
  }});

  // 联系弹窗：不收集任何信息，只生成带主题的邮件链接和电话链接
  var dlg=$('#dlg'), dir=$('#f-dir'), rel=$('#f-rel'), mail=$('#f-mail'), project='';
  var page=document.body.dataset, to=mail.getAttribute('href').split('?')[0];
  function sync(){
    var on=project&&dir.value==='亚美传媒';
    rel.hidden=!on;rel.textContent=on?'相关项目 · '+project:'';
    var subject='官网咨询｜'+dir.value+(on?'｜'+project:'');
    var body='您好，我想咨询'+dir.value+(on?'（参考项目：'+project+'）':'')+'。\n\n我的情况：\n\n方便联系的时间和方式：\n';
    mail.href=to+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  }
  $$('[data-contact]').forEach(function(b){b.onclick=function(e){
    e.preventDefault();
    project=b.dataset.project||page.project||'';
    var d=b.dataset.dir||page.dir; if(d)dir.value=d;
    sync();dlg.showModal();
  }});
  dir.onchange=sync;
  $('#dlg-x').onclick=function(){dlg.close()};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();
