/* ==========================================================================
   JRE 備試室 — original practice questions and mock paper sets
   All case cities and data are fictional and created for practice.
   ========================================================================== */
(function () {
  "use strict";
  var JRE = (window.JRE = window.JRE || {});
  JRE.data = JRE.data || {};

  /* ======================================================================
     CHINESE PAPER — policy issue prompts
     ====================================================================== */
  JRE.data.chinesePrompts = [
    {
      id: "zh-official",
      title: "大牌檔文化（官方樣本題）",
      theme: "旅遊",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      official: true,
      background: "有意見認為，香港素有「美食天堂」之稱，有條件推動「大牌檔」文化的發展，因此建議政府應在市區尋覓適合的地段，發展新的「大牌檔」攤檔。事實上，鄰近地區亦有不少類似的成功經驗。",
      prompt: "請分析上述建議有何利弊，表明你是支持抑或反對有關建議，並就你的立場提出理據。如果是贊成的話，請提出建議，確保方案可有效達致其政策目的；如果是反對的話，請提出其他推動香港成為「美食天堂」的措施。請用中文作答。",
      asks: ["分析建議的利弊", "表明支持或反對", "提出理據", "提出配套建議／替代措施"],
      outline: {
        intro: "界定「大牌檔」的文化與經濟價值，指出這不是單純的食肆發牌問題，而是城市文化、公共空間、食物安全與旅遊推廣的平衡。",
        points: [
          "支持理據：文化品牌與旅遊吸引力；為中小型經營者提供低門檻創業機會；帶動地區經濟及夜間人流。",
          "反對理據：市區土地稀缺、消防安全與排污問題；居民噪音及環境滋擾；與現有食肆不公平競爭；衛生監管成本高。",
          "折衷：並非全盤支持或反對，而是支持「有序、規範化」發展，選址遠離密集住宅，並以營運者責任制管理。"
        ],
        stance: "有條件支持：以試點形式推行，設定衛生、消防、排污及噪音標準，成功後才擴大。",
        recommendations: [
          "以「地區為本」招標，優先活化已衰落的美食或旅遊節點，避免與民居直接衝突。",
          "設立營運者責任制：統一排污、垃圾收集、消防設備及食安培訓，違規可扣分或撤銷資格。",
          "成立跨部門小組（食環、消防、屋宇、旅遊）一站式審批，並設社區聯絡機制處理投訴。"
        ],
        conclusion: "文化價值值得保存，但政策成功與否取決於選址、監管及社區共識，而非單純增加攤檔數目。"
      },
      keyTerms: ["營運者責任制", "地區為本", "試點計劃", "消防及食安標準", "社區承載力"],
      traps: ["只談「美食天堂」品牌，忽略居民與消防問題", "把支持等同無條件放寬，沒有交代監管成本", "建議與弊端不對應"]
    },
    {
      id: "zh-waste",
      title: "垃圾徵費應否如期推行",
      theme: "環保",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "政府計劃推行都市固體廢物收費，按廢物量向住戶及商戶收費，以經濟誘因推動減廢及回收。支持者認為香港堆填區壓力迫在眉睫，徵費是國際常見做法；反對者則指回收配套不足、基層負擔增加，且執法困難。",
      prompt: "請分析垃圾徵費的利弊，並表明你是否支持如期推行。若支持，請提出確保政策公平及有效的措施；若反對，請提出替代的減廢方案。",
      asks: ["分析利弊", "表明立場", "回應公平與執行問題", "提出措施或替代方案"],
      outline: {
        intro: "界定問題：廢物量高、堆填區飽和、回收率偏低；徵費是行為誘因，不是萬能藥。",
        points: [
          "支持：污染者自付、減少源頭廢物、推動分類；國際經驗顯示配合回收配套才有效。",
          "反對：基層及小商戶負擔；舊樓、三無大廈執行難；非法棄置風險；回收網絡未覆蓋。",
          "折衷：支持分階段推行，先做試點及配套，再全面實施。"
        ],
        stance: "有條件支持分階段推行，但反對在回收配套未到位時匆匆全面落實。",
        recommendations: [
          "先擴展社區回收點、廚餘回收及舊樓支援，並公布覆蓋率指標。",
          "設基層補貼及小商戶過渡期，對違規以教育先行、累進罰款為後。",
          "建立公開數據：參與率、回收率、非法棄置黑點，每季檢討。"
        ],
        conclusion: "徵費的方向正確，但政策成敗取決於配套、公平及執法能力，而非單一收費工具。"
      },
      keyTerms: ["都市固體廢物", "污染者自付", "源頭減廢", "回收率", "非法棄置"],
      traps: ["只講環保理念，沒有回應基層負擔", "忽略舊樓及商戶的執行成本", "建議與反對理由脫節"]
    },
    {
      id: "zh-labour",
      title: "應否擴大輸入外勞",
      theme: "勞工",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "多個行業出現人手短缺，政府推出行業輸入勞工計劃。僱主認為人手不足已影響服務質素及營運；勞工團體擔心外勞壓低本地薪酬及就業機會，並指部分行業工時長、待遇差才是招聘困難的根源。",
      prompt: "請分析擴大輸入外勞的利弊，表明你的立場，並提出一套兼顧經濟需要與本地勞工權益的方案。",
      asks: ["分析利弊", "表明立場", "處理本地勞工權益", "提出配套方案"],
      outline: {
        intro: "界定勞動力短缺的成因：人口老化、行業吸引力、技能錯配、薪酬及工時。",
        points: [
          "支持：紓緩短期瓶頸、維持公共服務及經濟運作；配額及本地優先可減少替代效應。",
          "反對：壓低薪酬、削弱培訓誘因、住房及社會融合壓力；部分短缺源於待遇而非人手。",
          "折衷：有條件支持有限度輸入，但必須與本地培訓、薪酬保障及科技升級掛鈎。"
        ],
        stance: "有條件支持：短缺嚴重且本地招聘失敗的行業，可設有時限的配額。",
        recommendations: [
          "設定配額、工資下限、本地招聘優先及僱主培訓責任。",
          "改善高需求行業的工時、職安健及晉升階梯，提升吸引力。",
          "投資職業培訓及自動化，並定期公布本地就業及薪酬影響。"
        ],
        conclusion: "輸入外勞是止痛藥，不是治本藥；勞動力政策須同時處理待遇、技能及生產力。"
      },
      keyTerms: ["輸入勞工", "本地優先", "工資下限", "技能錯配", "勞動參與率"],
      traps: ["把外勞與本地勞工二元對立", "忽略行業待遇問題", "只講配額，不講培訓及監管"]
    },
    {
      id: "zh-youth-housing",
      title: "應否重推青年首次置業貸款",
      theme: "房屋",
      difficulty: 3,
      minutes: 80,
      type: "政策建議題",
      background: "青年置業困難，有意見建議政府重推低息首次置業貸款，協助青年上車。支持者認為可改善居住及生育意願；反對者指樓價高企下，貸款只會推高需求及增加青年債務，未必解決供應不足。",
      prompt: "請分析重推青年首次置業貸款的利弊，表明你是否支持，並提出協助青年解決居住問題的建議。",
      asks: ["分析利弊", "表明立場", "提出替代或配套措施", "處理樓價及債務風險"],
      outline: {
        intro: "區分「居住問題」與「置業問題」；青年需要的是可負擔居所，不一定等於擁有產權。",
        points: [
          "支持：降低首期門檻、穩定居住預期、回應青年訴求。",
          "反對：刺激需求推高樓價、增加槓桿及違約風險、資源錯配、未必幫到最需要的人。",
          "折衷：反對單純貸款，支持以租住為主、置業為輔的組合。"
        ],
        stance: "反對以此作為主政策，支持以青年宿舍、過渡性房屋及居屋供應處理居住需要。",
        recommendations: [
          "增加青年宿舍及可負擔租住單位，設租金與收入掛鈎。",
          "優化居屋及綠置居的申請配額，避免炒賣。",
          "若要提供置業支援，應設入息審查、轉售限制及壓力測試。"
        ],
        conclusion: "幫青年「上車」不等於幫青年「安居」；供應與可負擔租住才是核心。"
      },
      keyTerms: ["置業階梯", "槓桿", "壓力測試", "青年宿舍", "需求管理"],
      traps: ["把置業等同居住需要", "忽略樓價上升的抵消效應", "建議只談貸款，不談供應"]
    },
    {
      id: "zh-night",
      title: "應否大力發展夜間經濟",
      theme: "旅遊",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "政府與業界推動夜間經濟，舉辦夜市、音樂表演及延長商場營業時間，希望吸引旅客及刺激消費。有意見指香港夜生活選擇不足；亦有居民擔心噪音、垃圾、交通及治安問題，並質疑夜市能否持續。",
      prompt: "請分析發展夜間經濟的利弊，表明你是否支持，並提出確保其可持續發展的措施。",
      asks: ["分析利弊", "表明立場", "回應居民關注", "提出可持續措施"],
      outline: {
        intro: "界定夜間經濟不止夜市，還包括餐飲、文化表演、體育及零售；核心是延長停留及消費。",
        points: [
          "支持：創造就業、帶動消費、提升旅遊吸引力、善用現有設施。",
          "反對：噪音及光污染、垃圾及交通壓力、治安風險、活動同質化、難以持續。",
          "折衷：有條件支持，以地區試點及文化內容為主，而非一次性夜市。"
        ],
        stance: "有條件支持，重點是「內容」與「社區共融」，不是單純延長營業時間。",
        recommendations: [
          "以地區試點推行，設噪音、垃圾及交通管理計劃。",
          "支持本地音樂、藝術及飲食品牌，避免同質化。",
          "建立旅客及居民滿意度指標，定期檢討，失敗的試點應退出。"
        ],
        conclusion: "夜間經濟的價值在於城市活力與文化內容；若只有攤檔而沒有配套，難以持續。"
      },
      keyTerms: ["夜間經濟", "社區承載力", "地區試點", "文化產業", "可持續發展"],
      traps: ["把夜市等同夜間經濟", "忽略居民成本", "只講經濟收益，不講持續性"]
    },
    {
      id: "zh-pets",
      title: "應否放寬食肆寵物友善安排",
      theme: "社會",
      difficulty: 1,
      minutes: 80,
      type: "立場題",
      background: "愈來愈多市民飼養寵物，有意見要求放寬食肆的寵物進入限制，讓餐廳申請寵物友善牌照。支持者指可回應生活方式轉變及旅遊需求；反對者擔心食物衛生、過敏、噪音及動物福利問題。",
      prompt: "請分析放寬食肆寵物安排的利弊，表明你是否支持，並提出保障食物安全及動物福利的措施。",
      asks: ["分析利弊", "表明立場", "提出牌照及監管條件", "回應動物福利"],
      outline: {
        intro: "界定議題：不是「可否帶寵物」的二元問題，而是分區、分店、分時段及衛生的管理問題。",
        points: [
          "支持：回應寵物經濟、提升餐飲業競爭力、促進寵物友善旅遊。",
          "反對：食物衛生風險、過敏及怕動物人士的選擇權、噪音、動物壓力及清潔成本。",
          "折衷：有條件支持自願申請制，設衛生及空間要求。"
        ],
        stance: "有條件支持，以自願申請、清晰標示及分區安排為前提。",
        recommendations: [
          "設寵物友善牌照：空間分隔、通風、清潔及員工培訓要求。",
          "強制門外標示，保障消費者知情權及選擇權。",
          "訂立動物福利指引：牽繩、口罩、禁止進入廚房及自助餐區。"
        ],
        conclusion: "寵物友善是生活方式的轉變，但政策須以衛生、選擇權及動物福利為底線。"
      },
      keyTerms: ["自願申請制", "食物安全", "知情權", "動物福利", "寵物經濟"],
      traps: ["只談寵物經濟，忽略過敏及怕動物人士", "把放寬等同無條件", "忽略清潔及員工成本"]
    },
    {
      id: "zh-ridehailing",
      title: "網約車應如何規管",
      theme: "交通",
      difficulty: 3,
      minutes: 80,
      type: "政策建議題",
      background: "網約車平台在全球迅速發展，香港的士業界指網約車造成不公平競爭，乘客則認為網約車服務較方便及價格透明。政府正研究規管框架，社會關注司機資格、保險、平台責任及的士業改革。",
      prompt: "請分析網約車規管的主要爭議，表明你支持的規管方向，並提出兼顧乘客、司機及的士業的方案。",
      asks: ["分析爭議", "表明規管方向", "提出具體規管要素", "處理的士業轉型"],
      outline: {
        intro: "界定核心：不是「取締或放任」，而是如何在安全、公平競爭及消費者選擇之間設計規管。",
        points: [
          "支持規管：保障乘客安全、保險及司機權益；平台須承擔責任；創造公平競爭。",
          "反對過度規管：可能扼殺創新、提高門檻、減少供應及推高價格。",
          "關鍵爭議：牌照數量、司機資格、車輛標準、保險、平台抽成、的士牌價。"
        ],
        stance: "支持「同等服務、同等規管」：網約車與的士在安全、保險及司機資格上適用同一底線。",
        recommendations: [
          "設平台牌照、司機背景審查、車輛年檢及乘客保險。",
          "價格及抽成透明，設投訴及司機申訴機制。",
          "同步改革的士：車隊管理、電子支付、司機培訓及租車制度。"
        ],
        conclusion: "規管的目的不是保護既有經營者，而是保障乘客安全及維持公平競爭。"
      },
      keyTerms: ["平台責任", "同等規管", "保險", "公平競爭", "的士車隊"],
      traps: ["只站在的士或網約車一方", "忽略保險及安全", "把規管等同禁止"]
    },
    {
      id: "zh-talent",
      title: "高端人才通行證計劃成效",
      theme: "人才",
      difficulty: 2,
      minutes: 80,
      type: "評價題",
      background: "政府推出高端人才通行證計劃，吸引高學歷及高收入人才來港。支持者指有助填補人才缺口及推動經濟；有意見質疑部分人才未必留在香港、與本地畢業生競爭，且住屋及子女教育配套不足。",
      prompt: "請評價高端人才通行證計劃的成效，並提出改善人才政策的建議，以兼顧經濟發展與本地人才培育。",
      asks: ["評價成效", "指出限制", "提出改善建議", "兼顧本地人才"],
      outline: {
        intro: "界定「人才」不只高學歷，還包括技能、行業經驗及創業能力；成效須看留港率及經濟貢獻。",
        points: [
          "成效：短期補充人力、提升國際形象、帶動消費及創業。",
          "限制：留港率及就業匹配未明；住屋、教育及語言配套；與本地畢業生競爭；數據透明度不足。",
          "折衷：計劃方向正確，但需由「搶人才」轉向「留人才、用人才」。"
        ],
        stance: "有條件肯定，重點應由入境數字轉向留港就業、創業及產業貢獻。",
        recommendations: [
          "公布留港率、就業行業及薪酬等追蹤數據。",
          "提供住屋、子女教育及廣東話支援，協助融入。",
          "設本地人才培育配對基金，避免零和競爭。"
        ],
        conclusion: "人才政策的成敗不在簽證數量，而在人才是否留下、發揮所長並帶動本地產業。"
      },
      keyTerms: ["人才庫", "留港率", "產業匹配", "融入支援", "本地培育"],
      traps: ["只看出入境數字", "忽略住屋及教育配套", "把本地與外來人才對立"]
    },
    {
      id: "zh-fertility",
      title: "應否以現金獎勵鼓勵生育",
      theme: "人口",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "香港生育率持續偏低，政府推出一次性現金獎勵及稅務扣除。支持者認為可減輕即時經濟壓力；反對者指養育成本、住屋、托兒及工時才是核心障礙，現金誘因效果有限。",
      prompt: "請分析現金獎勵鼓勵生育的成效與限制，表明你是否支持，並提出更全面的家庭支援方案。",
      asks: ["分析成效與限制", "表明立場", "提出家庭支援方案", "處理財政可持續性"],
      outline: {
        intro: "界定低生育率的成因：經濟壓力、住屋、托兒、工時、性別分工及價值觀轉變。",
        points: [
          "支持：即時減輕經濟負擔、釋放政策訊號、對低收入家庭較有幫助。",
          "限制：一次性金額相對養育總成本很低；未能改變住屋、托兒及工時結構；可能只影響生育時間而非總數。",
          "折衷：支持作為組合政策的一部分，但反對單靠現金。"
        ],
        stance: "有條件支持，但必須與托兒、住屋、彈性工作及教育配套同時推行。",
        recommendations: [
          "大幅增加資助托兒名額及延長服務時間。",
          "推動彈性工作及男士育兒假，改善性別分工。",
          "為年輕家庭提供住屋優先及長期教育支援，而非一次性派錢。"
        ],
        conclusion: "生育是長期決定，政策須降低「養育的總成本」，而非只降低「出生的第一筆費用」。"
      },
      keyTerms: ["生育率", "托兒服務", "彈性工作", "性別分工", "政策組合"],
      traps: ["把生育率簡化為現金問題", "忽略托兒及住屋", "只講鼓勵，不講財政持續性"]
    },
    {
      id: "zh-ageing",
      title: "居家安老應否成為安老政策主軸",
      theme: "安老",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "政府提出以「居家安老」為安老政策方向，透過社區照顧服務支援長者留在熟悉環境。有意見指院舍宿位不足，居家安老可減少入住院舍；亦有前線團體指社區服務碎片化、照顧者支援不足，居家安老可能變成「居家自生自滅」。",
      prompt: "請分析以居家安老為主軸的利弊，表明你的立場，並提出落實居家安老所需的配套。",
      asks: ["分析利弊", "表明立場", "提出配套", "回應照顧者壓力"],
      outline: {
        intro: "界定居家安老不只是「留在家中」，而是醫療、復康、家居照顧及社區網絡的組合。",
        points: [
          "支持：尊重長者意願、延緩院舍入住、成本較低、維持社區連結。",
          "反對：社區服務碎片化、照顧者壓力、舊樓無障礙不足、獨居長者風險。",
          "折衷：支持居家安老為主，但院舍及社區服務須並行，不能互相替代。"
        ],
        stance: "支持作為主軸，但必須先建立社區照顧能力及照顧者支援。",
        recommendations: [
          "設個案經理制，整合醫療、復康及家居服務。",
          "擴大照顧者津貼、暫託服務及培訓。",
          "推動家居改造、樂齡科技及獨居長者定期探訪。"
        ],
        conclusion: "居家安老的價值在於選擇與尊嚴；沒有配套，它只會把責任轉嫁給家庭。"
      },
      keyTerms: ["居家安老", "社區照顧", "個案經理", "照顧者支援", "樂齡科技"],
      traps: ["把居家安老等同零成本", "忽略獨居及舊樓問題", "只講服務，不講人手"]
    },
    {
      id: "zh-events",
      title: "盛事經濟是否物有所值",
      theme: "旅遊",
      difficulty: 3,
      minutes: 80,
      type: "評價題",
      background: "政府投放資源吸引大型演唱會、體育賽事及展覽，希望帶動旅遊及消費。支持者指盛事可提升城市品牌及創造就業；質疑者指經濟效益常被高估，交通及社區承受壓力，且資源可能擠壓恆常文化藝術發展。",
      prompt: "請評價盛事經濟的效益與成本，表明你是否支持現行方向，並提出提升效益及降低社區影響的建議。",
      asks: ["評價效益與成本", "表明立場", "提出改善建議", "處理社區影響"],
      outline: {
        intro: "界定盛事經濟：大型活動的直接消費、品牌效益及就業，與交通、環境及機會成本。",
        points: [
          "效益：旅客消費、就業、國際曝光、帶動場館及旅遊業。",
          "成本：公帑補貼、擁擠及交通、場地擠壓、效益外流、一次性活動難持續。",
          "折衷：支持有策略的盛事組合，但反對無上限補貼及缺乏評估。"
        ],
        stance: "有條件支持，要求公開成本效益、社區影響評估及恆常文化藝術的保障。",
        recommendations: [
          "建立事前成本效益及事後經濟影響評估，公開數據。",
          "優先支持與本地產業連結的活動，延長旅客停留。",
          "設交通、人流及社區影響管理計劃，並保障本地文化節目資源。"
        ],
        conclusion: "盛事可以是催化劑，但不能取代恆常文化建設；關鍵是策略、評估及社區共融。"
      },
      keyTerms: ["盛事經濟", "成本效益", "機會成本", "城市品牌", "社區承載力"],
      traps: ["只看旅客數字，不看淨經濟效益", "忽略公帑補貼及機會成本", "把盛事與文化發展對立"]
    },
    {
      id: "zh-emobility",
      title: "電動可移動工具應否合法化",
      theme: "交通",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "電動滑板車及電動單車在外國流行，香港現時一般禁止在道路及行人路使用。支持者指可推動綠色出行及解決短途接駁；反對者擔心行人安全、電池火災、執法困難及道路空間不足。",
      prompt: "請分析電動可移動工具合法化的利弊，表明你是否支持，並提出安全及規管配套。",
      asks: ["分析利弊", "表明立場", "提出規管配套", "處理安全風險"],
      outline: {
        intro: "界定工具種類及使用場景；問題不是「全部禁止或全部開放」，而是速度、路權及使用者資格。",
        points: [
          "支持：短途接駁、減少汽車依賴、促進綠色出行、創造就業。",
          "反對：行人安全、電池火災、非法改裝、執法困難、道路空間不足。",
          "折衷：支持有限度試點，先在指定單車徑及低速區推行。"
        ],
        stance: "有條件支持試點合法化，以速度上限、指定路線及保險為前提。",
        recommendations: [
          "設速度及功率上限、強制頭盔及燈號。",
          "只在指定單車徑／低速區試行，禁止行人路。",
          "建立登記、保險及電池安全標準，並加強執法及教育。"
        ],
        conclusion: "綠色出行值得推動，但路權及安全不能靠自律；試點、標準及執法缺一不可。"
      },
      keyTerms: ["路權", "速度上限", "試點", "電池安全", "綠色出行"],
      traps: ["把合法化等同全面開放", "忽略行人及長者安全", "只講環保，不講執法"]
    },
    {
      id: "zh-ai",
      title: "生成式人工智能應如何規管",
      theme: "創科",
      difficulty: 3,
      minutes: 80,
      type: "政策建議題",
      background: "生成式人工智能快速普及，帶來效率提升，亦引發虛假資訊、深偽、版權、數據私隱及就業影響。有意見認為應立法從嚴規管；亦有業界擔心過早立法會扼殺創新及增加合規成本。",
      prompt: "請分析生成式人工智能的主要風險，表明你支持的規管方向，並提出兼顧創新與公共利益的框架。",
      asks: ["分析風險", "表明規管方向", "提出框架", "平衡創新與規管"],
      outline: {
        intro: "界定風險層次：內容真確性、權利侵害、系統安全、市場競爭及社會影響。",
        points: [
          "從嚴規管：防止深偽及虛假資訊、保障版權及私隱、問責清晰。",
          "反對過早立法：技術變化快、合規成本高、可能落後於創新。",
          "折衷：風險為本規管，高風險應用從嚴，低風險應用鼓勵創新。"
        ],
        stance: "支持風險為本、分層規管，並以透明度及問責為核心。",
        recommendations: [
          "要求高風險系統披露訓練資料、評估偏見及設人工覆核。",
          "強制標示 AI 生成內容，針對深偽設快速下架及申訴機制。",
          "設監管沙盒及中小企支援，避免合規成本扼殺創新。"
        ],
        conclusion: "規管的目的不是阻止技術，而是讓創新在可信任的框架內發生。"
      },
      keyTerms: ["風險為本", "深偽", "透明度", "問責", "監管沙盒"],
      traps: ["把規管與創新對立", "忽略高風險與低風險的分別", "只講立法，不講執行能力"]
    },
    {
      id: "zh-countrypark",
      title: "郊野公園邊陲應否建屋",
      theme: "房屋",
      difficulty: 3,
      minutes: 80,
      type: "立場題",
      background: "土地供應不足，有意見建議利用郊野公園邊陲土地興建公營房屋。支持者指邊陲地帶生態價值較低，可紓緩房屋問題；反對者指郊野公園是重要資產，發展會引發生態碎片化及先例效應，且交通及基建成本高。",
      prompt: "請分析發展郊野公園邊陲建屋的利弊，表明你是否支持，並提出解決房屋問題的其他可行方向。",
      asks: ["分析利弊", "表明立場", "提出替代方向", "處理生態及基建成本"],
      outline: {
        intro: "界定「邊陲」的法律及生態爭議；房屋問題需要土地，但土地來源有優次。",
        points: [
          "支持：土地短缺、邊陲生態價值相對較低、可快速供應公營房屋。",
          "反對：生態碎片化、先例效應、交通及基建成本、與其他土地來源比較的機會成本。",
          "折衷：反對優先發展郊野公園，支持先處理棕地、閒置土地及交通基建配套。"
        ],
        stance: "反對以郊野公園邊陲作為優先土地來源，除非經獨立生態評估及公眾諮詢。",
        recommendations: [
          "優先整合棕地及閒置政府土地，配合交通基建。",
          "加快舊區重建及過渡性房屋，短期增加供應。",
          "若無可避免發展邊陲，須設獨立生態評估、補償及不切割生態走廊。"
        ],
        conclusion: "房屋需要土地，但土地來源的選擇反映社會對生態及代際公平的取態。"
      },
      keyTerms: ["郊野公園", "生態碎片化", "先例效應", "棕地", "機會成本"],
      traps: ["把房屋與環保二元對立", "忽略交通及基建成本", "沒有比較其他土地來源"]
    },
    {
      id: "zh-tuition",
      title: "大學學費應否調整",
      theme: "教育",
      difficulty: 2,
      minutes: 80,
      type: "立場題",
      background: "政府資助大學學費多年未調整，有意見認為應按通脹及成本上調，以維持教育質素及財政可持續性；學生團體擔心加重基層負擔，並指助學金及貸款制度未能追上生活成本。",
      prompt: "請分析調整大學學費的利弊，表明你是否支持，並提出保障教育機會及財政可持續的方案。",
      asks: ["分析利弊", "表明立場", "提出扶貧及貸款安排", "處理大學財政"],
      outline: {
        intro: "界定學費、成本、資助及學生負擔的關係；教育是公共投資，亦有財政紀律。",
        points: [
          "支持：成本上升、維持質素、用者自付、資源可重新分配。",
          "反對：加重基層負擔、影響向上流動、貸款債務、可能降低入學意欲。",
          "折衷：有條件支持溫和調整，但必須同步改革助學金及貸款。"
        ],
        stance: "有條件支持按通脹溫和調整，前提是助學金覆蓋基本生活成本及貸款利率合理。",
        recommendations: [
          "提高助學金及低息貸款，設入息審查及還款上限。",
          "學費調整掛鈎教學成本及質素指標，公開帳目。",
          "為基層學生提供宿舍、實習及生活補助，減少隱性支出。"
        ],
        conclusion: "學費可以調整，但教育機會不應因家庭背景而收窄；資助制度是關鍵。"
      },
      keyTerms: ["使用者自付", "助學金", "學生貸款", "教育機會", "財政可持續"],
      traps: ["只講大學財政，忽略基層負擔", "把學費與質素直接掛鈎", "沒有交代助學金改革"]
    }
  ];

  /* ======================================================================
     ENGLISH PAPER — case tasks with fictional data
     ====================================================================== */
  JRE.data.englishTasks = [
    {
      id: "en-official",
      title: "Mental health integrated centres (official sample)",
      theme: "社福",
      difficulty: 3,
      minutes: 100,
      official: true,
      role: "Officer, Ministry of Welfare, City of Jade",
      taskIntro: "You have been tasked to draft an internal discussion paper on the provision of mental health services.",
      tasks: [
        "set out two major problems facing the setting up of integrated centres for mental health and explain the implication of the identified issues; and",
        "recommend feasible measures to address the major problems identified."
      ],
      instruction: "Please draft the paper in English.",
      background: "The Government of the City of Jade is expanding community-based mental health services through integrated centres. The centres are intended to provide one-stop support, including counselling, referral, rehabilitation and family support. However, progress has been slower than planned.",
      data: [
        { type: "facts", title: "Case background", items: ["The official sample does not provide a data file; candidates should make reasonable assumptions.", "Focus on two problems and their implications, then recommend measures that directly address them.", "A discussion paper is an internal decision document, not a news article."] }
      ],
      outline: {
        intro: "Purpose, context and scope of the paper; define what integrated centres are meant to achieve.",
        problem1: "Workforce shortage and high turnover: cannot recruit allied health professionals; long waiting times; staff burnout. Implication: centres cannot deliver the promised one-stop service, public trust falls.",
        problem2: "Fragmented governance and community resistance: unclear referral pathways between health and social services; sites face opposition. Implication: duplication, gaps and unequal access across districts.",
        rec1: "Workforce plan: career ladder, training places, retention allowances, task-shifting to trained support workers, partnership with universities.",
        rec2: "Governance and delivery: one case manager per user, shared referral protocol, district advisory committees, co-location with NGOs, public education.",
        conclusion: "A phased, measurable approach with clear accountability."
      },
      phrases: ["This paper sets out…", "The first major problem is…", "The implication is that…", "It is recommended that…", "A phased approach should be adopted…"],
      traps: ["Copying background text instead of analysing", "Listing problems without explaining consequences", "Recommendations that do not match the problems"]
    },
    {
      id: "en-traffic",
      title: "Traffic congestion in Portmere",
      theme: "交通",
      difficulty: 3,
      minutes: 100,
      role: "Officer, Transport Branch, Portmere Government",
      taskIntro: "The Transport Secretary has commissioned a report on tackling traffic congestion. You are asked to evaluate two demand-management options and recommend one additional measure.",
      tasks: [
        "evaluate whether electronic road pricing (ERP) would be practical and effective;",
        "evaluate whether a private car quota system would be practical and effective; and",
        "recommend one additional measure, with justifications."
      ],
      instruction: "Please draft the report in English.",
      background: "Portmere is a densely populated coastal city of 7.2 million. Car ownership has risen sharply over the past decade, while the road network has grown by less than 4%. Average peak-hour speeds have fallen, and air quality near major roads has deteriorated. The Government is under pressure to act before the opening of a new cross-harbour tunnel.",
      data: [
        { type: "facts", title: "Transport at a glance", items: ["Registered private cars: 640,000 (2020: 520,000).", "Average peak-hour speed: 17 km/h (2015: 24 km/h).", "Public transport share of motorised trips: 82%.", "Estimated annual cost of congestion: 2.3% of GDP.", "Road length: 2,100 km; parking spaces: 210,000."] },
        { type: "table", title: "Mode share, morning peak", headers: ["Mode", "Share", "Average occupancy"], rows: [["Rail", "38%", "—"], ["Bus", "30%", "68 passengers"], ["Private car", "18%", "1.3 persons"], ["Taxi", "8%", "1.4 persons"], ["Other", "6%", "—"]] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "A congestion charge punishes drivers who have no alternative. The Government should improve public transport first.", who: "Portmere Drivers' Association" }, { text: "Road space is a scarce public resource. Those who use it most should pay more, and the revenue should fund buses and walking infrastructure.", who: "Clean Air Coalition" }, { text: "A quota could create a second-hand permit market and raise costs for small businesses. We need predictability.", who: "Portmere Chamber of Commerce" }, { text: "ERP works only if drivers can switch to reliable alternatives. Enforcement technology is mature, but public acceptance is the binding constraint.", who: "Dr Elena Chow, transport economist" }] },
        { type: "facts", title: "International experience", items: ["Sundara introduced ERP in 2018: traffic volumes fell 18% over three years; bus ridership rose 11%; revenue was ring-fenced for public transport.", "Quota City capped new car registrations: car growth slowed, but a used-car permit market emerged and average vehicle age increased.", "Both cities saw the strongest effects when paired with bus priority and park-and-ride schemes."] }
      ],
      outline: {
        intro: "Purpose, context and criteria: effectiveness, practicality, equity, fiscal impact and public acceptance.",
        problem1: "Congestion is worsening: slower speeds, unreliable journey times, emissions and productivity losses. The trend will worsen with population growth.",
        problem2: "Demand management is politically sensitive: drivers feel targeted; businesses fear costs; public transport is not evenly accessible.",
        rec1: "ERP: effective if rates vary by time and place; practical with mature technology; risks are regressiveness, privacy and enforcement. Ring-fence revenue for alternatives.",
        rec2: "Quota: directly caps car numbers, but allocation is difficult, can distort the market, and does not manage usage. Better as a complement than a standalone tool.",
        conclusion: "Recommend a staged ERP pilot with bus priority and park-and-ride; use a quota only if ERP fails to meet targets. Set clear KPIs and review after 18 months."
      },
      phrases: ["This report evaluates…", "On balance, the option is…", "The main risk is…", "To be effective, the scheme should be accompanied by…", "It is recommended that a pilot be launched…"],
      traps: ["Describing the options without evaluating them", "Ignoring distributional impact", "Choosing a measure that does not address congestion"]
    },
    {
      id: "en-ageing",
      title: "Community care for an ageing Riverport",
      theme: "安老",
      difficulty: 3,
      minutes: 100,
      role: "Officer, Social Welfare Bureau, Riverport",
      taskIntro: "The Bureau is reviewing its community care strategy. You are asked to draft a discussion paper for the Steering Committee.",
      tasks: [
        "identify two major gaps in the current community care system and explain their implications; and",
        "recommend feasible measures, including implementation arrangements and risks."
      ],
      instruction: "Please draft the paper in English.",
      background: "Riverport's population is ageing rapidly. The Government has adopted 'ageing in place' as the guiding principle, but community care services remain fragmented. Frontline groups report that older adults and carers often do not know what support is available, and that services are difficult to access after hospital discharge.",
      data: [
        { type: "facts", title: "Demographic and service context", items: ["Population aged 65+: 22% (projected 30% by 2035).", "48% of older adults live alone or with a spouse only.", "Residential care places: 28,000; median wait: 18 months.", "Home care workers: 6,500; annual turnover: 32%.", "Registered carers: 180,000; 60% report high stress."] },
        { type: "table", title: "Community care services", headers: ["Service", "Coverage", "Main gap"], rows: [["Home care", "18,000 users", "Limited evening and weekend support"], ["Day care", "9,000 places", "Long travel times; uneven district supply"], ["Respite care", "1,200 places", "Low awareness; booking difficult"], ["Telecare", "7,500 users", "Digital divide among oldest-old"]] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "My mother was discharged from hospital with a leaflet. I had to find services myself. We need one contact point.", who: "Family carer, North District" }, { text: "We cannot retain staff. The pay is low and the caseload is high. Training alone will not solve this.", who: "Home care agency manager" }, { text: "The pilot reduced hospital readmissions by 12%, but it covered only two districts and depended on short-term funding.", who: "Care Link evaluation report" }] }
      ],
      outline: {
        intro: "Purpose and context: ageing in place is desirable, but only if community care is accessible, coordinated and adequately staffed.",
        problem1: "Workforce shortage and turnover: low pay, heavy caseloads, limited career progression. Implication: services are rationed, visits are short, and quality is inconsistent.",
        problem2: "Fragmented access and weak carer support: no single entry point, poor discharge planning, respite care underused. Implication: avoidable hospital admissions, carer burnout, inequalities across districts.",
        rec1: "Workforce: career ladder, training places, retention allowance, task-shifting, better scheduling technology.",
        rec2: "Integration: one-stop community hubs with case managers, discharge protocol with hospitals, carer assessment and respite entitlements, telecare with digital support.",
        conclusion: "A phased plan with district pilots, KPIs (waiting time, readmission, carer stress) and recurrent funding."
      },
      phrases: ["The paper identifies two systemic gaps…", "This has serious implications for…", "The measure should be funded on a recurrent basis…", "Implementation risks include…", "Success should be measured by…"],
      traps: ["Treating 'ageing in place' as a cost-saving slogan", "Ignoring carers", "Recommendations without funding or workforce implications"]
    },
    {
      id: "en-youth",
      title: "Youth mental health in Lakeside",
      theme: "青年",
      difficulty: 3,
      minutes: 100,
      role: "Policy Officer, Youth Affairs Commission, Lakeside",
      taskIntro: "The Commission is developing a cross-sector youth mental health programme. You are asked to prepare a proposal.",
      tasks: [
        "analyse two major drivers of worsening youth mental health; and",
        "recommend a cross-sector programme, explaining how it would work and how success would be measured."
      ],
      instruction: "Please draft the proposal in English.",
      background: "Lakeside has a young and highly connected population. Schools and NGOs report rising anxiety, sleep problems and self-harm among young people, while public mental health services are stretched. The Government wants to move from crisis response to early intervention.",
      data: [
        { type: "facts", title: "Youth mental health snapshot", items: ["Population aged 15–24: 780,000.", "About 1 in 4 young people report moderate or severe anxiety symptoms.", "Average daily social media use: 4.2 hours.", "School counsellor ratio: 1 to 1,200 students.", "Median wait for public specialist mental health services: 9 weeks.", "60% of young people who need help do not seek it, citing stigma."] },
        { type: "table", title: "Where young people seek help", headers: ["Source", "Share", "Note"], rows: [["Friends", "42%", "Most common first contact"], ["School counsellor", "21%", "Varies widely by school"], ["Family doctor", "15%", "Limited mental health training"], ["Online service", "12%", "Anonymous; quality varies"], ["Specialist service", "10%", "Long waits"]] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "Young people talk to each other before they talk to adults. Peer support is powerful if it is properly supervised.", who: "Youth NGO director" }, { text: "Teachers are already overloaded. Adding another screening tool without reducing workload will not work.", who: "Secondary school principal" }, { text: "A pilot peer-support programme increased help-seeking by 25%, but only in schools with a dedicated coordinator.", who: "Lakeside Youth Wellbeing Pilot" }] }
      ],
      outline: {
        intro: "Purpose: shift from crisis response to early intervention; define the scope (schools, community, digital, family).",
        problem1: "Stigma and low help-seeking: young people fear judgement; adults may minimise symptoms. Implication: problems escalate before treatment.",
        problem2: "Access and capacity gaps: long waits, uneven school counselling, fragmented online services. Implication: inequality and avoidable crisis presentations.",
        rec1: "School-based ecosystem: universal mental health literacy, screening with consent, peer support, designated coordinator, clear referral pathway.",
        rec2: "Community and digital: youth-friendly one-stop service, online counselling with safeguards, family psychoeducation, crisis line integration.",
        conclusion: "Cross-sector governance, recurrent funding, workforce training and KPIs (help-seeking, wait times, school attendance, user satisfaction)."
      },
      phrases: ["This proposal sets out…", "Two interrelated drivers stand out…", "The programme would operate at three levels…", "Safeguards are essential to…", "Progress would be tracked through…"],
      traps: ["Blaming social media without nuance", "Stigma-only explanation while ignoring access", "A programme with no governance or measurement"]
    },
    {
      id: "en-tourism",
      title: "Coral Bay: mega-events or cultural tourism?",
      theme: "旅遊",
      difficulty: 3,
      minutes: 100,
      role: "Senior Policy Officer, Coral Bay Tourism Commission",
      taskIntro: "The Commission has to choose between two tourism strategies for the next five years. You are asked to evaluate both and make a recommendation.",
      tasks: [
        "evaluate the mega-event strategy and the cultural tourism strategy; and",
        "recommend a strategy, or a combination, with justifications and implementation safeguards."
      ],
      instruction: "Please draft the report in English.",
      background: "Coral Bay is a compact harbour city known for its food, heritage and waterfront. Visitor numbers have recovered to 8 million, below the pre-pandemic peak of 12 million. The Government has allocated a fixed five-year tourism budget and wants a strategy that benefits residents as well as visitors.",
      data: [
        { type: "facts", title: "Tourism context", items: ["Annual visitors: 8 million (pre-pandemic: 12 million).", "Average length of stay: 2.8 nights.", "Hotel occupancy: 78%.", "Residents' views: 72% say tourism brings benefits; 48% say their district is overcrowded during peak periods.", "Tourism accounts for 9% of employment."] },
        { type: "table", title: "Two options (five-year estimates)", headers: ["", "Mega-events", "Cultural tourism"], rows: [["Public cost", "$500m", "$120m"], ["Additional visitors", "400,000", "250,000"], ["Average spend per visitor", "$2,800", "$2,100"], ["Average stay", "2.1 nights", "3.6 nights"], ["Estimated benefit-cost ratio", "1.2", "1.8"], ["Community disruption", "High", "Moderate"]] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "A stadium concert puts Coral Bay on the global map. The visibility is worth more than the ticket revenue.", who: "Events industry representative" }, { text: "Our neighbourhood cannot absorb 30,000 extra people on a single night. We need dispersal and limits.", who: "District residents' association" }, { text: "Cultural visitors stay longer and spend more locally. But the product must be authentic, not a theme-park version of our heritage.", who: "Coral Bay Arts Council" }] }
      ],
      outline: {
        intro: "Purpose and criteria: economic return, visitor spend, community impact, feasibility, brand and sustainability.",
        problem1: "The mega-event option: high visibility and quick visitor spikes, but high cost, concentrated disruption and uncertain legacy. Benefit-cost ratio 1.2 is modest.",
        problem2: "The cultural option: lower cost, longer stays and stronger local linkages, but slower to build and depends on product quality and marketing.",
        rec1: "Recommend a cultural-led hybrid: core funding for heritage, food and arts districts; a limited number of strategic events with strict crowd and cost criteria.",
        rec2: "Safeguards: community benefit agreements, dispersal plans, local procurement, annual evaluation, and a cap on public subsidy per event.",
        conclusion: "A portfolio approach with clear gates: fund cultural capacity first, then use events selectively to amplify it."
      },
      phrases: ["This report compares…", "The benefit-cost ratio is…", "The evidence suggests that…", "A hybrid approach would…", "Funding should be conditional on…"],
      traps: ["Choosing the option with the highest visitor number only", "Ignoring residents' costs", "No implementation safeguards"]
    },
    {
      id: "en-innovation",
      title: "Keeping startups in Northgate",
      theme: "創科",
      difficulty: 3,
      minutes: 100,
      role: "Policy Officer, Economic Development Office, Northgate",
      taskIntro: "Northgate is losing promising startups to neighbouring cities. You are asked to prepare a report for the Economic Development Committee.",
      tasks: [
        "identify two major barriers to startup growth in Northgate; and",
        "evaluate a tax incentive against an ecosystem-support programme, and recommend a way forward."
      ],
      instruction: "Please draft the report in English.",
      background: "Northgate has strong universities and a growing fintech sector, but founders complain about the cost of space, access to early-stage capital and difficulty hiring experienced engineers. The Government has a fixed budget and wants a cost-effective strategy.",
      data: [
        { type: "facts", title: "Startup landscape", items: ["Active startups: 3,200.", "Share failing within three years: 62%.", "Median seed round: $1.2m; 45% of founders say raising seed is 'very difficult'.", "Grade A office rent: $450 per square metre per month.", "45% of founders cite talent as a constraint; 38% cite market access.", "University spin-offs: 120 per year."] },
        { type: "table", title: "Two policy options (five-year estimates)", headers: ["", "Tax incentive", "Ecosystem programme"], rows: [["Public cost", "$300m", "$150m"], ["Direct jobs", "800", "1,200"], ["Startups supported", "150", "200"], ["Market access support", "Limited", "Strong"], ["Time to impact", "Fast", "3–5 years"], ["Risk of deadweight", "High", "Moderate"]] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "A tax holiday helps, but it does not solve the talent or customer problem. We need access to markets.", who: "Fintech founder" }, { text: "Tax incentives are simple to administer but expensive per job. Many firms would have stayed anyway.", who: "Economic Development Office briefing" }, { text: "Government procurement is the most powerful tool. If the city buys from startups, investors follow.", who: "University incubator director" }] }
      ],
      outline: {
        intro: "Purpose and context: startups create jobs and innovation, but the ecosystem has gaps at seed, talent and market access.",
        problem1: "Early-stage financing gap: seed rounds are hard to raise; investors perceive high risk. Implication: startups relocate or stall before reaching scale.",
        problem2: "Talent and market access: experienced engineers are scarce; local firms struggle to win first customers. Implication: weak scale-up pipeline and brain drain.",
        rec1: "Tax incentive: fast and visible, but costly per job, high deadweight, and does not fix the underlying gaps. Best used narrowly.",
        rec2: "Ecosystem programme: matching fund, procurement, talent visa, incubator and mentorship. Slower but addresses root causes and has stronger multiplier effects.",
        conclusion: "Recommend the ecosystem programme as the core, with a limited tax incentive for strategic sectors. Set KPIs: seed rounds, survival rate, procurement contracts, jobs."
      },
      phrases: ["Two barriers stand out…", "The tax incentive is attractive in the short term, but…", "A more cost-effective approach would be…", "The programme should be targeted at…", "Success should be measured by…"],
      traps: ["Assuming tax cuts always stimulate growth", "Ignoring deadweight cost", "Recommending both options without a budget constraint"]
    },
    {
      id: "en-housing",
      title: "Transitional and light public housing in Harbourview",
      theme: "房屋",
      difficulty: 3,
      minutes: 100,
      role: "Officer, Housing Bureau, Harbourview",
      taskIntro: "The Bureau is reviewing its short-term housing programme. You are asked to draft a discussion paper.",
      tasks: [
        "evaluate the strengths and limitations of transitional housing and light public housing; and",
        "recommend how the programme should be financed, allocated and phased."
      ],
      instruction: "Please draft the paper in English.",
      background: "Harbourview faces a public housing waiting time of 5.6 years. In response, the Government has promoted transitional housing on idle sites and light public housing using modular construction. Both are intended to improve living conditions quickly, but critics question cost, site quality and whether they distract from long-term supply.",
      data: [
        { type: "facts", title: "Housing pressure", items: ["Public housing applications: 210,000.", "Average waiting time: 5.6 years.", "Transitional housing units: 12,000 (target 20,000).", "Light public housing units: 30,000 (planned).", "Construction cost per unit: transitional $450,000; light public housing $650,000.", "Average waiting time for transitional housing: 7 months."] },
        { type: "table", title: "Comparison", headers: ["", "Transitional housing", "Light public housing"], rows: [["Typical tenure", "2–3 years", "5 years"], ["Construction speed", "Fast (retrofit)", "Moderate (modular)"], ["Unit quality", "Variable", "Standardised"], ["Cost per unit", "Lower", "Higher"], ["Site availability", "Scattered", "Requires larger sites"], ["Exit plan", "Return site", "Redevelopment"]] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "A stable home changed my children's school attendance. But I worry about moving again in two years.", who: "Transitional housing resident" }, { text: "Modular housing is not cheap, but it is predictable. The real bottleneck is site assembly, not construction.", who: "Housing Bureau engineer" }, { text: "Short-term units are a sticking plaster. We must not let them displace long-term planning.", who: "Housing policy researcher" }] }
      ],
      outline: {
        intro: "Purpose: assess short-term housing as a bridge to permanent supply, using criteria of speed, cost, quality, fairness and sustainability.",
        problem1: "Transitional housing: quick and lower-cost, but scattered sites, variable quality and insecure tenure. Implication: residents may face repeated disruption.",
        problem2: "Light public housing: better quality and longer tenure, but higher cost and larger site requirements. Implication: slower delivery and opportunity cost.",
        rec1: "Use transitional housing where sites are available and can be serviced quickly; set minimum quality standards and a rehousing guarantee.",
        rec2: "Use light public housing on larger sites with transport links; finance through a dedicated fund and cost-sharing with NGOs; phase delivery with long-term supply.",
        conclusion: "Short-term housing is justified only as a bridge. Publish a pipeline, protect residents' rehousing rights, and measure cost per household."
      },
      phrases: ["This paper evaluates…", "The main strength is speed…", "The limitation is…", "A rehousing guarantee would…", "The programme should be phased…"],
      traps: ["Treating short-term housing as a substitute for long-term supply", "Ignoring resident disruption", "No financing or exit plan"]
    },
    {
      id: "en-ai",
      title: "AI in public services: the CivicOS pilot",
      theme: "創科",
      difficulty: 3,
      minutes: 100,
      role: "Policy Officer, Digital Services Office, CivicOS",
      taskIntro: "The Government has piloted an AI assistant for public enquiries. You are asked to evaluate the pilot and recommend a governance framework.",
      tasks: [
        "evaluate the benefits and risks of the pilot; and",
        "recommend governance measures for any expansion, including accountability and transparency."
      ],
      instruction: "Please draft the report in English.",
      background: "CivicOS launched a generative AI assistant to answer questions about permits, benefits and public services. The pilot handled 1.2 million queries in six months. It reduced call-centre waiting times, but some answers were inaccurate and user groups raised concerns about privacy and the lack of a human channel.",
      data: [
        { type: "facts", title: "Pilot results", items: ["Queries handled: 1.2 million.", "Resolved without human agent: 78%.", "Answers later found to be inaccurate: 4%.", "Complaints about the service: 12% of users.", "Estimated annual saving: $40m.", "Public trust in AI-assisted government services: 55%."] },
        { type: "quotes", title: "Stakeholder views", items: [{ text: "The assistant is fast, but when it is wrong, there is no obvious way to appeal. That is unacceptable for benefits decisions.", who: "Community legal service" }, { text: "The vendor will not disclose how the model was trained. We cannot audit it properly.", who: "Government data protection officer" }, { text: "Staff are worried about being replaced. We need redeployment and training, not just efficiency savings.", who: "Public service union" }] },
        { type: "facts", title: "Governance issues", items: ["Accuracy and hallucination in high-stakes answers.", "Bias and unequal access for digitally excluded groups.", "Data privacy and retention.", "Clear accountability when harm occurs.", "Vendor lock-in and black-box procurement.", "Human oversight and appeal routes."] }
      ],
      outline: {
        intro: "Purpose: assess the pilot against service quality, fairness, accountability and value for money.",
        problem1: "Benefits: faster response, cost savings, 24/7 availability, consistent routine answers. Implication: better experience for simple queries.",
        problem2: "Risks: inaccurate answers in high-stakes cases, privacy, bias, exclusion, unclear accountability and vendor dependence. Implication: harm and loss of trust.",
        rec1: "Risk-tiered deployment: AI for low-risk information; human review for benefits, legal and eligibility decisions.",
        rec2: "Governance: published accuracy and complaint data, audit rights, model documentation, appeal route, staff training, digital inclusion support.",
        conclusion: "Expand only after independent evaluation and with a statutory accountability framework."
      },
      phrases: ["The pilot demonstrates…", "However, the risks are concentrated in…", "A risk-based approach would…", "Accountability should rest with…", "Expansion should be conditional on…"],
      traps: ["Treating accuracy as the only risk", "Ignoring digitally excluded users", "No human appeal route"]
    }
  ];

  /* ======================================================================
     MOCK SETS — pair one English case with one Chinese prompt
     ====================================================================== */
  JRE.data.mockSets = [
    { id: "mock-a", code: "A", title: "擁堵與減廢", subtitle: "Traffic congestion × 垃圾徵費", en: "en-traffic", zh: "zh-waste", difficulty: 3, tag: "交通 × 環保" },
    { id: "mock-b", code: "B", title: "人口與勞動力", subtitle: "Ageing care × 輸入外勞", en: "en-ageing", zh: "zh-labour", difficulty: 3, tag: "安老 × 勞工" },
    { id: "mock-c", code: "C", title: "青年與置業", subtitle: "Youth mental health × 青年置業", en: "en-youth", zh: "zh-youth-housing", difficulty: 3, tag: "青年 × 房屋" },
    { id: "mock-d", code: "D", title: "旅遊與夜經濟", subtitle: "Tourism strategy × 夜間經濟", en: "en-tourism", zh: "zh-night", difficulty: 2, tag: "旅遊 × 經濟" },
    { id: "mock-e", code: "E", title: "創科與人才", subtitle: "Startup ecosystem × 高才通", en: "en-innovation", zh: "zh-talent", difficulty: 3, tag: "創科 × 人才" },
    { id: "mock-f", code: "F", title: "房屋與土地", subtitle: "Short-term housing × 郊野邊陲", en: "en-housing", zh: "zh-countrypark", difficulty: 3, tag: "房屋 × 土地" }
  ];

  /* ---------- helpers ---------- */
  JRE.getEnglishTask = function (id) {
    return (JRE.data.englishTasks || []).filter(function (t) { return t.id === id; })[0] || null;
  };
  JRE.getChinesePrompt = function (id) {
    return (JRE.data.chinesePrompts || []).filter(function (t) { return t.id === id; })[0] || null;
  };
  JRE.getMockSet = function (id) {
    return (JRE.data.mockSets || []).filter(function (t) { return t.id === id; })[0] || null;
  };
})();
