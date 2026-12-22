export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Preview Finta with Aurora",
    "ko": "Finta 제품 직접 써보기",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Run Aurora, CRM and Networks in a trial workspace.",
      "Note the moments worth showing a creator."
    ],
    "stepsKo": [
      "트라이얼에서 오로라·CRM·네트워크를 직접 써봅니다.",
      "크리에이터에게 보여줄 만한 순간을 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "creator-pass-offer",
    "phase": 0,
    "start": 1,
    "end": 7,
    "kind": "documentation",
    "en": "Draft the Creator Pass offer",
    "ko": "크리에이터 패스 제안서 작성",
    "channels": [
      "docs",
      "gmail"
    ],
    "steps": [
      "Define what creators get, for how long, and the terms.",
      "Turn it into a one-page brief creators can skim."
    ],
    "stepsKo": [
      "제공 범위와 기간, 조건을 한 장으로 정리합니다.",
      "크리에이터가 훑을 수 있는 1장 요약으로 다듬습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "creator-icp",
    "phase": 0,
    "start": 2,
    "end": 6,
    "kind": "planning",
    "en": "Define the target creator profile",
    "ko": "타깃 크리에이터 기준 정의",
    "channels": [
      "docs",
      "chatgpt"
    ],
    "steps": [
      "List the topics, channels and audience size we want.",
      "Score each creator on fit, trust and conversion potential."
    ],
    "stepsKo": [
      "원하는 주제와 채널, 시청자 규모 기준을 적습니다.",
      "적합도, 신뢰, 전환 가능성으로 점수를 매깁니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "outreach-wave-1",
    "phase": 1,
    "start": 9,
    "end": 30,
    "kind": "campaign",
    "en": "Send first creator outreach wave",
    "ko": "1차 아웃리치 발송",
    "channels": [
      "gmail",
      "product"
    ],
    "steps": [
      "Email the top 50 creators with a personal hook.",
      "Log every reply and follow up every four days."
    ],
    "stepsKo": [
      "상위 50명에게 개인화된 첫 메일을 보냅니다.",
      "모든 회신을 기록하고 4일 간격으로 후속 메일을 보냅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-list-100",
      "outreach-templates"
    ]
  },
  {
    "id": "creator-list-100",
    "phase": 0,
    "start": 2,
    "end": 21,
    "kind": "research",
    "en": "Build the first 100-creator list",
    "ko": "1차 크리에이터 100명 리스트",
    "channels": [
      "youtube",
      "x",
      "docs"
    ],
    "steps": [
      "Collect 100 high-fit creators across YouTube, TikTok and X.",
      "Add fit score, audience and contact route for each."
    ],
    "stepsKo": [
      "유튜브·틱톡·X에서 적합 크리에이터 100명을 모읍니다.",
      "각 후보에 점수와 시청자, 연락 경로를 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-icp"
    ]
  },
  {
    "id": "creator-tracker",
    "phase": 0,
    "start": 8,
    "end": 14,
    "kind": "building",
    "en": "Set up the creator CRM tracker",
    "ko": "크리에이터 CRM 트래커 구축",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Create a pipeline with outreach, onboarding and live stages.",
      "Add fields for fit score, reply date and content link."
    ],
    "stepsKo": [
      "아웃리치·온보딩·게시 단계로 파이프라인을 만듭니다.",
      "적합도, 회신일, 콘텐츠 링크 필드를 추가합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-icp"
    ]
  },
  {
    "id": "youtube-channel-scan",
    "phase": 1,
    "start": 10,
    "end": 24,
    "kind": "monitoring",
    "en": "Scan YouTube creator channels",
    "ko": "유튜브 크리에이터 채널 스캔",
    "channels": [
      "youtube",
      "docs"
    ],
    "steps": [
      "Review recent videos on AI agent and productivity channels.",
      "Flag channels whose audience asks how to use AI at work."
    ],
    "stepsKo": [
      "AI 에이전트·생산성 채널의 최신 영상을 훑습니다.",
      "업무용 AI 활용을 묻는 시청자가 있는 채널을 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-list-100",
      "creator-icp"
    ]
  },
  {
    "id": "outreach-templates",
    "phase": 0,
    "start": 8,
    "end": 12,
    "kind": "seeding",
    "en": "Write creator outreach templates",
    "ko": "아웃리치 메일 템플릿 작성",
    "channels": [
      "gmail",
      "docs"
    ],
    "steps": [
      "Draft three personal, non-spammy email angles.",
      "Each first line must mention their latest video."
    ],
    "stepsKo": [
      "스팸처럼 안 보이는 개인화 메일 3종을 씁니다.",
      "첫 문장은 상대의 최근 영상을 언급해야 합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-pass-offer",
      "creator-icp"
    ]
  },
  {
    "id": "creator-scorecard-weekly",
    "phase": 3,
    "start": 14,
    "end": 90,
    "kind": "monitoring",
    "en": "Review creator funnel weekly",
    "ko": "크리에이터 퍼널 주간 점검",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Compare views, signups and paid by creator each week.",
      "Mark which creators and angles to scale or stop."
    ],
    "stepsKo": [
      "매주 크리에이터별 조회·가입·유료 전환을 비교합니다.",
      "확대하거나 접을 크리에이터와 각도를 표시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-tracker"
    ],
    "repeatEvery": 7
  },
  {
    "id": "creator-landing-pages",
    "phase": 2,
    "start": 30,
    "end": 45,
    "kind": "building",
    "en": "Build creator landing pages",
    "ko": "크리에이터 랜딩 페이지 제작",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Ship one landing page per top creator with their link.",
      "Mirror that creator's angle and embed their demo clip."
    ],
    "stepsKo": [
      "상위 크리에이터별 링크가 붙은 랜딩을 만듭니다.",
      "그 크리에이터의 각도와 시연 영상을 담습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-pass-offer",
      "utm-attribution"
    ]
  },
  {
    "id": "utm-attribution",
    "phase": 1,
    "start": 15,
    "end": 22,
    "kind": "analytics",
    "en": "Set up creator UTM tracking",
    "ko": "크리에이터 UTM 추적 세팅",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Give every creator a link with UTM and ref parameters.",
      "Confirm clicks and signups land on the right creator."
    ],
    "stepsKo": [
      "크리에이터마다 UTM과 추천 코드가 붙은 링크를 만듭니다.",
      "클릭과 가입이 맞는 크리에이터로 찍히는지 확인합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-tracker"
    ]
  },
  {
    "id": "onboarding-flow",
    "phase": 1,
    "start": 12,
    "end": 24,
    "kind": "documentation",
    "en": "Write the creator onboarding flow",
    "ko": "크리에이터 온보딩 절차 작성",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Document access, walkthrough, talking points and timing.",
      "State that creators keep their own honest opinions."
    ],
    "stepsKo": [
      "제공 범위, 시연, 토킹포인트, 일정을 정리합니다.",
      "의견은 크리에이터가 솔직하게 내는 것으로 명시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-pass-offer"
    ]
  },
  {
    "id": "onboard-creators",
    "phase": 1,
    "start": 25,
    "end": 60,
    "kind": "partner",
    "en": "Onboard the first 10-20 creators",
    "ko": "첫 크리에이터 10–20명 온보딩",
    "channels": [
      "product",
      "gmail"
    ],
    "steps": [
      "Give each creator access and a walkthrough.",
      "Agree what they will test and when content lands."
    ],
    "stepsKo": [
      "각 크리에이터에게 제품 접근 권한과 시연을 제공합니다.",
      "무엇을 언제 테스트할지 함께 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-flow",
      "outreach-wave-1"
    ]
  },
  {
    "id": "signup-instrument",
    "phase": 2,
    "start": 28,
    "end": 40,
    "kind": "analytics",
    "en": "Instrument creator signup funnel",
    "ko": "크리에이터 가입 퍼널 계측",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Log signup, inbox connect, Aurora use and paid events.",
      "Break every step down by creator and campaign."
    ],
    "stepsKo": [
      "가입·메일 연결·오로라 사용·유료 전환을 기록합니다.",
      "모든 단계를 크리에이터와 캠페인별로 나눠 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "utm-attribution",
      "creator-tracker"
    ]
  },
  {
    "id": "creator-walkthrough",
    "phase": 1,
    "start": 22,
    "end": 35,
    "kind": "video",
    "en": "Record a short creator walkthrough",
    "ko": "크리에이터용 짧은 시연 영상",
    "channels": [
      "youtube"
    ],
    "steps": [
      "Film a five-minute demo of the creator demo path.",
      "Show inbox connect, Today brief and a warm path."
    ],
    "stepsKo": [
      "크리에이터가 따라 할 5분 시연 영상을 찍습니다.",
      "메일 연결, 투데이 브리핑, 웜패스 경로를 보여줍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "creator-pass-offer"
    ]
  },
  {
    "id": "onboarding-test",
    "phase": 2,
    "start": 38,
    "end": 50,
    "kind": "testing",
    "en": "Test the creator onboarding flow",
    "ko": "크리에이터 온보딩 흐름 테스트",
    "channels": [],
    "steps": [
      "Watch three creators complete setup without help.",
      "Fix every stall before the next onboarding wave."
    ],
    "stepsKo": [
      "크리에이터 세 명이 도움 없이 세팅하는지 지켜봅니다.",
      "막히는 지점을 고친 뒤 다음 온보딩을 시작합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-flow",
      "creator-walkthrough"
    ]
  },
  {
    "id": "affiliate-payouts",
    "phase": 3,
    "start": 40,
    "end": 55,
    "kind": "planning",
    "en": "Design the affiliate payout model",
    "ko": "제휴 수수료 구조 설계",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Set commission, cookie window and payout terms.",
      "Name who approves each payout and how it is reported."
    ],
    "stepsKo": [
      "수수료율, 귀속 기간, 정산 조건을 정합니다.",
      "정산 승인자와 보고 방식을 정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "utm-attribution",
      "signup-instrument"
    ]
  },
  {
    "id": "landing-ab-test",
    "phase": 2,
    "start": 45,
    "end": 60,
    "kind": "experiment",
    "en": "A/B test creator landing pages",
    "ko": "크리에이터 랜딩 A/B 테스트",
    "channels": [
      "analytics"
    ],
    "steps": [
      "Test two creator offers against the default signup page.",
      "Run four weeks and read signup and inbox-connect lift."
    ],
    "stepsKo": [
      "기본 가입 페이지와 크리에이터 제안 두 안을 비교합니다.",
      "4주간 돌려 가입과 메일 연결 상승폭을 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-landing-pages",
      "signup-instrument"
    ]
  },
  {
    "id": "creator-ads",
    "phase": 3,
    "start": 50,
    "end": 65,
    "kind": "video",
    "en": "Turn top demos into ad creative",
    "ko": "우수 시연을 광고 소재로 전환",
    "channels": [
      "meta"
    ],
    "steps": [
      "Cut the best creator demo clips into paid ads.",
      "Get written creator consent and attach tracked links."
    ],
    "stepsKo": [
      "반응 좋은 크리에이터 시연을 광고 클립으로 자릅니다.",
      "크리에이터 서면 동의와 추적 링크를 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-walkthrough",
      "creator-scorecard-weekly"
    ]
  },
  {
    "id": "scale-review",
    "phase": 3,
    "start": 30,
    "end": 90,
    "kind": "growth",
    "en": "Scale the winning creator angles",
    "ko": "성과 좋은 크리에이터 각도 확장",
    "channels": [
      "docs",
      "gmail"
    ],
    "steps": [
      "Double outreach on angles that pay back fastest.",
      "Retire angles and creators that never activate users."
    ],
    "stepsKo": [
      "회수 기간이 짧은 각도에 아웃리치를 늘립니다.",
      "사용자를 활성화하지 못한 각도는 접습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "creator-scorecard-weekly",
      "onboard-creators"
    ],
    "repeatEvery": 30
  }
];

const roadmapVersion = "20261222-finta-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'finta-growth-strategy-v1';
    const revisionKey = 'finta-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Start a 7-day trial and run the flow a creator would demo: connect an inbox, read the Aurora briefing, find a warm path in Networks and log a follow-up in CRM.",
    "briefKo": "7일 트라이얼로 크리에이터가 시연할 흐름을 직접 돌려봅니다. 받은편지함 연결, 오로라 브리핑, 네트워크 웜패스, CRM 후속 기록까지.",
    "kpi": "Core flows tried: 4 of 4",
    "kpiKo": "핵심 플로우 체험 4/4",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "creator-pass-offer": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write a one-page Creator Pass / Agent Trial offer that states what a creator gets, how long access lasts, what we ask them to test and how guest passes are handed out.",
    "briefKo": "크리에이터가 받는 것, 기간, 테스트 요청 범위, 게스트 패스 배부 방식을 한 장으로 정리합니다.",
    "kpi": "Offer one-pager approved and ready to attach to outreach",
    "kpiKo": "제안서 1장 확정, 아웃리치에 바로 첨부 가능",
    "gate": "Founder signs off on what the Creator Pass includes",
    "gateKo": "창업자가 Creator Pass 제공 범위를 승인",
    "url": "/market-research/opportunities"
  },
  "creator-icp": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define the creator profile we want: AI agents, AI automation, no-code tools, productivity systems, founder workflows, inbox zero and business automation, scored on audience quality, content fit, trust, conversion potential and engagement.",
    "briefKo": "AI 에이전트, AI 자동화, 노코드, 생산성 시스템, 창업자 워크플로우, 인박스 제로, 업무 자동화를 다루는 크리에이터 기준을 잡고 적합도를 점수로 남깁니다.",
    "kpi": "Scored rubric with six criteria used for every prospect",
    "kpiKo": "6개 기준 채점표 완성, 모든 후보에 적용",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "outreach-wave-1": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Send personalized outreach to the first 50 creators, log every send and reply in the Finta pipeline and keep follow-ups on a four-day cadence.",
    "briefKo": "상위 50명에게 개인화 메일을 보내고 Finta 파이프라인에 발송과 회신을 기록한 뒤 4일 간격으로 후속 메일을 보냅니다.",
    "kpi": "50 personalized sends, 20%+ reply rate",
    "kpiKo": "50명 발송, 회신율 20% 이상",
    "gate": "Outreach only after ICP and templates are approved",
    "gateKo": "기준과 템플릿 승인 후에만 발송",
    "url": "/creator-scout"
  },
  "creator-list-100": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build the first list of at least 100 high-fit creators across YouTube, Instagram, TikTok, LinkedIn, X, newsletters and podcasts, and store it in Finta with fit score and contact route.",
    "briefKo": "유튜브, 인스타그램, 틱톡, 링크드인, X, 뉴스레터, 팟캐스트에서 적합 크리에이터 100명 이상을 모아 Finta에 적합도 점수와 연락 경로까지 저장합니다.",
    "kpi": "100+ scored creators in the Finta list",
    "kpiKo": "Finta 리스트에 100명 이상, 점수화 완료",
    "gate": "100 creators loaded before outreach starts",
    "gateKo": "아웃리치 시작 전 100명 적재",
    "url": "/creator-scout"
  },
  "creator-tracker": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a creator pipeline inside Finta with stages for researching, contacted, replied, Creator Pass active, content live and scaled, so relationship tracking stays in one place.",
    "briefKo": "Finta 안에 리서치, 발송, 회신, Creator Pass 활성, 콘텐츠 게시, 확장 단계로 파이프라인을 만들어 관계 이력을 한 곳에 쌓습니다.",
    "kpi": "Pipeline with six stages live in Finta",
    "kpiKo": "6단계 파이프라인 Finta에 구축",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "youtube-channel-scan": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Review recent uploads on AI agent, automation and productivity channels covering OpenClaw, Claude Cowork, Claude Code and similar topics to spot creators whose audience is asking about AI at work.",
    "briefKo": "OpenClaw, Claude Cowork, Claude Code 같은 주제를 다루는 AI 에이전트·자동화·생산성 채널의 최신 업로드를 보고 업무용 AI를 묻는 시청자층을 추려냅니다.",
    "kpi": "40 channels scanned, 15 added to the list",
    "kpiKo": "40개 채널 확인, 15개 리스트 추가",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "outreach-templates": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write three short, personal email templates built around the creator's recent content: a test invitation, a specific demo angle and a follow-up. They must not read like mass mail.",
    "briefKo": "각 크리에이터의 최근 영상에서 출발하는 짧은 메일 3종을 만듭니다. 테스트 제안, 특정 데모 각도, 후속 메일 순이며 대량 메일처럼 보이면 다시 씁니다.",
    "kpi": "Three templates with a personal first-line rule",
    "kpiKo": "템플릿 3종 완성, 첫 문장 개인화 규칙 포함",
    "gate": "First line must mention a specific recent video",
    "gateKo": "첫 문장에 최근 영상 언급 필수",
    "url": "/market-research/channels"
  },
  "creator-scorecard-weekly": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every week, compare views, clicks, signups, activated accounts, connected inbox or calendar rate, Aurora usage, trial-to-paid and payback by creator, and flag what to double down on or stop.",
    "briefKo": "매주 크리에이터별 조회, 클릭, 가입, 활성 계정, 메일·캘린더 연결률, 오로라 사용, 유료 전환, 회수 기간을 비교해 확대할 것과 접을 것을 표시합니다.",
    "kpi": "Weekly scorecard in the team review",
    "kpiKo": "주간 스코어카드 공유",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "creator-landing-pages": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Build a simple landing page for the top creators that mirrors their content angle, with their demo, their tracked link and a direct trial call to action.",
    "briefKo": "상위 크리에이터별로 영상 각도에 맞춘 랜딩 페이지를 만듭니다. 시연 영상, 해당 크리에이터 추적 링크, 트라이얼 버튼을 담습니다.",
    "kpi": "Five creator pages live within two weeks",
    "kpiKo": "2주 안에 크리에이터 페이지 5개 오픈",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "utm-attribution": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create a tracked link per creator with UTM and referral parameters so clicks, signups and paid accounts can be traced back to one creator.",
    "briefKo": "크리에이터마다 UTM과 추천 파라미터가 붙은 링크를 만들어 클릭, 가입, 유료 계정을 크리에이터 단위로 추적합니다.",
    "kpi": "Every active creator has a unique tracked link",
    "kpiKo": "활성 크리에이터 전원 고유 링크 확보",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "onboarding-flow": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Document a repeatable onboarding: how a creator gets Finta access, the walkthrough booking, the talking points, the angles worth testing and what they are free to say or not say.",
    "briefKo": "크리에이터가 Finta 접근 권한을 받는 방법, 시연 일정, 토킹포인트, 시도해 볼 각도, 자유롭게 말해도 되는 범위를 절차서로 만듭니다.",
    "kpi": "One-page onboarding doc used for the first 20 creators",
    "kpiKo": "온보딩 절차서 1장, 첫 20명에게 적용",
    "gate": "No fake review language allowed in any asset",
    "gateKo": "허위 리뷰 문구는 어떤 소재에도 금지",
    "url": "/market-research/opportunities"
  },
  "onboard-creators": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Onboard the first 10 to 20 creators into the Creator Pass: give access, schedule walkthroughs, share talking points and confirm when their authentic content or feedback will land.",
    "briefKo": "첫 크리에이터 10~20명을 Creator Pass로 온보딩합니다. 접근 권한, 시연 일정, 토킹포인트를 전달하고 실제 콘텐츠나 후기가 나오는 시점을 확인합니다.",
    "kpi": "10-20 creators onboarded and 10+ pieces of content live",
    "kpiKo": "10~20명 온보딩, 콘텐츠 10편 이상 게시",
    "gate": "First cohort fully onboarded by day 60",
    "gateKo": "60일차까지 1기 온보딩 완료",
    "url": "/creator-scout"
  },
  "signup-instrument": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Define and log creator funnel events from landing view to paid so we can see activated accounts, connected inbox and calendar rate, Aurora usage and trial-to-paid by creator.",
    "briefKo": "랜딩 조회부터 유료 전환까지 크리에이터 퍼널 이벤트를 정의하고 기록해 크리에이터별 활성 계정, 메일·캘린더 연결률, 오로라 사용, 유료 전환을 봅니다.",
    "kpi": "Click to paid funnel visible per creator",
    "kpiKo": "클릭부터 유료 전환까지 크리에이터별 확인 가능",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "creator-walkthrough": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Record a short product walkthrough along the demo path creators will follow: inbox connect, Today briefing, a Networks warm path and a CRM follow-up.",
    "briefKo": "크리에이터가 따라 할 데모 경로를 짧게 녹화합니다. 받은편지함 연결, 투데이 브리핑, 네트워크 웜패스, CRM 후속 메일 순입니다.",
    "kpi": "One five-minute video with access links",
    "kpiKo": "5분 시연 영상 1편, 접근 링크 포함",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "onboarding-test": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Watch three new creators go through onboarding and signup with no help, note every stall and fix the flow before the next wave.",
    "briefKo": "새 크리에이터 세 명이 도움 없이 온보딩과 가입을 끝내는지 지켜보고 막히는 지점을 고친 뒤 다음 발송을 시작합니다.",
    "kpi": "Three sessions, zero blocking issues left in the flow",
    "kpiKo": "테스트 3회, 핵심 막힘 0건",
    "gate": "Fix blocked issues before the next onboarding wave",
    "gateKo": "다음 온보딩 전 막힘 수정 완료",
    "url": "/market-research/search"
  },
  "affiliate-payouts": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Design the affiliate and creator payout structure: commission, attribution window, payout schedule and who approves payouts.",
    "briefKo": "제휴 수수료율, 귀속 기간, 정산 주기, 정산 승인자를 정해 제휴 프로그램의 뼈대를 만듭니다.",
    "kpi": "Affiliate terms agreed and shared with first creators",
    "kpiKo": "제휴 조건 확정, 첫 크리에이터에 공유",
    "gate": "Founder approves payout rates",
    "gateKo": "창업자가 수수료율 승인",
    "url": "/market-research/opportunities"
  },
  "landing-ab-test": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Test two creator landing offers against the default signup page: one with a Creator Pass trial and one with a specific demo angle. Run for four weeks.",
    "briefKo": "기본 가입 페이지와 크리에이터 랜딩 두 안을 비교합니다. Creator Pass 트라이얼 안과 특정 데모 각도 안을 4주간 돌립니다.",
    "kpi": "Signup to inbox-connected lift vs control",
    "kpiKo": "가입→메일 연결 전환율 상승폭",
    "gate": "At least 200 visitors per arm before reading results",
    "gateKo": "각 안 200명 이상 모인 뒤 결과 판단",
    "url": "/market-research/competitors"
  },
  "creator-ads": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn the best-performing creator demos into short ads and landing page copy, with the creator's written permission and a tracked link.",
    "briefKo": "반응이 좋은 크리에이터 시연을 짧은 광고와 랜딩 문구로 재가공합니다. 크리에이터 서면 동의와 추적 링크를 붙입니다.",
    "kpi": "Three ad variants live from creator demos",
    "kpiKo": "광고 소재 3종 게재",
    "gate": "Written creator permission before any ad use",
    "gateKo": "광고 사용 전 크리에이터 서면 동의",
    "url": "/market-research/channels"
  },
  "scale-review": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Every month, pick the creators, content angles and offers that drive real customer growth, and move budget, outreach capacity and affiliate terms behind them.",
    "briefKo": "매달 실제 고객 성장을 만드는 크리에이터, 콘텐츠 각도, 제안을 골라 예산과 아웃리치 역량, 제휴 조건을 그쪽으로 몹니다.",
    "kpi": "CAC and payback period by creator within target",
    "kpiKo": "크리에이터별 CAC·회수 기간 목표 내 유지",
    "gate": "Scale only angles with positive payback",
    "gateKo": "회수 기간이 양수인 각도만 확대",
    "url": "/market-research/opportunities"
  }
};
