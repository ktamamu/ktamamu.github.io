(function () {
  function fixFooter() {
    var themeInfo = document.querySelector('.footer .theme-info')
    if (themeInfo) {
      themeInfo.innerHTML = 'Powered by <a target="_blank" href="https://hexo.io">Hexo</a> & Theme <a class="keep-version" target="_blank" href="https://github.com/XPoet/hexo-theme-keep">Keep</a>'
    }
    var links = document.querySelectorAll('.footer a')
    for (var i = 0; i < links.length; i++) {
      if (links[i].textContent.trim() === 'tamamu') {
        links[i].href = 'https://tamamu.cc'
        links[i].target = '_blank'
      }
    }
  }
  document.addEventListener('DOMContentLoaded', fixFooter)
  window.addEventListener('load', fixFooter)
})()
