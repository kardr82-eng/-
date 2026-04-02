export interface Project {
  id: string;
  title: string;
  category: 'sculpture' | 'architecture' | 'interior';
  imageUrl: string;
  description: string;
  year: string;
}

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: '빛의 흐름 (Flow of Light)',
    category: 'sculpture',
    imageUrl: 'https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&q=80&w=800',
    description: '스테인리스 스틸의 반사를 이용한 도심 조형물.',
    year: '2023'
  },
  {
    id: '2',
    title: '강철의 숲 (Steel Forest)',
    category: 'architecture',
    imageUrl: 'https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=800',
    description: '구조적 미학을 강조한 대형 건축 구조물.',
    year: '2022'
  },
  {
    id: '3',
    title: '황금빛 물결 (Golden Wave)',
    category: 'interior',
    imageUrl: 'https://images.unsplash.com/photo-1533035353720-f1c6a75cd8ab?auto=format&fit=crop&q=80&w=800',
    description: '황동 소재를 활용한 럭셔리 호텔 로비 인테리어.',
    year: '2024'
  },
  {
    id: '4',
    title: '시간의 궤적 (Trajectory of Time)',
    category: 'sculpture',
    imageUrl: 'https://images.unsplash.com/photo-1569336415962-a4bd4f79c3f2?auto=format&fit=crop&q=80&w=800',
    description: '시간의 흐름을 형상화한 금속 조형물.',
    year: '2023'
  },
  {
    id: '5',
    title: '미니멀리즘 게이트',
    category: 'architecture',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
    description: '절제된 미학의 기업 사옥 정문 설계.',
    year: '2021'
  },
  {
    id: '6',
    title: '인더스트리얼 월',
    category: 'interior',
    imageUrl: 'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=800',
    description: '거친 질감의 금속판을 활용한 아트월.',
    year: '2024'
  }
];
