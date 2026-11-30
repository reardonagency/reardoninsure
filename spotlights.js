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
    },

    'hail-season': {
      name: 'Colorado hail season & your roof',
      statsAsOf: 2026,
      badge: '🌩️ Hail Season Spotlight',
      headline: 'Hail Season Is Coming to Colorado, and Your Roof Is First in Line',
      intro: 'Colorado sits in the middle of &ldquo;hail alley,&rdquo; and the storms that hit here are some of the most expensive in the country. A few minutes before the season starts &mdash; your roof&rsquo;s age, your hail deductible, your car&rsquo;s coverage &mdash; can save you thousands after the first big storm.',
      stats: [
        ['Apr 15 &ndash; Sep 15', 'Colorado&rsquo;s hail season, according to an aerial-imagery study of Colorado homes (2024)'],
        ['26&ndash;54%', 'of homeowners premiums in the Colorado counties studied are driven by hail, versus 1&ndash;25% for wildfire (Colorado Division of Insurance, 2026)'],
        ['$82&ndash;$387', 'the yearly savings the Division of Insurance says hail-fortified roofs could bring'],
        ['1.36%', 'of Colorado roofs are metal, the type that holds up best against hail (2024)']
      ],
      myths: [
        ['Hail only matters if my roof starts leaking.', 'Roof claims are among the most likely and most expensive claims on a home, and hail damage can be there long before a leak shows up. Claims have deadlines, so get the roof looked at after any big storm.'],
        ['My deductible is the same for hail as for everything else.', 'Many Colorado homeowners policies carry a separate wind/hail deductible, often a percentage of the home&rsquo;s insured value instead of a flat dollar amount. Know your number before the storm, not after.'],
        ['An older roof is covered the same as a new one.', 'Many policies pay for older roofs on a depreciated basis, so the check can fall far short of the cost of a new roof. Ask whether your roof is covered at replacement cost or actual cash value.'],
        ['Hail only hits the roof.', 'Siding, windows, gutters, air conditioners and cars take hits too. Hail damage to your car falls under the comprehensive coverage on your auto policy, so it&rsquo;s worth confirming you carry it.'],
        ['A tougher roof isn&rsquo;t worth the cost.', 'Colorado&rsquo;s Division of Insurance estimates that hail-fortified roofs could save $82 to $387 a year, and some roofing choices can qualify for discounts. Ask before you re-roof, not after.']
      ],
      source: 'Sources: Colorado Division of Insurance analysis, reported by CBS Colorado (Feb. 2026); Arturo aerial-imagery report on Colorado hail risk, reported by Insurance Journal (May 2024).',
      modal: {
        title: 'Hail Season Roof &amp; Coverage Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on a quick check of your roof coverage, hail deductible and car coverage before the season &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Hail Season Roof & Coverage Check',
        campaign: 'Colorado Hail Season and Roof Coverage',
        placeholder: 'Optional &mdash; e.g. my roof&rsquo;s age, my wind/hail deductible, whether my car is covered for hail...'
      }
    },

    'heart-month': {
      name: 'American Heart Month & life insurance',
      statsAsOf: 2026,
      badge: '❤️ Heart Health Spotlight',
      headline: 'February Is American Heart Month: Is Your Family Protected?',
      intro: 'Heart disease is the leading cause of death in the United States, and February is the month to think about it. Taking care of your health is the first step. Making sure the people who depend on you would be okay if the worst happened is the second, and it is usually cheaper and easier than people expect.',
      stats: [
        ['#1', 'heart disease is the leading cause of death in the U.S. for men, women and most racial and ethnic groups (CDC)'],
        ['1 in 5', 'U.S. deaths are caused by heart disease, based on CDC mortality data (2021)'],
        ['74M', 'Americans say they need life insurance'],
        ['46%', 'say cost is why they don&rsquo;t have more coverage']
      ],
      myths: [
        ['Life insurance costs more than most people can afford.', 'A policy can cost about as much as a monthly streaming subscription &mdash; often far less than people expect.'],
        ['The life insurance I have through work is enough.', 'Workplace coverage is often limited, tied to your job, and may not match what your family would actually need.'],
        ['Healthy people don&rsquo;t need life insurance.', 'Premiums are generally lowest when you&rsquo;re healthy &mdash; locking in a policy now protects your family and your rate.'],
        ['I&rsquo;m single with no dependents, so it wouldn&rsquo;t help me.', 'Coverage can still cover personal debt, co-signed loans, or funeral costs so they don&rsquo;t fall on your family.']
      ],
      source: 'Sources: Centers for Disease Control and Prevention (CDC), heart disease facts and mortality data; 2025 Insurance Barometer Study, Life Happens and LIMRA.',
      modal: {
        title: 'Life Insurance Check-In',
        intro: 'Answer a couple quick questions and Ryan will follow up with real numbers on what the right life insurance would look like for you &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Life Insurance Check-In (Heart Month)',
        campaign: 'American Heart Month - Life Insurance',
        placeholder: 'Optional &mdash; e.g. how much coverage I need, term vs. whole life, what it would cost...'
      }
    },

    'wildfire': {
      name: 'Wildfire season & rebuild coverage',
      statsAsOf: 2026,
      badge: '🔥 Wildfire Season Spotlight',
      headline: 'Colorado Springs Knows Wildfire. Is Your Home Insured to Rebuild?',
      intro: 'Colorado&rsquo;s wildfires have burned into neighborhoods, not just forests. Before fire season is the time to confirm your dwelling limit still matches today&rsquo;s rebuild costs, and to put together what you would need after a loss.',
      stats: [
        ['346', 'homes destroyed by the 2012 Waldo Canyon Fire in Colorado Springs'],
        ['$453.7M', 'in insured losses from Waldo Canyon, from about 6,648 claims'],
        ['$2B+', 'in losses from the 2021 Marshall Fire, the costliest wildfire in Colorado history'],
        ['67%', 'of Boulder County homeowners who lost their homes in the Marshall Fire did not have enough insurance to replace them (Colorado Division of Insurance)']
      ],
      myths: [
        ['Wildfire is a mountain problem, not a city problem.', 'Waldo Canyon destroyed homes inside Colorado Springs neighborhoods, and the Marshall Fire tore through suburban subdivisions in Boulder County.'],
        ['My policy will rebuild my home no matter what.', 'After the Marshall Fire, the state found about two out of three homeowners who lost their homes were underinsured. Check your dwelling limit against today&rsquo;s rebuild costs, not what you paid for the house.'],
        ['If I have to evacuate, I&rsquo;m on my own.', 'Many policies include additional living expense coverage for lodging and meals if you can&rsquo;t live at home after a covered loss. Know the limit and the time cap before you need it.'],
        ['A home inventory is overkill.', 'A quick video walkthrough of your home and belongings, saved in the cloud, can speed up a claim after a loss. Do it before fire season.'],
        ['Wildfire is what&rsquo;s driving up my home insurance bill.', 'The Division of Insurance&rsquo;s analysis of 11 Colorado counties found wildfire accounts for 1&ndash;25% of premiums, while hail accounts for 26&ndash;54%.']
      ],
      source: 'Sources: Insurance Journal reports on the Waldo Canyon (2012) and Marshall (2021) fires; Colorado Division of Insurance, reported by CBS Colorado (Feb. 2026).',
      modal: {
        title: 'Wildfire Season Coverage Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on a quick check of your rebuild limit and living-expense coverage before fire season &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Wildfire Season Coverage Check',
        campaign: 'Wildfire Season and Rebuild Coverage',
        placeholder: 'Optional &mdash; e.g. is my dwelling limit enough, living expenses, what a home inventory should include...'
      }
    },

    'july4-safety': {
      name: 'Fourth of July fireworks & grilling safety',
      statsAsOf: 2026,
      badge: '🎆 Fourth of July Spotlight',
      headline: 'Fireworks and Grills Keep Fire Departments Busy Around the Fourth',
      intro: 'Cookouts, fireworks and a yard full of guests &mdash; the Fourth is a great day, and a busy one for fire departments. A few minutes of prep, and a quick check that your liability coverage fits when you&rsquo;re hosting, keep the day about the celebration.',
      stats: [
        ['32,302', 'fires started by fireworks in the U.S. in 2023, including 3,760 structure fires (NFPA)'],
        ['14,700', 'fireworks injuries treated in U.S. emergency rooms in 2024, up from 9,700 in 2023 (CPSC)'],
        ['11,421', 'home fires a year involve grills, hibachis or barbecues (NFPA, 2017&ndash;2021 average)'],
        ['July', 'is the peak month for home grilling fires']
      ],
      myths: [
        ['Sparklers are safe for kids.', 'The CPSC estimated about 1,700 emergency room visits for sparkler injuries in 2024. Keep sparklers away from young children and from anything that can burn.'],
        ['A little fireworks fire in the yard is no big deal.', 'Most fireworks fires start outdoors &mdash; about 27,000 of the 32,302 in 2023 &mdash; and in dry Colorado conditions a spark can spread fast. Check local fire restrictions before you light anything.'],
        ['My grill is fine right up against the house.', 'Fire officials recommend placing grills well away from the house, deck rails and overhangs, and never leaving a lit grill unattended.'],
        ['My homeowners policy has me covered for anything a guest does.', 'Personal liability coverage helps if a guest is hurt, but the limit can be lower than a serious injury claim. When you&rsquo;re hosting is a good time to ask whether an umbrella policy makes sense.']
      ],
      source: 'Sources: National Fire Protection Association (NFPA), fireworks (2023) and grilling (2017&ndash;2021) fire reports; U.S. Consumer Product Safety Commission (CPSC), 2024 fireworks injury estimates.',
      modal: {
        title: 'Hosting Safety &amp; Liability Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on a quick check of your liability coverage and home protection for summer hosting &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Summer Hosting Safety & Liability Check',
        campaign: 'Fourth of July Fireworks and Grilling Safety',
        placeholder: 'Optional &mdash; e.g. liability when hosting, whether I need an umbrella, fire restrictions...'
      }
    },

    'teen-drivers': {
      name: 'Back-to-school teen drivers',
      statsAsOf: 2026,
      badge: '🚗 Back-to-School Spotlight',
      headline: 'Teen Drivers Are Nearly Three Times as Likely to Be in a Fatal Crash',
      intro: 'New school year, new drivers. If you have a teen who just got a license, or is about to, now is the time to look at your auto limits, your discounts and whether the rest of your family&rsquo;s assets are protected.',
      stats: [
        ['~3x', 'the per-mile fatal crash rate of drivers 16&ndash;19 compared with drivers 20 and older (CDC)'],
        ['4.8', 'fatal crashes per 100 million miles for drivers 16&ndash;19, versus 3.3 for drivers 20&ndash;24 (NHTSA, citing IIHS)'],
        ['16&ndash;17', 'the ages with the highest crash risk (IIHS)']
      ],
      myths: [
        ['Adding a teen won&rsquo;t change my premium much.', 'Adding a teen is usually one of the biggest jumps on an auto bill, but discounts such as good grades, driver&rsquo;s education and bundling can soften it. Ask before the license, not after.'],
        ['My auto liability limits are plenty.', 'A serious crash can exceed a policy&rsquo;s liability limits, and the rest can come out of your savings and future income. An umbrella policy adds protection above your auto and home limits for a modest yearly cost.'],
        ['My teen is careful, so these numbers don&rsquo;t apply to us.', 'The higher risk comes from inexperience, not attitude, and it is highest at ages 16 and 17. Good habits help, and so does the right coverage behind them.']
      ],
      source: 'Sources: Centers for Disease Control and Prevention (CDC), risk factors for teen drivers; Insurance Institute for Highway Safety (IIHS); NHTSA.',
      modal: {
        title: 'Teen Driver Coverage Check',
        intro: 'Answer a couple quick questions and Ryan will follow up on your auto limits, teen discounts and whether an umbrella policy makes sense &mdash; no pressure, no obligation.',
        subject: 'Spotlight Info Request - Teen Driver Coverage Check',
        campaign: 'Back-to-School Teen Drivers',
        placeholder: 'Optional &mdash; e.g. adding a teen, discounts, umbrella coverage...'
      }
    },

    'new-year-review': {
      name: 'New Year insurance check-up',
      statsAsOf: 2026,
      badge: '🎉 New Year Spotlight',
      headline: 'Start the Year With a Quick Insurance Check-Up',
      intro: 'A new year is the easiest time to make sure your coverage still matches your life. A home, a car, a roof, a business or a new driver can all change in twelve months. A 20-minute review is free and usually finds something worth fixing.',
      stats: [],
      myths: [
        ['My coverage is the same as last year, so nothing needs to change.', 'Rebuild costs, roof ages, new drivers, a home office, a side business and new valuables all change what you need. An annual review catches the gaps before a claim does.'],
        ['My policy renews on its own, so I don&rsquo;t need to look at it.', 'Renewing automatically also means any gap renews automatically. The best time to review is before the renewal, while there is time to shop and adjust.'],
        ['A coverage review takes hours.', 'Ryan&rsquo;s free policy review takes about 20 minutes, and there is no obligation to change anything.'],
        ['Insurance is only about price.', 'Price matters, but so do limits, deductibles and what is actually covered. A policy that costs less and leaves you short on a claim is not a bargain.']
      ],
      source: '',
      modal: {
        title: 'Free Policy Review',
        intro: 'Answer a couple quick questions and Ryan will follow up to set up a free, no-obligation review of your coverage &mdash; about 20 minutes.',
        subject: 'Spotlight Info Request - New Year Policy Review',
        campaign: 'New Year Insurance Check-Up',
        placeholder: 'Optional &mdash; e.g. what changed this year, what I want reviewed...'
      }
    }
  };
  var SPOTLIGHT_ORDER = ['december-holiday', 'new-year-review', 'heart-month', 'hail-season', 'wildfire', 'july4-safety', 'teen-drivers', 'october-cyber', 'november-thanksgiving'];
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
      (s.stats.length ? '  <div class="spotlight-stats' + (s.stats.length === 3 ? ' cols-3' : '') + '">\n    ' + stats + '\n  </div>\n' : '') +
      '  <div class="spotlight-myths">\n' +
      '    <h3>Myth vs. Fact</h3>\n' +
      '    <div class="myth-grid">\n      ' + myths + '\n    </div>\n' +
      (s.source ? '    <p class="spotlight-source">' + s.source + '</p>\n' : '') +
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
