const STATS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwVaSDBwyzVT8EpyWSRn-pplBNkQuf2CrOkEelKoJUc3lxOLZL2qYCj6c9USU1bVf9Z/exec";

const VERSION = "3.3.2";
const PRIVACY_NOTICE_VERSION = "2026-08-12";
const THREADS_PROFILE_URL =
  "https://www.threads.com/@louis.chen_11100?hl=zh-tw";

const STORAGE_PROGRESS = "inner_hunter_v3_progress";
const STORAGE_RESULT = "inner_hunter_v3_result";
const STORAGE_THEME = "inner_hunter_v3_theme";
const STORAGE_LANG = "inner_hunter_v3_language";
const STORAGE_ANALYTICS = "inner_hunter_v3_analytics_consent";
const STORAGE_RETEST_SECRET = "inner_hunter_v3_retest_secret";
const STORAGE_RETEST_PLAN = "inner_hunter_v3_retest_plan";
const STORAGE_RETEST_REQUEST = "inner_hunter_v3_retest_request";

const FEEDBACK_PREFIX = "inner_hunter_v3_feedback_";
const SUBMITTED_PREFIX = "inner_hunter_v3_submitted_";

const AUTO_ADVANCE_MS = 520;
const BOUNDARY_GAP = 10;

const q = (id, pair, pole, zh, en, kind = "life") => ({
  id, pair, pole, text: { zh, en }, kind
});

const mainQuestions = [
  q(1,"EI1","E","週末一個人在家待了大半天後，我通常會想找人聊聊天，或出去走走。","After spending most of a day at home alone, I usually want to talk to someone or go out."),
  q(2,"EI1","I","和一群人相處了一段時間後，就算過程很愉快，我通常還是會想安靜一下。","After spending time with a group, even when it was enjoyable, I usually need some quiet time."),
  q(3,"EI2","E","碰到還沒想清楚的問題時，跟別人聊一聊，常會讓我的想法更快成形。","When an idea is still unclear, talking it through often helps it take shape."),
  q(4,"EI2","I","碰到還沒想清楚的問題時，我通常會先自己想一想、整理好，再跟別人討論。","When an idea is still unclear, I usually sort it out alone before discussing it."),
  q(5,"EI3","E","剛到不熟的聚會時，先跟旁邊的人聊幾句，通常會讓我比較自在。","At an unfamiliar gathering, chatting with someone nearby usually helps me settle in."),
  q(6,"EI3","I","剛到不熟的聚會時，我通常會先看看現場氣氛，再決定要不要加入聊天。","At an unfamiliar gathering, I usually observe the atmosphere before joining a conversation."),
  q(7,"EI4","E","工作或讀書有點提不起勁時，跟別人互動一下，通常能讓我重新有精神。","When my energy drops while working or studying, a little interaction often recharges me."),
  q(8,"EI4","I","工作或讀書有點提不起勁時，自己安靜一下、不被打擾，通常能讓我重新專心。","When my energy drops while working or studying, being undisturbed usually helps me refocus."),
  q(9,"EI5","E","有一段空閒時間時，我常會想找人一起吃飯、散步，或做點事情。","When I have free time, I often want someone to eat, walk, or do something with."),
  q(10,"EI5","I","有一段空閒時間時，我常會想自己看影片、散步，或做喜歡的事。","When I have free time, I often want to watch something, walk, or enjoy an activity by myself."),

  q(11,"SN1","S","拿到新的電器時，我通常會先看怎麼操作，以及有哪些實際功能。","When I get a new device, I usually look first at how it works and what it can actually do."),
  q(12,"SN1","N","拿到新的電器時，我常會先想它還能怎麼用，或有沒有其他用途。","When I get a new device, I often first imagine other ways it could be used."),
  q(13,"SN2","S","別人教我新東西時，如果有實際示範和清楚步驟，我通常會學得比較快。","When learning something new, demonstrations and concrete steps usually help me learn faster."),
  q(14,"SN2","N","別人教我新東西時，如果先說明背後原理和整體概念，我通常會比較容易懂。","When learning something new, the underlying idea and overall concept usually help me understand."),
  q(15,"SN3","S","回想一趟旅行時，我通常會先想到去過哪裡、做過什麼，以及當時的細節。","When recalling a trip, I usually first remember the places, activities, and concrete details."),
  q(16,"SN3","N","回想一趟旅行時，我通常會先想到整體感覺、得到的想法，或這趟旅行對我的意義。","When recalling a trip, I usually first remember its overall feeling, ideas, or meaning."),
  q(17,"SN4","S","聽到一個很新鮮的點子時，我通常會先想現有條件能不能真的做到。","When I hear a novel proposal, I usually first consider whether current conditions make it workable."),
  q(18,"SN4","N","聽到一個很新鮮的點子時，我通常會先想它以後可能發展成什麼。","When I hear a novel proposal, I usually first imagine what it might become in the future."),
  q(19,"SN5","S","看電影或小說時，我比較容易注意事情怎麼發生，以及線索合不合理。","In films or novels, I more readily notice how events unfold and whether details make sense."),
  q(20,"SN5","N","看電影或小說時，我比較容易注意象徵、伏筆，以及故事可能想表達什麼。","In films or novels, I more readily notice symbols, implications, and what the story may mean."),

  q(21,"TF1","T","時間不多、沒辦法同時安撫情緒和處理問題時，我通常會先弄清楚原因和可以怎麼做。","When time is limited and I cannot both soothe feelings and solve the problem, I usually clarify causes and workable steps first."),
  q(22,"TF1","F","時間不多、沒辦法同時安撫情緒和處理問題時，我通常會先了解對方的感受和需要。","When time is limited and I cannot both soothe feelings and solve the problem, I usually confirm the person's feelings and needs first."),
  q(23,"TF2","T","兩個都可行的方案只能選一個時，我通常會優先選擇能用同一套標準判斷的方案。","When two workable options conflict, I usually prioritize the one that applies a consistent standard."),
  q(24,"TF2","F","兩個都可行的方案只能選一個時，我通常會優先考慮相關的人實際會受到什麼影響。","When two workable options conflict, I usually prioritize how the people involved will actually be affected."),
  q(25,"TF3","T","就算別人給回饋的語氣讓我不舒服，只要對方說得有根據，我通常還是會先處理內容。","Even when feedback feels uncomfortable, I usually address its substance first if it is well supported."),
  q(26,"TF3","F","就算別人的回饋有道理，對方說話的方式和當時的情況，還是會明顯影響我一開始怎麼接受。","Even when feedback is well supported, its delivery and context strongly affect how I first receive it."),
  q(27,"TF4","T","遇到規則和特殊情況衝突時，我通常會先守住一套對大家都一樣的標準。","When a common rule conflicts with special circumstances, I usually preserve a consistently explainable standard first."),
  q(28,"TF4","F","遇到規則和特殊情況衝突時，我通常會先按照當時的實際情況調整做法。","When a common rule conflicts with special circumstances, I usually adapt the response to the actual context first."),
  q(29,"TF5","T","當證據和我重視的人或價值出現衝突時，我通常會優先選擇有證據、說得清楚的結論。","When evidence and important relationships or values point in different directions, I usually prioritize the verifiable, explainable conclusion."),
  q(30,"TF5","F","當證據和我重視的人或價值出現衝突時，我通常會優先避免做出違背我重視的人或價值的選擇。","When evidence and important relationships or values point in different directions, I usually prioritize not betraying people and values I care about."),

  q(31,"JP1","J","週末有幾件事要處理時，我通常會先排出大概的順序。","When I have several things to do on a weekend, I usually decide an approximate order first."),
  q(32,"JP1","P","週末有幾件事要處理時，我通常會看自己當時的狀態，再決定先做哪一件。","When I have several things to do on a weekend, I usually decide what to do based on how things feel then."),
  q(33,"JP2","J","安排旅行時，住宿、交通和重要行程先確定，我會比較安心。","When planning a trip, I feel better once lodging, transport, and key activities are settled."),
  q(34,"JP2","P","安排旅行時，只先確定必要的部分，其他到現場再決定，我會比較自在。","When planning a trip, I prefer settling only essentials and deciding the rest when I arrive."),
  q(35,"JP3","J","一件事一直沒有決定，通常會一直放在我心上。","When something remains undecided, it tends to keep occupying my attention."),
  q(36,"JP3","P","一件事還沒決定時，我通常不介意先保留幾種可能。","When something remains undecided, I usually do not mind keeping several possibilities open."),
  q(37,"JP4","J","碰到有期限的工作，我通常會替自己訂一個比正式期限更早的完成時間。","For work with a deadline, I usually set myself an earlier completion target."),
  q(38,"JP4","P","碰到有期限的工作，我通常會保留調整空間，等比較接近期限時再完成最後版本。","For work with a deadline, I usually keep room to adjust and finish the final version closer to it."),
  q(39,"JP5","J","原本的安排突然被打亂時，重新排好順序會讓我比較快恢復狀態。","When plans are disrupted, making a new order helps me regain my footing."),
  q(40,"JP5","P","原本的安排突然被打亂時，我通常可以先跟著現場狀況走，再邊做邊調整。","When plans are disrupted, I can usually follow the situation and adjust as I go."),

  q(41,"AO1","A","如果這個決定之後還能改，而且資訊也差不多夠了，我通常會先選一個方向，再看結果調整。","When I have enough information for a reversible decision, I usually choose a direction and adjust from the results."),
  q(42,"AO1","O","就算這個決定之後還能改，只要還有重要資訊不清楚，我通常會再想一下才做決定。","Even when a decision is reversible, I usually think it through again if an important unknown remains."),
  q(43,"AO2","A","大家討論出一個可行做法後，我通常會明確說出自己的選擇，並推動下一步。","Once a workable option emerges, I tend to state my choice and move the next step forward."),
  q(44,"AO2","O","大家討論出一個可行做法後，我通常還會多比較一下風險，確認得更完整再往下走。","Once a workable option emerges, I still tend to compare risks and seek more certainty before moving forward."),

  q(45,"HC1","H","發現熟人最近過得不太好時，就算不確定能怎麼幫，我通常也會先主動關心。","When someone I know is struggling, I usually express concern first even if I am unsure how to help."),
  q(46,"HC1","C","發現熟人最近過得不太好時，我通常會先給對方一些空間，等對方需要時再提供實際幫助。","When someone I know is struggling, I usually give space first and offer practical support when it is wanted."),
  q(47,"HC2","H","合作很順利時，即使對方應該已經知道，我還是常會直接向對方表達肯定或感謝。","When collaboration goes well, I often directly express appreciation or encouragement."),
  q(48,"HC2","C","合作很順利時，我覺得把事情可靠地做好，就已經能表達重視，不一定要特別說出來。","When collaboration goes well, I often feel that reliable follow-through shows regard without needing to say it explicitly.")
];

const adaptiveQuestions = [
  q(101,"EIX","E","忙了一週後，如果突然空出半天，我通常比較想約熟人見面，而不是整段時間都自己待著。","After a busy week, if half a day suddenly opens up, I would rather meet someone familiar than spend it entirely alone.","adaptive"),
  q(102,"EIX","I","就算跟熟人相處不用顧慮太多，連續互動幾個小時後，我通常還是會想自己安靜一下。","Even with people I am comfortable with, after hours of interaction I still usually want quiet time alone.","adaptive"),
  q(103,"SNX","S","第一次到不熟的地方時，我通常會先注意路線、位置，以及眼前看得到的資訊。","In a new place, I usually first notice routes, locations, and information I can verify directly.","adaptive"),
  q(104,"SNX","N","第一次到不熟的地方時，我常會很快聯想到這個地方的氣氛、故事，或其他可能。","In a new place, I quickly form associations about its atmosphere, story, or possibilities.","adaptive"),
  q(105,"TFX","T","熟人做了一個會影響大家的錯誤決定時，我通常會先把問題說清楚，再顧及對方的感受。","When someone close makes a decision that harms the group, I usually clarify the problem before addressing feelings.","adaptive"),
  q(106,"TFX","F","熟人做了一個會影響大家的錯誤決定時，我通常會先想一個對方聽得進去的說法，再談問題。","When someone close makes a decision that harms the group, I usually first choose a way they can hear before discussing it.","adaptive"),
  q(107,"JPX","J","要買比較重要的東西時，找到符合條件的款式後，我通常就不再繼續比較。","For an important purchase, once I find an option meeting my criteria, I tend to stop comparing.","adaptive"),
  q(108,"JPX","P","要買比較重要的東西時，就算已經找到合適的款式，我通常還會想看看有沒有其他選擇。","For an important purchase, even after finding a suitable option, I usually want to compare more choices.","adaptive"),
  q(109,"AOX","A","時間不多、資訊又不完整時，我通常會先做一個還能回頭的小嘗試，再看結果決定下一步。","When time is limited and information is incomplete, I usually take a small reversible step and learn from the result.","adaptive"),
  q(110,"AOX","O","時間不多、資訊又不完整時，我通常還是想先排除主要風險，再開始行動。","When time is limited and information is incomplete, I usually want to rule out the key risks before acting.","adaptive"),
  q(111,"HCX","H","跟別人發生摩擦後，我通常會先讓對方知道，我還是重視這段關係，再討論事情。","After friction, I usually make it clear that I still value the relationship before discussing the issue.","adaptive"),
  q(112,"HCX","C","跟別人發生摩擦後，我通常會先讓彼此冷靜一下，等我整理好問題和做法，再回來談。","After friction, I usually prefer time apart first, then return with a clearer view of the issue and next steps.","adaptive")
];

const dimensions = [
  { key:"EI", left:"E", right:"I", zh:"能量取向", en:"Energy", leftZh:"外向 E", rightZh:"內向 I", leftEn:"Extraversion E", rightEn:"Introversion I" },
  { key:"SN", left:"S", right:"N", zh:"資訊接收", en:"Information", leftZh:"實感 S", rightZh:"直覺 N", leftEn:"Sensing S", rightEn:"Intuition N" },
  { key:"TF", left:"T", right:"F", zh:"決策方式", en:"Decisions", leftZh:"思考 T", rightZh:"情感 F", leftEn:"Thinking T", rightEn:"Feeling F" },
  { key:"JP", left:"J", right:"P", zh:"生活方式", en:"Lifestyle", leftZh:"判斷 J", rightZh:"感知 P", leftEn:"Judging J", rightEn:"Perceiving P" }
];

const subtypeDimensions = [
  { key:"AO", left:"A", right:"O", zh:"行動判斷", en:"Action threshold", leftZh:"果斷 A", rightZh:"審慎 O", leftEn:"Action-ready A", rightEn:"Deliberative O" },
  { key:"HC", left:"H", right:"C", zh:"互動溫度", en:"Relational warmth", leftZh:"溫暖 H", rightZh:"自持 C", leftEn:"Warm H", rightEn:"Self-contained C" }
];

const allDimensions = [...dimensions,...subtypeDimensions];

const opposite = {
  E:"I", I:"E",
  S:"N", N:"S",
  T:"F", F:"T",
  J:"P", P:"J",
  A:"O", O:"A",
  H:"C", C:"H"
};

const typeData = {
  ISTJ:["穩健執行者","Steady Executor","偏好依據可靠資訊與清楚結構推進事情，重視責任與可持續的成果。","You prefer reliable information and clear structure, valuing responsibility and sustainable results."],
  ISFJ:["細緻守護者","Considerate Guardian","善於察覺實際需要並維持穩定關係，重視承諾、照顧與日常細節。","You notice practical needs and maintain stable relationships, valuing commitment, care, and detail."],
  INFJ:["深層洞察者","Insightful Guide","傾向從長期意義與人際脈絡理解事物，重視內在價值與一致方向。","You understand things through long-term meaning and human context, valuing inner purpose and coherence."],
  INTJ:["策略建構者","Strategic Architect","習慣建立整體架構並尋找更有效的方法，重視自主思考與長期改善。","You build frameworks and seek effective methods, valuing independent thought and long-term improvement."],
  ISTP:["冷靜解題者","Calm Troubleshooter","偏好透過觀察與實作理解問題，面對變化時通常能快速調整。","You understand problems through observation and action, adapting quickly when conditions change."],
  ISFP:["感知創作者","Attentive Creator","重視真實體驗、個人價值與自由空間，對環境和他人狀態保持敏銳。","You value genuine experience, personal values, and freedom, staying sensitive to people and surroundings."],
  INFP:["價值追尋者","Values Seeker","重視內在信念與可能性，傾向以同理和想像理解人與未來。","You value inner beliefs and possibilities, using empathy and imagination to understand people and the future."],
  INTP:["概念分析者","Concept Analyst","喜歡拆解原理、比較解釋並建立模型，通常保留彈性以持續修正理解。","You enjoy analyzing principles and models, keeping flexibility to revise your understanding."],
  ESTP:["即時行動者","Adaptive Doer","善於掌握現場資訊並快速回應，偏好直接體驗與可調整的行動。","You read the situation and respond quickly, preferring direct experience and adaptable action."],
  ESFP:["活力連結者","Energetic Connector","傾向從互動與實際經驗獲得能量，重視當下感受並能察覺氣氛。","You gain energy from interaction and experience, valuing the present and noticing group atmosphere."],
  ENFP:["靈感推動者","Inspiration Catalyst","容易從人與事物中看見新可能，重視自由、意義與交流。","You readily see new possibilities in people and situations, valuing freedom, meaning, and connection."],
  ENTP:["創意辯證者","Inventive Challenger","喜歡探索新觀點、測試想法並連結不同可能，重視思考空間與變化。","You explore perspectives, test ideas, and connect possibilities, valuing intellectual room and change."],
  ESTJ:["務實組織者","Practical Organizer","傾向建立標準與順序來完成目標，重視效率、責任和清楚分工。","You create standards and order to reach goals, valuing efficiency, responsibility, and clear roles."],
  ESFJ:["關係協調者","Supportive Coordinator","重視實際照顧與團體合作，常主動維持關係和日常運作。","You value practical care and cooperation, actively supporting relationships and everyday functioning."],
  ENFJ:["共感引導者","Empathic Mentor","善於理解人際需要並凝聚共同方向，重視成長、溝通和影響力。","You understand interpersonal needs and build shared direction, valuing growth, communication, and impact."],
  ENTJ:["目標統整者","Goal Strategist","傾向整合資源、訂出方向並推動改進，重視成果與長期策略。","You align resources, set direction, and drive improvement, valuing results and long-term strategy."]
};

/*
 * 原四軸中最接近中線的一軸只作為補充解讀，不再充當 64 型後綴。
 */
const flexProfiles = {
  EI: {
    zh:"互動彈性型",
    en:"Interaction-Flexible",
    zhDesc:"你的 E／I 是四個維度中最接近中線的一軸；社交能量較容易隨人、場合與恢復需求切換。",
    enDesc:"E/I is your closest-to-midpoint axis, so social energy may shift more with people, setting, and recovery needs."
  },
  SN: {
    zh:"資訊彈性型",
    en:"Information-Flexible",
    zhDesc:"你的 S／N 是四個維度中最接近中線的一軸；你較可能在具體證據與整體可能之間切換。",
    enDesc:"S/N is your closest-to-midpoint axis, so you may shift between concrete evidence and broader possibilities."
  },
  TF: {
    zh:"決策彈性型",
    en:"Decision-Flexible",
    zhDesc:"你的 T／F 是四個維度中最接近中線的一軸；你較可能依問題性質在一致標準與人際脈絡間切換。",
    enDesc:"T/F is your closest-to-midpoint axis, so you may shift between consistent standards and human context by situation."
  },
  JP: {
    zh:"節奏彈性型",
    en:"Rhythm-Flexible",
    zhDesc:"你的 J／P 是四個維度中最接近中線的一軸；你較可能依期限與不確定性調整規劃程度。",
    enDesc:"J/P is your closest-to-midpoint axis, so you may adjust structure and openness according to deadlines and uncertainty."
  }
};

const coreAxisExplanations = {
  EI:{
    zhTitle:"EI｜能量與整理方式",
    enTitle:"EI | Energy and processing",
    zhDesc:"E 偏好透過互動、說出想法取得動能；I 偏好透過獨處、先在心中整理來恢復。它描述能量方向，不等於社交能力。",
    enDesc:"E tends to gain momentum through interaction and thinking aloud; I tends to recover through solitude and internal processing. This is about energy direction, not social ability."
  },
  SN:{
    zhTitle:"SN｜資訊接收焦點",
    enTitle:"SN | Information focus",
    zhDesc:"S 較先注意可觀察的事實、細節與當下可行性；N 較先注意模式、含意與未來可能。它描述資訊起點，不等於聰明程度。",
    enDesc:"S tends to start with observable facts, details, and present feasibility; N tends to start with patterns, meaning, and future possibilities. This is not a measure of intelligence."
  },
  TF:{
    zhTitle:"TF｜決策優先順序",
    enTitle:"TF | Decision priorities",
    zhDesc:"T 較優先考量一致標準、因果與可驗證性；F 較優先考量價值、情境與對人的影響。它不代表一方理性、另一方不理性。",
    enDesc:"T tends to prioritize consistent standards, causality, and verifiability; F tends to prioritize values, context, and human impact. Neither side is inherently more rational."
  },
  JP:{
    zhTitle:"JP｜行動與生活節奏",
    enTitle:"JP | Action and life rhythm",
    zhDesc:"J 較偏好先形成方向、順序與完成標準；P 較偏好保留選項並依新資訊調整。它描述節奏，不等於自律或散漫。",
    enDesc:"J tends to prefer direction, order, and completion criteria; P tends to keep options open and adjust to new information. This is about rhythm, not discipline or carelessness."
  }
};

/*
 * 64 組 = 16 個四字母基礎輪廓 × 4 個 A/O、H/C 子型組合。
 * A/O 描述面對不確定性時的行動門檻；H/C 描述關心與連結的外顯程度。
 * 這是本站的中性偏好描述，不宣稱為官方或臨床人格分類。
 */
const subtypeProfiles = {
  AH:{
    zh:"果斷溫暖型",
    en:"Action-ready & Warm",
    zhDesc:"在資訊足夠時較願意明確行動，也較常直接表達支持與關心。",
    enDesc:"You tend to act once information is sufficient and express support or concern directly."
  },
  AC:{
    zh:"果斷自持型",
    en:"Action-ready & Self-contained",
    zhDesc:"在資訊足夠時較願意明確行動，關心他人時則偏好保留空間或提供實際協助。",
    enDesc:"You tend to act once information is sufficient while showing care through space and practical support."
  },
  OH:{
    zh:"深思溫暖型",
    en:"Deliberative & Warm",
    zhDesc:"面對重要未知時傾向多想一輪，同時較常直接維持關係中的溫度與回應。",
    enDesc:"You tend to deliberate when important unknowns remain while expressing relational warmth directly."
  },
  OC:{
    zh:"深思自持型",
    en:"Deliberative & Self-contained",
    zhDesc:"面對重要未知時傾向先釐清風險，關心他人時則較常以空間、穩定與實際行動呈現。",
    enDesc:"You tend to clarify risks before acting and show care through space, steadiness, and practical action."
  }
};

const reports = {
  E:["你常在互動或交換想法的過程中獲得動力。","You often gain momentum through interaction and exchanging ideas."],
  I:["你常需要自己的空間整理想法並恢復精神。","You often need personal space to organize thoughts and recharge."],
  S:["你較容易從可觀察的資訊、實際步驟與經驗建立理解。","You tend to build understanding from observable information, steps, and experience."],
  N:["你較容易從整體關聯、含意與未來可能建立理解。","You tend to build understanding from patterns, meaning, and future possibilities."],
  T:["做決定時，你較重視標準、因果與前後一致。","In decisions, you tend to value standards, cause and effect, and consistency."],
  F:["做決定時，你較重視處境、價值與對人的影響。","In decisions, you tend to value context, values, and impact on people."],
  J:["清楚的方向與完成標準通常能讓你更容易推進。","Clear direction and completion criteria usually help you move forward."],
  P:["保留選項與依新資訊調整通常能讓你更自在地推進。","Keeping options open and adapting to new information usually helps you move forward."]
};

const i18n = {
  zh: {
    version:"2.4 生活情境版",
    coverTitle:"心理類型傾向評估",
    coverLead:"先完成 40 題；若某個維度接近中線，系統會追加 2 題協助辨識。",
    mainQuestions:"題生活情境主測驗",
    extraQuestions:"題動態辨識題",
    dimensions:"組心理偏好",
    upgrade1:"題目以日常情境呈現，避免一次混入太多因素。",
    upgrade2:"「符合／不符合」會左右隨機，返回題目時位置保持不變。",
    start:"開始測驗",
    resume:"繼續上次進度",
    lastResult:"查看上次結果",
    coverDisclaimer:"本測驗為獨立設計的自我探索工具，僅供娛樂與參考，不作為醫療或心理診斷。",
    stateTitle:"最近的生活狀態",
    stateLead:"請選擇最接近最近兩週的狀況，這項資訊只用來協助解讀結果。",
    stableTitle:"大致穩定",
    stableDesc:"作息、工作或情緒和平常差不多。",
    someTitle:"有些變動",
    someDesc:"最近較忙、較累，或生活有一些調整。",
    majorTitle:"明顯變動",
    majorDesc:"正經歷重大壓力、轉換或情緒起伏。",
    back:"返回",
    quizTitle:"依照平常的自己作答",
    quit:"暫停離開",
    questionHint:"不用想哪個答案比較理想，選擇更像平常自己的那一項。",
    agree:"符合",
    agreeDesc:"多數情況像我",
    neutral:"部分符合",
    neutralDesc:"看情況，或兩邊都像",
    disagree:"不符合",
    disagreeDesc:"多數情況不像我",
    prev:"上一題",
    autoHint:"選擇後會自動前往下一題",
    resultLabel:"本次主要傾向",
    technicalType:"技術性六字母歸類",
    nearLabel:"接近類型",
    flexReferenceLabel:"核心彈性參考碼（非 64 型結果）",
    coreAxisGuideTitle:"EI／SN／TF／JP 代表什麼？",
    coreAxisGuideLead:"四軸都只是相對偏好，不表示能力高低。帶有外框的項目是本次最接近中線的核心軸。",
    currentFlexAxis:"本次彈性參考軸",
    clarityLabel:"傾向明確度",
    consistencyLabel:"回答模式一致度",
    thinking:"思考與理解",
    relation:"互動與關係",
    work:"工作與行動",
    blindspot:"結果提醒",
    feedbackTitle:"這份結果符合你嗎？",
    feedbackYes:"大致符合",
    feedbackNo:"不太符合",
    copy:"複製結果",
    share:"下載分享卡",
    restart:"重新測驗",
    resultDisclaimer:"結果反映這次作答中的相對偏好；X 代表該維度即使追加題後仍接近中線。"
  },

  en: {
    version:"2.4 Everyday Context Edition",
    coverTitle:"Personality Preference Assessment",
    coverLead:"Complete 40 main questions. If a dimension is near the midpoint, two follow-up questions will be added.",
    mainQuestions:"everyday questions",
    extraQuestions:"adaptive questions",
    dimensions:"preference dimensions",
    upgrade1:"Every question focuses on one everyday tendency without mixing unrelated factors.",
    upgrade2:"Agree and disagree switch sides randomly, but remain stable when you return.",
    start:"Start assessment",
    resume:"Resume progress",
    lastResult:"View last result",
    coverDisclaimer:"This independently designed self-reflection tool is for reference and entertainment, not medical or psychological diagnosis.",
    stateTitle:"Your recent situation",
    stateLead:"Choose what best describes the past two weeks. This is used only to interpret the result.",
    stableTitle:"Mostly stable",
    stableDesc:"Routine, work, and mood are close to normal.",
    someTitle:"Some changes",
    someDesc:"You have been busier, more tired, or adjusting to changes.",
    majorTitle:"Major changes",
    majorDesc:"You are experiencing significant stress, transition, or emotional fluctuation.",
    back:"Back",
    quizTitle:"Answer as your usual self",
    quit:"Pause",
    questionHint:"Do not choose the ideal answer. Choose what is more like your usual self.",
    agree:"Agree",
    agreeDesc:"Usually like me",
    neutral:"Partly agree",
    neutralDesc:"It depends, or both fit",
    disagree:"Disagree",
    disagreeDesc:"Usually not like me",
    prev:"Previous",
    autoHint:"Your answer advances automatically",
    resultLabel:"Your main preference",
    technicalType:"Technical six-letter type",
    nearLabel:"Nearby type",
    flexReferenceLabel:"Core flexibility reference (not the 64-profile result)",
    coreAxisGuideTitle:"What do EI, SN, TF, and JP mean?",
    coreAxisGuideLead:"Each axis describes a relative preference, not ability. The outlined card is the core axis closest to the midpoint in this attempt.",
    currentFlexAxis:"Current flexibility reference",
    clarityLabel:"Preference clarity",
    consistencyLabel:"Response consistency",
    thinking:"Thinking and understanding",
    relation:"Interaction and relationships",
    work:"Work and action",
    blindspot:"Result note",
    feedbackTitle:"Does this result fit you?",
    feedbackYes:"Mostly fits",
    feedbackNo:"Does not fit",
    copy:"Copy result",
    share:"Download card",
    restart:"Restart",
    resultDisclaimer:"The result reflects relative preferences in this attempt. X means a dimension remained near the midpoint after follow-up questions."
  }
};

Object.assign(i18n.zh, {
  version:"3.3.2｜自然口語題本",
  coverTitle:"獵魔士熊貓｜64 型目前人格類型",
  coverLead:"先完成 48 題；接近中線的維度會追加辨識。結果由 16 個四字母基礎型 × AH／AC／OH／OC 四個子型組成。",
  mainQuestions:"題生活情境主測驗",
  extraQuestions:"題動態辨識題",
  dimensions:"組可解釋偏好輪廓",
  upgrade1:"真正 64 種結果＝16 個四字母基礎型 × A/O 行動門檻 × H/C 互動溫度，例如 INTJ-OC。",
  upgrade2:"任何維度恰好 50／50 時，會顯示「未定／雙類型」，不把單一字母包裝成確定答案。",
  upgrade3:"可安排 7–14 天後匿名重測，將當次差異和前次結果放在一起比較。",
  statsEyebrow:"2.4.1 基線資料",
  statsTitle:"符合率必須和回饋填答率一起看",
  responseRate:"回饋填答率（45／167）",
  fitRate:"填答者符合率（42／45）",
  statsNote:"93.3% 只描述願意回饋的 45 人，不能代表全部受測者，也不是效度或準確率證明。",
  retestReminderTitle:"匿名重測提醒",
  startRetest:"開始重測",
  retestGateTitle:"重新測驗需先取得許可",
  retestGateBody:"本站不蒐集 IP。偵測到這個瀏覽器已有完成紀錄，請將申請碼私訊創作者；核准後回到這裡檢查，才會開放重測。",
  retestRequestCode:"匿名重測申請碼",
  copyRetestRequest:"複製私訊內容",
  contactThreads:"前往 Threads 私訊",
  checkRetestApproval:"檢查是否已核准",
  retestGateCancel:"稍後再說",
  analyticsConsent:"我同意匿名送出本次結果、來源分類與雜湊重測碼，以協助改進測驗。未勾選仍可完整使用。",
  privacySummary:"資料與隱私說明",
  privacyBody:"未勾選時，作答與結果只保存在這個瀏覽器。勾選後才會送出假名化測驗代碼、六軸比例、版本、語言、來源分類及重測雜湊。申請重測時會另行送出匿名申請碼與雜湊重測碼供人工核准；不蒐集姓名、Email、完整網址、IP 或裝置指紋。",
  feedbackPartial:"部分符合",
  mismatchLegend:"哪些字母或維度不符合？可複選",
  feedbackSubmit:"送出詳細回饋",
  feedbackCancel:"取消",
  feedbackPrivacy:"送出回饋代表你同意依上方隱私說明處理本次假名化結果；主觀符合率不等於準確率。",
  retestTitle:"7–14 天後再比較一次",
  retestLead:"原始重測代碼只存在這個瀏覽器；伺服器只接收 SHA-256 雜湊後的代碼。",
  scheduleRetest:"安排 10 天後重測",
  independentNotice:"「獵魔士熊貓」是本站的角色識別；題目、六軸定義、結果文案與四向星徽均採本站獨立表達，不使用第三方角色名稱、官方標誌或官方結果文案，也不表示任何合作或授權關係。本工具不得用於醫療、招募、升遷、信用、保險或其他重大決策。",
  originalityLink:"查看原創性與第三方關係聲明",
  quickStep:"初步結果",
  fullStep:"完整分析",
  quizCompleted:"作答完成",
  quickResultLabel:"你的初步結果",
  firstImpression:"第一印象",
  quickFeedbackTitle:"這個初步結果準嗎？",
  quickFeedbackLead:"請依第一直覺選擇；完整分析稍後仍可查看。",
  quickYes:"大致準確",
  quickYesDesc:"整體描述像我",
  quickNo:"不太準確",
  quickNoDesc:"有字母或維度不像我",
  quickMismatchLegend:"哪個字母或維度不符合？請至少選一項",
  quickFeedbackSubmit:"送出並看完整分析",
  quickContinue:"先看完整分析",
  quickFeedbackPrivacy:"選擇準或不準會送出這次假名化結果與回饋；不選也能查看完整分析。",
  quickMismatchRequired:"請至少選擇一個不符合的字母或維度。",
  resultLabel:"你目前的人格類型",
  technicalType:"技術性六字母歸類",
  nearLabel:"相鄰參考輪廓",
  flexReferenceLabel:"核心彈性參考碼（非 64 型結果）",
  coreAxisGuideTitle:"EI／SN／TF／JP 代表什麼？",
  coreAxisGuideLead:"四軸都只是相對偏好，不表示能力高低。帶有外框的項目是本次最接近中線的核心軸。",
  currentFlexAxis:"本次彈性參考軸",
  resultDisclaimer:"結果反映本次作答中的相對偏好。50／50 一律顯示未定；接近中線代表情境彈性，不代表錯誤或能力高低。",
  creatorEyebrow:"VERIFIED CREATOR · 已簽章創作者",
  creatorTitle:"由 louis.chen_11100 製作",
  creatorLead:"這張創作者大頭貼附有 SHA-256 雜湊與 ECDSA P-256 數位簽章；圖片被修改後，驗證會失敗。",
  authenticityLabel:"檔案指紋",
  verifyAuthenticity:"查看防偽驗證方式",
  coverDisclaimer:"本測驗為獨立原創的自我探索工具，僅供娛樂與參考，不作為醫療、心理診斷或重大決策依據。"
});

Object.assign(i18n.en, {
  version:"3.3.2 | Natural-language Chinese edition",
  coverTitle:"Demonward Panda 64 | Current Personality Type",
  coverLead:"Complete 48 main questions. Near-midpoint axes receive follow-ups. Results combine 16 four-letter base types with AH, AC, OH, and OC subtypes.",
  mainQuestions:"everyday questions",
  extraQuestions:"adaptive questions",
  dimensions:"explainable preference profiles",
  upgrade1:"The 64 results are 16 four-letter base types × an A/O action threshold × an H/C relational-warmth axis, such as INTJ-OC.",
  upgrade2:"An exact 50/50 axis is always shown as undecided or a dual type, never as one certain letter.",
  upgrade3:"Schedule an anonymous retest in 7–14 days and compare it with the first result.",
  statsEyebrow:"Version 2.4.1 baseline",
  statsTitle:"Fit rate must be shown with feedback response rate",
  responseRate:"Feedback response rate (45/167)",
  fitRate:"Respondent fit rate (42/45)",
  statsNote:"93.3% describes only the 45 people who gave feedback. It is not evidence of validity or accuracy for all participants.",
  retestReminderTitle:"Anonymous retest reminder",
  startRetest:"Start retest",
  retestGateTitle:"Approval required before retesting",
  retestGateBody:"This site does not collect IP addresses. This browser already has a completed result. Send the anonymous request code to the creator, then return here to check approval before retesting.",
  retestRequestCode:"Anonymous retest request code",
  copyRetestRequest:"Copy message",
  contactThreads:"Message on Threads",
  checkRetestApproval:"Check approval",
  retestGateCancel:"Not now",
  analyticsConsent:"I consent to anonymously sending this result, source categories, and a hashed retest code to improve the assessment. The full test works without consent.",
  privacySummary:"Data and privacy",
  privacyBody:"Without consent, answers and results stay in this browser. With consent, the service receives a pseudonymous test ID, six axis percentages, version, language, source categories, and a hashed retest code. A retest request separately sends an anonymous request code and hashed retest code for manual approval. The service does not collect names, email addresses, full URLs, IP addresses, or device fingerprints.",
  feedbackPartial:"Partly fits",
  mismatchLegend:"Which letters or axes do not fit? Select any that apply",
  feedbackSubmit:"Submit detailed feedback",
  feedbackCancel:"Cancel",
  feedbackPrivacy:"Submitting feedback consents to processing this pseudonymous result under the notice above. Subjective fit rate is not accuracy.",
  retestTitle:"Compare again in 7–14 days",
  retestLead:"The raw retest code stays in this browser. The server receives only its SHA-256 hash.",
  scheduleRetest:"Schedule a retest in 10 days",
  independentNotice:"Demonward Panda is this site's own character identity. Its questions, six-axis definitions, result copy, and four-point emblem use independent expression and do not use third-party character names, official marks, or official result copy. No affiliation or license is implied. Do not use this tool for medical, hiring, promotion, credit, insurance, or other high-impact decisions.",
  originalityLink:"Read the originality and non-affiliation statement",
  quickStep:"First look",
  fullStep:"Full analysis",
  quizCompleted:"Assessment complete",
  quickResultLabel:"Your first-look result",
  firstImpression:"First impression",
  quickFeedbackTitle:"Does this first-look result feel accurate?",
  quickFeedbackLead:"Choose by first impression. You can still view the full analysis next.",
  quickYes:"Mostly accurate",
  quickYesDesc:"The overall description fits",
  quickNo:"Not very accurate",
  quickNoDesc:"A letter or axis does not fit",
  quickMismatchLegend:"Which letter or axis does not fit? Select at least one",
  quickFeedbackSubmit:"Submit and view full analysis",
  quickContinue:"View full analysis first",
  quickFeedbackPrivacy:"Choosing accurate or inaccurate sends this pseudonymous result and feedback. You can view the full analysis without choosing.",
  quickMismatchRequired:"Select at least one letter or axis that does not fit.",
  resultLabel:"Your current personality type",
  technicalType:"Technical six-letter classification",
  nearLabel:"Adjacent reference profile",
  flexReferenceLabel:"Core flexibility reference (not the 64-profile result)",
  coreAxisGuideTitle:"What do EI, SN, TF, and JP mean?",
  coreAxisGuideLead:"Each axis describes a relative preference, not ability. The outlined card is the core axis closest to the midpoint in this attempt.",
  currentFlexAxis:"Current flexibility reference",
  resultDisclaimer:"This result reflects relative preferences in this attempt. Exact 50/50 axes are always undecided; a near-midpoint axis indicates contextual flexibility, not error or ability.",
  creatorEyebrow:"VERIFIED CREATOR · SIGNED IDENTITY",
  creatorTitle:"Created by louis.chen_11100",
  creatorLead:"This creator avatar has a SHA-256 hash and ECDSA P-256 digital signature. Verification fails if the file is modified.",
  authenticityLabel:"File fingerprint",
  verifyAuthenticity:"How to verify authenticity",
  coverDisclaimer:"This independently created self-reflection tool is for entertainment and reference only, not diagnosis or high-impact decisions."
});

const $ = (id) => document.getElementById(id);

const screens = {
  cover:$("coverScreen"),
  state:$("stateScreen"),
  quiz:$("quizScreen"),
  quick:$("quickResultScreen"),
  result:$("resultScreen")
};

const answerGrid = $("answerGrid");
const answerButtons = [...document.querySelectorAll(".answer-btn")];
const stateButtons = [...document.querySelectorAll(".state-btn")];

let language = localStorage.getItem(STORAGE_LANG) === "en" ? "en" : "zh";
let activeQuestions = [];
let currentIndex = 0;
let answers = {};
let answerOrders = {};
let stateAnswer = null;
let currentResult = null;
let adaptiveKeys = [];
let adaptiveAdded = false;
let timer = null;
let testMode = "initial";
let retestBaseline = null;
let pendingFeedbackValue = null;
let feedbackSending = false;

function cleanTag(value) {
  return String(value || "")
    .replace(/[^a-zA-Z0-9._-]/g, "")
    .slice(0, 60);
}

function trafficContext() {
  const params = new URLSearchParams(location.search);
  let referrerHost = "";

  try {
    referrerHost = document.referrer
      ? new URL(document.referrer).hostname
      : "";
  } catch {
    referrerHost = "";
  }

  return {
    source: cleanTag(params.get("utm_source")),
    medium: cleanTag(params.get("utm_medium")),
    campaign: cleanTag(params.get("utm_campaign")),
    referrerHost: cleanTag(referrerHost)
  };
}

function randomSecret() {
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);
  return [...bytes]
    .map(value => value.toString(16).padStart(2, "0"))
    .join("");
}

async function sha256Hex(value) {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function retestHash() {
  let secret = localStorage.getItem(STORAGE_RETEST_SECRET);

  if (!secret) {
    secret = randomSecret();
    localStorage.setItem(STORAGE_RETEST_SECRET, secret);
  }

  return sha256Hex(`inner-hunter-v3:${secret}`);
}

function tr(key) {
  return i18n[language][key] || key;
}

function randomId() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function shuffle(items) {
  const a = [...items];

  for (let i=a.length-1;i>0;i-=1) {
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }

  return a;
}

function allQuestionsMap() {
  return new Map(
    [...mainQuestions,...adaptiveQuestions].map(item => [item.id,item])
  );
}

function showScreen(name) {
  Object.values(screens).forEach(screen => {
    screen.classList.remove("active");
  });

  screens[name].classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});

  const focusTarget=screens[name].querySelector('[tabindex="-1"]');
  if (focusTarget) {
    requestAnimationFrame(()=>focusTarget.focus({preventScroll:true}));
  }
}

function setLanguage(next) {
  language = next;
  localStorage.setItem(STORAGE_LANG,language);

  document.documentElement.lang =
    language === "zh" ? "zh-Hant" : "en";

  document.querySelectorAll("[data-i18n]").forEach(node => {
    node.textContent = tr(node.dataset.i18n);
  });

  $("themeText").textContent =
    document.documentElement.dataset.theme === "dark"
      ? (language === "zh" ? "淺色" : "Light")
      : (language === "zh" ? "深色" : "Dark");

  $("languageBtn").textContent =
    language === "zh" ? "文 EN" : "中 EN";

  if (screens.quiz.classList.contains("active")) {
    renderQuestion();
  }

  if (
    screens.quick.classList.contains("active") &&
    currentResult
  ) {
    renderQuickResult();
  }

  if (
    screens.result.classList.contains("active") &&
    currentResult
  ) {
    renderResult();
  }

  updateRetestReminder();
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_THEME,theme);
  setLanguage(language);
}

function initializeTheme() {
  const saved = localStorage.getItem(STORAGE_THEME);
  const dark =
    window.matchMedia?.("(prefers-color-scheme: dark)").matches;

  setTheme(saved || (dark ? "dark" : "light"));
}

function readJson(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}
function updateCoverButtons() {
  const progress=readJson(STORAGE_PROGRESS);

  $("resumeBtn").classList.toggle(
    "hidden",
    !progress ||
      progress.version!==VERSION ||
      !progress.activeIds?.length
  );

  $("lastResultBtn").classList.toggle(
    "hidden",
    !readJson(STORAGE_RESULT)
  );

  updateRetestReminder();
}

function dateLabel(timestamp) {
  return new Intl.DateTimeFormat(
    language==="zh" ? "zh-TW" : "en",
    {year:"numeric",month:"short",day:"numeric"}
  ).format(new Date(timestamp));
}

function updateRetestReminder() {
  const plan=readJson(STORAGE_RETEST_PLAN);
  const reminder=$("retestReminder");

  if (!plan?.baseline || !plan?.dueAt) {
    reminder.classList.add("hidden");
    return;
  }

  const due=Date.now()>=plan.dueAt;
  $("retestReminderText").textContent=language==="zh"
    ? `${due ? "已到建議重測日期" : "建議重測日期"}：${dateLabel(plan.dueAt)}。重測會比較兩次六軸比例。`
    : `${due ? "Suggested retest date reached" : "Suggested retest date"}: ${dateLabel(plan.dueAt)}. The retest compares the six axis percentages.`;
  reminder.classList.remove("hidden");
}

async function scheduleRetest() {
  if (!currentResult) return;
  await retestHash();
  const dueAt=Date.now()+10*24*60*60*1000;
  const plan={
    dueAt,
    createdAt:Date.now(),
    baseline:compactBaseline(currentResult)
  };
  localStorage.setItem(STORAGE_RETEST_PLAN,JSON.stringify(plan));
  $("retestStatus").textContent=language==="zh"
    ? `已安排：${dateLabel(dueAt)}。請使用同一瀏覽器回來。`
    : `Scheduled for ${dateLabel(dueAt)}. Return using this browser.`;
  updateRetestReminder();
}

function createRetestRequest(previousResult) {
  const token=randomId()
    .replace(/[^a-zA-Z0-9]/g,"")
    .toUpperCase();

  return {
    requestId:`retest-${token.toLowerCase()}`,
    requestCode:`IH64-${token.slice(0,4)}-${token.slice(4,8)}`,
    previousTestId:previousResult.testId,
    createdAt:Date.now()
  };
}

function ensureRetestRequest(previousResult) {
  let request=readJson(STORAGE_RETEST_REQUEST);

  if (
    !request?.requestId ||
    !request?.requestCode ||
    request.previousTestId!==previousResult.testId ||
    request.usedAt
  ) {
    request=createRetestRequest(previousResult);
    localStorage.setItem(STORAGE_RETEST_REQUEST,JSON.stringify(request));
  }

  return request;
}

function retestRequestMessage(request) {
  return language==="zh"
    ? `你好，我想申請重新測驗「獵魔士熊貓｜64 型目前人格類型」。匿名申請碼：${request.requestCode}`
    : `Hello, I would like permission to retake Demonward Panda 64. Anonymous request code: ${request.requestCode}`;
}

async function registerRetestRequest(previousResult,request) {
  try {
    await postData({
      action:"retest_request",
      testId:previousResult.testId,
      requestId:request.requestId,
      requestCode:request.requestCode,
      retestHash:await retestHash(),
      requestedAt:new Date(request.createdAt).toISOString(),
      privacyNoticeVersion:PRIVACY_NOTICE_VERSION
    });

    request.requestedAt=request.requestedAt||Date.now();
    request.lastRequestedAt=Date.now();
    localStorage.setItem(STORAGE_RETEST_REQUEST,JSON.stringify(request));
  } catch (error) {
    console.warn("Retest request registration failed:",error);
  }
}

async function openRetestGate() {
  const previousResult=currentResult||readJson(STORAGE_RESULT);

  if (!previousResult?.testId) {
    beginNewTest();
    return;
  }

  const request=ensureRetestRequest(previousResult);
  $("retestRequestCode").textContent=request.requestCode;
  $("threadsRetestLink").href=THREADS_PROFILE_URL;
  $("retestGateStatus").textContent=language==="zh"
    ? "請複製私訊內容並聯絡創作者；核准前不會開始重測。"
    : "Copy the message and contact the creator. The retest remains locked until approval.";

  const dialog=$("retestGateDialog");
  if (!dialog.open) dialog.showModal();

  await registerRetestRequest(previousResult,request);
}

function requestNewAttempt() {
  if (readJson(STORAGE_RESULT)) {
    void openRetestGate();
    return;
  }

  beginNewTest();
}

function approvalLookup(requestId) {
  return new Promise((resolve,reject)=>{
    const callbackName=`__innerHunterRetest_${Date.now()}_${Math.random()
      .toString(36)
      .slice(2)}`;
    const script=document.createElement("script");
    const timeout=setTimeout(()=>finish(new Error("approval_timeout")),10000);

    function finish(error,value) {
      clearTimeout(timeout);
      script.remove();
      delete window[callbackName];
      if (error) reject(error);
      else resolve(value);
    }

    window[callbackName]=value=>finish(null,value);
    script.onerror=()=>finish(new Error("approval_network_error"));
    script.src=
      `${STATS_WEB_APP_URL}?action=check_retest`+
      `&requestId=${encodeURIComponent(requestId)}`+
      `&callback=${encodeURIComponent(callbackName)}`;
    document.head.appendChild(script);
  });
}

function beginApprovedRetest() {
  const previousResult=currentResult||readJson(STORAGE_RESULT);
  const baseline=compactBaseline(previousResult);

  beginNewTest();
  testMode="retest";
  retestBaseline=baseline;
  saveProgress();
}

async function checkRetestApproval() {
  const previousResult=currentResult||readJson(STORAGE_RESULT);
  const request=previousResult && ensureRetestRequest(previousResult);

  if (!request) return;

  const button=$("checkRetestApprovalBtn");
  button.disabled=true;
  $("retestGateStatus").textContent=language==="zh"
    ? "正在檢查核准狀態……"
    : "Checking approval…";

  try {
    const response=await approvalLookup(request.requestId);

    if (!response?.approved) {
      $("retestGateStatus").textContent=language==="zh"
        ? "尚未核准。請先私訊申請碼，並等待創作者回覆。"
        : "Not approved yet. Send the request code and wait for the creator's reply.";
      return;
    }

    request.approvedAt=Date.now();
    request.usedAt=Date.now();
    localStorage.setItem(STORAGE_RETEST_REQUEST,JSON.stringify(request));
    $("retestGateDialog").close();
    beginApprovedRetest();
  } catch (error) {
    console.warn("Retest approval lookup failed:",error);
    $("retestGateStatus").textContent=language==="zh"
      ? "暫時無法查詢。請確認新版 Apps Script 已部署，再稍後重試。"
      : "Approval could not be checked. Confirm the updated Apps Script is deployed and try again.";
  } finally {
    button.disabled=false;
  }
}

async function copyRetestRequest() {
  const previousResult=currentResult||readJson(STORAGE_RESULT);
  const request=previousResult && ensureRetestRequest(previousResult);
  if (!request) return;

  try {
    await navigator.clipboard.writeText(retestRequestMessage(request));
    $("retestGateStatus").textContent=language==="zh"
      ? "私訊內容已複製，請貼到 Threads 傳給 @louis.chen_11100。"
      : "Message copied. Send it to @louis.chen_11100 on Threads.";
  } catch {
    $("retestGateStatus").textContent=language==="zh"
      ? `請手動複製申請碼：${request.requestCode}`
      : `Copy this request code manually: ${request.requestCode}`;
  }
}

function saveProgress() {
  localStorage.setItem(
    STORAGE_PROGRESS,
    JSON.stringify({
      version:VERSION,
      activeIds:activeQuestions.map(item=>item.id),
      currentIndex,
      answers,
      answerOrders,
      stateAnswer,
      adaptiveKeys,
      adaptiveAdded,
      testMode,
      retestBaseline,
      language,
      savedAt:Date.now()
    })
  );

  updateCoverButtons();
}

function clearProgress() {
  localStorage.removeItem(STORAGE_PROGRESS);
  updateCoverButtons();
}

function beginNewTest() {
  clearTimeout(timer);

  activeQuestions=shuffle(mainQuestions);
  currentIndex=0;
  answers={};
  answerOrders={};
  stateAnswer=null;
  currentResult=null;
  adaptiveKeys=[];
  adaptiveAdded=false;
  testMode="initial";
  retestBaseline=null;

  $("actionStatus").textContent="";
  showScreen("state");
}

function resumeTest() {
  const saved=readJson(STORAGE_PROGRESS);

  if (!saved || saved.version!==VERSION) {
    if (saved) clearProgress();
    beginNewTest();
    return;
  }

  const map=allQuestionsMap();

  activeQuestions=(saved.activeIds||[])
    .map(id=>map.get(id))
    .filter(Boolean);

  if (!activeQuestions.length) {
    activeQuestions=shuffle(mainQuestions);
  }

  currentIndex=Math.min(
    saved.currentIndex||0,
    activeQuestions.length-1
  );

  answers=saved.answers||{};
  answerOrders=saved.answerOrders||{};
  stateAnswer=saved.stateAnswer||"stable";
  adaptiveKeys=saved.adaptiveKeys||[];
  adaptiveAdded=Boolean(saved.adaptiveAdded);
  testMode=saved.testMode||"initial";
  retestBaseline=saved.retestBaseline||null;

  if (saved.language) {
    language=saved.language;
  }

  setLanguage(language);
  showScreen("quiz");
  renderQuestion();
}

function answerOrderFor(questionId) {
  if (!answerOrders[questionId]) {
    answerOrders[questionId]=
      Math.random()<.5
        ? ["agree","neutral","disagree"]
        : ["disagree","neutral","agree"];
  }

  return answerOrders[questionId];
}

function renderQuestion() {
  const question=activeQuestions[currentIndex];

  if (!question) return;

  const selected=answers[question.id];

  $("questionNumber").textContent=
    String(currentIndex+1).padStart(2,"0");

  $("questionKind").textContent=
    question.kind === "adaptive"
      ? (language==="zh" ? "追加辨識題" : "Follow-up")
      : (language==="zh" ? "生活情境" : "Everyday context");

  $("questionText").textContent=question.text[language];
  $("questionText").dataset.questionId=String(question.id);
  $("questionText").dataset.pole=question.pole;

  $("progressText").textContent=
    language==="zh"
      ? `第 ${currentIndex+1} 題，共 ${activeQuestions.length} 題`
      : `Question ${currentIndex+1} of ${activeQuestions.length}`;

  const answered=activeQuestions.filter(
    item=>answers[item.id]
  ).length;

  $("answeredText").textContent=
    language==="zh"
      ? `已完成 ${answered} 題`
      : `${answered} answered`;

  const percent=
    answered/activeQuestions.length*100;

  $("progressBar").style.width=`${percent}%`;

  $("progressTrack").setAttribute(
    "aria-valuemax",
    String(activeQuestions.length)
  );

  $("progressTrack").setAttribute(
    "aria-valuenow",
    String(answered)
  );

  const buttonByAnswer=new Map(
    answerButtons.map(button=>[
      button.dataset.answer,
      button
    ])
  );

  answerOrderFor(question.id).forEach(value=>{
    answerGrid.appendChild(buttonByAnswer.get(value));
  });

  [...answerGrid.querySelectorAll(".answer-btn")]
    .forEach((button,index)=>{
      button.querySelector(".answer-key").textContent=
        String(index+1);

      const isSelected=
        button.dataset.answer===selected;

      button.classList.toggle(
        "selected",
        isSelected
      );

      button.setAttribute(
        "aria-pressed",
        String(isSelected)
      );
    });

  const isAdaptive=
    question.kind==="adaptive";

  $("adaptiveBanner").classList.toggle(
    "hidden",
    !isAdaptive
  );

  if (isAdaptive) {
    const names=adaptiveKeys
      .map(key=>{
        const dim=allDimensions.find(
          item=>item.key===key
        );

        return language==="zh"
          ? dim.zh
          : dim.en;
      })
      .join(language==="zh" ? "、" : ", ");

    $("adaptiveBanner").textContent=
      language==="zh"
        ? `主測驗已完成。以下針對接近中線的「${names}」追加辨識，不代表前面答錯。`
        : `Main questions completed. These follow-ups clarify near-midpoint dimensions: ${names}.`;
  }

  $("prevBtn").disabled=
    currentIndex===0;

  $("nextBtn").disabled=
    !selected;

  $("nextBtn").textContent=
    currentIndex===activeQuestions.length-1
      ? (language==="zh" ? "查看結果" : "View result")
      : (language==="zh" ? "下一題" : "Next");

  requestAnimationFrame(()=>{
    $("questionText").focus({
      preventScroll:true
    });
  });
}

function selectAnswer(value) {
  clearTimeout(timer);

  const question=
    activeQuestions[currentIndex];

  answers[question.id]=value;

  saveProgress();
  renderQuestion();

  timer=setTimeout(
    goNext,
    AUTO_ADVANCE_MS
  );
}

function support(question,answer) {
  if (answer==="agree") {
    return question.pole;
  }

  if (answer==="disagree") {
    return opposite[question.pole];
  }

  return null;
}

function scoresFor(questionList) {
  const scores={
    E:0,
    I:0,
    S:0,
    N:0,
    T:0,
    F:0,
    J:0,
    P:0,
    A:0,
    O:0,
    H:0,
    C:0
  };

  questionList.forEach(question=>{
    const answer=answers[question.id];

    if (!answer) return;

    if (answer==="agree") {
      scores[question.pole]+=2;
    } else if (answer==="disagree") {
      scores[opposite[question.pole]]+=2;
    } else {
      scores[question.pole]+=1;
      scores[opposite[question.pole]]+=1;
    }
  });

  return scores;
}

function resultsForDimensions(questionList,definitions) {
  const scores=scoresFor(questionList);

  return definitions.map(dim=>{
    const total=
      scores[dim.left]+scores[dim.right] || 1;

    const leftPercent=Math.round(
      scores[dim.left]/total*100
    );

    const rightPercent=
      100-leftPercent;

    return {
      ...dim,
      leftScore:scores[dim.left],
      rightScore:scores[dim.right],
      leftPercent,
      rightPercent,
      gap:Math.abs(leftPercent-rightPercent)
    };
  });
}

function dimensionResults(questionList) {
  return resultsForDimensions(questionList,dimensions);
}

function subtypeDimensionResults(questionList) {
  return resultsForDimensions(questionList,subtypeDimensions);
}

function appendAdaptiveIfNeeded() {
  const base=[
    ...dimensionResults(mainQuestions),
    ...subtypeDimensionResults(mainQuestions)
  ];

  adaptiveKeys=base
    .filter(item=>item.gap<=BOUNDARY_GAP)
    .map(item=>item.key);

  adaptiveAdded=true;

  if (!adaptiveKeys.length) {
    return false;
  }

  const extras=adaptiveQuestions.filter(item=>
    adaptiveKeys.includes(
      item.pair.slice(0,2)
    )
  );

  activeQuestions=[
    ...activeQuestions,
    ...shuffle(extras)
  ];

  saveProgress();
  return true;
}

function goNext() {
  clearTimeout(timer);

  const question=
    activeQuestions[currentIndex];

  if (!answers[question.id]) return;

  if (
    currentIndex<
    activeQuestions.length-1
  ) {
    currentIndex+=1;
    saveProgress();
    renderQuestion();
    return;
  }

  const unanswered=
    activeQuestions.findIndex(
      item=>!answers[item.id]
    );

  if (unanswered>=0) {
    currentIndex=unanswered;
    saveProgress();
    renderQuestion();
    return;
  }

  if (
    !adaptiveAdded &&
    appendAdaptiveIfNeeded()
  ) {
    currentIndex=mainQuestions.length;
    saveProgress();
    renderQuestion();
    return;
  }

  calculateResult();
}

function goPrevious() {
  clearTimeout(timer);

  if (currentIndex>0) {
    currentIndex-=1;
    saveProgress();
    renderQuestion();
  }
}

function forcedPole(dim,questionList) {
  if (
    dim.leftScore!==dim.rightScore
  ) {
    return dim.leftScore>dim.rightScore
      ? dim.left
      : dim.right;
  }

  const counts={
    [dim.left]:0,
    [dim.right]:0
  };

  questionList
    .filter(item=>
      [dim.left,dim.right].includes(
        item.pole
      )
    )
    .forEach(question=>{
      const pole=support(
        question,
        answers[question.id]
      );

      if (pole) {
        counts[pole]+=1;
      }
    });

  if (
    counts[dim.left]!==counts[dim.right]
  ) {
    return counts[dim.left]>counts[dim.right]
      ? dim.left
      : dim.right;
  }

  return dim.left;
}

function clarityLabel(averageGap) {
  if (language==="zh") {
    return averageGap<=12
      ? "較低"
      : averageGap<=25
        ? "中等"
        : "較高";
  }

  return averageGap<=12
    ? "Low"
    : averageGap<=25
      ? "Medium"
      : "High";
}

function strengthLabel(gap) {
  if (language==="zh") {
    return gap<=10
      ? "接近均衡"
      : gap<=25
        ? "輕微偏向"
        : gap<=45
          ? "中度偏向"
          : "明顯偏向";
  }

  return gap<=10
    ? "Near balance"
    : gap<=25
      ? "Slight preference"
      : gap<=45
        ? "Moderate preference"
        : "Clear preference";
}

function consistencyScore(questionList) {
  const groups=new Map();

  questionList.forEach(question=>{
    if (!groups.has(question.pair)) {
      groups.set(question.pair,[]);
    }

    groups
      .get(question.pair)
      .push(question);
  });

  let points=0;
  let total=0;

  groups.forEach(items=>{
    if (items.length!==2) return;

    const a=support(
      items[0],
      answers[items[0].id]
    );

    const b=support(
      items[1],
      answers[items[1].id]
    );

    total+=1;

    if (a&&b&&a===b) {
      points+=1;
    } else if (!a||!b) {
      points+=.65;
    } else {
      points+=.3;
    }
  });

  return total
    ? Math.round(points/total*100)
    : 0;
}

function leastClearDimension(dims) {
  return [...dims].sort((a,b) => {
    if (a.gap !== b.gap) return a.gap-b.gap;
    return dimensions.findIndex(dim => dim.key === a.key) -
      dimensions.findIndex(dim => dim.key === b.key);
  })[0];
}

function nearbyType(type,dims) {
  const least=leastClearDimension(dims);

  const letters=type.split("");

  const index=dimensions.findIndex(
    item=>item.key===least.key
  );

  letters[index]=
    letters[index]===least.left
      ? least.right
      : least.left;

  return letters.join("");
}

function publicTypeFor(type,dims) {
  const exact=dims.filter(dim => dim.gap===0);

  if (exact.length===1) {
    const index=dimensions.findIndex(dim => dim.key===exact[0].key);
    const alternate=type.split("");
    alternate[index]=opposite[alternate[index]];
    return `${type} ↔ ${alternate.join("")}`;
  }

  if (exact.length>1) {
    return dims.map((dim,index) =>
      dim.gap===0
        ? `${dim.left}/${dim.right}`
        : type[index]
    ).join(" · ");
  }

  return type;
}

function publicSubtypeFor(type,dims) {
  if (!dims.some(dim=>dim.gap===0)) return type;

  return dims.map((dim,index)=>
    dim.gap===0
      ? `${dim.left}/${dim.right}`
      : type[index]
  ).join("-");
}

function publicProfileFor(coreType,nearType,coreDims,subtypeCode,subtypeDims) {
  const subtypePublic=publicSubtypeFor(subtypeCode,subtypeDims);
  const exact=coreDims.filter(dim=>dim.gap===0);

  if (exact.length===1) {
    return `${coreType}-${subtypePublic} ↔ ${nearType}-${subtypePublic}`;
  }

  if (exact.length>1) {
    const corePublic=coreDims.map((dim,index)=>
      dim.gap===0
        ? `${dim.left}/${dim.right}`
        : coreType[index]
    ).join(" · ");
    return `${corePublic}-${subtypePublic}`;
  }

  return `${coreType}-${subtypePublic}`;
}

function tfResponsePattern() {
  return [...mainQuestions,...adaptiveQuestions]
    .filter(question => question.pair.startsWith("TF"))
    .filter(question => answers[question.id])
    .map(question => `${question.id}:${String(answers[question.id]).charAt(0)}`)
    .join("|");
}

function compactBaseline(result) {
  if (!result) return null;
  return {
    completedAt:result.completedAt,
    technicalType:result.technicalType,
    subtypeCode:result.subtypeCode||"",
    publicType:result.publicType||result.displayType,
    retestSequence:Number(result.retestSequence||1),
    dimensions:[
      ...(result.dimensions||[]),
      ...(result.subtypeDimensions||[])
    ].map(dim => ({
      key:dim.key,
      leftPercent:dim.leftPercent
    }))
  };
}

function calculateResult() {
  const dims=
    dimensionResults(activeQuestions);

  const technical=dims
    .map(dim=>
      forcedPole(dim,activeQuestions)
    )
    .join("");

  const subtypeDims=
    subtypeDimensionResults(activeQuestions);

  const subtypeCode=subtypeDims
    .map(dim=>forcedPole(dim,activeQuestions))
    .join("");

  const near=
    nearbyType(technical,dims);

  const least=leastClearDimension(dims);
  const exactTieKeys=dims
    .filter(dim=>dim.gap===0)
    .map(dim=>dim.key);
  const subtypeExactTieKeys=subtypeDims
    .filter(dim=>dim.gap===0)
    .map(dim=>dim.key);
  const basePublicType=publicTypeFor(technical,dims);
  const subtypePublicCode=publicSubtypeFor(subtypeCode,subtypeDims);
  const publicType=publicProfileFor(
    technical,
    near,
    dims,
    subtypeCode,
    subtypeDims
  );

  const averageGap=
    dims.reduce(
      (sum,item)=>sum+item.gap,
      0
    )/dims.length;

  const data=
    typeData[technical];

  currentResult={
    testId:randomId(),
    version:VERSION,
    displayType:publicType,
    publicType,
    technicalType:technical,
    basePublicType,
    subtypeCode,
    subtypePublicCode,
    nameZh:data[0],
    nameEn:data[1],
    summaryZh:data[2],
    summaryEn:data[3],
    nearType:near,
    profileId:exactTieKeys.length||subtypeExactTieKeys.length
      ? ""
      : `${technical}-${subtypeCode}`,
    flexAxis:least.key,
    exactTieKeys,
    subtypeExactTieKeys,
    multiAxisUndecided:exactTieKeys.length>1,
    dimensions:dims,
    subtypeDimensions:subtypeDims,
    clarityGap:averageGap,
    consistency:consistencyScore(
      activeQuestions
    ),
    stateAnswer,
    adaptiveKeys,
    questionCount:activeQuestions.length,
    language,
    testMode,
    isRetest:testMode==="retest",
    retestSequence:testMode==="retest"
      ? Number(retestBaseline?.retestSequence||1)+1
      : 1,
    retestBaseline:testMode==="retest" ? retestBaseline : null,
    traffic:trafficContext(),
    privacyNoticeVersion:PRIVACY_NOTICE_VERSION,
    tfPattern:tfResponsePattern(),
    completedAt:Date.now()
  };

  localStorage.setItem(
    STORAGE_RESULT,
    JSON.stringify(currentResult)
  );
    clearProgress();
  renderQuickResult();
  showScreen("quick");
  prepareResultForStorageAndSubmission();
}

async function prepareResultForStorageAndSubmission() {
  if (!currentResult) return;

  currentResult.retestHash=await retestHash();
  localStorage.setItem(STORAGE_RESULT,JSON.stringify(currentResult));
  await submitResult();
}

function reportText(type,tieKeys=[]) {
  const undecided={
    EI:[
      "你的互動能量在 E／I 間未定，獨處與互動的需要可能依場合切換。",
      "Your social energy is undecided between E/I and may shift with the setting."
    ],
    SN:[
      "你的資訊偏好在 S／N 間未定，具體細節與整體可能都可能成為起點。",
      "Your information preference is undecided between S/N; details and possibilities can both be starting points."
    ],
    TF:[
      "你的決策偏好在 T／F 間未定，一致標準與人際脈絡都可能影響選擇。",
      "Your decision preference is undecided between T/F; consistent standards and human context can both guide choices."
    ],
    JP:[
      "你的行動節奏在 J／P 間未定，規劃程度可能依期限與不確定性調整。",
      "Your action rhythm is undecided between J/P; structure may shift with deadlines and uncertainty."
    ]
  };

  const pieces=type.split("").map((letter,index)=>{
    const key=dimensions[index].key;
    return tieKeys.includes(key)
      ? undecided[key][language==="zh" ? 0 : 1]
      : reports[letter][language==="zh" ? 0 : 1];
  });

  return {
    thinking:pieces
      .slice(1,3)
      .join(" "),

    relation:[
      pieces[0],
      pieces[2]
    ].join(" "),

    work:[
      pieces[1],
      pieces[3]
    ].join(" "),

    blindspot:
      language==="zh"
        ? "接近中線的維度不是錯誤，而是代表你的選擇較容易隨情境切換；請同時參考百分比。"
        : "A near-midpoint dimension is not an error. It suggests your preference may shift with context; read the percentages as well."
  };
}

function combinedResultDimensions(r) {
  return [
    ...(r.dimensions||[]),
    ...(r.subtypeDimensions||[])
  ];
}

function technicalLetterForDimension(r,key) {
  const coreIndex=dimensions.findIndex(dim=>dim.key===key);
  if (coreIndex>=0) return String(r.technicalType||"")[coreIndex]||"";

  const subtypeIndex=subtypeDimensions.findIndex(dim=>dim.key===key);
  return String(r.subtypeCode||"")[subtypeIndex]||"";
}

function hasMeasuredSubtype(r) {
  return Boolean(
    r?.subtypeCode &&
    Array.isArray(r.subtypeDimensions) &&
    r.subtypeDimensions.length===2
  );
}

function resultDisplayCode(r) {
  return hasMeasuredSubtype(r)
    ? (r.publicType||r.displayType||`${r.technicalType}-${r.subtypeCode}`)
    : `${r.technicalType||"----"}-??`;
}

function flexReferenceCode(r) {
  return r?.technicalType && r?.flexAxis
    ? `${r.technicalType}-${r.flexAxis}`
    : "—";
}

function renderCoreAxisGuide(r) {
  const container=$("coreAxisGuide");
  container.innerHTML="";

  dimensions.forEach(dim=>{
    const info=coreAxisExplanations[dim.key];
    const active=r.flexAxis===dim.key;
    const article=document.createElement("article");
    article.className=`core-axis-card${active ? " active" : ""}`;
    article.innerHTML=`
      <div class="core-axis-heading">
        <h4>${language==="zh" ? info.zhTitle : info.enTitle}</h4>
        ${active ? `<span>${tr("currentFlexAxis")}</span>` : ""}
      </div>
      <p>${language==="zh" ? info.zhDesc : info.enDesc}</p>
    `;
    container.appendChild(article);
  });
}

function resultIdentity(r) {
  const exactCount=(r.exactTieKeys||[]).length;
  const subtypeExactCount=(r.subtypeExactTieKeys||[]).length;
  const flex=flexProfiles[r.flexAxis]||flexProfiles.EI;
  const subtype=subtypeProfiles[r.subtypeCode];

  if (!subtype || !(r.subtypeDimensions||[]).length) {
    return {
      name:language==="zh"
        ? `${r.nameZh}・舊版子型未定`
        : `${r.nameEn} · legacy subtype unavailable`,
      summary:language==="zh"
        ? `${r.summaryZh} 此筆舊結果沒有作答 A/O 與 H/C 題目，不能事後推定為 AH、AC、OH 或 OC。`
        : `${r.summaryEn} This legacy result did not measure A/O and H/C, so an AH, AC, OH, or OC subtype cannot be inferred afterward.`,
      variant:language==="zh"
        ? `舊版紀錄｜完成 ${VERSION} 新版測驗後才會產生真正 64 型代碼`
        : `Legacy result | complete version ${VERSION} to receive a true 64-profile code`
    };
  }

  if (exactCount>1) {
    return {
      name:language==="zh" ? "多軸未定" : "Multiple axes undecided",
      summary:language==="zh"
        ? `兩個以上核心維度恰好 50／50，本次不強制套用單一四字母型；${subtypeExactCount ? "子型也有維度恰好 50／50。" : `子型傾向為${subtype.zh}。`}`
        : `Two or more core axes are exactly 50/50, so no single four-letter type is forced. ${subtypeExactCount ? "At least one subtype axis is also exactly 50/50." : `The measured subtype tendency is ${subtype.en}.`}`,
      variant:language==="zh"
        ? `${r.publicType}｜核心型未定，不列入確定的 64 型`
        : `${r.publicType} | core type undecided, so no definitive 64-profile label is assigned`
    };
  }

  if (exactCount===1) {
    const nearData=typeData[r.nearType];
    return {
      name:language==="zh"
        ? `${r.nameZh} ↔ ${nearData[0]}・${subtypeExactCount ? "子型未定" : subtype.zh}`
        : `${r.nameEn} ↔ ${nearData[1]} · ${subtypeExactCount ? "subtype undecided" : subtype.en}`,
      summary:language==="zh"
        ? `「${r.exactTieKeys[0]}」恰好 50／50，因此保留雙類型；${subtypeExactCount ? "A/O 或 H/C 也恰好平手，子型不強迫選邊。" : `A/O 與 H/C 顯示為${subtype.zh}。`}`
        : `${r.exactTieKeys[0]} is exactly 50/50, so a dual core type is retained; ${subtypeExactCount ? "A/O or H/C is also tied, so no subtype is forced." : `A/O and H/C indicate ${subtype.en}.`}`,
      variant:language==="zh"
        ? `${r.publicType}｜雙類型未定`
        : `${r.publicType} | dual core type undecided`
    };
  }

  if (subtypeExactCount) {
    return {
      name:language==="zh"
        ? `${r.nameZh}・子型未定`
        : `${r.nameEn} · subtype undecided`,
      summary:language==="zh"
        ? `${r.summaryZh} 子型中的「${r.subtypeExactTieKeys.join("、")}」恰好 50／50，因此不強迫選成單一後綴。`
        : `${r.summaryEn} ${r.subtypeExactTieKeys.join(" and ")} is exactly 50/50, so no single subtype suffix is forced.`,
      variant:language==="zh"
        ? `${r.publicType}｜後綴未定`
        : `${r.publicType} | subtype suffix undecided`
    };
  }

  return {
    name:language==="zh"
      ? `${r.nameZh}・${subtype.zh}`
      : `${r.nameEn} · ${subtype.en}`,
    summary:language==="zh"
      ? `${r.summaryZh} ${subtype.zhDesc}`
      : `${r.summaryEn} ${subtype.enDesc}`,
    variant:language==="zh"
      ? `${r.profileId}｜${subtype.zh}；核心彈性參考：${flex.zh}`
      : `${r.profileId} | ${subtype.en}; core flexibility reference: ${flex.en}`
  };
}

function renderQuickResult() {
  const r=currentResult;
  if (!r) return;

  const identity=resultIdentity(r);
  $("quickDisplayType").textContent=resultDisplayCode(r);
  $("quickResultName").textContent=identity.name;
  $("quickResultSummary").textContent=identity.summary;

  const container=$("quickAxisSummary");
  container.innerHTML="";

  combinedResultDimensions(r).forEach(dim=>{
    const article=document.createElement("article");
    const title=language==="zh" ? dim.zh : dim.en;
    const isTie=dim.gap===0;
    const leadingLeft=dim.leftPercent>dim.rightPercent;
    const leadingLetter=leadingLeft ? dim.left : dim.right;
    const leadingPercent=leadingLeft ? dim.leftPercent : dim.rightPercent;
    const value=isTie
      ? `${dim.left}/${dim.right} · 50/50`
      : `${leadingLetter} · ${leadingPercent}%`;

    article.innerHTML=`
      <div class="quick-axis-head"><span>${title}</span><strong>${value}</strong></div>
      <div class="quick-axis-track" aria-label="${dim.left} ${dim.leftPercent}%, ${dim.right} ${dim.rightPercent}%">
        <span style="width:${dim.leftPercent}%"></span>
      </div>
    `;
    container.appendChild(article);
  });

  const feedbackDone=localStorage.getItem(FEEDBACK_PREFIX+r.testId);
  $("quickFeedbackDetailForm").classList.add("hidden");
  pendingFeedbackValue=null;
  setFeedbackControlsDisabled(Boolean(feedbackDone)||feedbackSending);
  setFeedbackStatus(feedbackSending
    ? (language==="zh" ? "正在送出回饋…" : "Sending feedback…")
    : feedbackDone
    ? (language==="zh" ? "已收到你的回饋，謝謝。" : "Your feedback has been received. Thank you.")
    : "");
}

function showFullResult() {
  if (!currentResult) return;
  renderResult();
  showScreen("result");
}

function renderResult() {
  const r=currentResult;
  const identity=resultIdentity(r);
  const subtypeLabel=r.subtypePublicCode||r.subtypeCode||"";

  $("displayType").textContent=resultDisplayCode(r);

  $("technicalType").textContent=hasMeasuredSubtype(r)
    ? `${r.technicalType}-${r.subtypeCode}`
    : (language==="zh"
      ? `${r.technicalType}（舊版未測 A/O、H/C）`
      : `${r.technicalType} (legacy A/O and H/C unavailable)`);

  $("nearType").textContent=
    `${r.nearType}${subtypeLabel ? `-${subtypeLabel}` : ""}｜${
      typeData[r.nearType][
        language==="zh" ? 0 : 1
      ]
    }`;

  $("flexProfileId").textContent=flexReferenceCode(r);
  renderCoreAxisGuide(r);

  const exactCount=(r.exactTieKeys||[]).length;
  const subtypeExactCount=(r.subtypeExactTieKeys||[]).length;

  if (subtypeExactCount) {
    $("technicalType").textContent=language==="zh"
      ? `排序代碼 ${r.technicalType}-${r.subtypeCode}`
      : `Sort code ${r.technicalType}-${r.subtypeCode}`;
  }

  if (exactCount>1) {
    $("technicalType").textContent=language==="zh"
      ? `排序代碼 ${r.technicalType}${r.subtypeCode ? `-${r.subtypeCode}` : ""}`
      : `Sort code ${r.technicalType}${r.subtypeCode ? `-${r.subtypeCode}` : ""}`;
    $("nearType").textContent=language==="zh"
      ? "多軸未定，不列單一相鄰類型"
      : "Multiple axes undecided; no single adjacent type";
  } else if (exactCount===1) {
    $("technicalType").textContent=language==="zh"
      ? `排序代碼 ${r.technicalType}${r.subtypeCode ? `-${r.subtypeCode}` : ""}`
      : `Sort code ${r.technicalType}${r.subtypeCode ? `-${r.subtypeCode}` : ""}`;
    $("nearType").textContent=language==="zh"
      ? `另一側 ${r.nearType}${subtypeLabel ? `-${subtypeLabel}` : ""}｜${typeData[r.nearType][0]}`
      : `Other side ${r.nearType}${subtypeLabel ? `-${subtypeLabel}` : ""} | ${typeData[r.nearType][1]}`;
  }

  $("resultName").textContent=identity.name;
  $("resultSummary").textContent=identity.summary;
  $("profileVariant").textContent=identity.variant;

  $("clarityText").textContent=
    `${clarityLabel(r.clarityGap)} (${Math.round(r.clarityGap)}%)`;

  $("consistencyText").textContent=
    `${r.consistency}%`;

  const stateMessages={
    some:[
      "你最近有些變動，結果可能比平常更受疲勞或生活調整影響。",
      "Recent changes may have influenced this result more than usual."
    ],

    major:[
      "你最近有明顯變動，建議狀態較穩定時再測一次並比較。",
      "You reported major changes. Consider retaking when things are more stable."
    ]
  };

  const stateMessage=
    stateMessages[r.stateAnswer];

  $("stateResultNote").classList.toggle(
    "hidden",
    !stateMessage
  );

  if (stateMessage) {
    $("stateResultNote").textContent=
      stateMessage[
        language==="zh" ? 0 : 1
      ];
  }

  $("adaptiveSummary").classList.toggle(
    "hidden",
    !r.adaptiveKeys.length
  );

  if (r.adaptiveKeys.length) {
    const labels=r.adaptiveKeys
      .map(key=>{
        const dim=allDimensions.find(
          item=>item.key===key
        );

        return language==="zh"
          ? dim.zh
          : dim.en;
      })
      .join(
        language==="zh"
          ? "、"
          : ", "
      );

    $("adaptiveSummary").textContent=
      language==="zh"
        ? `本次共 ${r.questionCount} 題；「${labels}」曾進入追加辨識。恰好 50／50 會顯示未定；接近中線但未平手時保留實際字母並同時顯示百分比。`
        : `${r.questionCount} questions were completed. Follow-ups were used for: ${labels}. Exact 50/50 is shown as undecided; near-midpoint results keep their measured letter and show the percentage.`;
  }

  renderRetestComparison(r);

  $("dimensionResults").innerHTML="";

  combinedResultDimensions(r).forEach(dim=>{
    const technicalLetter=technicalLetterForDimension(r,dim.key);
    const selected=dim.gap===0
      ? `${dim.left}/${dim.right}`
      : technicalLetter;

    const article=
      document.createElement("article");

    article.className=
      "dimension-card";

    const title=
      language==="zh"
        ? dim.zh
        : dim.en;

    const left=
      language==="zh"
        ? dim.leftZh
        : dim.leftEn;

    const right=
      language==="zh"
        ? dim.rightZh
        : dim.rightEn;

    const status=dim.gap===0
      ? (
          language==="zh"
            ? `50／50：未定（${dim.left}／${dim.right}）`
            : `50/50: undecided (${dim.left}/${dim.right})`
        )
      : dim.gap<=BOUNDARY_GAP
        ? (
            language==="zh"
              ? `接近中線：${selected}`
              : `Near midpoint: ${selected}`
          )
        : `${strengthLabel(dim.gap)}：${selected}`;

    article.innerHTML=`
      <div class="dimension-head">
        <span>${title}</span>
        <span class="dimension-status">
          ${status}
        </span>
      </div>

      <div class="dimension-bar">
        <div
          class="dimension-fill"
          style="width:${dim.leftPercent}%"
        ></div>
      </div>

      <div class="dimension-labels">
        <span>
          ${left} ${dim.leftPercent}%
        </span>

        <span>
          ${right} ${dim.rightPercent}%
        </span>
      </div>
    `;

    $("dimensionResults")
      .appendChild(article);
  });

  const text=
    reportText(r.technicalType,r.exactTieKeys||[]);

  $("thinkingReport").textContent=
    text.thinking;

  $("relationReport").textContent=
    text.relation;

  $("workReport").textContent=
    text.work;

  $("blindspotReport").textContent=
    text.blindspot;

  const feedbackDone=
    localStorage.getItem(
      FEEDBACK_PREFIX+r.testId
    );

  setFeedbackStatus(feedbackSending
    ? (language==="zh" ? "正在送出回饋…" : "Sending feedback…")
    : feedbackDone
      ? (language==="zh"
        ? "已收到你的回饋，謝謝。"
        : "Your feedback has been received. Thank you.")
      : "");

  $("feedbackDetailForm").classList.add("hidden");
  setFeedbackControlsDisabled(Boolean(feedbackDone)||feedbackSending);
}

function renderRetestComparison(result) {
  const box=$("retestComparison");
  const baseline=result.retestBaseline;

  if (!result.isRetest || !baseline?.dimensions?.length) {
    box.classList.add("hidden");
    box.textContent="";
    return;
  }

  const oldByKey=Object.fromEntries(
    baseline.dimensions.map(dim=>[dim.key,dim])
  );
  const resultDims=combinedResultDimensions(result);
  const comparableDims=resultDims.filter(dim=>oldByKey[dim.key]);
  const changes=comparableDims.map(dim=>
    Math.abs(dim.leftPercent-Number(oldByKey[dim.key]?.leftPercent||0))
  );
  const average=changes.length
    ? Math.round(changes.reduce((a,b)=>a+b,0)/changes.length)
    : 0;
  const hasSubtypeBaseline=Boolean(
    baseline.subtypeCode && oldByKey.AO && oldByKey.HC
  );
  const oldCode=`${baseline.technicalType}${baseline.subtypeCode ? `-${baseline.subtypeCode}` : ""}`;
  const newCode=`${result.technicalType}${result.subtypeCode ? `-${result.subtypeCode}` : ""}`;
  const same=hasSubtypeBaseline
    ? oldCode===newCode
    : result.technicalType===baseline.technicalType;

  box.textContent=language==="zh"
    ? `重測比較：${same ? `${hasSubtypeBaseline ? "六字母偏好代碼" : "核心四字母"}相同` : `由 ${oldCode} 變為 ${newCode}`}；可比較的 ${changes.length} 軸平均位移 ${average} 個百分點。這是兩次作答的描述，不等於正式信度估計。`
    : `Retest comparison: ${same ? `the ${hasSubtypeBaseline ? "six-letter preference code" : "four-letter core"} is unchanged` : `${oldCode} changed to ${newCode}`}; mean shift across ${changes.length} comparable axes is ${average} percentage points. This describes two attempts and is not a formal reliability estimate.`;
  box.classList.remove("hidden");
}

function buildResultText() {
  const r=currentResult;
  const identity=resultIdentity(r);

  const lines=[
    language==="zh"
      ? `我的心理類型傾向：${resultDisplayCode(r)}｜${identity.name}`
      : `My personality preference: ${resultDisplayCode(r)} | ${identity.name}`,

    language==="zh"
      ? `技術性六字母歸類：${r.technicalType}${r.subtypeCode ? `-${r.subtypeCode}` : "（舊版未測子型）"}`
      : `Technical six-letter type: ${r.technicalType}${r.subtypeCode ? `-${r.subtypeCode}` : " (legacy subtype unavailable)"}`,

    language==="zh"
      ? `核心彈性參考碼：${flexReferenceCode(r)}（非 64 型結果）`
      : `Core flexibility reference: ${flexReferenceCode(r)} (not the 64-profile result)`,

    identity.summary,

    ""
  ];

  combinedResultDimensions(r).forEach(dim=>{
    lines.push(
      language==="zh"
        ? `${dim.zh}：${dim.leftZh} ${dim.leftPercent}%／${dim.rightZh} ${dim.rightPercent}%`
        : `${dim.en}: ${dim.leftEn} ${dim.leftPercent}% / ${dim.rightEn} ${dim.rightPercent}%`
    );
  });

  return lines.join("\n");
}

async function copyResult() {
  try {
    await navigator.clipboard.writeText(
      buildResultText()
    );

    $("actionStatus").textContent=
      language==="zh"
        ? "結果已複製。"
        : "Result copied.";
  } catch {
    $("actionStatus").textContent=
      language==="zh"
        ? "瀏覽器無法自動複製，請手動選取。"
        : "Automatic copy is unavailable.";
  }
}

function fillRoundedRect(ctx,x,y,width,height,radius,fillStyle) {
  ctx.beginPath();
  ctx.roundRect(x,y,width,height,radius);
  ctx.fillStyle=fillStyle;
  ctx.fill();
}

function drawCenteredWrappedText(ctx,text,centerX,startY,maxWidth,lineHeight,maxLines=3) {
  const units=language==="zh"
    ? Array.from(String(text))
    : String(text).split(/\s+/).map((word,index)=>index ? ` ${word}` : word);
  const lines=[];
  let line="";

  units.forEach(unit=>{
    const candidate=line+unit;
    if (line && ctx.measureText(candidate).width>maxWidth) {
      lines.push(line.trim());
      line=unit.trimStart();
    } else {
      line=candidate;
    }
  });

  if (line) lines.push(line.trim());
  const visible=lines.slice(0,maxLines);
  visible.forEach((item,index)=>ctx.fillText(item,centerX,startY+index*lineHeight));
  return visible.length*lineHeight;
}

function drawShareCard() {
  const canvas=$("shareCanvas");
  const ctx=canvas.getContext("2d");
  const r=currentResult;
  const identity=resultIdentity(r);
  const publicType=resultDisplayCode(r);

  ctx.save();
  ctx.setTransform(1,0,0,1,0,0);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.textAlign="left";
  ctx.textBaseline="alphabetic";

  const gradient=ctx.createLinearGradient(0,0,1080,1350);
  gradient.addColorStop(0,"#f1e6dc");
  gradient.addColorStop(.48,"#fbf8f3");
  gradient.addColorStop(1,"#eee4d9");
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,1080,1350);

  fillRoundedRect(ctx,54,54,972,1242,42,"#fffdf9");
  fillRoundedRect(ctx,86,86,908,300,32,"#f6e9de");

  ctx.fillStyle="#9a502f";
  ctx.font='800 25px "Microsoft JhengHei", sans-serif';
  ctx.fillText("DEMONWARD PANDA 64 · CURRENT PROFILE",120,142);

  ctx.fillStyle="#211b18";
  ctx.textAlign="center";
  const typeFontSize=publicType.length>18 ? 48 : publicType.length>11 ? 58 : 76;
  ctx.font=`900 ${typeFontSize}px "Microsoft JhengHei", sans-serif`;
  const typeHeight=drawCenteredWrappedText(
    ctx,
    publicType,
    540,
    220,
    820,
    typeFontSize+8,
    2
  );

  ctx.fillStyle="#9a502f";
  ctx.font='800 30px "Microsoft JhengHei", sans-serif';
  drawCenteredWrappedText(ctx,identity.name,540,220+typeHeight+16,800,38,2);

  ctx.textAlign="left";
  let y=420;

  combinedResultDimensions(r).forEach(dim=>{
    const title=language==="zh" ? dim.zh : dim.en;
    const left=language==="zh" ? dim.leftZh : dim.leftEn;
    const right=language==="zh" ? dim.rightZh : dim.rightEn;
    const status=dim.gap===0
      ? (language==="zh" ? "50／50 · 未定" : "50/50 · undecided")
      : dim.gap<=BOUNDARY_GAP
        ? `${language==="zh" ? "接近中線" : "Near midpoint"} · ${dim.leftPercent>dim.rightPercent ? dim.left : dim.right}`
        : `${dim.leftPercent>dim.rightPercent ? dim.left : dim.right} · ${Math.max(dim.leftPercent,dim.rightPercent)}%`;

    fillRoundedRect(ctx,100,y-40,880,104,18,"#f8f5f1");
    ctx.fillStyle="#211b18";
    ctx.font='800 22px "Microsoft JhengHei", sans-serif';
    ctx.fillText(title,126,y);
    ctx.textAlign="right";
    ctx.fillStyle="#9a502f";
    ctx.fillText(status,954,y);
    ctx.textAlign="left";

    fillRoundedRect(ctx,126,y+17,828,12,6,"#dddfe7");
    fillRoundedRect(ctx,126,y+17,828*dim.leftPercent/100,12,6,"#a45734");

    ctx.fillStyle="#6d6871";
    ctx.font='500 16px "Microsoft JhengHei", sans-serif';
    ctx.fillText(`${left} ${dim.leftPercent}%`,126,y+55);
    ctx.textAlign="right";
    ctx.fillText(`${right} ${dim.rightPercent}%`,954,y+55);
    ctx.textAlign="left";
    y+=112;
  });

  fillRoundedRect(ctx,100,1080,880,130,22,"#f6e9de");
  ctx.fillStyle="#9a502f";
  ctx.font='800 21px "Microsoft JhengHei", sans-serif';
  ctx.fillText(language==="zh" ? "本次結果摘要" : "RESULT NOTE",126,1120);
  ctx.fillStyle="#615c61";
  ctx.font='500 18px "Microsoft JhengHei", sans-serif';
  ctx.textAlign="center";
  drawCenteredWrappedText(ctx,identity.summary,540,1156,790,28,2);

  ctx.fillStyle="#75675f";
  ctx.font='500 18px "Microsoft JhengHei", sans-serif';
  ctx.fillText(
    language==="zh"
      ? "獨立原創自我探索工具｜僅供娛樂與參考｜@louis.chen_11100"
      : "Independent self-reflection tool | For reference only | @louis.chen_11100",
    540,
    1260
  );

  ctx.restore();
}

async function shareCard() {
  drawShareCard();

  const blob=
    await new Promise(resolve=>
      $("shareCanvas").toBlob(
        resolve,
        "image/png",
        .95
      )
    );

  if (!blob) return;

  const url=
    URL.createObjectURL(blob);

  const link=
    document.createElement("a");

  link.href=url;

  const safeType=String(resultDisplayCode(currentResult)||"result")
    .replace(/[^A-Za-z0-9]+/g,"-")
    .replace(/^-+|-+$/g,"")
    .slice(0,48)||"result";

  link.download=`demonward-panda-64-${safeType}.png`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(()=>{
    URL.revokeObjectURL(url);
  },1000);

  $("actionStatus").textContent=
    language==="zh"
      ? "分享卡已下載。"
      : "Card downloaded.";
}
async function postData(payload) {
  if (!STATS_WEB_APP_URL) {
    throw new Error("Missing Apps Script URL");
  }

  /*
   * Apps Script 使用 e.parameter 讀取資料，
   * 所以必須送出表單格式，不能直接送 JSON。
   */
  const body = new URLSearchParams();

  Object.entries(payload).forEach(([key, value]) => {
    body.append(
      key,
      value === null || value === undefined
        ? ""
        : String(value)
    );
  });

  /*
   * GitHub Pages 與 Apps Script 不同網域，
   * 使用 no-cors 讓請求正常送達。
   */
  await fetch(STATS_WEB_APP_URL, {
    method: "POST",
    mode: "no-cors",
    cache: "no-store",
    keepalive: true,

    headers: {
      "Content-Type":
        "application/x-www-form-urlencoded;charset=UTF-8"
    },

    body
  });

  return true;
}

function resultPayload(action = "complete") {
  const r = currentResult;

  if (!r) {
    throw new Error("Missing current result");
  }

  if (!Array.isArray(r.dimensions)) {
    throw new Error("Missing dimension results");
  }

  const byKey = Object.fromEntries(
    combinedResultDimensions(r).map((item) => [
      item.key,
      item
    ])
  );

  if (
    !byKey.EI ||
    !byKey.SN ||
    !byKey.TF ||
    !byKey.JP
  ) {
    throw new Error("Incomplete dimension results");
  }

  /*
   * Apps Script 後端驗證的是中文固定值。
   * 即使使用者以英文作答，也送出中文值。
   */
  const clarityZh =
    r.clarityGap <= 12
      ? "較低"
      : r.clarityGap <= 25
        ? "中等"
        : "較高";

  return {
    action,

    testId: r.testId,
    version: r.version || VERSION,

    /*
     * mainType 必須是標準四字母。
     * displayType 可能含有 X，不能拿來當 mainType。
     */
    mainType: r.technicalType,
    displayType: r.publicType || r.displayType,
    publicType: r.publicType || r.displayType,
    nearType: r.nearType,
    profileId: r.profileId || "",
    flexAxis: r.flexAxis || "",
    undecidedAxes: Array.isArray(r.exactTieKeys)
      ? [...r.exactTieKeys,...(r.subtypeExactTieKeys||[])].join(",")
      : "",

    clarity: clarityZh,
    consistency: Number(r.consistency || 0),

    /*
     * 後端欄位名稱為 state。
     */
    state: r.stateAnswer || "stable",

    ePercent: Number(byKey.EI.leftPercent),
    sPercent: Number(byKey.SN.leftPercent),
    tPercent: Number(byKey.TF.leftPercent),
    jPercent: Number(byKey.JP.leftPercent),
    subtypeCode: (r.subtypeExactTieKeys||[]).length
      ? ""
      : (r.subtypeCode || ""),
    aPercent: Number(byKey.AO?.leftPercent || 0),
    hPercent: Number(byKey.HC?.leftPercent || 0),

    language:
      r.language ||
      language ||
      "zh",

    questionCount:
      Number(r.questionCount || 40),

    adaptiveDimensions:
      Array.isArray(r.adaptiveKeys)
        ? r.adaptiveKeys.join(",")
        : "",

    tfPattern: r.tfPattern || "",

    source: r.traffic?.source || "",
    medium: r.traffic?.medium || "",
    campaign: r.traffic?.campaign || "",
    referrerHost: r.traffic?.referrerHost || "",

    retestHash: r.retestHash || "",
    retestSequence: Number(r.retestSequence || 1),
    isRetest: r.isRetest ? "yes" : "no",
    privacyNoticeVersion:
      r.privacyNoticeVersion || PRIVACY_NOTICE_VERSION,

    completedAt: new Date(
      r.completedAt || Date.now()
    ).toISOString()
  };
}

async function submitResult({force=false}={}) {
  if (!currentResult) {
    console.warn(
      "Result submission skipped: missing result"
    );

    return false;
  }

  const hasConsent=
    localStorage.getItem(STORAGE_ANALYTICS)==="yes";

  if (!force && !hasConsent) {
    return false;
  }

  /*
   * 舊結果可能尚未建立 testId。
   */
  if (!currentResult.testId) {
    currentResult.testId = randomId();

    localStorage.setItem(
      STORAGE_RESULT,
      JSON.stringify(currentResult)
    );
  }

  const submittedKey =
    SUBMITTED_PREFIX +
    currentResult.testId;

  /*
   * 同一瀏覽器已成功送出時，不再重複送出。
   * Apps Script 也會再透過 testId 去重。
   */
  if (
    localStorage.getItem(submittedKey)
  ) {
    return true;
  }

  try {
    const payload =
      resultPayload("complete");

    await postData(payload);

    localStorage.setItem(
      submittedKey,
      "1"
    );

    return true;
  } catch (error) {
    /*
     * 失敗時不寫入 submitted 標記，
     * 下次開啟結果頁可以重新補送。
     */
    console.warn(
      "Result submission failed:",
      error
    );

    return false;
  }
}

function setFeedbackStatus(message) {
  ["quickFeedbackStatus","feedbackStatus"].forEach(id=>{
    const node=$(id);
    if (node) node.textContent=message;
  });
}

function setFeedbackControlsDisabled(disabled) {
  [
    "quickYesBtn",
    "quickNoBtn",
    "quickFeedbackSubmitBtn",
    "feedbackYesBtn",
    "feedbackPartialBtn",
    "feedbackNoBtn",
    "feedbackSubmitBtn"
  ].forEach(id=>{
    const node=$(id);
    if (node) node.disabled=disabled;
  });
}

function buildMismatchOptions(container) {
  container.innerHTML="";

  combinedResultDimensions(currentResult).forEach(dim=>{
    const technicalLetter=technicalLetterForDimension(currentResult,dim.key);
    const feedbackLetter=dim.gap===0 ? "" : technicalLetter;
    const resultMark=dim.gap===0
      ? `${dim.left}/${dim.right}`
      : dim.gap<=BOUNDARY_GAP
        ? `${technicalLetter} · ${dim.left}/${dim.right}`
        : technicalLetter;
    const label=document.createElement("label");
    label.className="mismatch-option";
    label.innerHTML=`
      <input type="checkbox" value="${dim.key}" data-letter="${feedbackLetter}">
      <span><strong>${resultMark}</strong> — ${language==="zh" ? dim.zh : dim.en}<small>${dim.left} ${dim.leftPercent}% · ${dim.right} ${dim.rightPercent}%</small></span>
    `;
    container.appendChild(label);
  });
}

async function sendFeedback(value,details={}) {
  if (!currentResult) {
    setFeedbackStatus(language === "zh"
        ? "目前沒有可回饋的測驗結果。"
        : "There is no result to review.");

    return false;
  }

  if (!currentResult.testId) {
    currentResult.testId = randomId();

    localStorage.setItem(
      STORAGE_RESULT,
      JSON.stringify(currentResult)
    );
  }

  const feedbackKey =
    FEEDBACK_PREFIX +
    currentResult.testId;

  if (
    localStorage.getItem(feedbackKey)
  ) {
    setFeedbackStatus(language === "zh"
        ? "這次測驗已經提供過回饋。"
        : "Feedback has already been submitted.");

    return true;
  }

  feedbackSending=true;
  setFeedbackControlsDisabled(true);

  setFeedbackStatus(language === "zh"
      ? "正在送出回饋…"
      : "Sending feedback…");

  try {
    /*
     * 先送出完成紀錄，確保 Sheets 中已有相同 testId。
     */
    await submitResult({force:true});

    /*
     * 等待完成紀錄先寫入試算表。
     */
    await new Promise((resolve) => {
      setTimeout(resolve, 900);
    });

    await postData({
      ...resultPayload("feedback"),

      /*
       * feedback 是目前後端使用的欄位。
       * fit 保留作為舊版相容欄位。
       */
      feedback: value,
      fit: value,
      mismatchLetters: Array.isArray(details.mismatchLetters)
        ? details.mismatchLetters.join(",")
        : "",
      mismatchAxes: Array.isArray(details.mismatchAxes)
        ? details.mismatchAxes.join(",")
        : "",
      feedbackConsent: "yes",

      feedbackAt:
        new Date().toISOString()
    });

    localStorage.setItem(
      feedbackKey,
      value
    );

    feedbackSending=false;

    $("feedbackDetailForm").classList.add("hidden");
    $("quickFeedbackDetailForm").classList.add("hidden");

    setFeedbackStatus(language === "zh"
        ? "已收到你的回饋，謝謝。"
        : "Your feedback has been received. Thank you.");

    return true;
  } catch (error) {
    feedbackSending=false;
    console.warn(
      "Feedback submission failed:",
      error
    );

    setFeedbackStatus(language === "zh"
        ? "暫時無法送出，請稍後再試。"
        : "Unable to send. Please try again later.");

    setFeedbackControlsDisabled(false);
    return false;
  }
}

function openFeedbackDetail(value,target="full") {
  pendingFeedbackValue=value;
  const isQuick=target==="quick";
  const container=$(isQuick ? "quickMismatchOptions" : "mismatchOptions");
  const form=$(isQuick ? "quickFeedbackDetailForm" : "feedbackDetailForm");
  buildMismatchOptions(container);
  setFeedbackStatus("");
  form.classList.remove("hidden");
  form.scrollIntoView({behavior:"smooth",block:"nearest"});
}

answerButtons.forEach((button) => {
  button.addEventListener(
    "click",
    () => {
      selectAnswer(
        button.dataset.answer
      );
    }
  );
});

stateButtons.forEach((button) => {
  button.addEventListener(
    "click",
    () => {
      stateAnswer =
        button.dataset.state;

      saveProgress();
      showScreen("quiz");
      renderQuestion();
    }
  );
});

$("startBtn").addEventListener(
  "click",
  requestNewAttempt
);

$("resumeBtn").addEventListener(
  "click",
  resumeTest
);

$("lastResultBtn").addEventListener(
  "click",
  async () => {
    currentResult =
      readJson(STORAGE_RESULT);

    if (!currentResult) {
      return;
    }

    /*
     * 舊結果可能沒有 testId。
     */
    if (!currentResult.testId) {
      currentResult.testId =
        randomId();

      localStorage.setItem(
        STORAGE_RESULT,
        JSON.stringify(currentResult)
      );
    }

    renderResult();
    showScreen("result");

    /*
     * 查看舊結果時自動嘗試補送。
     */
    await submitResult();
  }
);

$("stateBackBtn").addEventListener(
  "click",
  () => {
    showScreen("cover");
  }
);

$("quitBtn").addEventListener(
  "click",
  () => {
    const message =
      language === "zh"
        ? "進度已保存，要返回封面嗎？"
        : "Progress is saved. Return to the cover?";

    if (confirm(message)) {
      showScreen("cover");
      updateCoverButtons();
    }
  }
);

$("prevBtn").addEventListener(
  "click",
  goPrevious
);

$("nextBtn").addEventListener(
  "click",
  goNext
);

$("restartBtn").addEventListener(
  "click",
  openRetestGate
);

$("copyBtn").addEventListener(
  "click",
  copyResult
);

$("shareCardBtn").addEventListener(
  "click",
  shareCard
);

$("quickYesBtn").addEventListener(
  "click",
  () => {
    showFullResult();
    void sendFeedback("yes");
  }
);

$("quickNoBtn").addEventListener(
  "click",
  () => openFeedbackDetail("no","quick")
);

$("quickContinueBtn").addEventListener(
  "click",
  showFullResult
);

$("quickFeedbackDetailForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();
    const checked=[...$("quickMismatchOptions").querySelectorAll("input:checked")];

    if (!checked.length) {
      setFeedbackStatus(tr("quickMismatchRequired"));
      return;
    }

    const details={
      mismatchLetters:checked.map(input=>input.dataset.letter),
      mismatchAxes:checked.map(input=>input.value)
    };
    showFullResult();
    void sendFeedback("no",details);
  }
);

$("quickFeedbackCancelBtn").addEventListener(
  "click",
  () => {
    pendingFeedbackValue=null;
    $("quickFeedbackDetailForm").classList.add("hidden");
    setFeedbackStatus("");
  }
);

$("feedbackYesBtn").addEventListener(
  "click",
  () => {
    void sendFeedback("yes");
  }
);

$("feedbackPartialBtn").addEventListener(
  "click",
  () => openFeedbackDetail("partial")
);

$("feedbackNoBtn").addEventListener(
  "click",
  () => openFeedbackDetail("no")
);

$("feedbackDetailForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();
    const checked=[...$("mismatchOptions").querySelectorAll("input:checked")];

    if (!checked.length) {
      setFeedbackStatus(tr("quickMismatchRequired"));
      return;
    }

    void sendFeedback(pendingFeedbackValue||"partial",{
      mismatchLetters:checked.map(input=>input.dataset.letter),
      mismatchAxes:checked.map(input=>input.value)
    });
  }
);

$("feedbackCancelBtn").addEventListener(
  "click",
  () => {
    pendingFeedbackValue=null;
    $("feedbackDetailForm").classList.add("hidden");
  }
);

$("scheduleRetestBtn").addEventListener("click",scheduleRetest);
$("startRetestBtn").addEventListener("click",openRetestGate);
$("copyRetestRequestBtn").addEventListener("click",copyRetestRequest);
$("checkRetestApprovalBtn").addEventListener("click",checkRetestApproval);
$("cancelRetestGateBtn").addEventListener("click",()=>{
  $("retestGateDialog").close();
});

$("analyticsConsent").checked=
  localStorage.getItem(STORAGE_ANALYTICS)==="yes";

$("analyticsConsent").addEventListener("change",async event=>{
  localStorage.setItem(
    STORAGE_ANALYTICS,
    event.target.checked ? "yes" : "no"
  );

  if (event.target.checked && currentResult) {
    await prepareResultForStorageAndSubmission();
  }
});

$("languageBtn").addEventListener(
  "click",
  () => {
    setLanguage(
      language === "zh"
        ? "en"
        : "zh"
    );
  }
);

$("themeBtn").addEventListener(
  "click",
  () => {
    setTheme(
      document.documentElement.dataset.theme === "dark"
        ? "light"
        : "dark"
    );
  }
);

document.addEventListener(
  "keydown",
  (event) => {
    if (
      !screens.quiz.classList.contains(
        "active"
      )
    ) {
      return;
    }

    const ordered = [
      ...answerGrid.querySelectorAll(
        ".answer-btn"
      )
    ];

    if (
      ["1", "2", "3"].includes(
        event.key
      )
    ) {
      ordered[
        Number(event.key) - 1
      ]?.click();
    } else if (
      event.key === "ArrowLeft"
    ) {
      goPrevious();
    } else if (
      event.key === "ArrowRight" ||
      event.key === "Enter"
    ) {
      goNext();
    }
  }
);

async function loadAuthenticity() {
  const node=$("authHash");
  if (!node) return;

  try {
    const response=await fetch("./authenticity/authenticity.json",{
      cache:"no-store"
    });

    if (!response.ok) throw new Error("Missing authenticity manifest");
    const manifest=await response.json();
    const hash=String(manifest.sha256||"");

    if (!/^[a-f0-9]{64}$/i.test(hash)) {
      throw new Error("Invalid authenticity hash");
    }

    node.textContent=`${hash.slice(0,12)}…${hash.slice(-12)}`;
    node.title=hash;
  } catch {
    node.textContent=language==="zh"
      ? "驗證資料尚未建立"
      : "Verification data unavailable";
  }
}

initializeTheme();
setLanguage(language);
updateCoverButtons();
loadAuthenticity();
