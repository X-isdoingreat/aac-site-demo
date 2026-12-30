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

  // 咨询演示：只在页面内切换显示，不发送任何数据
  var dlg=$('#dlg'), form=$('#form'), done=$('#done'), dir=$('#f-dir'), how=$('#f-how'), val=$('#f-val'), rel=$('#f-rel'), project='';
  var page=document.body.dataset;
  function showRel(){var on=project&&dir.value==='亚美传媒';rel.hidden=!on;rel.textContent=on?'相关项目 · '+project:''}
  $$('[data-contact]').forEach(function(b){b.onclick=function(e){
    e.preventDefault();
    project=b.dataset.project||page.project||'';
    var d=b.dataset.dir||page.dir; if(d)dir.value=d;
    how.selectedIndex=0;val.value=how.value;
    form.hidden=false;done.hidden=true;showRel();dlg.showModal();
  }});
  dir.onchange=showRel;
  how.onchange=function(){val.value=how.value};
  form.onsubmit=function(e){e.preventDefault();
    var on=project&&dir.value==='亚美传媒';
    $('#done-t').textContent='咨询方向：'+dir.value+(on?'（'+project+'）':'')+'。正式上线后，顾问会通过'+how.options[how.selectedIndex].text+'与您联系。本次为演示，未发送任何信息。';
    form.hidden=true;done.hidden=false;
  };
  $('#dlg-x').onclick=$('#done-x').onclick=function(){dlg.close()};
  dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
})();
