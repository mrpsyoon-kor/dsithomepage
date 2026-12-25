/* DSIT 공통: 휴대폰 메뉴 열고 닫기, 연도 표시 */
(function(){
  var b=document.querySelector('.gh-menu'),n=document.getElementById('gh-m');
  function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');}
  if(b&&n){
    b.addEventListener('click',function(){set(!n.classList.contains('open'));});
    n.addEventListener('click',function(e){if(e.target.closest('a'))set(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus();}});
  }
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
})();
