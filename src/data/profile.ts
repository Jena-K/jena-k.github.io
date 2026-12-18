// Site wording. It started from resume/resume_build/sections/ and now follows the v0.7 resume
// (resume/resume_build/versions/writing_guide_sample/resume_draft.md); it may be reworded freely for the site.
// The phone number stays off the public site, and so does any PDF that carries it.

export const profile = {
	name: '김용훈',
	role: 'Python Backend Developer',
	headline: '김용훈 · Python 백엔드 개발자',
	summary:
		'생성 파이프라인, 결제, 장비 통신 백엔드를 설계하고 운영합니다. 셋 다 장애가 나면 바로 비용이 되는 시스템입니다. 구조는 맡을 사람 수와 데이터 규모에 맞춰 고르고, 출시한 뒤에는 직접 설계한 지표로 결과를 확인합니다.',
	// Scale of what this person has run. Results live on the project rows, so none repeat here.
	scale: [
		{ value: '6년', label: '백엔드 3년 · 보안 컨설팅 3년' },
		{ value: '월 30만 건', label: 'Genvas 이미지 생성' },
		{ value: '2만 명', label: 'Tynt 누적 가입 · 백엔드 단독' },
		{ value: '800여 대', label: '에너닷 원격 운영 장비' },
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
