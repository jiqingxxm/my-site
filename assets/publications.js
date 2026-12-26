/* Single source of truth for publications.
 * Adding a new paper: insert one object at the top of window.PUBLICATIONS.
 * Numbering, year groups, focus/year filter counts, keyword search, and BibTeX
 * all update automatically.
 */
window.PUBLICATIONS = [
  {
    id: 'paper-01',
    year: 2027,
    shortVenue: 'TRE, 2027',
    journal: 'Transportation Research Part E: Logistics and Transportation Review',
    volume: '217',
    pages: '105306',
    pagesBib: '105306',
    title: "Impacts of high-speed rail speed-up on China's aviation industry during 2026–2030: Based on weighted similarity algorithms and machine learning",
    authors: ['Chunan Wang', 'Yuqing Hu', 'Xiaoqian Wang', 'Tianyi Bi', 'Yingying Yin', 'Weijun Liao', 'Qing Ji'],
    role: 'Corresponding author',
    topic: 'aviation',
    doi: '10.1016/j.tre.2026.105306',
    bibKey: 'wang2027hsr',
    bibAuthors: 'Wang, Chunan and Hu, Yuqing and Wang, Xiaoqian and Bi, Tianyi and Yin, Yingying and Liao, Weijun and Ji, Qing',
    award: { label: 'ATRS 2026 China Chapter Best Paper', href: '#awards' }
  },
  {
    id: 'paper-02',
    year: 2027,
    shortVenue: 'TRE, 2027',
    journal: 'Transportation Research Part E: Logistics and Transportation Review',
    volume: '217',
    pages: '105284',
    pagesBib: '105284',
    title: 'How will robotaxis reshape the ride-hailing market? Impacts of robotaxi deployment scale, subsidy level and social responsibility',
    authors: ['Weijun Liao', 'Qing Ji', 'Hua Wang', 'Jiancheng Long'],
    role: '',
    topic: 'mobility',
    doi: '10.1016/j.tre.2026.105284',
    bibKey: 'liao2027robotaxi',
    bibAuthors: 'Liao, Weijun and Ji, Qing and Wang, Hua and Long, Jiancheng'
  },
  {
    id: 'paper-03',
    year: 2026,
    shortVenue: 'JAERE, 2026',
    journal: 'Journal of the Association of Environmental and Resource Economists',
    volume: '13',
    number: '1',
    pages: '1–40',
    pagesBib: '1--40',
    title: 'Quantifying the welfare effects of electric vehicle subsidies: Evidence from China',
    authors: ['Qing Ji', 'Chunan Wang', 'Xiaoyong Zheng', 'Ying Fan'],
    role: 'First author',
    topic: 'mobility',
    doi: '10.1086/737533',
    bibKey: 'ji2026ev',
    bibAuthors: 'Ji, Qing and Wang, Chunan and Zheng, Xiaoyong and Fan, Ying'
  },
  {
    id: 'paper-04',
    year: 2026,
    shortVenue: 'TRA, 2026',
    journal: 'Transportation Research Part A: Policy and Practice',
    volume: '205',
    pages: '104865',
    pagesBib: '104865',
    title: 'Is the opening of high-speed rail conducive to aviation carbon reduction? Evidence from Beijing–Shanghai market in China',
    authors: ['Qing Ji', 'Shuai Yue', 'Chunan Wang', 'Ying Fan'],
    role: 'First author',
    topic: 'aviation',
    doi: '10.1016/j.tra.2026.104865',
    bibKey: 'ji2026hsr',
    bibAuthors: 'Ji, Qing and Yue, Shuai and Wang, Chunan and Fan, Ying'
  },
  {
    id: 'paper-05',
    year: 2026,
    shortVenue: 'TRD, 2026',
    journal: 'Transportation Research Part D: Transport and Environment',
    volume: '158',
    pages: '105470',
    pagesBib: '105470',
    title: 'Penny wise, emission foolish? Quantifying the economic and environmental trade-offs of fuel tankering strategy',
    authors: ['Shuai Yue', 'Qing Ji', 'Chunan Wang', 'Changmin Jiang', 'Anming Zhang'],
    role: '',
    topic: 'aviation',
    doi: '10.1016/j.trd.2026.105470',
    bibKey: 'yue2026tankering',
    bibAuthors: 'Yue, Shuai and Ji, Qing and Wang, Chunan and Jiang, Changmin and Zhang, Anming'
  },
  {
    id: 'paper-06',
    year: 2026,
    shortVenue: 'TRD, 2026',
    journal: 'Transportation Research Part D: Transport and Environment',
    volume: '154',
    pages: '105286',
    pagesBib: '105286',
    title: 'Uneven skies: Long-term global inventory and equity analysis of aviation emissions',
    authors: ['Weijun Liao', 'Shuai Yue', 'Xiaoqian Wang', 'Fangyu Cao', 'Qing Ji', 'Chunan Wang', 'Ying Fan'],
    role: '',
    topic: 'aviation',
    doi: '10.1016/j.trd.2026.105286',
    bibKey: 'liao2026uneven',
    bibAuthors: 'Liao, Weijun and Yue, Shuai and Wang, Xiaoqian and Cao, Fangyu and Ji, Qing and Wang, Chunan and Fan, Ying'
  },
  {
    id: 'paper-07',
    year: 2026,
    shortVenue: 'TRA, 2026',
    journal: 'Transportation Research Part A: Policy and Practice',
    volume: '204',
    pages: '104853',
    pagesBib: '104853',
    title: 'Cleaner skies, greener flights: Empirical evidence from China',
    authors: ['Chunan Wang', 'Yingying Yin', 'Shuai Yue', 'Qing Ji', 'Weijun Liao'],
    role: '',
    topic: 'aviation',
    doi: '10.1016/j.tra.2025.104853',
    bibKey: 'wang2026cleaner',
    bibAuthors: 'Wang, Chunan and Yin, Yingying and Yue, Shuai and Ji, Qing and Liao, Weijun'
  },
  {
    id: 'paper-08',
    year: 2026,
    shortVenue: 'SPC, 2026',
    journal: 'Sustainable Production and Consumption',
    volume: '69',
    pages: '200–219',
    pagesBib: '200--219',
    title: 'Carbon pricing for intergenerational social welfare maximization and the net-zero transition',
    authors: ['Bowen Xiao', 'Xiaodan Guo', 'Ying Fan', 'Xing Yu', 'Qing Ji', 'Lianbiao Cui', 'Zhuang Liang'],
    role: '',
    topic: 'carbon',
    doi: '10.1016/j.spc.2026.09.012',
    bibKey: 'xiao2026carbon',
    bibAuthors: 'Xiao, Bowen and Guo, Xiaodan and Fan, Ying and Yu, Xing and Ji, Qing and Cui, Lianbiao and Liang, Zhuang'
  },
  {
    id: 'paper-09',
    year: 2025,
    shortVenue: 'TRE, 2025',
    journal: 'Transportation Research Part E: Logistics and Transportation Review',
    volume: '202',
    pages: '104337',
    pagesBib: '104337',
    title: 'Environmental and welfare effects of airline fuel tankering strategy',
    authors: ['Chunan Wang', 'Shuai Yue', 'Weijun Liao', 'Qing Ji', 'Anming Zhang'],
    role: 'Corresponding author',
    topic: 'aviation',
    doi: '10.1016/j.tre.2025.104337',
    bibKey: 'wang2025tankering',
    bibAuthors: 'Wang, Chunan and Yue, Shuai and Liao, Weijun and Ji, Qing and Zhang, Anming'
  },
  {
    id: 'paper-10',
    year: 2025,
    shortVenue: 'TEAM, 2025',
    journal: 'Transport Economics and Management',
    volume: '3',
    pages: '346–365',
    pagesBib: '346--365',
    title: 'Meteorological impacts on aviation carbon emissions during takeoff and landing at 25 major global airports',
    authors: ['Xiaokang Liu', 'Chengze Mao', 'Shuai Yue', 'Qing Ji', 'Chunan Wang'],
    role: '',
    topic: 'aviation',
    doi: '10.1016/j.team.2025.09.002',
    bibKey: 'liu2025meteorological',
    bibAuthors: 'Liu, Xiaokang and Mao, Chengze and Yue, Shuai and Ji, Qing and Wang, Chunan'
  },
  {
    id: 'paper-11',
    year: 2025,
    shortVenue: 'JATM, 2025',
    journal: 'Journal of Air Transport Management',
    volume: '126',
    pages: '102800',
    pagesBib: '102800',
    title: 'The effect of financial performance on aviation carbon emissions',
    authors: ['Shuai Yue', 'Weijun Liao', 'Qing Ji', 'Chunan Wang'],
    role: '',
    topic: 'aviation',
    doi: '10.1016/j.jairtraman.2025.102800',
    bibKey: 'yue2025financial',
    bibAuthors: 'Yue, Shuai and Liao, Weijun and Ji, Qing and Wang, Chunan'
  },
  {
    id: 'paper-12',
    year: 2024,
    shortVenue: 'TP, 2024',
    journal: 'Transport Policy',
    volume: '159',
    pages: '44–56',
    pagesBib: '44--56',
    title: 'Environmental and social welfare effects of aviation liberalization: Evidence from Central Asia and China market',
    authors: ['Qing Ji', 'Weijun Liao', 'Chunan Wang', 'Ying Fan'],
    role: 'Co-first author (1/2)',
    topic: 'aviation',
    doi: '10.1016/j.tranpol.2024.10.005',
    bibKey: 'ji2024liberalization',
    bibAuthors: 'Ji, Qing and Liao, Weijun and Wang, Chunan and Fan, Ying'
  },
  {
    id: 'paper-13',
    year: 2024,
    shortVenue: 'TEAM, 2024',
    journal: 'Transport Economics and Management',
    volume: '2',
    pages: '227–241',
    pagesBib: '227--241',
    title: 'Carbon pricing and airline network selection: A four-network perspective',
    authors: ['Weijun Liao', 'Yingying Yin', 'Qing Ji', 'Chunan Wang'],
    role: '',
    topic: 'aviation',
    doi: '',
    bibKey: 'liao2024network',
    bibAuthors: 'Liao, Weijun and Yin, Yingying and Ji, Qing and Wang, Chunan'
  },
  {
    id: 'paper-14',
    year: 2022,
    shortVenue: 'EE, 2022',
    journal: 'Energy Economics',
    volume: '115',
    pages: '106377',
    pagesBib: '106377',
    title: 'Environmental and welfare effects of vehicle purchase tax: Evidence from China',
    authors: ['Qing Ji', 'Chunan Wang', 'Ying Fan'],
    role: 'Co-first author (1/3)',
    topic: 'mobility',
    doi: '10.1016/j.eneco.2022.106377',
    bibKey: 'ji2022tax',
    bibAuthors: 'Ji, Qing and Wang, Chunan and Fan, Ying'
  }
];

(function () {
  var papers = window.PUBLICATIONS || [];
  if (!papers.length) return;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatAuthors(list) {
    return list.map(function (name) {
      return name === 'Qing Ji' ? '<strong>Qing Ji</strong>' : esc(name);
    }).join(', ');
  }

  function formatCitation(p) {
    var vol = p.volume ? (p.number ? p.volume + '(' + p.number + ')' : p.volume) : '';
    var parts = ['<em>' + esc(p.journal) + '</em>'];
    if (vol) parts.push(esc(vol));
    if (p.pages) parts.push(esc(p.pages));
    return parts.join(', ') + '.';
  }

  function buildBibtex(p) {
    var lines = [
      '@article{' + (p.bibKey || p.id) + ',',
      '  author  = {' + (p.bibAuthors || p.authors.join(' and ')) + '},',
      '  title   = {' + p.title + '},',
      '  journal = {' + p.journal + '},',
      '  year    = {' + p.year + '},'
    ];
    if (p.volume) lines.push('  volume  = {' + p.volume + '},');
    if (p.number) lines.push('  number  = {' + p.number + '},');
    if (p.pagesBib || p.pages) lines.push('  pages   = {' + (p.pagesBib || p.pages) + '},');
    if (p.doi) lines.push('  doi     = {' + p.doi + '},');
    var last = lines.length - 1;
    lines[last] = lines[last].replace(/,$/, '');
    lines.push('}');
    return lines.join('\n');
  }

  var leadPapers = papers.filter(function (p) { return Boolean(p.role); });

  // Render year-grouped compact directory
  var pubList = document.getElementById('publication-list');
  var years = [];
  var byYear = {};
  papers.forEach(function (p, idx) {
    p._index = String(idx + 1).padStart(2, '0');
    p._search = [p.title, p.authors.join(' '), p.journal, p.shortVenue, p.year, p.role].join(' ').toLowerCase();
    var y = String(p.year);
    if (!byYear[y]) {
      byYear[y] = [];
      years.push(y);
    }
    byYear[y].push(p);
  });
  years.sort().reverse();

  if (pubList) {
    pubList.innerHTML = years.map(function (y) {
      var group = byYear[y];
      var countLabel = group.length === 1 ? '1 paper' : group.length + ' papers';
      var itemsHtml = group.map(function (p) {
        var isLead = Boolean(p.role);
        var roleTag = p.role ? '<span class="author-role">' + esc(p.role) + '</span>' : '';
        var awardTag = p.award
          ? '<a class="paper-award-tag pub-inline-award" href="' + esc(p.award.href) + '">' + esc(p.award.label) + '</a>'
          : '';
        var doiLink = p.doi
          ? '<a class="paper-action-link pub-act-sm" href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noreferrer">Paper <span aria-hidden="true">↗</span></a>'
          : '';
        var plumx = p.doi
          ? '<a href="https://plu.mx/plum/a/?doi=' + esc(p.doi) + '" class="plumx-plum-print-popup" data-badge="true"></a>'
          : '';
        return (
          '<article class="pub-item' + (isLead ? ' pub-item--lead' : '') + '" id="' + esc(p.id) + '" data-year="' + esc(p.year) + '" data-lead="' + (isLead ? 'true' : 'false') + '" data-topic="' + esc(p.topic) + '">' +
            '<div class="pub-item-idx">' +
              '<span>' + esc(p._index) + '</span>' +
              (isLead ? '<i class="pub-lead-dot" title="First or corresponding author"></i>' : '') +
            '</div>' +
            '<div class="pub-item-main">' +
              '<div class="pub-item-title-row">' +
                '<h4>' + esc(p.title) + '</h4>' +
                awardTag +
              '</div>' +
              '<p class="pub-item-authors">' + formatAuthors(p.authors) + roleTag + '</p>' +
              '<div class="pub-item-foot">' +
                '<div class="pub-item-venue">' +
                  '<strong class="venue-pill venue-pill--sm">' + esc(p.shortVenue) + '</strong>' +
                  '<span class="pub-item-cite">' + formatCitation(p) + '</span>' +
                '</div>' +
                '<div class="pub-item-actions">' +
                  doiLink +
                  '<button type="button" class="bibtex-btn pub-act-sm" data-bib-id="' + esc(p.id) + '">BibTeX</button>' +
                  plumx +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      return (
        '<div class="pub-year-group" data-year-group="' + esc(y) + '">' +
          '<div class="pub-year-head">' +
            '<span class="pub-year-num">' + esc(y) + '</span>' +
            '<span class="pub-year-rule" aria-hidden="true"></span>' +
            '<span class="pub-year-count">' + esc(countLabel) + '</span>' +
          '</div>' +
          '<div class="pub-year-items">' + itemsHtml + '</div>' +
        '</div>'
      );
    }).join('');
  }

  // Build dynamic Focus and Year filter pills
  var topicLabels = [
    { key: 'all', label: 'All', count: papers.length },
    { key: 'lead', label: 'First / Corr.', count: leadPapers.length },
    { key: 'aviation', label: 'Aviation', count: papers.filter(function (p) { return p.topic === 'aviation'; }).length },
    { key: 'mobility', label: 'Mobility & EV', count: papers.filter(function (p) { return p.topic === 'mobility'; }).length },
    { key: 'carbon', label: 'Carbon & Climate', count: papers.filter(function (p) { return p.topic === 'carbon'; }).length }
  ];

  var viewFilter = document.getElementById('pubViewFilter');
  if (viewFilter) {
    viewFilter.innerHTML =
      '<span class="filter-line-label">Focus</span>' +
      topicLabels.map(function (t) {
        return '<button type="button" class="filter-pill' + (t.key === 'all' ? ' is-active' : '') +
          '" data-view="' + t.key + '" aria-pressed="' + (t.key === 'all' ? 'true' : 'false') + '">' +
          esc(t.label) + ' <span class="year-count">(' + t.count + ')</span></button>';
      }).join('');
  }

  var yearFilter = document.getElementById('pubYearFilter');
  if (yearFilter) {
    yearFilter.innerHTML =
      '<span class="filter-line-label">Year</span>' +
      ['all'].concat(years).map(function (y) {
        var n = y === 'all' ? papers.length : byYear[y].length;
        return '<button type="button" class="filter-pill' + (y === 'all' ? ' is-active' : '') +
          '" data-year="' + y + '" aria-pressed="' + (y === 'all' ? 'true' : 'false') + '">' +
          (y === 'all' ? 'All' : esc(y)) + ' <span class="year-count">(' + n + ')</span></button>';
      }).join('');
  }

  window.__PUB_CONTROLLER = {
    papers: papers,
    byId: papers.reduce(function (acc, p) { acc[p.id] = p; return acc; }, {}),
    buildBibtex: buildBibtex
  };
})();
