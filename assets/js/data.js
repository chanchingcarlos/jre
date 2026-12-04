/* ==========================================================================
   JRE 備試室 — exam facts, 21-day plan, quizzes, flashcards, policy briefs
   ========================================================================== */
(function () {
  "use strict";
  var JRE = (window.JRE = window.JRE || {});
  JRE.data = JRE.data || {};

  JRE.data.exam = {
    name: "2026 聯合招聘考試 (JRE)",
    shortName: "2026 JRE",
    date: "2026-12-05T09:00:00+08:00",
    dateLabel: "2026 年 12 月 5 日（暫定）",
    duration: 180,
    papers: 2,
    cities: "香港 + 北京、上海、倫敦、紐約、多倫多、溫哥華、悉尼",
    officialNote: "考試安排以公務員事務局最新公布為準。",
    facts: [
      { k: "全卷時間", v: "3 小時", note: "兩題同場，自行分配時間" },
      { k: "題目數目", v: "2 題", note: "英文一題、中文一題" },
      { k: "英文題", v: "個案題", note: "按虛構城市個案及資料檔完成任務" },
      { k: "中文題", v: "政策議題", note: "表明立場、提出理據及建議" },
      { k: "考核重點", v: "分析 + 撰寫", note: "不是純語文考試，亦不是背誦比賽" },
      { k: "官方 Past Paper", v: "不公開", note: "只有官方參考題目" }
    ],
    timeline: [
      { date: "2026 年 9 月 12 日", event: "2026-27 年度聯合招聘開始接受申請", tag: "已過去" },
      { date: "2026 年 10 月 2 日 23:59", event: "網上申請截止（香港時間）", tag: "已過去" },
      { date: "2026 年 12 月 5 日", event: "JRE 暫定考試日；香港及海外七個城市同步舉行", tag: "焦點" },
      { date: "2027 年 2 月至 4/5 月", event: "遴選面試（暫定）", tag: "下一步" },
      { date: "2027 年 5/6 月", event: "發出第一批聘書（須通過所有招聘程序，暫定）", tag: "下一步" }
    ]
  };

  /* ---------- 21-day plan ---------- */
  JRE.data.checklist = [
    { id: "d1", day: 1, title: "做一次 60 分鐘診斷", detail: "英文、中文各選一題，只寫大綱與開頭，找出起點", minutes: 60, link: "practice.html" },
    { id: "d2", day: 2, title: "讀官方參考題目與考試指南", detail: "分清個案題與政策題的要求，記下官方明言「照抄不給分」", minutes: 40, link: "past-papers.html#sample" },
    { id: "d3", day: 3, title: "英文卷：Data File 五步法", detail: "用一個 case 練習掃描任務、分類資料、界定問題", minutes: 50, link: "paper1.html#method" },
    { id: "d4", day: 4, title: "英文卷：背熟六段骨架", detail: "Introduction / Problem 1 / Problem 2 / Recommendation 1 / Recommendation 2 / Conclusion", minutes: 45, link: "paper1.html#structure" },
    { id: "d5", day: 5, title: "中文卷：拆解指令詞", detail: "分析、比較、表明、建議、確保——每粒字都對應一段任務", minutes: 45, link: "paper2.html#stance" },
    { id: "d6", day: 6, title: "中文卷：四段／五段結構", detail: "練一次「引言—現況—論證—建議—結論」的完整大綱", minutes: 50, link: "paper2.html#structure" },
    { id: "d7", day: 7, title: "整理 8 個政策議題 pocket briefs", detail: "每個議題記 3 個事實、2 個張力、2 個建議", minutes: 60, link: "paper2.html#topics" },
    { id: "d8", day: 8, title: "英文限時實戰（100 分鐘）", detail: "完整寫一篇，不查資料，計時", minutes: 100, link: "mock.html" },
    { id: "d9", day: 9, title: "中文限時實戰（80 分鐘）", detail: "完整寫一篇，強迫自己 10 分鐘內定立場", minutes: 80, link: "mock.html" },
    { id: "d10", day: 10, title: "英文檢討 + 重寫", detail: "重寫 introduction 及最弱一段，對照 rubric", minutes: 55, link: "paper1.html#rubric" },
    { id: "d11", day: 11, title: "中文檢討 + 重寫", detail: "重寫最弱的論證段，補一個具體例子", minutes: 55, link: "paper2.html#rubric" },
    { id: "d12", day: 12, title: "全卷三小時模擬試（Set B）", detail: "一次過做中英兩題，練習取捨與收筆", minutes: 180, link: "mock.html" },
    { id: "d13", day: 13, title: "自評與弱點紀錄", detail: "用五項 rubric 評分，寫下三個要改的習慣", minutes: 35, link: "progress.html" },
    { id: "d14", day: 14, title: "語言日", detail: "20 個英文正式句式 + 10 組中文關聯詞／公文用語", minutes: 45, link: "practice.html#quiz" },
    { id: "d15", day: 15, title: "數據日", detail: "練 3 次圖表描述：先講趨勢，再講 so what", minutes: 40, link: "paper1.html#data" },
    { id: "d16", day: 16, title: "政策日：勞工、安老、房屋", detail: "每個議題用 3 分鐘講出正反立場與兩個建議", minutes: 50, link: "paper2.html#topics" },
    { id: "d17", day: 17, title: "全卷模擬試（Set C）", detail: "按真實時間 09:00 開始，模擬考試生理時鐘", minutes: 180, link: "mock.html" },
    { id: "d18", day: 18, title: "弱點針對訓練", detail: "只練昨天最差的一項：結構、例子、語言或時間", minutes: 60, link: "progress.html" },
    { id: "d19", day: 19, title: "快速重溫模板", detail: "英文六段、中文五段、10 個萬用過渡句", minutes: 35, link: "reference.html" },
    { id: "d20", day: 20, title: "只看錯題、範文、政策筆記", detail: "不做新題；把常錯的 3 點寫在一張紙上", minutes: 30, link: "progress.html" },
    { id: "d21", day: 21, title: "考試日流程演練", detail: "物資、路線、時間分配、早餐；早睡", minutes: 20, link: "exam-guide.html#examday" }
  ];

  /* ---------- Chinese language quiz ---------- */
  JRE.data.zhQuiz = [
    {
      q: "下列哪一句用詞最恰當？",
      options: ["截止目前為止，計劃已收到一百份申請。", "截至今日，計劃已收到一百份申請。", "截止今日為止，計劃已收到一百份申請。", "截至到今日，計劃已收到一百份申請。"],
      answer: 1,
      explain: "「截至」後面直接接時間點，指「到某個時間為止」；「截止」指停止接受，通常說「截止日期」、「申請已截止」。「截至到」則語意重複。"
    },
    {
      q: "下列哪一句沒有語病？",
      options: ["透過這次演習，使我們提高了警覺。", "這次演習使我們提高了警覺。", "通過這次演習，使大家明白到風險所在。", "藉由這次演習，使部門改善流程。"],
      answer: 1,
      explain: "「透過／通過／藉由……使……」會令主語被介詞結構淹沒，形成主語殘缺。刪去「透過」或「使」其中一方即可。"
    },
    {
      q: "「差強人意」的意思是：",
      options: ["令人非常失望", "大體上還能令人滿意", "與別人意見不合", "勉強別人接受"],
      answer: 1,
      explain: "「差」在此解作「尚、大致」；「差強人意」指大體上還能使人滿意，常用來表示「未算最好，但可以接受」，不是「很差」。"
    },
    {
      q: "「不以為然」的意思是：",
      options: ["不放在心上", "不認為某事是對的", "不明白對方意思", "不願意接受訪問"],
      answer: 1,
      explain: "「不以為然」＝不認為某事物是對的，帶有不同意之意；「不以為意」才是「不放在心上」。兩者極易混淆。"
    },
    {
      q: "下列哪一句使用「首當其衝」正確？",
      options: ["他首當其衝，第一個完成任務。", "颱風襲港，沿海低窪地區的居民首當其衝。", "這本新書首當其衝，成為暢銷榜冠軍。", "我們首當其衝支持這項計劃。"],
      answer: 1,
      explain: "「首當其衝」指最先受到攻擊或遭遇災難，含負面意義；不能用來表示「首先」、「帶頭」或「第一個完成」。"
    },
    {
      q: "公文用語中，下級向上級請求審核批示，較恰當的是：",
      options: ["請知照", "請察照", "請鑒核", "請查收"],
      answer: 2,
      explain: "「鑒核」用於請上級審閱核定；「知照」用於請對方知悉；「查收」用於請對方收取文件。語氣與對象要匹配。"
    },
    {
      q: "下列哪一句是規範的書面語？",
      options: ["佢哋唔知點算好。", "他們不知道怎麼辦。", "佢地唔知點做。", "他們唔知點算。"],
      answer: 1,
      explain: "JRE 中文卷要求規範書面語。廣東話口語詞（佢、哋、唔、點）不應入文；「怎麼辦」是標準書面表達。"
    },
    {
      q: "「莘莘學子」的正確用法是：",
      options: ["一位莘莘學子", "幾位莘莘學子", "莘莘學子", "莘莘的學子"],
      answer: 2,
      explain: "「莘莘」本身表示眾多，只能修飾群體，不能與「一位」、「幾位」等數量詞連用，一般直接說「莘莘學子」。"
    },
    {
      q: "「一蹴而就」的意思是：",
      options: ["一下子就能成功", "一步一步慢慢完成", "踢一腳便離開", "大家一起完成"],
      answer: 0,
      explain: "「蹴」是踏；「一蹴而就」指踏一步就成功，形容事情輕而易舉、一下子完成，常用於否定句「不能一蹴而就」。"
    },
    {
      q: "「莫衷一是」的意思是：",
      options: ["大家一致同意", "沒有明確結論，眾說紛紜", "認為答案是獨一無二", "不知道方向"],
      answer: 1,
      explain: "「衷」是折衷、判斷；「莫衷一是」指不能得出一致的結論，各有各說法。"
    },
    {
      q: "下列哪一句沒有語病？",
      options: ["隨著經濟發展，令市民生活改善。", "經濟發展令市民生活改善。", "通過經濟發展，使市民生活改善。", "由於經濟發展，令到市民生活改善。"],
      answer: 1,
      explain: "「隨著／通過／由於……令／使……」是典型主語殘缺。B 以「經濟發展」作主語，結構完整。"
    },
    {
      q: "形容情況越來越差，正確的成語是：",
      options: ["每下愈況", "每況愈下", "日漸月染", "每況月下"],
      answer: 1,
      explain: "「每況愈下」指情況越來越壞。「每下愈況」原意是越向下越能看清實情，出自《莊子》，與「越來越差」不同，但現代常被混用。"
    },
    {
      q: "「罄竹難書」的意思是：",
      options: ["好處多得寫不完", "罪行多得寫不完", "文章太長難以閱讀", "資源已經用完"],
      answer: 1,
      explain: "「罄」是用盡；「罄竹難書」指把竹子用盡也寫不完，形容罪行極多，是貶義詞。"
    },
    {
      q: "「休戚與共」的意思是：",
      options: ["一起休息", "憂喜禍福共同承擔", "親戚關係密切", "彼此互不相干"],
      answer: 1,
      explain: "「休」是喜、福；「戚」是憂、禍。休戚與共指彼此利害一致，同甘共苦。"
    },
    {
      q: "「不脛而走」的意思是：",
      options: ["消息迅速傳播", "跑得太快而受傷", "沒有腿卻能走路", "無法前進"],
      answer: 0,
      explain: "「脛」是小腿；沒有腿也能跑，比喻消息不用推廣就迅速傳開。"
    },
    {
      q: "「侃侃而談」與「誇誇其談」的分別是：",
      options: ["兩者完全同義", "前者形容從容不迫地說話，後者形容浮誇不實", "前者是貶義，後者是褒義", "前者形容沉默，後者形容多話"],
      answer: 1,
      explain: "「侃侃而談」是中性偏褒，指理直氣壯、從容不迫地說話；「誇誇其談」是貶義，指說話浮誇、不切實際。"
    },
    {
      q: "下列哪一句標點符號使用正確？",
      options: ["他寫了一篇《香港房屋問題》的文章，發表在〈明報〉。", "他寫了一篇〈香港房屋問題〉的文章，發表在《明報》。", "他寫了一篇「香港房屋問題」的文章，發表在《明報》。", "他寫了一篇〈香港房屋問題〉的文章，發表在〈明報〉。"],
      answer: 1,
      explain: "書名、報刊名用《》；篇名、文章名用〈〉。因此文章〈香港房屋問題〉、報刊《明報》才是正確配搭。"
    },
    {
      q: "下列哪一組用字正確？",
      options: ["必須品／必需努力", "必需品／必須努力", "必需品／必需努力", "必須品／必須努力"],
      answer: 1,
      explain: "「必需」指不可缺少（必需品）；「必須」是副詞，表示一定要（必須努力）。"
    },
    {
      q: "下列哪一句用「權利／權力」正確？",
      options: ["市民有投票權力。", "市民有投票權利。", "政府行使市民的權利。", "我們要保障政府的權力不被侵犯。"],
      answer: 1,
      explain: "「權利」是法律或道德上可享有的利益（投票權、言論自由）；「權力」是支配、管治的力量（政府權力）。"
    },
    {
      q: "在政策文章中指出某措施「治標不治本」，最貼切的意思是：",
      options: ["措施成本太高", "措施只處理表面徵狀，未解決根本原因", "措施違反法律", "措施只對少數人有利"],
      answer: 1,
      explain: "「治標不治本」指只緩解表面問題，未處理深層成因。寫政策評論時，宜同時指出「標」與「本」，再提出標本兼治的方案。"
    }
  ];

  /* ---------- English usage quiz ---------- */
  JRE.data.enQuiz = [
    {
      q: "The committee ___ responsible for reviewing the policy.",
      options: ["are", "is", "were", "have"],
      answer: 1,
      explain: "In formal Hong Kong English, a committee acting as a single body takes a singular verb: “The committee is responsible…”"
    },
    {
      q: "Neither the department nor the agencies ___ ready for the new system.",
      options: ["is", "are", "was", "has"],
      answer: 1,
      explain: "With “neither … nor …”, the verb agrees with the nearer subject. “Agencies” is plural, so “are” is correct."
    },
    {
      q: "Choose the most formal option: The Government ___ that the scheme will be reviewed.",
      options: ["thinks", "reckons", "considers", "guesses"],
      answer: 2,
      explain: "“Considers” is neutral and formal. “Reckons” and “guesses” are conversational; “thinks” is acceptable but less formal."
    },
    {
      q: "The report ___ a number of recommendations.",
      options: ["makes", "does", "puts", "takes"],
      answer: 0,
      explain: "The standard collocation is “make recommendations”. You can also “put forward” or “set out” recommendations."
    },
    {
      q: "___ the increase in demand, waiting times remain long.",
      options: ["Despite", "Although", "However", "Because"],
      answer: 0,
      explain: "“Despite” is followed by a noun phrase (“the increase in demand”). “Although” needs a clause; “however” needs punctuation and a clause."
    },
    {
      q: "The new system will be implemented ___ phases.",
      options: ["in", "by", "on", "at"],
      answer: 0,
      explain: "“In phases” means gradually in stages. “By phases” is not idiomatic in this context."
    },
    {
      q: "We recommend that the task force ___ established immediately.",
      options: ["is", "be", "will be", "was"],
      answer: 1,
      explain: "After “recommend that”, formal English uses the subjunctive: “that the task force be established”."
    },
    {
      q: "The number of applicants ___ increased significantly.",
      options: ["have", "has", "are", "were"],
      answer: 1,
      explain: "The subject is “the number”, which is singular, so “has” is correct. “A number of applicants” would take a plural verb."
    },
    {
      q: "___ the pilot scheme, the department will conduct a full evaluation.",
      options: ["Following", "Followed", "Follows", "To follow"],
      answer: 0,
      explain: "“Following” functions as a preposition meaning “after”. “Followed” would create a dangling modifier."
    },
    {
      q: "Not only ___ the cost, but it also improved efficiency.",
      options: ["it reduced", "did it reduce", "it did reduce", "reduced it"],
      answer: 1,
      explain: "After “not only” at the beginning of a clause, invert the subject and auxiliary: “Not only did it reduce…”."
    },
    {
      q: "The proposal, ___ aims to cut emissions, has been approved.",
      options: ["that", "which", "who", "what"],
      answer: 1,
      explain: "Use “which” for a non-defining relative clause referring to a thing. “That” is not used after a comma in this way."
    },
    {
      q: "If the Government ___ more resources, the crisis could have been avoided.",
      options: ["allocated", "had allocated", "has allocated", "would allocate"],
      answer: 1,
      explain: "This is a third conditional about the past: “If + had + past participle, … could have + past participle”."
    },
    {
      q: "Please ___ the attached document for details.",
      options: ["refer", "refer to", "refer with", "refer on"],
      answer: 1,
      explain: "“Refer to” is the correct preposition. You can also say “please see the attached document”."
    },
    {
      q: "The department is committed ___ improving service quality.",
      options: ["to", "for", "with", "on"],
      answer: 0,
      explain: "“Be committed to + noun / -ing” is the fixed pattern: “committed to improving”."
    },
    {
      q: "He is one of the few officials who ___ the details.",
      options: ["knows", "know", "knowing", "is know"],
      answer: 1,
      explain: "“Who” refers to “officials” (plural), so the verb is “know”. Compare: “He is the only one who knows.”"
    },
    {
      q: "The report was submitted ___ the Legislative Council.",
      options: ["at", "in", "on", "to"],
      answer: 3,
      explain: "You submit something to a body. “Submit to the Legislative Council” is the standard collocation."
    },
    {
      q: "The pilot scheme yielded ___ results.",
      options: ["encouraging", "encouraged", "encourage", "encouragement"],
      answer: 0,
      explain: "An adjective is needed to describe “results”: “encouraging results” means results that give hope."
    },
    {
      q: "Unless the Government ___ action, the problem will worsen.",
      options: ["takes", "will take", "took", "taking"],
      answer: 0,
      explain: "After “unless”, use the present simple for a future condition: “unless the Government takes action”."
    },
    {
      q: "The new measures are expected to ___ more than 10,000 households.",
      options: ["benefit", "benefits", "benefiting", "benefited"],
      answer: 0,
      explain: "After “to” in an infinitive, use the base form: “to benefit”."
    },
    {
      q: "The review will focus ___ three areas.",
      options: ["in", "on", "at", "for"],
      answer: 1,
      explain: "“Focus on” is the correct preposition: “focus on three areas”."
    },
    {
      q: "It is essential that all staff ___ the guidelines.",
      options: ["follows", "follow", "following", "followed"],
      answer: 1,
      explain: "After “It is essential that”, formal English uses the subjunctive: “that all staff follow”."
    },
    {
      q: "The figures ___ from the Census and Statistics Department.",
      options: ["is obtained", "were obtained", "was obtained", "has obtained"],
      answer: 1,
      explain: "“Figures” is plural and the sentence is passive past: “were obtained”."
    },
    {
      q: "___ having limited resources, the team delivered the project on time.",
      options: ["Despite", "Although", "However", "Nevertheless"],
      answer: 0,
      explain: "“Despite + -ing / noun” is correct. “Although” needs a finite clause: “Although the team had limited resources…”."
    }
  ];

  /* ---------- flashcards ---------- */
  JRE.data.flashcards = [
    { id: "f1", tag: "房屋", front: "過渡性房屋", back: "Transitional housing", note: "為輪候公屋人士提供的臨時居所，通常由閒置土地或建築改建，租期有限。" },
    { id: "f2", tag: "房屋", front: "簡約公屋", back: "Light public housing", note: "以標準化、快速建屋方式提供的短期公營房屋，目標是縮短輪候及改善居住環境。" },
    { id: "f3", tag: "房屋", front: "北部都會區", back: "Northern Metropolis", note: "新界北部的長遠發展策略，結合住宅、創科、口岸經濟與交通基建。" },
    { id: "f4", tag: "安老", front: "居家安老", back: "Ageing in place", note: "讓長者在熟悉的社區和家中老化，配合社區照顧、家居支援及無障礙環境。" },
    { id: "f5", tag: "安老", front: "社區照顧", back: "Community care", note: "由社區為長者、殘疾人士等提供支援，減少不必要的院舍入住。" },
    { id: "f6", tag: "安老", front: "銀髮經濟", back: "Silver economy", note: "針對長者需求的產品與服務市場，包括健康、金融、旅遊、科技及家居改造。" },
    { id: "f7", tag: "勞工", front: "在職貧窮", back: "In-work poverty", note: "有工作但收入仍低於貧窮線的狀況，常與低薪、工時不穩及家庭負擔有關。" },
    { id: "f8", tag: "勞工", front: "勞動參與率", back: "Labour force participation rate", note: "勞動人口佔適齡人口的比例，是分析勞動力短缺的重要指標。" },
    { id: "f9", tag: "勞工", front: "輸入外勞", back: "Importing labour", note: "在本地人手不足時引入外地勞工，爭議集中在本地就業、薪酬及培訓。" },
    { id: "f10", tag: "青年", front: "社會流動", back: "Social mobility", note: "個人或家庭在社會經濟階梯上向上移動的能力，教育、置業及就業是關鍵。" },
    { id: "f11", tag: "青年", front: "青年發展藍圖", back: "Youth development blueprint", note: "政府為青年提供教育、就業、創業、置業及參與社會機會的政策框架。" },
    { id: "f12", tag: "創科", front: "創新生態系統", back: "Innovation ecosystem", note: "由大學、初創、投資者、政府及產業組成的網絡，重視人才、資金、市場與知識轉移。" },
    { id: "f13", tag: "創科", front: "知識轉移", back: "Knowledge transfer", note: "把研究成果轉化為產品、服務或政策應用的過程。" },
    { id: "f14", tag: "創科", front: "數碼轉型", back: "Digital transformation", note: "利用數碼科技重塑流程、服務和商業模式，不只是把紙本電子化。" },
    { id: "f15", tag: "旅遊", front: "盛事經濟", back: "Mega-event economy", note: "透過大型活動、演唱會、體育賽事等帶動旅客、消費及城市品牌。" },
    { id: "f16", tag: "旅遊", front: "夜間經濟", back: "Night-time economy", note: "晚間至凌晨的餐飲、娛樂、文化及零售活動，重點在延長旅客停留及消費。" },
    { id: "f17", tag: "旅遊", front: "旅客承載力", back: "Tourism carrying capacity", note: "一個地方在環境、交通及社區可承受範圍內接待旅客的能力。" },
    { id: "f18", tag: "環保", front: "垃圾徵費", back: "Municipal solid waste charging", note: "按廢物量收費，透過經濟誘因推動減廢、分類及回收。" },
    { id: "f19", tag: "環保", front: "生產者責任制", back: "Producer responsibility scheme", note: "要求生產者承擔產品回收、處理或循環再造責任的政策工具。" },
    { id: "f20", tag: "環保", front: "碳中和", back: "Carbon neutrality", note: "排放的溫室氣體與吸收或抵消的數量相等，淨排放為零。" },
    { id: "f21", tag: "醫療", front: "基層醫療", back: "Primary care", note: "第一線、持續及全面的健康服務，強調預防、健康管理及社區支援。" },
    { id: "f22", tag: "醫療", front: "公私營合作", back: "Public-private partnership", note: "政府與私營機構分擔融資、提供或營運公共服務的安排，需處理公平與監管。" },
    { id: "f23", tag: "治理", front: "持份者", back: "Stakeholder", note: "受政策影響或能影響政策的個人和組織，例如居民、業界、工會、環保團體。" },
    { id: "f24", tag: "治理", front: "成本效益分析", back: "Cost-benefit analysis", note: "比較政策的社會成本與效益，協助決定資源分配及方案優次。" },
    { id: "f25", tag: "治理", front: "可行性", back: "Feasibility", note: "政策在財政、法律、技術、行政及時間上能否落實；好意念不等於可執行。" },
    { id: "f26", tag: "治理", front: "執行落差", back: "Implementation gap", note: "政策設計與前線執行之間的差距，常源於資源、協調、誘因或能力不足。" },
    { id: "f27", tag: "治理", front: "誘因", back: "Incentive", note: "驅使人們改變行為的回報或懲罰，例如補貼、稅費、牌照及資訊披露。" },
    { id: "f28", tag: "治理", front: "公共財政可持續性", back: "Fiscal sustainability", note: "政府長期維持收入、支出及債務的能力，人口老化下尤為重要。" },
    { id: "f29", tag: "治理", front: "精準扶貧", back: "Targeted poverty alleviation", note: "針對特定弱勢群體的需要設計支援，而不是無差別派發。" },
    { id: "f30", tag: "治理", front: "政策目標", back: "Policy objective", note: "政策想達到的最終結果；措施只是手段，兩者不可混淆。" }
  ];

  /* ---------- policy briefs ---------- */
  JRE.data.policyBriefs = [
    {
      id: "p-housing", tag: "房屋", title: "房屋供應與置業階梯",
      summary: "香港房屋問題不只是「單位不足」，而是公屋輪候、居住質素、置業負擔與土地供應之間的結構性張力。",
      facts: [
        "公營房屋供應長期追不上需求，輪候時間以年計；數字請以運輸及房屋局最新公布為準。",
        "私樓價格與收入脫節，年輕家庭難以進入置業階梯。",
        "土地來源包括改劃、填海、棕地、舊區重建及北部都會區，各有時間與爭議成本。"
      ],
      tensions: [
        "增加供應 vs 環境及社區承載力",
        "公屋為主 vs 置業階梯",
        "短期措施（過渡性房屋）vs 長期土地規劃",
        "政府主導 vs 市場效率"
      ],
      options: [
        "加快公營房屋及簡約公屋落成，並改善輪候制度。",
        "透過土地共享、棕地整合及鐵路沿線發展增加中長期供應。",
        "為青年家庭設計可負擔的置業產品，但須防止炒賣及道德風險。"
      ],
      terms: ["過渡性房屋", "簡約公屋", "置業階梯", "土地供應", "北部都會區"]
    },
    {
      id: "p-ageing", tag: "安老", title: "人口老化與安老服務",
      summary: "人口老化同時帶來醫療、社會照顧及勞動力壓力；政策重心由「增加院舍」轉向「居家安老 + 社區照顧」的組合。",
      facts: [
        "長者人口比例持續上升，照顧需求由醫療延伸至日常生活、社交及精神健康。",
        "院舍宿位、人手及土地均有限，輪候與質素問題並存。",
        "居家安老需要社區照顧、家居改造、照顧者支援及科技配合。"
      ],
      tensions: [
        "居家安老 vs 院舍照顧",
        "政府承擔 vs 家庭責任",
        "服務質素 vs 人手短缺",
        "財政可持續性 vs 普惠福利"
      ],
      options: [
        "擴展社區照顧服務券及照顧者支援，讓長者留在熟悉環境。",
        "改善院舍人手、薪酬及培訓，並引入科技減輕行政負擔。",
        "發展銀髮經濟，把長者需求視為市場與就業機會。"
      ],
      terms: ["居家安老", "社區照顧", "照顧者支援", "銀髮經濟", "長期護理"]
    },
    {
      id: "p-labour", tag: "勞工", title: "勞動力短缺與輸入外勞",
      summary: "勞動力不足涉及人口結構、行業吸引力、薪酬與培訓；輸入外勞是短期補充，但不能取代本地人才培育。",
      facts: [
        "多個行業（建造、運輸、護理、餐飲）出現人手短缺。",
        "失業率低不等於人人有合適工作；部分行業存在技能錯配。",
        "輸入外勞可緩解短期瓶頸，但需保障本地工人薪酬及就業機會。"
      ],
      tensions: [
        "短期補充 vs 本地就業",
        "企業成本 vs 勞工保障",
        "輸入外勞 vs 提升生產力",
        "行業吸引力 vs 薪酬與工時"
      ],
      options: [
        "設定配額、薪酬下限及本地招聘優先，減少替代效應。",
        "投資職業培訓、再培訓及科技應用，提升生產力。",
        "改善高需求行業的工時、職安健及晉升階梯，吸引本地人入行。"
      ],
      terms: ["輸入外勞", "勞動參與率", "技能錯配", "本地優先", "生產力"]
    },
    {
      id: "p-youth", tag: "青年", title: "青年發展與社會流動",
      summary: "青年面對就業不穩、置業困難、向上流動放緩及精神健康壓力；政策需同時處理機會、能力與支援。",
      facts: [
        "高等教育普及後，學歷回報差異擴大，青年就業走向兩極。",
        "置業成本高企，推遲結婚、生育及獨立生活。",
        "精神健康、社交媒體使用及社會參與感是近年重要議題。"
      ],
      tensions: [
        "學術教育 vs 職業專才",
        "青年置業支援 vs 市場公平",
        "短期職位 vs 長期事業",
        "青年參與 vs 政策制定效率"
      ],
      options: [
        "擴展實習、學徒及職業專才教育，連接新興產業。",
        "提供可負擔租住及青年宿舍，而非只補貼置業。",
        "把精神健康服務嵌入學校、社區及職場。"
      ],
      terms: ["社會流動", "青年發展藍圖", "職業專才教育", "青年宿舍", "精神健康"]
    },
    {
      id: "p-innovation", tag: "創科", title: "創科發展與經濟轉型",
      summary: "創科政策不能只靠撥款或稅務優惠，還需要人才、市場、資金、知識轉移及監管環境的配合。",
      facts: [
        "香港擁有大學科研及國際金融優勢，但土地、生產成本及市場規模有限。",
        "初創需要種子資金、導師、客戶及退出渠道。",
        "北部都會區及河套區提供空間，但生態系統需時間形成。"
      ],
      tensions: [
        "科研投入 vs 短期回報",
        "稅務優惠 vs 公平競爭",
        "吸引外地企業 vs 培育本地初創",
        "創新 vs 風險監管"
      ],
      options: [
        "以政府採購及應用場景支持本地初創。",
        "改善大學知識轉移及科研人員創業誘因。",
        "聚焦優勢領域（生物科技、金融科技、綠色科技），避免遍地開花。"
      ],
      terms: ["創新生態系統", "知識轉移", "種子資金", "應用場景", "河套"]
    },
    {
      id: "p-tourism", tag: "旅遊", title: "旅遊發展與盛事經濟",
      summary: "旅遊政策要在旅客數量、經濟收益、社區承載力及城市品牌之間取得平衡；盛事是手段，不是目的。",
      facts: [
        "香港具備國際城市、文化、美食及自然景觀優勢。",
        "旅客結構及消費模式轉變，高端及深度遊需求上升。",
        "大型盛事可帶來人流，但交通、環境及居民生活成本亦會受壓。"
      ],
      tensions: [
        "旅客數量 vs 居民生活質素",
        "盛事經濟 vs 恆常文化建設",
        "高端消費 vs 普及旅遊",
        "政府主導 vs 業界創新"
      ],
      options: [
        "發展文化、體育及會議展覽等多元盛事組合。",
        "改善交通、分流及社區配套，提升承載力。",
        "支持本地文化創意及深度遊產品，延長旅客停留。"
      ],
      terms: ["盛事經濟", "旅客承載力", "深度遊", "夜間經濟", "城市品牌"]
    },
    {
      id: "p-waste", tag: "環保", title: "廢物管理與垃圾徵費",
      summary: "垃圾徵費是行為誘因，但若回收配套、執法及教育不足，政策難以產生預期效果。",
      facts: [
        "都市固體廢物量長期高企，堆填區壓力大。",
        "回收率受設施、分類習慣及市場價格影響。",
        "徵費可推動源頭減廢，但對基層、小商戶及舊樓管理帶來執行困難。"
      ],
      tensions: [
        "污染者自付 vs 基層負擔",
        "源頭減廢 vs 回收產業",
        "立法強制 vs 自願習慣",
        "短期成本 vs 長期環境效益"
      ],
      options: [
        "先完善回收網絡及社區教育，再分階段推行徵費。",
        "為基層及小商戶提供補貼、支援及過渡期。",
        "結合生產者責任制及循環再造產業，處理整個廢物鏈。"
      ],
      terms: ["垃圾徵費", "生產者責任制", "源頭減廢", "回收率", "循環經濟"]
    },
    {
      id: "p-health", tag: "醫療", title: "醫療體系與基層醫療",
      summary: "人口老化及慢性病增加令醫療需求上升；政策方向是強化基層醫療、分流病人及提升公私營協作。",
      facts: [
        "公立醫院承擔大部分住院及急症服務，輪候時間長。",
        "慢性病及精神健康需求上升，預防與社區管理更為重要。",
        "私營醫療收費透明度及保險覆蓋影響基層就醫選擇。"
      ],
      tensions: [
        "公營主導 vs 私營參與",
        "免費醫療 vs 財政可持續",
        "醫院治療 vs 社區預防",
        "服務量 vs 醫護人手"
      ],
      options: [
        "發展地區康健中心及家庭醫生制度，強化預防。",
        "改善公私營合作及收費透明度，減少不必要住院。",
        "投資醫護培訓、留任及科技應用，紓緩人手壓力。"
      ],
      terms: ["基層醫療", "地區康健中心", "公私營合作", "慢性病管理", "醫療融資"]
    }
  ];

  /* ---------- achievements ---------- */
  JRE.data.achievements = [
    { id: "first-step", title: "踏出第一步", desc: "完成任何一項 21 日清單任務", icon: "flag" },
    { id: "quiz-ace", title: "語文狙擊手", desc: "任何一次語文快測達 80% 或以上", icon: "target" },
    { id: "mock-one", title: "第一次全卷", desc: "完成一次三小時模擬考試", icon: "timer" },
    { id: "mock-three", title: "三戰三小時", desc: "累積完成三次模擬考試", icon: "award" },
    { id: "streak-7", title: "七日不斷", desc: "連續 7 日有備試活動", icon: "flame" },
    { id: "bookmark-10", title: "題庫獵人", desc: "收藏 10 條題目", icon: "bookmark" },
    { id: "flash-20", title: "概念達人", desc: "標記 20 張政策詞卡為「已掌握」", icon: "layers" },
    { id: "all-modules", title: "全模組探索", desc: "到訪全部 8 個核心備試頁面", icon: "compass" }
  ];

  /* ---------- exam-day checklist ---------- */
  JRE.data.examDay = [
    "准考證／通知電郵（電子或列印本）",
    "香港身份證或護照（與報名資料一致）",
    "黑色或深藍色原子筆（至少兩支）",
    "鉛筆、擦膠、間尺（如需畫表）",
    "無儲存功能的計算機（如准許）",
    "手錶（考場未必有鐘）",
    "水及小食（按考場安排）",
    "外套（考場冷氣）",
    "考場路線及後備交通方案",
    "提前 30–45 分鐘到達"
  ];
})();
