(function () {
  'use strict';

  var STORAGE_KEY = 'ptc-theme';

  function getTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      return saved === 'dark' ? 'dark' : 'light';
    } catch (e) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (e) {}
    document.querySelector('meta[name=theme-color]').content = theme === 'dark' ? '#101211' : '#fafaf8';
    var btn = document.getElementById('ptcThemeToggle');
    if (btn) {
      var isDark = theme === 'dark';
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? 'Switch to Light theme' : 'Switch to Dark theme');
      var sun = btn.querySelector('[data-icon="sun"]');
      var moon = btn.querySelector('[data-icon="moon"]');
      if (sun && moon) {
        sun.classList.toggle('hidden', !isDark);
        moon.classList.toggle('hidden', isDark);
      }
    }
  }

  function initThemeToggle() {
    applyTheme(getTheme());
    var btn = document.getElementById('ptcThemeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
        applyTheme(next);
      });
    }
  }

  initThemeToggle()
  const byId=id=>document.getElementById(id)
  const menu=byId('mobileMenu'), toggle=byId('mobileMenuBtn')
  function setMenu(open){
    toggle.setAttribute('aria-expanded',String(open))
    menu.classList.toggle('open',open)
  }
  toggle.onclick=()=>setMenu(!menu.classList.contains('open'))
  document.addEventListener('click',e=>{
    if(!toggle.contains(e.target)&&!menu.contains(e.target))setMenu(false)
  })
  const modal=byId('ptcSearchModal'), input=byId('ptcSearchInput'), list=byId('ptcSearchResults')
  let index
  function search(){
    const words=input.value.trim().toLowerCase().split(/\s+/)
    const hits=index.filter(item=>input.value.trim()?words.every(w=>[item.title,item.cat,item.kw,item.desc].join(' ').toLowerCase().includes(w)):item.featured).slice(0,12)
    list.replaceChildren()
    if(!hits.length)list.textContent='No matches. Try a salary amount or a shorter topic.'
    for(const item of hits){
      const a=document.createElement('a')
      a.href=item.url
      a.textContent=item.title
      list.append(a)
    }
  }
  async function open(){
    setMenu(false)
    modal.showModal()
    input.focus()
    try{
      index??=await (await fetch('/search-index.json')).json()
      search()
    }catch{list.textContent='Search could not load. Browse All tools or Guides.'}
  }
  byId('ptcSearchBtn').onclick=open
  byId('ptcSearchClose').onclick=()=>modal.close()
  input.oninput=()=>{if(index)search()}
  input.onkeydown=e=>{if(e.key==='Enter')list.querySelector('a')?.click()}
  list.onclick=()=>window.gtag?.('event','site_search_selection')
  document.addEventListener('keydown',e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
      e.preventDefault()
      if(modal.open)modal.close()
      else open()
    }
    if(e.key==='Escape'&&menu.classList.contains('open')){setMenu(false);toggle.focus()}
  })
  const filter=byId('filter'),topic=byId('topic')
  if(filter){
    const items=[...document.querySelectorAll('.listing a')]
    const update=()=>{
      let n=0
      for(const item of items){
        item.hidden=!!((topic.value&&item.dataset.topic!==topic.value)||!item.textContent.toLowerCase().includes(filter.value.trim().toLowerCase()))
        if(!item.hidden)n++
      }
      byId('count').textContent=n?n+' results':'No matches. Try another topic.'
    }
    filter.oninput=topic.onchange=update
    update()
  }
  const grade=byId('findGrade')
  if(grade){
    grade.oninput=()=>document.querySelector('article table')?.querySelectorAll('tbody tr').forEach(row=>{
      const n=grade.value.replace(/\D/g,'')
      row.hidden=!!n&&row.cells[0].textContent.replace(/\D/g,'').replace(/^0/,'')!==n
    })
    document.querySelector('a[download]').onclick=()=>window.gtag?.('event','chart_download')
  }
  const heads=document.querySelectorAll('.article-page .prose h2')
  if(heads.length>=3){
    const details=document.createElement('details')
    details.innerHTML='<summary>In this guide</summary>'
    details.className='toc'
    heads.forEach((h,i)=>{
      if(!h.id)h.id='section-'+(i+1)
      const a=document.createElement('a')
      a.href='#'+h.id
      a.textContent=h.textContent.trim()
      details.append(a)
    })
    document.querySelector('.article-page .prose').prepend(details)
    const progress=document.createElement('progress')
    progress.setAttribute('aria-label','Reading progress')
    document.body.append(progress)
    const update=()=>progress.value=scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)
    addEventListener('scroll',update,{passive:true})
    update()
  }
})()

document.getElementById('printCard')?.addEventListener('click',()=>window.print())
