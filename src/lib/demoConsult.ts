import type { AiConsultResult, ClinicSlug } from '../types/navigation';

// 정적 호스팅(GitHub Pages)용 데모 응답. 서버/API 키 없이 AI 상담 화면을 시연합니다.
const DISCLAIMER =
  '정확한 진단은 내원 상담이 필요합니다. 본 AI 안내는 일반적인 피부과 정보 제공 목적이며, 피부과 전문의의 3D 정밀 진단 후 개인 피부 상태에 맞는 시술 계획이 확정됩니다.';

type Rec = AiConsultResult['recommendations'][number];

const REC: Record<ClinicSlug, Rec> = {
  lifting: {
    clinicSlug: 'lifting',
    clinicName: '리프팅 클리닉',
    treatmentName: '울쎄라 프라임',
    reason: '근막층(SMAS)까지 집속 초음파 에너지를 전달해 처진 윤곽을 끌어올리는 데 도움이 될 수 있습니다.',
    expectedBenefit: '근막층 탄력 개선 · 턱선 정돈',
  },
  skinbooster: {
    clinicSlug: 'skinbooster',
    clinicName: '스킨부스터·재생 클리닉',
    treatmentName: '리쥬란 힐러',
    reason: '피부 장벽과 진피 재생을 도와 건조함과 잔주름, 탄력 저하 개선을 기대할 수 있습니다.',
    expectedBenefit: '속건조 개선 · 피부결 회복',
  },
  pigment: {
    clinicSlug: 'pigment',
    clinicName: '색소·미백 클리닉',
    treatmentName: '피코슈어 프로',
    reason: '짧은 피코초 파장으로 색소를 잘게 분해해 기미·잡티 개선에 도움이 될 수 있습니다.',
    expectedBenefit: '색소 옅어짐 · 톤 균일화',
  },
  'acne-scar': {
    clinicSlug: 'acne-scar',
    clinicName: '여드름·흉터 클리닉',
    treatmentName: '포텐자',
    reason: '마이크로니들 고주파로 진피 재생을 유도해 패인 흉터와 모공 개선을 기대할 수 있습니다.',
    expectedBenefit: '흉터 깊이 완화 · 모공 축소',
  },
  petit: {
    clinicSlug: 'petit',
    clinicName: '보톡스·필러 클리닉',
    treatmentName: '제오민 프리미엄 보톡스',
    reason: '표정 근육의 과도한 움직임을 완화해 주름과 각진 윤곽 개선에 도움이 될 수 있습니다.',
    expectedBenefit: '주름 완화 · 윤곽 정리',
  },
  'laser-body': {
    clinicSlug: 'laser-body',
    clinicName: '레이저 제모·바디 클리닉',
    treatmentName: '젠틀맥스 프로 플러스',
    reason: '모낭에 선택적으로 열을 전달해 반복되는 털 관리 부담을 줄이는 데 도움이 될 수 있습니다.',
    expectedBenefit: '매끈한 피부결 · 관리 시간 단축',
  },
};

const RULES: { keys: string[]; slugs: ClinicSlug[]; title: string; summary: string; tips: string[] }[] = [
  {
    keys: ['기미', '잡티', '색소', '주근깨', '미백', '칙칙', '톤', '홍조'],
    slugs: ['pigment', 'skinbooster'],
    title: '표피·진피 색소 침착 가능성',
    summary: '자외선과 호르몬 변화로 멜라닌이 과도하게 쌓였을 가능성이 있습니다. 색소의 깊이에 따라 접근 방법이 달라질 수 있어 정밀 분석이 도움이 됩니다.',
    tips: ['외출 30분 전 자외선 차단제를 충분히 바르고 2~3시간마다 덧발라 주세요.', '각질 제거는 주 1회 이하로 줄여 피부 자극을 최소화해 주세요.'],
  },
  {
    keys: ['처짐', '처져', '턱선', '탄력', '리프팅', '이중턱', '팔자', '무너'],
    slugs: ['lifting', 'skinbooster'],
    title: '진피층 탄력 저하 및 하안면 처짐 가능성',
    summary: '콜라겐 감소와 근막층 이완으로 윤곽선이 흐려졌을 가능성이 있습니다. 처짐의 정도와 층위에 맞는 에너지 시술 조합을 고려해 볼 수 있습니다.',
    tips: ['고개를 숙이고 화면을 보는 시간을 줄여 목·턱 라인 부담을 덜어 주세요.', '보습과 자외선 차단으로 콜라겐 손실 속도를 늦춰 주세요.'],
  },
  {
    keys: ['여드름', '흉터', '모공', '패여', '트러블', '피지'],
    slugs: ['acne-scar', 'skinbooster'],
    title: '여드름 후 진피 손상 및 위축성 흉터 가능성',
    summary: '염증이 반복되며 진피가 손상되어 패인 흉터와 넓은 모공이 남았을 가능성이 있습니다. 흉터 형태에 따라 재생 시술을 단계적으로 조합할 수 있습니다.',
    tips: ['트러블을 손으로 짜지 말고 진정 위주의 관리를 해 주세요.', '논코메도제닉 제품 위주로 스킨케어를 단순화해 주세요.'],
  },
  {
    keys: ['주름', '사각턱', '보톡스', '필러', '볼륨', '꺼짐', '입술'],
    slugs: ['petit', 'skinbooster'],
    title: '표정 주름 및 볼륨 감소 가능성',
    summary: '반복적인 표정 근육 사용과 지방·콜라겐 감소로 주름과 꺼짐이 생겼을 가능성이 있습니다. 부위별 원인에 맞춘 쁘띠 시술을 고려해 볼 수 있습니다.',
    tips: ['찡그리거나 눈을 비비는 습관을 줄여 주세요.', '충분한 수분 섭취와 보습으로 잔주름이 깊어지는 것을 늦춰 주세요.'],
  },
  {
    keys: ['제모', '털', '셀룰라이트', '바디', '팔뚝', '복부', '지방'],
    slugs: ['laser-body', 'lifting'],
    title: '바디 라인 및 체모 관리 고민',
    summary: '부위별 모낭 상태와 피하지방 분포에 따라 체감 효과가 달라질 수 있습니다. 목표에 맞는 레이저·고주파 장비 조합을 고려해 볼 수 있습니다.',
    tips: ['시술 전 2주간은 왁싱·족집게 제모를 피해 주세요.', '규칙적인 유산소 운동과 보습으로 피부 탄력을 함께 관리해 주세요.'],
  },
];

const DEFAULT_RULE = {
  slugs: ['skinbooster', 'lifting'] as ClinicSlug[],
  title: '피부 장벽 약화 및 수분·탄력 저하 가능성',
  summary: '건조한 환경과 생활 습관으로 피부 장벽이 약해지고 진피 수분이 줄었을 가능성이 있습니다. 재생 위주의 스킨부스터와 탄력 관리를 함께 고려해 볼 수 있습니다.',
  tips: ['세안 직후 3분 안에 보습제를 발라 수분 손실을 막아 주세요.', '실내 습도를 40~60%로 유지해 주세요.'],
};

export function demoConsult(query: string): Promise<AiConsultResult> {
  const rule = RULES.find((r) => r.keys.some((k) => query.includes(k))) ?? DEFAULT_RULE;
  const result: AiConsultResult = {
    suspectedConcern: { title: rule.title, summary: rule.summary, careTips: rule.tips },
    recommendations: rule.slugs.map((s) => REC[s]),
    disclaimer: DISCLAIMER,
  };
  return new Promise((resolve) => setTimeout(() => resolve(result), 1200));
}
