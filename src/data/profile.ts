// Site wording. It started from resume/resume_build/sections/ and now follows the v0.7 resume
// (resume/resume_build/versions/writing_guide_sample/resume_draft.md); it may be reworded freely for the site.
// The phone number stays off the public site, and so does any PDF that carries it.

export const profile = {
	name: '김용훈',
	role: 'Python Backend Developer',
	headline: '김용훈 · Python 백엔드 개발자',
	summary:
		'생성 파이프라인, 결제, 장비 통신처럼 장애가 곧 비용이 되는 백엔드를 설계하고 운영합니다. 출시한 뒤에는 함께 설계한 지표로 결과를 확인합니다.',
	// Scale of what this person has run. Results live on the project rows, so none repeat here.
	scale: [
		{ value: '6년', label: '백엔드 3년 · 보안 컨설팅 3년' },
		{ value: '월 30만 건', label: 'Genvas 이미지 생성' },
		{ value: '2만 명', label: 'Tynt 누적 가입 · 백엔드 단독' },
		{ value: '800여 대', label: '에너닷 원격 운영 장비' },
	],
	principles: [
		{
			title: '운영할 사람 수와 데이터 규모에 맞춰 고릅니다',
			body: '백엔드 2명이던 Genvas는 세 스택을 FastAPI 하나로 모았고, 혼자 맡은 Tynt는 서비스를 나누지 않고 모듈 경계로만 도메인을 나눴습니다. 레시피 11만 행에는 별도 검색 클러스터 대신 PostgreSQL 인덱스를, 백엔드 2명이 저사양 서버에서 운영할 장비 명령 큐에는 Kafka·RabbitMQ 대신 Redis를 골랐습니다.',
			links: [
				{ label: 'Genvas · 검색 방식', href: '/projects/genvas/#genvas-recipe-search' },
				{ label: 'Tynt · 서비스 구조', href: '/projects/tynt/#tynt-single-service' },
				{ label: '에너닷 · 메시지 큐', href: '/projects/enerdot/#enerdot-message-queue' },
			],
		},
		{
			title: '실패 지점을 남기고, 되돌릴 길부터 만듭니다',
			body: 'Genvas 백엔드를 FastAPI로 옮길 때 전면 재작성 대신 도메인 단위 6단계 점진 이전을 택하고, 단계마다 라우팅만 되돌리는 롤백 경로를 먼저 마련했습니다. 생성 파이프라인은 최종 상태만 덮어쓰던 구조를 단계별 상태 이력으로 바꿔 어느 단계에서 왜 실패했는지 남게 했습니다.',
			links: [
				{ label: 'Genvas · 단일 스택 전환', href: '/projects/genvas/#genvas-single-stack' },
				{ label: 'Genvas · 모델 장애', href: '/projects/genvas/#genvas-model-outage' },
			],
		},
		{
			title: '요구를 기능이 아니라 정책과 지표로 다시 읽습니다',
			body: '쿠폰 요청은 가입·첫 결제 자동 지급까지 운영에서 설정하는 쿠폰 정책으로, 포인트 요청은 리텐션을 위한 일·주·월 출석 마일스톤 보상으로 넓혔습니다. 기능과 함께 측정할 퍼널을 설계하고, Tynt에서는 그 퍼널로 찾은 스크롤 이탈 가설로 기획·마케팅과 랜딩을 개편해 가입 전환율을 약 1.5배로 올렸습니다.',
			links: [
				{ label: 'Genvas · 출석 보상', href: '/projects/genvas/#리텐션을-위해-포인트-지급-요청을-일주월-출석-마일스톤-보상으로-설계' },
				{ label: 'Tynt · 쿠폰 정책', href: '/projects/tynt/#쿠폰-정책발급-방식지급-조건적용-가격을-운영에서-설정하는-쿠폰-구조-설계' },
				{ label: 'Tynt · 데이터 분석', href: '/projects/tynt/#행동유입-데이터ga4gtmclarity로-광고-유입-대비-스크롤-이탈-가설을-수립' },
			],
		},
		{
			title: '팀 규칙은 검증 단계로 강제합니다',
			body: '프롬프트로 전한 규칙이 긴 세션에서 지켜지지 않아, 작업 시작·실행 직전·종료 시점에 게이트를 두는 AI Agent 개발 환경을 만들었습니다. 보호 브랜치 force-push 0건, 요청 누락으로 재작업하던 세션은 약 1/4로 줄었고, 백엔드 2명이 검증한 뒤 개발팀 5명으로 넓혔습니다.',
			links: [{ label: 'AI Agent · 규칙 게이트', href: '/projects/ai-agent-workflow/#ai-agent-rule-gates' }],
		},
		{
			title: '보안은 설계 단계에서 다룹니다',
			body: '3년간 웹·모바일 모의해킹과 인증 컨설팅을 하며 인증·인가 우회가 어디서 생기는지 봐 왔습니다. 그래서 권한과 토큰은 설계 단계에서 정합니다. Tynt 배치 조회는 권한 없는 ID도 \'없음\'으로 돌려줘 남의 자산이 있는지조차 드러내지 않고, Genvas는 리프레시 토큰을 해시로만 저장하고 회전 이력을 토큰 패밀리로 묶어 추적합니다.',
			links: [
				{ label: 'Tynt · 상태 조회', href: '/projects/tynt/#사진--프로필-생성-파이프라인을-fastapicelery-비동기-단계배경-제거--캐릭터-시트--레이아웃-보정로-설계구축' },
				{ label: 'Genvas · 인증', href: '/projects/genvas/#계정과-로그인-수단을-분리해-한-계정에-이메일oauth-로그인을-함께-연결' },
			],
		},
	],
	email: 'mirue104@gmail.com',
	github: 'https://github.com/Jena-K',
	// Phone-free print of the v0.7 resume, kept in public/.
	resume: '/kim-yonghun-resume.pdf',
	experience: [
		{
			company: '라이언로켓',
			role: 'Backend Developer',
			period: '2025.08 ~ 2026.05',
			duration: '10개월',
			team: 'Genvas 백엔드 2명 · Tynt 백엔드 단독',
			about: 'AI 미디어 생성 SaaS — 웹툰 제작 플랫폼 Genvas, AI 프로필 앱 Tynt',
			work: [
				'Go·Django·FastAPI 세 스택으로 나뉜 백엔드를 6단계로 FastAPI 하나로 전환하고 인프라 통합, 배포 주기 약 2주 → 1주 · AWS 비용 약 70% 절감',
				'신규 서비스 Tynt의 백엔드를 기술 선정부터 출시·운영까지 단독으로 맡아 약 3개월 만에 웹·iOS·Android 동시 출시, 누적 가입 약 2만 명',
				'AI 이미지 생성 파이프라인 설계·운영, 모델별 큐 분리로 생성 실패율 약 10% → 1%대',
				'결제·크레딧·쿠폰 도메인 설계, 결제 데이터의 메인 DB 통합 이관',
				'백엔드 코드 리뷰 기준·장애 대응 절차·신규 입사자 온보딩 문서 수립',
				'AI Agent 개발 워크플로 설계, 백엔드 2명이 검증한 뒤 개발팀 5명으로 확대',
			],
			projects: ['genvas', 'tynt', 'ai-agent-workflow'],
		},
		{
			company: '에너닷',
			role: 'System / Backend Developer',
			period: '2024.05 ~ 2025.01',
			duration: '9개월',
			team: '백엔드 2명',
			about: '소규모 친환경 발전소 약 500곳을 묶어 전력 거래를 중개하는 가상발전소(VPP) 서비스',
			work: [
				'발전소 장비 통신 아키텍처 설계·기술 선정, 장비 데이터 수집 서버 운영',
				'신규 벤더 장비 연동 표준과 메시지 규격 문서 수립, 신규 벤더 연동 약 2주 → 3일',
				'장비 원격 제어·일괄 작업 자동화로 원격 접속 라이선스 비용 약 80% 절감, 운영 통합 백오피스 구축',
				'보안 컨설팅 경험을 살려 장비 IoT 보안인증 취득',
				'운영 담당과 장비 장애 알림·현장 대응 절차 수립',
			],
			projects: ['enerdot'],
		},
		{
			company: '솔로몬텍',
			role: 'Platform Backend Developer',
			period: '2022.03 ~ 2023.04',
			duration: '1년 2개월',
			about: 'CRM 구축 컨설팅 기업(임직원 550명) — 현대자동차 북미 법인 통합 CRM 구축 프로젝트(딜러 800여 곳 · 고객 2,000만+ 건)',
			work: [
				'딜러·판매·정비 시스템에 흩어진 고객 정보 2,000만+ 건의 통합 DB 설계·구축',
				'Salesforce·Oracle·PostgreSQL 간 고객 데이터 연동 API 설계, 현지 IT·Salesforce 파트너와 연동 명세 관리',
				'스키마 변경 없이 고객 속성을 늘리는 데이터 모델(EAV) 설계로 스키마 변경 요청 주당 30 → 5건',
				'DB 로직 코드 리뷰 체계 수립, 주요 Stored Procedure 평균 실행 시간 약 30초 → 2초 이내',
			],
			projects: [],
		},
		{
			company: '에스케이쉴더스 · 오렌지씨큐리티 · 이노시큐리티',
			role: '모의해킹 / 보안 컨설턴트',
			period: '2019.03 ~ 2022.01',
			duration: '2년 11개월',
			about: '금융·공공·커머스 고객사 약 30곳 대상 모의해킹·취약점 진단·인증 컨설팅',
			work: [
				'웹·모바일 서비스 모의해킹, 인증·인가·세션 취약점 중심 진단과 개발팀 개선 가이드 작성',
				'반복 점검 항목을 Python 자동화 도구로 만들어 팀 표준 점검 도구로 배포',
				'개발팀 조치 결과 재진단, 반복되는 취약점 유형별 시큐어 코딩 가이드 정리',
				'서버·DB·네트워크 인프라 취약점 진단, ISMS·ISO27001 인증 심사 대응',
			],
			projects: [],
		},
	],
	skills: [
		{
			area: 'Backend',
			items: 'Python, FastAPI, Django/DRF, SQLAlchemy·Alembic, Celery, Clean Architecture·DDD, 외부 생성 모델 연동(Grok·Nano Banana·Replicate·Fal)',
			project: 'genvas',
		},
		{ area: 'Data', items: 'PostgreSQL, Oracle, Redis, MQTT — 스키마 설계, 대량 데이터 이관, 쿼리·인덱스 튜닝', project: 'genvas' },
		{ area: 'Infra / DevOps', items: 'AWS(ECS·EKS·RDS·S3·CloudFront), Terraform, Docker, GitHub Actions, Sentry·Grafana, pytest·Playwright' },
		{ area: 'AI 개발 워크플로', items: 'Claude Code(skill·hook·subagent), 멀티 에이전트 오케스트레이션, git worktree', project: 'ai-agent-workflow' },
		{ area: 'Analytics', items: 'GA4, GTM, Clarity', project: 'tynt' },
		{ area: 'Security', items: '인증·인가 설계, 시큐어 코딩, 모의해킹·취약점 진단, ISMS·ISO27001' },
		{ area: 'Frontend (협업 수준)', items: 'React, Vue 3, Flutter' },
	],
};
