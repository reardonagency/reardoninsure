/* ============================================================
   HOMEPAGE SPOTLIGHT LIBRARY
   Every monthly "Spotlight" banner lives here, so it can be reused any year.
   The homepage shows whichever one is active (admin.html picks: Auto by month,
   a specific one, or Off). To add a new spotlight, copy an entry below, give it
   a new id, and add its id to SPOTLIGHT_ORDER at the bottom.
   statsAsOf = the year the numbers were last checked. Re-verify before reusing.
   ============================================================ */
(function () {
  var SPOTLIGHTS = {
    'november-thanksgiving': {
      name: 'Thanksgiving cooking fire safety',
      statsAsOf: 2026,
      badge: '🦃 Thanksgiving Spotlight',
      headline: 'Thanksgiving Is the #1 Day for Home Cooking Fires',
      intro: 'The oven, the stovetop, the turkey fryer, a house full of guests &mdash; Thanksgiving puts more strain on a kitchen than any other day of the year. A few minutes of prep before the big meal, and a quick check that your home coverage still fits, can keep a great day from turning into a claim.',
      stats: [
        ['#1', 'Thanksgiving is the leading day of the year for U.S. home cooking fires'],
        ['1,400+', 'home cooking fires reported to U.S. fire departments on Thanksgiving Day in 2023'],
        ['80%', 'of Thanksgiving Day home fires start with cooking'],
        ['#2 &amp; #3', 'Christmas Day and Christmas Eve, the next-worst days for home cooking fires']
      ],
      myths: [
        ['I can step away from the stove for a minute &mdash; nothing will happen.', 'Unattended cooking is the leading cause of Thanksgiving cooking fires. Stay in the kitchen while anything is on the stovetop, and set a timer when you&rsquo;re using the oven.'],
        ['A turkey fryer is safe as long as I&rsquo;ve used one before.', 'Fire officials generally recommend keeping fryers outdoors, on level ground and well away from the house &mdash; and making sure the turkey is fully thawed and dry before it goes in the oil.'],
        ['My smoke alarms are fine &mdash; I&rsquo;d hear them.', 'Fire officials recommend testing smoke alarms monthly. The day before a house full of guests arrives is a good day to check every one.'],
        ['My homeowners policy automatically covers a full rebuild after a fire.', 'Standard coverage can fall short of true rebuild cost as construction prices rise &mdash; it&rsquo;s worth confirming your dwelling limit still matches today&rsquo;s costs.'],
        ['Insurance only matters after something goes wrong, so there&rsquo;s nothing to do before the holiday.', 'A quick check before guests arrive &mdash; your dwelling limit, your personal liability coverage, and whether an umbrella policy makes sense when you&rsquo;re hosting &mdash; is much easier than sorting it out after a claim.']
      ],
      source: 'Source: National Fire Protection Association (NFPA), Thanksgiving cooking fire research and safety guidance.',
      modal: {
        title: 'Thanksgiving Home Safety Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on a quick check of your home coverage before the holidays &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Thanksgiving Home Safety Check',
        campaign: 'Thanksgiving Cooking Fire Safety',
        placeholder: 'Optional &mdash; e.g. rebuild cost, liability when hosting guests, whether I need an umbrella...'
      }
    },

    'december-holiday': {
      name: 'Holiday candle & Christmas tree fire safety',
      statsAsOf: 2026,
      badge: '🎄 Holiday Spotlight',
      headline: 'Candle and Christmas Tree Fires Peak in December and January',
      intro: 'Lights, candles, a real tree, extra guests and a living room full of gifts &mdash; the holidays add more fire and liability risk to a home than most of the year. A few minutes of prep now, and a quick check that your coverage still fits, can keep a festive season from turning into a claim.',
      stats: [
        ['143', 'home fires a year start with Christmas trees, based on U.S. fire department reports for 2020&ndash;2024'],
        ['3 in 4', 'Christmas tree fires happen in December or January'],
        ['12%', 'of home candle fires happen in December, and Christmas is the peak day (January adds another 10%)'],
        ['835', 'home fires a year start with holiday decorations other than trees, and candles cause about half of December decoration fires']
      ],
      myths: [
        ['My real tree still looks green, so it&rsquo;s fine.', 'A tree that has dried out ignites far faster, and the longer it stays up the drier it gets. Fire officials say to keep the stand filled with water every day, keep the tree at least three feet from heaters and fireplaces, and take it down after the holidays.'],
        ['Leaving the tree lights on overnight is harmless.', 'Electrical lighting is a common ignition source in tree fires. Fire officials recommend turning lights off when you leave the house or go to bed, and replacing any strand with frayed wires or cracked sockets.'],
        ['A candle is safe as long as I&rsquo;m in the room.', 'Candle fires peak in December and January, and Christmas is the single worst day for them. Keep flames away from anything that can burn, blow them out when you leave the room or go to bed, or switch to flameless candles.'],
        ['My homeowners policy covers every gift and decoration at full value.', 'Personal property coverage has limits, and some valuables such as jewelry, electronics and collectibles can have lower sub-limits. A quick check before the gifts arrive tells you whether anything needs extra coverage.'],
        ['The house will be fine while we travel over the holidays.', 'An empty house is where a frozen pipe or a small leak goes unnoticed. Keep the heat on, know where your main water shutoff is, have someone check in, and ask Ryan whether your policy has any vacancy conditions for longer trips.']
      ],
      source: 'Source: National Fire Protection Association (NFPA), winter holiday fire research (U.S. fire department averages, 2020&ndash;2024) and holiday safety guidance.',
      modal: {
        title: 'Holiday Home Safety Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on a quick check of your home coverage for the holidays &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Holiday Home Safety Check',
        campaign: 'Holiday Candle and Christmas Tree Fire Safety',
        placeholder: 'Optional &mdash; e.g. coverage for gifts and valuables, liability when hosting, protecting the house while traveling...'
      }
    },

    'october-cyber': {
      name: 'Cybersecurity & Fire Prevention (October)',
      statsAsOf: 2023,
      badge: '🛡️ Cybersecurity &amp; Fire Spotlight',
      headline: 'October Is Cybersecurity Awareness Month &mdash; And Fire Prevention Week',
      intro: 'Two things worth five minutes this month: locking down your digital life, and making sure everyone in your home could get out safely if there&rsquo;s ever a fire. Both are more affordable to prepare for &mdash; and more common to face &mdash; than most people think.',
      stats: [
        ['$12.5B+', 'in losses reported to the FBI from internet crime in 2023'],
        ['880K+', 'internet crime complaints filed with the FBI in 2023, a record'],
        ['$2.9B', 'lost to business email compromise scams in 2023'],
        ['1M+', 'identity theft reports filed with the FTC in 2023']
      ],
      myths: [
        ['Only big companies get hacked &mdash; I&rsquo;m not a target.', 'Most cybercrime targets individuals directly through phishing, account takeover, and stolen personal information &mdash; not just corporations.'],
        ['My bank will just refund anything that gets stolen.', 'Banks can sometimes reverse fraudulent charges, but they don&rsquo;t cover the time, stress, and ongoing cost of restoring your identity &mdash; that&rsquo;s what identity theft coverage is for.'],
        ['My homeowners policy automatically covers a full rebuild after a fire.', 'Standard coverage can fall short of true rebuild cost as construction prices rise &mdash; it&rsquo;s worth confirming your dwelling limit still matches today&rsquo;s costs.'],
        ['Cyber and fire risk are just scare tactics insurance agents use to sell more coverage.', 'Both risks are well-documented and growing nationally &mdash; a five-minute review this month is a lot cheaper than dealing with either after the fact.']
      ],
      source: 'Sources: FBI Internet Crime Complaint Center (IC3) 2023 Internet Crime Report; Federal Trade Commission Consumer Sentinel Network Data Book 2023.',
      modal: {
        title: 'Cyber &amp; Fire Safety Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on what identity theft protection or a fire/rebuild-cost review would actually look like for you &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Cybersecurity & Fire Prevention',
        campaign: 'Cybersecurity Awareness Month and Fire Prevention Week',
        placeholder: 'Optional &mdash; e.g. identity theft protection, rebuild cost, how much coverage I need...'
      }
    }
  };
  var SPOTLIGHT_ORDER = ['december-holiday', 'november-thanksgiving', 'october-cyber'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function renderBanner(s) {
    var stats = s.stats.map(function (x) {
      return '<div class="spotlight-stat"><span class="spotlight-stat-num">' + x[0] + '</span><span class="spotlight-stat-label">' + x[1] + '</span></div>';
    }).join('\n    ');
    var wideLast = s.myths.length % 2 === 1;
    var myths = s.myths.map(function (m, i) {
      var wide = wideLast && i === s.myths.length - 1 ? ' style="grid-column:1/-1;"' : '';
      return '<div class="myth-card"' + wide + '><span class="myth-tag myth-tag-myth">Myth</span><p class="myth-text">' + m[0] + '</p><span class="myth-tag myth-tag-fact">Fact</span><p class="fact-text">' + m[1] + '</p></div>';
    }).join('\n      ');
    return '<section class="spotlight-banner">\n' +
      '  <div class="spotlight-inner">\n' +
      '    <div class="spotlight-badge">' + s.badge + '</div>\n' +
      '    <h2>' + s.headline + '</h2>\n' +
      '    <p>' + s.intro + '</p>\n' +
      '    <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">\n' +
      '      <button type="button" class="btn btn-primary" onclick="document.getElementById(\'spotlightForm\').style.display=\'block\';document.getElementById(\'spotlightSuccess\').style.display=\'none\';openModal(\'spotlightModal\')">Get More Info →</button>\n' +
      '      <a href="tel:+17192048190" class="btn" style="border:2px solid rgba(255,255,255,0.4);color:var(--white);background:transparent;">📞 Call (719) 204-8190</a>\n' +
      '    </div>\n' +
      '  </div>\n' +
      '  <div class="spotlight-stats">\n    ' + stats + '\n  </div>\n' +
      '  <div class="spotlight-myths">\n' +
      '    <h3>Myth vs. Fact</h3>\n' +
      '    <div class="myth-grid">\n      ' + myths + '\n    </div>\n' +
      '    <p class="spotlight-source">' + s.source + '</p>\n' +
      '  </div>\n' +
      '</section>';
  }

  // fills the popup form (title, text, hidden email subject/campaign, placeholder) for a spotlight
  function fillModal(s, when) {
    var d = when || new Date();
    var set = function (id, fn) { var el = document.getElementById(id); if (el) fn(el); };
    set('spModalTitle', function (el) { el.innerHTML = s.modal.title; });
    set('spModalIntro', function (el) { el.innerHTML = s.modal.intro; });
    set('spModalSubject', function (el) { el.value = s.modal.subject.replace(/&amp;/g, '&'); });
    set('spModalCampaign', function (el) { el.value = MONTHS[d.getMonth()] + ' ' + d.getFullYear() + ' - ' + s.modal.campaign; });
    set('spModalMessage', function (el) { el.setAttribute('placeholder', s.modal.placeholder.replace(/&mdash;/g, '—')); });
  }

  // puts the right spotlight on the homepage (or removes the banner when none is active)
  function show(id) {
    var slot = document.getElementById('spotlight-slot');
    if (!slot) return;
    var s = SPOTLIGHTS[id];
    if (!s) { slot.innerHTML = ''; slot.setAttribute('data-spotlight', 'off'); return; }
    if (slot.getAttribute('data-spotlight') !== id) {
      slot.innerHTML = renderBanner(s);
      slot.setAttribute('data-spotlight', id);
    }
    fillModal(s);
  }

  var api = { SPOTLIGHTS: SPOTLIGHTS, ORDER: SPOTLIGHT_ORDER, renderBanner: renderBanner, fillModal: fillModal, show: show };
  if (typeof window !== 'undefined') window.RASpotlight = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();
