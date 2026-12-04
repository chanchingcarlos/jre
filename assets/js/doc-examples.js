/* Paper 1 — document format examples (one full sample per task type) */
(function () {
  "use strict";

  var DOCS = [
    {
      id: "discussion",
      label: "Discussion paper",
      zh: "內部討論文件",
      title: "Provision of Mental Health Services through Integrated Centres",
      intro: "用嚟「擺問題上檯、等上級拍板」。語氣中立，重點是分析與選項，不是硬銷一個方案。官方樣本題要求的就是這一種。",
      triggers: ["draft an internal discussion paper", "set out the issues for discussion", "seek Members' views"],
      meta: [
        ["To", "The Minister of Welfare"],
        ["From", "Welfare Policy Division"],
        ["Date", "14 November 2026"],
        ["Subject", "Provision of mental health services through integrated centres"],
        ["Classification", "Internal — for discussion"]
      ],
      body:
        '<h3>Provision of Mental Health Services through Integrated Centres</h3>' +
        '<p><b>Purpose.</b> This paper sets out two major problems facing the setting up of integrated centres for mental health, explains their implications, and invites the Minister to consider the options in paragraph 9.<span class="doc-ref">1</span></p>' +
        '<p class="doc-heading">Background</p>' +
        '<p>The Government has committed to establishing one integrated centre in each of the 18 districts. The centres are intended to provide one-stop, community-based support covering counselling, referral, rehabilitation and family support. Six centres are already in operation; the remaining twelve are scheduled to open over the next three years.<span class="doc-ref">2</span></p>' +
        '<p class="doc-heading">Issues</p>' +
        '<p><b>(a) Shortage of skilled frontline staff.</b> Integrated centres require psychiatrists, nurses, clinical psychologists, occupational therapists and social workers. The current vacancy rate for occupational therapists in community settings is 18%, and the average wait for a first appointment is 14 weeks. Recruitment is hardest in districts with poor transport links, and turnover is high because caseloads are heavy and career progression is limited.<span class="doc-ref">3</span></p>' +
        '<p><b>(b) Fragmented governance and unclear referral pathways.</b> Health, social welfare and housing services operate separate intake criteria and recording systems. Service users are therefore assessed repeatedly, while some fall through the gaps. Community resistance to centre locations further delays site acquisition and concentrates services in less accessible areas.</p>' +
        '<p class="doc-heading">Implications</p>' +
        '<p>If unaddressed, the centres risk opening with reduced services and becoming referral offices rather than treatment centres. Waiting times would lengthen, patients would cycle through multiple providers, and public confidence in the community care model would decline. The fiscal cost of capital investment would be incurred without a corresponding improvement in outcomes.</p>' +
        '<p class="doc-heading">Options</p>' +
        '<p>Three broad options are available: (i) proceed with the current capital-led programme and address staffing later; (ii) pause new openings until staffing is secured; or (iii) phase the roll-out in step with a funded workforce plan and governance reform. Option (iii) carries the lowest delivery risk, although it delays universal coverage by approximately 18 months.<span class="doc-ref">4</span></p>' +
        '<p class="doc-heading">Recommendation</p>' +
        '<p>It is recommended that the Minister endorse option (iii), with a funded workforce plan, a single point of entry in each district, and a formal review after 18 months.<span class="doc-ref">5</span></p>' +
        '<p class="doc-heading">Next steps</p>' +
        '<p>Subject to the Minister\'s direction, the Division will prepare a costed implementation plan by January 2027, consult the Hospital Authority and the Social Welfare Department in December, and report progress to the Legislative Council Panel on Welfare Services in the first quarter of 2027.<span class="doc-ref">6</span></p>',
      notes: [
        "<b>Purpose 一段只講三件事：</b>為什麼寫、涵蓋什麼、想對方做什麼。不要在這裡抄個案歷史，讀者已經知道。",
        "<b>Background 要短。</b>三至四句交代現況與規模就夠；把篇幅留給分析。",
        "<b>每個問題都要有數字 + 機制 + 後果。</b>「人手不足」是現象；「vacancy 18% → 服務縮減 → 輪候變長 → 信心下降」才是分析。",
        "<b>Options 要用同一組準則比較。</b>三個選項、同一把尺，最後明言哪個風險最低。這一步是 discussion paper 的靈魂。",
        "<b>Recommendation 要可以被採納或否決。</b>用 “It is recommended that…”，不要寫「或許可以考慮」。",
        "<b>Next steps 要有主體、動作、日期。</b>WHO does WHAT by WHEN，缺一項都會顯得空泛。"
      ],
      skeleton:
        "Purpose. This paper sets out [problem], explains [implication], and invites [reader] to consider [options].\n\nBackground. [3 sentences: current position, scale, timeline]\n\nIssues. (a) [problem 1 + data + mechanism]. (b) [problem 2 + data + mechanism].\n\nImplications. If unaddressed, [consequence 1], [consequence 2], and [consequence 3].\n\nOptions. Three options are available: (i)… (ii)… (iii)… Option (iii) carries the lowest [risk/cost].\n\nRecommendation. It is recommended that [decision].\n\nNext steps. Subject to direction, [unit] will [action] by [date]."
    },
    {
      id: "report",
      label: "Report",
      zh: "研究報告",
      title: "Tackling Traffic Congestion in Portmere",
      intro: "用嚟「交代研究結果、得出結論」。結論先行，然後才鋪陳證據；讀者可以只看 Executive summary 就掌握全貌。",
      triggers: ["draft a report", "submit a report to the Committee", "evaluate the options and report"],
      meta: [
        ["Title", "Tackling Traffic Congestion in Portmere"],
        ["Submitted to", "Transport Advisory Committee"],
        ["Prepared by", "Transport Planning Branch"],
        ["Date", "14 November 2026"],
        ["Reference", "TPB/2026/07"]
      ],
      body:
        '<h3>Tackling Traffic Congestion in Portmere</h3>' +
        '<p class="doc-heading">Executive summary</p>' +
        '<ul>' +
        '<li>Peak-hour speeds have fallen from 24 km/h to 17 km/h in five years, while private car ownership rose 23% and the road network grew by less than 4%.<span class="doc-ref">1</span></li>' +
        '<li>Electronic road pricing (ERP) is technically feasible and would manage usage directly, but raises equity and privacy concerns.</li>' +
        '<li>A car quota caps ownership but not usage, and allocates scarcity through an administrative process that is difficult to defend.</li>' +
        '<li>It is recommended that ERP be piloted in the central corridor, with revenue ring-fenced for bus priority and a quota retained only as a complementary tool.<span class="doc-ref">2</span></li>' +
        '</ul>' +
        '<p class="doc-heading">1. Introduction</p>' +
        '<p>This report evaluates two demand-management options — electronic road pricing and a private car quota — against four criteria: effectiveness, practicality, equity and fiscal impact. It then recommends one additional measure.</p>' +
        '<p class="doc-heading">2. Findings</p>' +
        '<table class="doc-table"><thead><tr><th>Indicator</th><th>2021</th><th>2026</th><th>Change</th></tr></thead><tbody>' +
        '<tr><td>Private cars licensed</td><td>520,000</td><td>640,000</td><td>+23%</td></tr>' +
        '<tr><td>Road length (km)</td><td>2,090</td><td>2,170</td><td>+3.8%</td></tr>' +
        '<tr><td>Peak-hour speed (km/h)</td><td>24</td><td>17</td><td>−29%</td></tr>' +
        '<tr><td>Public transport share</td><td>86%</td><td>81%</td><td>−5 pts</td></tr>' +
        '</tbody></table>' +
        '<p>The gap between vehicle growth and road growth explains most of the deterioration. Congestion is concentrated in the central corridor, where 38% of trips are made by rail and 30% by bus.<span class="doc-ref">3</span></p>' +
        '<p class="doc-heading">3. Evaluation</p>' +
        '<table class="doc-table"><thead><tr><th>Criterion</th><th>ERP</th><th>Quota</th></tr></thead><tbody>' +
        '<tr><td>Effectiveness</td><td>High — charges usage by time and place</td><td>Medium — caps ownership, not trips</td></tr>' +
        '<tr><td>Practicality</td><td>Proven technology; enforcement manageable</td><td>Allocation design is contested</td></tr>' +
        '<tr><td>Equity</td><td>Regressive unless revenue is recycled</td><td>Favours those able to bid or queue</td></tr>' +
        '<tr><td>Fiscal impact</td><td>Net revenue positive</td><td>Revenue neutral at best</td></tr>' +
        '</tbody></table>' +
        '<p>ERP performs better on effectiveness and fiscal impact. Its main weakness is distributional: a flat charge takes a larger share of income from lower-income drivers. This can be mitigated by ring-fencing revenue for bus frequency and interchange improvements.<span class="doc-ref">4</span></p>' +
        '<p class="doc-heading">4. Recommendations</p>' +
        '<ol>' +
        '<li>Pilot ERP in the central corridor for 24 months, with time-of-day pricing and a published rate schedule.</li>' +
        '<li>Ring-fence at least 60% of net revenue for bus priority measures and interchange upgrades.</li>' +
        '<li>Retain the quota as a complementary instrument, reviewed after the pilot.</li>' +
        '<li>Introduce a high-occupancy vehicle lane on two radial corridors as an additional measure.<span class="doc-ref">5</span></li>' +
        '</ol>' +
        '<p class="doc-heading">5. Implementation</p>' +
        '<p>The pilot should commence in the third quarter of 2027. Success should be measured by average peak-hour speed, journey-time reliability, public transport ridership, and the share of household income spent on transport. An interim report should be submitted after 12 months.<span class="doc-ref">6</span></p>',
      notes: [
        "<b>Executive summary 是獨立可讀的。</b>用 bullet、講結論、帶數字。部長只讀這一頁也要知道你要他做什麼。",
        "<b>建議要出現在摘要，不要留到最後才揭曉。</b>報告是「結論先行」，不是偵探小說。",
        "<b>Findings 只放證據。</b>數字、表格、觀察。分析留給下一節，兩者不要混在一起。",
        "<b>Evaluation 用表格 + 一段文字。</b>表格負責比較，文字負責解釋「為什麼這樣比較」。",
        "<b>建議要編號、要具體。</b>“Pilot ERP… for 24 months” 可以執行；“improve traffic” 不可以。",
        "<b>Implementation 要有時間、指標、檢討點。</b>沒有這一段，前面所有建議都只是願望。"
      ],
      skeleton:
        "Executive summary\n• [Headline finding with a number]\n• [Option A: verdict]\n• [Option B: verdict]\n• It is recommended that [decision].\n\n1. Introduction — purpose, scope, criteria\n2. Findings — data, table, what it shows\n3. Evaluation — same criteria applied to each option\n4. Recommendations — numbered, specific, assignable\n5. Implementation — timeline, KPIs, review point"
    },
    {
      id: "proposal",
      label: "Proposal",
      zh: "計劃建議書",
      title: "A Cultural Tourism Programme for Coral Bay",
      intro: "用嚟「爭取批准同資源」。說服性最強，所以每一段都要回答：為什麼要做、做幾多、用幾錢、失敗點算。",
      triggers: ["submit a proposal", "seek approval for", "bid for funding"],
      meta: [
        ["To", "Permanent Secretary for Tourism"],
        ["From", "Coral Bay District Office"],
        ["Date", "14 November 2026"],
        ["Subject", "Proposal: three-year cultural tourism programme"],
        ["Decision sought", "Approval of $42m and 6 posts"]
      ],
      body:
        '<h3>A Three-Year Cultural Tourism Programme for Coral Bay</h3>' +
        '<p class="doc-heading">1. Problem</p>' +
        '<p>Coral Bay receives 2.1 million visitors a year, but 78% stay less than six hours and spend an average of $310. Visitor numbers have grown 4% annually while spending has been flat, and the district\'s heritage sites remain largely unknown outside a single weekend festival.<span class="doc-ref">1</span></p>' +
        '<p class="doc-heading">2. Objectives</p>' +
        '<ul>' +
        '<li>Increase average visitor spend from $310 to $480 within three years.</li>' +
        '<li>Extend average length of stay from 5.8 to 8 hours.</li>' +
        '<li>Raise the share of visitors arriving outside the peak weekend from 22% to 40%.</li>' +
        '</ul>' +
        '<p class="doc-heading">3. Approach</p>' +
        '<p>The programme has three components: (i) a year-round heritage trail linking nine sites, with interpretation in three languages; (ii) a small-grant scheme for 30 local operators to develop half-day experiences; and (iii) off-peak marketing in two source markets, focused on weekday and shoulder-season travel.<span class="doc-ref">2</span></p>' +
        '<p class="doc-heading">4. Resources</p>' +
        '<table class="doc-table"><thead><tr><th>Item</th><th>Year 1</th><th>Year 2</th><th>Year 3</th></tr></thead><tbody>' +
        '<tr><td>Heritage trail and signage</td><td>$12.0m</td><td>$2.0m</td><td>$2.0m</td></tr>' +
        '<tr><td>Operator grants (30 × $200k)</td><td>$3.0m</td><td>$3.0m</td><td>—</td></tr>' +
        '<tr><td>Marketing</td><td>$4.0m</td><td>$4.0m</td><td>$4.0m</td></tr>' +
        '<tr><td>Staffing (6 posts)</td><td>$4.0m</td><td>$4.0m</td><td>$4.0m</td></tr>' +
        '<tr><td><b>Total</b></td><td><b>$23.0m</b></td><td><b>$13.0m</b></td><td><b>$10.0m</b></td></tr>' +
        '</tbody></table>' +
        '<p class="doc-heading">5. Risks and mitigation</p>' +
        '<table class="doc-table"><thead><tr><th>Risk</th><th>Likelihood</th><th>Mitigation</th></tr></thead><tbody>' +
        '<tr><td>Operator grants fund businesses that close</td><td>Medium</td><td>Milestone payments; 2-year clawback</td></tr>' +
        '<tr><td>Overcrowding in the old town</td><td>Medium</td><td>Visitor cap at peak; shuttle from peripheral car park</td></tr>' +
        '<tr><td>Demand does not shift off-peak</td><td>High</td><td>Price incentives; review at month 9</td></tr>' +
        '</tbody></table>' +
        '<p class="doc-heading">6. Key performance indicators</p>' +
        '<p>Average spend per visitor; length of stay; off-peak share; number of operators completing the programme; resident satisfaction with tourism. Performance will be reported half-yearly.<span class="doc-ref">3</span></p>' +
        '<p class="doc-heading">7. Decision sought</p>' +
        '<p>The Permanent Secretary is invited to approve the programme and the creation of six time-limited posts, with funding released in three annual tranches subject to the half-yearly review.<span class="doc-ref">4</span></p>',
      notes: [
        "<b>Problem 要有「現狀 + 趨勢 + 缺口」。</b>不是「旅遊業很重要」，而是「78% 留不到六小時、消費三年無升」。",
        "<b>Approach 要具體到可以想像執行。</b>三個組件、每個有數量（九個景點、三十個營運者、兩個客源市場）。",
        "<b>KPI 必須可以量度，而且與 Objectives 對應。</b>前面寫 310→480，後面就要匯報同一個數。",
        "<b>Decision sought 是全份文件的終點。</b>一句話講清楚你要對方批准什麼、幾多錢、幾多職位。"
      ],
      skeleton:
        "1. Problem — current position, trend, gap (with numbers)\n2. Objectives — 3 measurable targets\n3. Approach — 3 components, each with scale\n4. Resources — table by year, with total\n5. Risks and mitigation — table (risk / likelihood / mitigation)\n6. KPIs — must mirror the objectives\n7. Decision sought — approve what, how much, how many posts"
    },
    {
      id: "memo",
      label: "Memo",
      zh: "內部備忘",
      title: "Transitional Housing: Revised Implementation Timetable",
      intro: "最短、最直接。冇上款、冇下款客套，只有 To / From / Date / Subject，然後係重點同要求動作。通常一頁內完成。",
      triggers: ["draft a memo to", "write a memo", "advise the Permanent Secretary by memo"],
      meta: [
        ["To", "Permanent Secretary for Housing"],
        ["From", "Assistant Secretary (Transitional Housing)"],
        ["Date", "14 November 2026"],
        ["Subject", "Revised timetable for the Harbourview transitional housing project"],
        ["Ref", "HB/TH/2026/31"]
      ],
      body:
        '<h3>Revised timetable for the Harbourview transitional housing project</h3>' +
        '<p class="doc-heading">Purpose</p>' +
        '<p>This memo advises you of a six-week delay to the Harbourview project and seeks your approval for a revised completion date of 30 June 2027.<span class="doc-ref">1</span></p>' +
        '<p class="doc-heading">Key points</p>' +
        '<ul>' +
        '<li><b>Cause.</b> Ground investigation identified uncharted utilities on the eastern third of the site. Diversion works require an additional six weeks.<span class="doc-ref">2</span></li>' +
        '<li><b>Cost.</b> The diversion is estimated at $8.4m, within the 10% contingency already approved. No supplementary funding is required.</li>' +
        '<li><b>Impact on applicants.</b> 480 households were scheduled to move in between April and June 2027. They will be offered temporary placement in the Kennedy Town facility, which has 210 vacant units, or an extension of their current subsidy.</li>' +
        '<li><b>Impact on targets.</b> The 2026-27 output target of 2,000 units will be met; the shortfall falls into 2027-28 and can be absorbed within the existing programme.</li>' +
        '</ul>' +
        '<p class="doc-heading">Action required</p>' +
        '<p>Please approve the revised completion date and the offer of temporary placement by <b>28 November 2026</b>, so that affected households can be notified before the December rent review.<span class="doc-ref">3</span></p>' +
        '<p class="doc-sign">(Signed)<br>Assistant Secretary (Transitional Housing)<br>Tel: 2810 0000</p>',
      notes: [
        "<b>Purpose 一句起、兩句止。</b>Memo 的讀者很忙：先講發生什麼事、你要他做什麼。",
        "<b>Key points 用 bullet，每點一個主題。</b>Cause / Cost / Impact / Target — 四點已經交代完整個決策情境。",
        "<b>Action required 要有動詞 + 日期。</b>“Please approve… by 28 November 2026” 比 “You may wish to consider…” 有效十倍。",
        "<b>格式重點：</b>冇 “Dear Sir”、冇 “Yours faithfully”、冇公司信頭。Memo 是內部文件，靠 To/From/Date/Subject 四個欄位定位。"
      ],
      skeleton:
        "MEMORANDUM\nTo: [name and post]\nFrom: [name and post]\nDate: [date]\nSubject: [one line]\nRef: [reference]\n\nPurpose — one sentence: what happened and what decision you need.\n\nKey points\n• Cause\n• Cost\n• Impact on service users\n• Impact on targets\n\nAction required — please [verb] by [date] so that [reason].\n\n(signature block with telephone)"
    },
    {
      id: "email",
      label: "Email / letter",
      zh: "對外電郵或公函",
      title: "Reply to a Promoter on the Coral Bay Music Festival",
      intro: "對外溝通：語氣要禮貌、立場要清楚、承諾要留餘地。電郵可以較短；正式公函則要有地址、上款、下款。",
      triggers: ["reply to the promoter", "draft an email to", "write a letter to the stakeholders"],
      meta: [
        ["To", "Mr Daniel Cheung, Harbour Live Ltd"],
        ["Cc", "Director of Tourism; District Officer (Coral Bay)"],
        ["Subject", "Your request for $80m towards the Coral Bay Music Festival"],
        ["Attachment", "Assessment note (3 pages)"]
      ],
      body:
        '<h3>Your request for $80m towards the Coral Bay Music Festival</h3>' +
        '<p>Dear Mr Cheung,</p>' +
        '<p>Thank you for your letter of 2 November and for the detailed proposal for a three-day festival in March 2027. We have now completed our initial assessment and I am writing to set out our position.<span class="doc-ref">1</span></p>' +
        '<p>We recognise the potential benefits of the event: visitor spending, international exposure and short-term employment. Our assessment, however, identifies three issues that would need to be resolved before public funding could be considered.<span class="doc-ref">2</span></p>' +
        '<ol>' +
        '<li><b>Additionality.</b> Your attendance projections appear to assume that most visitors would travel to Coral Bay specifically for the festival. Our estimate, based on comparable events, is that 35–45% would have visited anyway.</li>' +
        '<li><b>Cost per attendee.</b> At the requested $80m and a projected 60,000 attendees, the public cost would be approximately $1,330 per attendee, against $410 for the harbourfront programme last year.</li>' +
        '<li><b>Post-event sustainability.</b> The proposal does not explain how the venue and programming would continue after 2027.</li>' +
        '</ol>' +
        '<p>We would therefore be unable to support the request in its current form. We would, however, be willing to consider a revised proposal that addresses the points above, with a reduced public contribution and a clear plan for legacy use of the site.<span class="doc-ref">3</span></p>' +
        '<p>If you wish to pursue this, please send a revised proposal by <b>15 December 2026</b>. My colleague Ms Lau (tel: 2800 0000) can arrange a meeting to discuss the assessment in more detail.<span class="doc-ref">4</span></p>' +
        '<p>Thank you again for bringing this proposal to our attention.</p>' +
        '<p>Yours sincerely,</p>' +
        '<p class="doc-sign">(Signed)<br><b>Alice Wong</b><br>Assistant Director (Event Support)<br>Tourism Commission<br>alice.wong@example.gov</p>',
      notes: [
        "<b>第一段要即刻交代「我收到、我睇完、我而家覆你」。</b>不要用三段寒暄才入正題。",
        "<b>先肯定對方，再講問題。</b>“We recognise the potential benefits…” 之後才列三點，語氣專業但不失立場。",
        "<b>拒絕要留門。</b>“unable to support in its current form” + “willing to consider a revised proposal” 比一句 “rejected” 有用。",
        "<b>結尾要有下一步同聯絡人。</b>日期 + 人名 + 電話，對方才知道怎樣繼續。",
        "<b>正式公函格式：</b>加上收件人地址、日期、上款（Dear Mr Cheung）、下款（Yours sincerely）及簽名區塊；電郵可省略地址。"
      ],
      skeleton:
        "To / Cc / Subject / Attachment\n\nDear [name],\n\nThank you for your [letter/proposal] of [date]. We have completed our initial assessment and set out our position below.\n\nWe recognise [genuine benefit]. Our assessment identifies [n] issues:\n1. [Issue + evidence]\n2. [Issue + evidence]\n3. [Issue + evidence]\n\nWe would therefore be unable to support [request] in its current form. We would, however, be willing to consider [revised version] that addresses [points].\n\nPlease send [what] by [date]. [Name] (tel: …) can arrange a meeting.\n\nYours sincerely,\n[Name, post, contact]"
    },
    {
      id: "briefing",
      label: "Briefing note",
      zh: "單頁簡報",
      title: "E-scooter Pilot: Decision Briefing for the Director",
      intro: "給高層「開會前五分鐘讀完」的一頁。BLUF（Bottom Line Up Front）：第一句就講結論，之後才是背景、選項、時間。",
      triggers: ["prepare a briefing note", "brief the Director", "provide a one-page briefing"],
      meta: [
        ["For", "Director of Transport Planning"],
        ["From", "Senior Transport Officer"],
        ["Date", "14 November 2026"],
        ["Subject", "Decision on the district e-scooter pilot"],
        ["Timing", "Decision needed before the 21 November meeting"]
      ],
      body:
        '<h3>Decision on the district e-scooter pilot</h3>' +
        '<p><b>Bottom line.</b> Approve the 12-month pilot, subject to four conditions on speed, helmets, route designation and insurance. Without these conditions, the scheme should not proceed.<span class="doc-ref">1</span></p>' +
        '<p class="doc-heading">Why this matters now</p>' +
        '<p>The District Council will debate the proposal on 21 November. Officers have completed the safety review, and the operator has agreed to fund the trial. A decision is needed before the meeting so that conditions can be tabled.<span class="doc-ref">2</span></p>' +
        '<p class="doc-heading">Key facts</p>' +
        '<ul>' +
        '<li>Proposed fleet: 400 e-scooters on 6.2 km of cycle track.</li>' +
        '<li>Comparable pilots elsewhere recorded 2.1 injuries per 100,000 trips in year one, falling to 1.4 in year two.</li>' +
        '<li>68% of surveyed residents supported a trial; 54% supported unlimited use on all cycle tracks.</li>' +
        '</ul>' +
        '<p class="doc-heading">Options</p>' +
        '<table class="doc-table"><thead><tr><th>Option</th><th>Assessment</th></tr></thead><tbody>' +
        '<tr><td>Reject</td><td>Low risk, but forfeits data and cedes the agenda to the Council</td></tr>' +
        '<tr><td>Approve unconditionally</td><td>Fast, but exposes the Department to foreseeable safety criticism</td></tr>' +
        '<tr><td>Approve with conditions</td><td>Balances evidence-gathering with risk control — recommended</td></tr>' +
        '</tbody></table>' +
        '<p class="doc-heading">Recommended conditions</p>' +
        '<ol>' +
        '<li>Speed limited to 25 km/h, with geo-fencing on shared sections.</li>' +
        '<li>Helmets mandatory; operator to provide 500 free helmets in year one.</li>' +
        '<li>Routes restricted to designated cycle tracks; footpath use prohibited.</li>' +
        '<li>Third-party insurance and a public incident register, reviewed quarterly.<span class="doc-ref">3</span></li>' +
        '</ol>' +
        '<p class="doc-heading">If you agree</p>' +
        '<p>Officers will table the conditions at the 21 November meeting and brief the operator on 24 November. A first review would be due in June 2027.<span class="doc-ref">4</span></p>',
      notes: [
        "<b>Bottom line 必須是第一句，而且包含決定。</b>高層讀完這一句就應該知道要不要簽。",
        "<b>「Why now」講時間壓力。</b>簡報的價值往往在於「幾時要決定」，不是「這件事幾重要」。",
        "<b>條件要可以寫入會議文件。</b>四項條件，每項都可以被檢查、被審核。",
        "<b>最後一段講「如果你同意，會發生什麼」。</b>把決策連到具體行動與日期，對方更容易說 yes。"
      ],
      skeleton:
        "For / From / Date / Subject / Timing\n\nBottom line. [Approve / reject / note] [decision], subject to [n] conditions.\n\nWhy this matters now — [deadline and consequence]\n\nKey facts — 3 bullets with numbers\n\nOptions — table: option / assessment\n\nRecommended conditions — numbered, checkable\n\nIf you agree — [action] on [date]; review in [month]."
    }
  ];

  function docHTML(d, i) {
    var meta = d.meta.map(function (m) {
      return "<dt>" + m[0] + "</dt><dd>" + m[1] + "</dd>";
    }).join("");
    var notes = d.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("");
    var triggers = d.triggers.map(function (t) { return '<span class="chip chip--ghost">“' + t + '”</span>'; }).join("");
    var body = d.body.replace(/<span class="doc-label">[^<]*<\/span>/, "");
    return '<div class="doc-panel' + (i === 0 ? " is-active" : "") + '" data-doc-panel="' + d.id + '" id="panel-fmt-' + d.id + '" role="tabpanel" aria-labelledby="fmt-tab-' + d.id + '">' +
      '<p class="doc-panel__intro">' + d.intro + "</p>" +
      '<div class="doc-panel__meta">' + triggers + "</div>" +
      '<article class="format-doc">' +
        '<span class="doc-label">' + d.label + " · " + d.zh + "</span>" +
        '<dl class="doc-meta">' + meta + "</dl>" +
        body +
      "</article>" +
      '<div class="doc-toolbar">' +
        '<button class="btn btn--ghost btn--sm" data-copy="' + escapeAttr(d.skeleton) + '">複製這個格式骨架</button>' +
        '<button class="btn btn--ghost btn--sm" data-print>列印這個範例</button>' +
      "</div>" +
      '<h3 style="margin-top:26px;font-size:1.05rem">格式拆解</h3>' +
      '<ol class="doc-annotations">' + notes + "</ol>" +
    "</div>";
  }

  function escapeAttr(s) {
    return String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "&#10;");
  }

  function render() {
    var box = document.querySelector("[data-doc-examples]");
    if (!box) return;

    var tabs = DOCS.map(function (d, i) {
      return '<button class="tab-btn' + (i === 0 ? " is-active" : "") + '" role="tab" id="fmt-tab-' + d.id + '" aria-selected="' + (i === 0) + '" aria-controls="panel-fmt-' + d.id + '" data-doc-tab="' + d.id + '">' + d.label + "</button>";
    }).join("");

    box.innerHTML = '<div class="tabs doc-tabs" role="tablist" aria-label="文件格式範例">' + tabs + "</div>" +
      DOCS.map(docHTML).join("");

    box.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-doc-tab]");
      if (!btn) return;
      var id = btn.getAttribute("data-doc-tab");
      box.querySelectorAll("[data-doc-tab]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      box.querySelectorAll("[data-doc-panel]").forEach(function (p) {
        p.classList.toggle("is-active", p.getAttribute("data-doc-panel") === id);
      });
    });

    function activate(id, scroll) {
      var btn = box.querySelector('[data-doc-tab="' + id + '"]');
      if (!btn) return;
      btn.click();
      if (!scroll) return;
      var panel = document.getElementById("panel-fmt-" + id);
      if (!panel) return;
      // Strip the fragment first so the browser does not re-anchor to a panel
      // that only just became visible, then scroll deliberately and restore it.
      setTimeout(function () {
        var base = location.pathname + location.search;
        try { history.replaceState(null, "", base); } catch (e) {}
        var prev = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        window.scrollTo(0, panel.getBoundingClientRect().top + window.pageYOffset - 88);
        setTimeout(function () {
          document.documentElement.style.scrollBehavior = prev;
          try { history.replaceState(null, "", base + "#fmt-" + id); } catch (e) {}
        }, 80);
      }, 80);
    }

    if (location.hash && location.hash.indexOf("#fmt-") === 0) {
      activate(location.hash.slice(5), true);
    }

    window.addEventListener("hashchange", function () {
      if (location.hash.indexOf("#fmt-") === 0) activate(location.hash.slice(5), true);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
