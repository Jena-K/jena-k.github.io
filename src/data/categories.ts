// Blog categories, in menu order. One per note; topics stay as finer tags.
export const categoryIds = ['architecture', 'operations', 'ai-agent', 'performance'] as const;

export type Category = (typeof categoryIds)[number];

export const categoryInfo: Record<Category, { name: string; description: string }> = {
	architecture: { name: '설계', description: '구조를 고른 이유와 버린 대안' },
	operations: { name: '운영 · 장애', description: '장애 대응과 그 뒤에 바꾼 구조' },
	'ai-agent': { name: 'AI Agent', description: '에이전트 워크플로를 팀에 들인 기록' },
	performance: { name: '성능', description: '측정하고 줄인 것들' },
};
