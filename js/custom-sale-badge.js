// Sale badges for game posts.
//
// Add an entry keyed by the post slug with the sale end date
// (inclusive, Asia/Tokyo). The badge disappears automatically
// after that date, so no cleanup commit is needed when a sale ends.
(function () {
  var SALES = {
    'Ratatan': '2027-01-04',
    'Guidus-Zero': '2026-12-23',
    'One-Turn-Kill': '2027-01-07',
    'Queens-Domain': '2027-01-08'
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
    badge.textContent = '🏷️ セール中 〜' + Number(parts[1]) + '/' + Number(parts[2])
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
      var until = SALES[slug]
      if (today > until) return

      // Index / archive / tag pages: title links to the post.
      var links = document.querySelectorAll('a[href*="/' + slug + '/"]')
      links.forEach(function (link) {
        if (!link.textContent.trim()) return
        if (link.querySelector('.sale-badge')) return
        link.appendChild(makeBadge(until))
      })

      // Article page: the post title heading.
      if (window.location.pathname.indexOf('/' + slug + '/') !== -1) {
        var headings = document.querySelectorAll('h1, .post-title, .article-title')
        headings.forEach(function (heading) {
          if (!heading.textContent.trim()) return
          if (heading.querySelector('.sale-badge')) return
          heading.appendChild(makeBadge(until))
        })
      }
    })
  }

  document.addEventListener('DOMContentLoaded', addBadges)
  window.addEventListener('load', addBadges)
})()
