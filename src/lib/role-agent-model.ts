type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "scout",
    "name": [
      "Creator prospecting sprint",
      "크리에이터 발굴 스프린트"
    ],
    "steps": [
      "Search YouTube, X, TikTok and newsletters for AI productivity and agent creators, score each one on audience quality, content fit, trust and conversion potential, and log them in Finta.",
      "유튜브, X, 틱톡, 뉴스레터에서 AI 생산성·에이전트 크리에이터를 찾아 시청자 품질, 콘텐츠 적합도, 신뢰, 전환 가능성으로 점수화해 Finta에 기록한다."
    ],
    "measurement": [
      "New scored creators added per week and the share rated high-fit",
      "주당 새로 점수화한 크리에이터 수와 고적합 비율"
    ],
    "channels": [
      "youtube",
      "x",
      "docs"
    ]
  },
  {
    "id": "outreach",
    "name": [
      "Outreach and reply loop",
      "아웃리치·회신 루프"
    ],
    "steps": [
      "Send a personalized first mail tied to the creator's recent video, log it in the Finta pipeline, pitch the Creator Pass or Agent Trial and follow up on a four-day cadence.",
      "최근 영상에 맞춘 개인화 첫 메일을 보내고 Finta 파이프라인에 기록하며 Creator Pass나 Agent Trial을 제안한 뒤 4일 간격으로 후속 연락한다."
    ],
    "measurement": [
      "Reply rate, Creator Pass activations and first-content rate per 50 sends",
      "50건 발송당 회신율, Creator Pass 활성화, 첫 콘텐츠 게시율"
    ],
    "channels": [
      "gmail",
      "product",
      "slack"
    ]
  },
  {
    "id": "onboarding",
    "name": [
      "Creator Pass onboarding",
      "크리에이터 패스 온보딩"
    ],
    "steps": [
      "Give each accepted creator access, book the walkthrough, share talking points and demo angles, and track their honest content and feedback until it goes live.",
      "수락한 크리에이터에게 접근 권한, 시연 일정, 토킹포인트와 데모 각도를 전달하고 솔직한 콘텐츠와 피드백이 게시될 때까지 추적한다."
    ],
    "measurement": [
      "Share of onboarded creators who publish within 14 days and connected inbox rate",
      "온보딩 크리에이터의 14일 내 게시 비율과 받은편지함 연결률"
    ],
    "channels": [
      "product",
      "docs",
      "video"
    ]
  },
  {
    "id": "campaign",
    "name": [
      "Creator campaign ops",
      "크리에이터 캠페인 운영"
    ],
    "steps": [
      "Pair each campaign with a creator landing page, tracked link and one test offer, then compare it with the default signup page and the default trial.",
      "캠페인마다 크리에이터 랜딩 페이지, 추적 링크, 테스트 제안을 붙여 기본 가입 페이지와 기본 트라이얼에 비교한다."
    ],
    "measurement": [
      "Landing to signup, signup to inbox connected and trial-to-paid by creator page",
      "크리에이터 페이지별 랜딩→가입, 가입→메일 연결, 트라이얼→유료 전환"
    ],
    "channels": [
      "webflow",
      "analytics",
      "docs"
    ]
  },
  {
    "id": "performance",
    "name": [
      "Creator performance review",
      "크리에이터 성과 리뷰"
    ],
    "steps": [
      "Recalculate every creator on views, clicks, signups, activated accounts, connected inbox rate, Aurora usage, trial-to-paid, revenue, payout, CAC and payback, then move budget and outreach capacity to the winners.",
      "크리에이터마다 조회, 클릭, 가입, 활성 계정, 메일 연결률, 오로라 사용, 유료 전환, 매출, 정산, CAC, 회수 기간을 다시 계산해 예산과 아웃리치를 성과가 나는 쪽으로 옮긴다."
    ],
    "measurement": [
      "Weekly creator scorecard and monthly payback review",
      "주간 크리에이터 스코어카드와 월간 회수 기간 리뷰"
    ],
    "channels": [
      "analytics",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "onboarding",
  "creator-pass-offer": "onboarding",
  "creator-icp": "scout",
  "creator-list-100": "scout",
  "creator-tracker": "outreach",
  "outreach-templates": "outreach",
  "outreach-wave-1": "outreach",
  "youtube-channel-scan": "scout",
  "creator-scorecard-weekly": "performance",
  "creator-landing-pages": "campaign",
  "utm-attribution": "performance",
  "onboarding-flow": "onboarding",
  "onboard-creators": "onboarding",
  "signup-instrument": "performance",
  "creator-walkthrough": "onboarding",
  "onboarding-test": "onboarding",
  "affiliate-payouts": "performance",
  "landing-ab-test": "campaign",
  "creator-ads": "campaign",
  "scale-review": "performance"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
