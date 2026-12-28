// Sale badges for game posts.
//
// Add an entry keyed by the post slug with the sale end date
// (inclusive, Asia/Tokyo). The badge disappears automatically
// after that date, so no cleanup commit is needed when a sale ends.
(function () {
  var SALES = {
    'Ratatan': { title: 'Ratatan', until: '2027-01-04' },
    'One-Turn-Kill': { title: 'One Turn Kill', until: '2027-01-07' },
    'Queens-Domain': { title: "Queen's Domain", until: '2027-01-08' },
    'Woodo': { title: 'Woodo', until: '2027-01-12' },
    'Absolum': { title: 'Absolum', until: '2027-01-08' },
    'Flamecraft': { title: 'Flamecraft（フレイムクラフト）', until: '2027-01-17' },
    'Pocket-Mirror-GoldenerTraum': { title: 'ポケットミラー～黄金の夢', until: '2027-01-10' },
    'Schrodingers-Call': { title: 'シュレディンガーズ・コール', until: '2027-01-08' },
    'Sora-no-Kiseki-the-1st': { title: '空の軌跡 the 1st', until: '2027-01-08' },
    'Sora-no-Kiseki-the-2nd': { title: '空の軌跡 the 2nd', until: '2027-01-08' },
    'Paranormasight-FILE38': { title: 'パラノマサイト FILE38 伊勢人魚物語', until: '2027-01-11' },
    'Little-Witch-in-the-Woods': { title: 'Little Witch in the Woods', until: '2027-01-11' }
  }

  function todayInTokyo() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tokyo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date())
  }

  function makeBadge(until) {
    var parts = until.split('-')
    var badge = document.createElement('span')
    badge.className = 'sale-badge'
    badge.textContent = 'セール中 〜' + Number(parts[1]) + '/' + Number(parts[2])
    badge.style.cssText = [
      'display:inline-block',
      'vertical-align:middle',
      'background:#e53935',
      'color:#fff',
      'font-size:12px',
      'font-weight:700',
      'line-height:1.4',
      'border-radius:999px',
      'padding:3px 9px',
      'margin-left:8px',
      'white-space:nowrap'
    ].join(';')
    return badge
  }

  function addBadges() {
    var today = todayInTokyo()
    Object.keys(SALES).forEach(function (slug) {
      var sale = SALES[slug]
      var until = sale.until
      if (today > until) return

      // Index / archive / tag pages: title links to the post.
      // On article pages, skip title links so prev/next navigation
      // does not get a badge; the article title heading is handled below.
      var isArticlePage = /^\/\d{4}\/\d{2}\/\d{2}\//.test(window.location.pathname)
      var links = isArticlePage ? [] : document.querySelectorAll('a[href*="/' + slug + '/"]')
      links.forEach(function (link) {
        var text = link.textContent.trim()
        if (!text) return
        if (text.indexOf('続きを読む') !== -1) return
        if (link.querySelector('.sale-badge')) return
        link.appendChild(makeBadge(until))
      })

      // Article page: the post title heading.
      if (window.location.pathname.indexOf('/' + slug + '/') !== -1) {
        var headings = document.querySelectorAll('h1, h2, .post-title, .cover-post-title, .article-title, .title')
        headings.forEach(function (heading) {
          if (heading.textContent.trim() !== sale.title) return
          if (heading.querySelector('.sale-badge')) return
          heading.appendChild(makeBadge(until))
        })
      }
    })
  }

  document.addEventListener('DOMContentLoaded', addBadges)
  window.addEventListener('load', addBadges)
})()
