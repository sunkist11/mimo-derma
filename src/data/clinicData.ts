import type { ClinicSlug } from '../types/navigation';

export const CLINIC_INFO = {
  name: '미모최강피부과의원',
  shortName: '미모최강피부과',
  brandEn: 'MIMOCHOEGANG DERMATOLOGY',
  brandShortEn: 'MIMOCHOEGANG',
  foundedYear: 2025,
  phone: '02-000-0000',
  hours: {
    weekday: '평일 10:00 ~ 20:00',
    saturday: '토요일 10:00 ~ 16:00',
    lunch: '점심시간 13:00 ~ 14:00',
    closed: '일요일·공휴일 휴진',
  },
  businessNumber: '211-88-20250',
  representative: '김도윤',
};

export const IMAGES = {
  heroDiagnostic: `${import.meta.env.BASE_URL}src/assets/images/hero_skin_diagnostic_1797226716690.jpg`,
  heroCollagen: `${import.meta.env.BASE_URL}src/assets/images/hero_collagen_macro_1797226719138.jpg`,
  heroInterior: `${import.meta.env.BASE_URL}src/assets/images/hero_clinic_interior_1797226719423.jpg`,
  clinicLifting: `${import.meta.env.BASE_URL}src/assets/images/clinic_lifting_vertical_1797226721215.jpg`,
  clinicPigment: `${import.meta.env.BASE_URL}src/assets/images/clinic_pigment_vertical_1797226722602.jpg`,
  clinicRegen: `${import.meta.env.BASE_URL}src/assets/images/clinic_regenerative_vertical_1797226722041.jpg`,
};

export interface HeroSlide {
  id: number;
  line1: string;
  line2: string;
  eyebrow: string;
  description: string;
  image: string;
  imagePosition?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    line1: 'AI 피부진단',
    line2: '3D 스킨 분석',
    eyebrow: CLINIC_INFO.brandEn,
    description:
      '피부의 시간을 거스르는 방향, 결국 오래 함께 아름답기를 바라는 우리의 마음입니다.',
    image: IMAGES.heroDiagnostic,
    imagePosition: 'center center',
  },
  {
    id: 2,
    line1: '빠른 결과보다',
    line2: '바른 피부를 만듭니다.',
    eyebrow: CLINIC_INFO.brandEn,
    description:
      '일시적인 변화가 아닌 진피층의 건강한 자생력을 회복하는 정직한 의학을 실천합니다.',
    image: IMAGES.heroCollagen,
    imagePosition: 'center center',
  },
  {
    id: 3,
    line1: '정품·정량',
    line2: '실명제 시술',
    eyebrow: CLINIC_INFO.brandEn,
    description:
      '모든 레이저 팁과 스킨부스터는 고객 앞에서 직접 개봉하고 인증 스티커로 투명하게 확인합니다.',
    image: IMAGES.heroInterior,
    imagePosition: 'center center',
  },
  {
    id: 4,
    line1: '1:1 원장',
    line2: '전담 진료',
    eyebrow: CLINIC_INFO.brandEn,
    description:
      '상담부터 시술 설계, 경과 케어까지 피부과 전문의가 전 과정을 책임지고 함께합니다.',
    image: IMAGES.clinicLifting,
    imagePosition: 'center 25%',
  },
];

export interface TreatmentProgram {
  name: string;
  enName: string;
  summary: string;
  duration: string;
  recommendedFor: string;
}

export interface ClinicSpecialty {
  slug: ClinicSlug;
  enName: string;
  shortEn: string;
  krName: string;
  gnbLabel: string;
  oneLiner: string;
  heroSummary: string;
  image: string;
  subItems: string[];
  programs: TreatmentProgram[];
  targetList: string[];
  process: { step: string; title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

export const CLINIC_SPECIALTIES: ClinicSpecialty[] = [
  {
    slug: 'lifting',
    enName: 'Lifting Clinic',
    shortEn: 'Lifting Clinic',
    krName: '리프팅 클리닉',
    gnbLabel: '리프팅',
    oneLiner: '처짐은 하루아침에 오지 않습니다. 층별로 정확하게 당겨 올립니다.',
    heroSummary:
      '초음파 영상으로 SMAS 근막층과 진피 두께를 실시간 확인하며, 개인의 얼굴 골격과 지방 분포에 맞춘 다층 커스텀 리프팅을 설계합니다.',
    image: IMAGES.clinicLifting,
    subItems: ['울쎄라 프라임', '써마지 FLX', '티타늄 리프팅', '온다 리프팅', '인모드 FX'],
    programs: [
      {
        name: '울쎄라 프라임 커스텀',
        enName: 'Ulthera Prime',
        summary: '실시간 딥씨(DeepSEE) 초음파 영상으로 1.5mm~4.5mm 근막층까지 정밀 타겟팅하여 무너진 턱선과 심부볼을 당겨 올립니다.',
        duration: '약 40~60분',
        recommendedFor: '이중턱, 처진 볼살, 흐려진 윤곽선',
      },
      {
        name: '써마지 FLX 타이트닝',
        enName: 'Thermage FLX',
        summary: '고주파 열에너지로 진피층 콜라겐 수축과 재생을 유도해 잔주름과 모공, 피부 탄력을 쫀쫀하게 개선합니다.',
        duration: '약 50분',
        recommendedFor: '얇고 힘없는 피부, 눈가·입가 잔주름',
      },
      {
        name: '티타늄 3파장 리프팅',
        enName: 'Titanium Lifting',
        summary: '755nm·810nm·1064nm 세 가지 파장을 동시에 조사하여 즉각적인 브라이트닝과 리프팅, 타이트닝을 통증 적게 완성합니다.',
        duration: '약 30분',
        recommendedFor: '중요한 일정 직전, 다운타임 없는 탄력 케어',
      },
    ],
    targetList: [
      '턱선이 무너지고 이중턱·심부볼이 도드라져 보이는 분',
      '볼 패임 걱정 없이 탄력만 자연스럽게 끌어올리고 싶은 분',
      '정품 팁 인증과 원장 직접 시술로 안전한 고강도 리프팅을 원하는 분',
    ],
    process: [
      { step: '01', title: '3D 스킨·윤곽 정밀 진단', detail: '피부 두께, 처짐 벡터, 좌우 비대칭 데이터를 수치화합니다.' },
      { step: '02', title: '전문의 1:1 샷 디자인', detail: '얼굴 부위별 에너지 강도와 깊이를 맞춤 설계합니다.' },
      { step: '03', title: '정품 팁 개봉 및 시술', detail: '고객 앞에서 새 정품 팁을 개봉하고 통증 최소화 프로토콜로 진행합니다.' },
      { step: '04', title: '진정 재생 애프터케어', detail: 'LDM 초음파 진정과 콜라겐 팩으로 붓기와 열감을 빠르게 완화합니다.' },
    ],
    faqs: [
      {
        q: '울쎄라와 써마지 중 어떤 시술이 저에게 맞나요?',
        a: '피부 처짐과 윤곽 정돈이 우선이라면 초음파 리프팅(울쎄라), 피부결 탄력과 잔주름 개선이 우선이라면 고주파 타이트닝(써마지)을 권장하며, 복합 노화에는 두 시술을 병행하는 울써마지 프로토콜이 효과적입니다.',
      },
      {
        q: '시술 후 바로 일상생활이 가능한가요?',
        a: '대부분 시술 직후 가벼운 붉은기 외에는 표시가 거의 없어 바로 세안과 메이크업, 일상 복귀가 가능합니다.',
      },
    ],
  },
  {
    slug: 'skinbooster',
    enName: 'Skin Booster',
    shortEn: 'Skin Booster',
    krName: '스킨부스터 클리닉',
    gnbLabel: '스킨부스터·재생',
    oneLiner: '피부 속부터 채워야 오래갑니다. 콜라겐 재생을 설계합니다.',
    heroSummary:
      '단순한 겉보습이 아닌 진피 환경 자체를 복원합니다. PN, PDLLA, CaHA, 엑소좀 등 검증된 바이오 성분을 피부 두께에 맞는 깊이로 균일하게 전달합니다.',
    image: IMAGES.heroCollagen,
    subItems: ['리쥬란 힐러', '쥬베룩 볼륨', '엑소좀 스킨부스터', '레디어스 콜라겐', '스킨바이브'],
    programs: [
      {
        name: '리쥬란 힐러 & HB 플러스',
        enName: 'Rejuran Healer',
        summary: '생체 적합성 폴리뉴클레오타이드(PN) 성분이 얇아진 피부 장벽을 두껍고 건강하게 회복시켜 속광과 유수분 밸런스를 되찾습니다.',
        duration: '약 30분',
        recommendedFor: '속건조, 예민해진 장벽, 잦은 홍조',
      },
      {
        name: '쥬베룩 & 쥬베룩 볼륨',
        enName: 'Juvelook PDLLA',
        summary: '자가 콜라겐 생성을 촉진하는 생분해성 고분자와 히알루론산 복합체로 모공, 잔주름, 꺼진 볼륨을 자연스럽게 채웁니다.',
        duration: '약 35분',
        recommendedFor: '늘어진 모공, 패인 여드름 자국, 자연스러운 볼륨',
      },
      {
        name: '레디어스 자가 콜라겐 부스터',
        enName: 'Radiesse CaHA',
        summary: '미네랄 기반 CaHA 성분이 섬유아세포를 자극해 1형·3형 콜라겐과 엘라스틴 생성을 장기적으로 촉진합니다.',
        duration: '약 40분',
        recommendedFor: '탄력 저하, 목주름, 얇아진 하안면 피부',
      },
    ],
    targetList: [
      '화장이 들뜨고 오후만 되면 속당김과 건조함이 심한 분',
      '인위적인 필러보다 본인의 콜라겐 재생을 통한 탄력을 원하는 분',
      '반복되는 피부 시술로 예민해진 피부 장벽을 근본적으로 회복하고 싶은 분',
    ],
    process: [
      { step: '01', title: 'AI 수분·장벽 밀도 측정', detail: '표피 수분도와 진피 치밀도를 정량적으로 분석합니다.' },
      { step: '02', title: '성분·배합 커스터마이징', detail: '피부 민감도에 맞춰 단독 또는 복합 부스터 용량을 설계합니다.' },
      { step: '03', title: '정품 정량 확인 & 미세 주입', detail: '손주사 또는 정밀 인젝터로 통증과 엠보싱을 최소화합니다.' },
      { step: '04', title: '크라이오 진정 마무리', detail: '저온 진정과 재생 LED로 회복 속도를 높입니다.' },
    ],
    faqs: [
      {
        q: '시술 후 엠보싱 자국은 얼마나 유지되나요?',
        a: '개인 피부 두께에 따라 보통 24~48시간 이내에 자연스럽게 흡수되며, 통증과 자국이 부담스러운 경우 스킨바이브나 미라젯 무바늘 프로토콜로 대체할 수 있습니다.',
      },
      {
        q: '권장 시술 주기는 어떻게 되나요?',
        a: '초기에는 3~4주 간격으로 3회 집중 케어를 권장하며, 이후 피부 컨디션에 따라 3~6개월 간격 유지 관리를 안내해 드립니다.',
      },
    ],
  },
  {
    slug: 'pigment',
    enName: 'Pigment Clinic',
    shortEn: 'Pigment',
    krName: '색소·미백 클리닉',
    gnbLabel: '색소·미백',
    oneLiner: '기미는 재발이 관건입니다. 원인 분석부터 관리까지 함께합니다.',
    heroSummary:
      '눈에 보이는 표피 잡티부터 진피 깊숙한 난치성 기미·오타모반까지, 멀티 파장 피코·나노 레이저 조합으로 주변 조직 손상 없이 맑은 피부 톤을 회복합니다.',
    image: IMAGES.clinicPigment,
    subItems: ['피코슈어 프로', '레블라이트 SI', '리팟 흑자 제거', 'BBL 히어로', '트리플 토닝'],
    programs: [
      {
        name: '피코슈어 프로 755nm',
        enName: 'PicoSure Pro',
        summary: '멜라닌 흡수도가 높은 755nm 알렉산드라이트 파장으로 기미·오타모반·색소침착을 열 손상 적게 미세 분쇄합니다.',
        duration: '약 25분',
        recommendedFor: '재발성 기미, 칙칙한 피부톤, 문신·색소침착',
      },
      {
        name: '리팟(Reepot) 흑자 집중 케어',
        enName: 'Reepot Laser',
        summary: '과냉각 기술(VSLS)로 혈관과 주변 피부를 보호하면서 경계가 뚜렷한 검버섯과 흑자를 정밀하게 개선합니다.',
        duration: '약 20분',
        recommendedFor: '오래된 흑자, 검버섯, 국소 잡티',
      },
      {
        name: '혈관·기미 복합 트리플 토닝',
        enName: 'Triple Toning',
        summary: '기미의 숨은 원인인 진피 혈관 확장과 염증을 함께 다스려 색소 재발을 억제하는 미모최강 시그니처 프로그램입니다.',
        duration: '약 40분',
        recommendedFor: '홍조를 동반한 복합 기미, 잦은 재발성 잡티',
      },
    ],
    targetList: [
      '기존 토닝을 여러 번 받았지만 기미가 쉽게 다시 올라오는 분',
      '주근깨, 흑자, 잡티, 홍조가 복합적으로 섞여 있는 분',
      '딱지나 회복 기간 부담을 줄이면서 투명한 피부톤을 되찾고 싶은 분',
    ],
    process: [
      { step: '01', title: 'UV·편광 색소 심층 촬영', detail: '육안으로 보이지 않는 잠재 색소와 혈관 분포를 구분합니다.' },
      { step: '02', title: '색소 유형별 파장 매칭', detail: '표피성·진피성·혼합형 색소에 따라 최적 장비를 조합합니다.' },
      { step: '03', title: '저자극 정밀 레이저 조사', detail: '과도한 열 자극으로 인한 색소침착(PIH)을 예방하며 시술합니다.' },
      { step: '04', title: '항산화 미백 진정 관리', detail: '비타민·트라넥삼산 침투와 장벽 진정으로 재발을 방지합니다.' },
    ],
    faqs: [
      {
        q: '기미 치료는 몇 회 정도 받아야 효과가 보이나요?',
        a: '표피 잡티는 1~3회에도 눈에 띄는 변화가 나타나지만, 진피성 기미는 자극을 최소화하며 1~2주 간격 5~10회 꾸준히 관리하는 것이 재발 방지에 중요합니다.',
      },
      {
        q: '시술 후 자외선 차단이 정말 중요한가요?',
        a: '색소 레이저 후 피부는 자외선에 더욱 민감하므로 SPF50+ 자외선 차단제와 보습제를 꼼꼼히 사용해 주셔야 맑은 결과가 오래 유지됩니다.',
      },
    ],
  },
  {
    slug: 'acne-scar',
    enName: 'Acne & Scar',
    shortEn: 'Acne & Scar',
    krName: '여드름·흉터 클리닉',
    gnbLabel: '여드름·흉터',
    oneLiner: '반복되는 트러블의 뿌리를 차단하고 매끄러운 피부결을 복원합니다.',
    heroSummary:
      '활동성 여드름의 피지선 조절부터 송곳형·박스형·롤링형 패인 흉터와 붉은 자국까지, 흉터 유형에 맞춘 단계별 재건 프로토콜을 제공합니다.',
    image: IMAGES.clinicRegen,
    subItems: ['포텐자 펌핑팁', '미라젯 흉터 재생', '아그네스 피지선 치료', '브이빔 붉은자국', '서브시전'],
    programs: [
      {
        name: '포텐자 고주파 마이크로니들',
        enName: 'Potenza RF',
        summary: '미세 바늘과 고주파 에너지를 진피층에 전달하고 펌핑팁으로 스킨부스터를 동시에 침투시켜 모공과 흉터를 개선합니다.',
        duration: '약 40분',
        recommendedFor: '넓어진 모공, 울퉁불퉁한 여드름 흉터',
      },
      {
        name: '미라젯 무바늘 흉터 재생',
        enName: 'Mirajet Scar Care',
        summary: '레이저 압력으로 쥬베룩 등의 재생 약물을 흉터 하부 진피에 미세 분사하여 섬유화된 유착을 풀고 새 살을 채웁니다.',
        duration: '약 30분',
        recommendedFor: '패인 여드름 흉터, 바늘 통증이 부담스러운 분',
      },
      {
        name: '아그네스 선택적 피지선 케어',
        enName: 'Agnes Sebum Care',
        summary: '절연 마이크로니들로 반복적으로 여드름이 올라오는 특정 피지선만 선택적으로 정리해 재발률을 낮춥니다.',
        duration: '약 35분',
        recommendedFor: '같은 자리에 계속 재발하는 화농성 여드름',
      },
    ],
    targetList: [
      '성인 여드름이 턱·볼 주변에 반복적으로 재발하는 분',
      '패인 여드름 흉터와 붉은 자국이 남아 메이크업으로도 가려지지 않는 분',
      '피지 분비 과다와 늘어진 모공을 동시에 정돈하고 싶은 분',
    ],
    process: [
      { step: '01', title: '3D 흉터 깊이·피지 분석', detail: '흉터 형태(아이스픽·박스카·롤링)와 염증 활성도를 분류합니다.' },
      { step: '02', title: '염증 진정 및 피지 컨트롤', detail: '활동성 염증을 먼저 안정화하여 2차 흉터를 차단합니다.' },
      { step: '03', title: '복합 흉터 재건 시술', detail: '서브시전, 고주파, 재생 부스터를 흉터별로 맞춤 적용합니다.' },
      { step: '04', title: '붉은기·장벽 집중 케어', detail: '재생 광선과 진정 도포로 회복 기간을 단축합니다.' },
    ],
    faqs: [
      {
        q: '여드름이 아직 나고 있는데 흉터 치료를 같이 받을 수 있나요?',
        a: '활동성 염증이 심한 경우 염증 조절 치료를 우선 또는 병행하여 새로운 흉터가 생기지 않도록 관리하면서 안전하게 흉터 재건을 진행합니다.',
      },
      {
        q: '포텐자 시술 후 붉은기는 며칠 정도 가나요?',
        a: '강도에 따라 보통 1~3일 정도 미세한 붉은기와 각질이 있을 수 있으며, 다음 날부터 가벼운 메이크업이 가능합니다.',
      },
    ],
  },
  {
    slug: 'petit',
    enName: 'Petit & Contour',
    shortEn: 'Petit & Contour',
    krName: '보톡스·필러 클리닉',
    gnbLabel: '보톡스·필러',
    oneLiner: '과하지 않은 미세 볼륨과 자연스러운 표정 라인을 조각합니다.',
    heroSummary:
      '해부학적 혈관·근육 이해를 바탕으로 내성 걱정 적은 순수 톡신과 안전한 프리미엄 히알루론산 필러만을 사용하여 본연의 우아한 균형을 완성합니다.',
    image: IMAGES.heroDiagnostic,
    subItems: ['제오민 순수 보톡스', '벨로테로 커스텀 필러', '입술·애교 디자인', '스킨보톡스', '윤곽 보톡스'],
    programs: [
      {
        name: '제오민 내성 최소화 보톡스',
        enName: 'Xeomin Toxin',
        summary: '복합단백질을 제거한 독일 멀츠사 정품 톡신으로 이마·미간·눈가 주름과 사각턱·승모근 라인을 섬세하게 정돈합니다.',
        duration: '약 15분',
        recommendedFor: '반복 시술로 내성이 걱정되는 분, 자연스러운 표정 유지',
      },
      {
        name: '벨로테로 1:1 윤곽 필러',
        enName: 'Belotero Filler',
        summary: '피부 조직 밀착력이 우수한 스위스 프리미엄 히알루론산 필러로 팔자, 앞볼, 턱끝, 입술 볼륨을 이물감 없이 디자인합니다.',
        duration: '약 25분',
        recommendedFor: '꺼진 인상을 생기 있고 입체적으로 바꾸고 싶은 분',
      },
      {
        name: '풀페이스 더모톡신(스킨보톡스)',
        enName: 'Dermotoxin',
        summary: '근육층이 아닌 얕은 진피층에 미세하게 주입하여 잔주름, 모공, 피부 탄력과 턱선 윤곽을 매끄럽게 정돈합니다.',
        duration: '약 25분',
        recommendedFor: '부자연스러운 표정 변화 없이 잔주름·결 개선을 원하는 분',
      },
    ],
    targetList: [
      '인위적이거나 과한 볼륨이 아닌 본래 내 얼굴 같은 자연스러움을 추구하는 분',
      '정품 미개봉 주사기와 1인 1캐뉼라 원칙으로 안전한 시술을 원하는 분',
      '중요한 촬영이나 행사를 앞두고 짧은 시간 내 윤곽 밸런스를 정돈하고 싶은 분',
    ],
    process: [
      { step: '01', title: '표정 근육·안면 비율 분석', detail: '무표정과 웃을 때의 근육 움직임까지 입체적으로 확인합니다.' },
      { step: '02', title: '밀리미터 단위 디자인', detail: '필요한 부위에만 최소 용량으로 조화로운 라인을 설계합니다.' },
      { step: '03', title: '정품 개봉 확인 및 미세 시술', detail: '끝이 둥근 미세 캐뉼라를 사용해 멍과 붓기를 최소화합니다.' },
      { step: '04', title: '밸런스 최종 점검', detail: '좌우 대칭과 표정 자연스러움을 거울로 함께 확인합니다.' },
    ],
    faqs: [
      {
        q: '필러 시술 후 붓기나 멍이 심할까요?',
        a: '혈관 손상을 최소화하는 미세 캐뉼라와 섬세한 레이어링 기법을 사용하여 붓기와 멍을 크게 줄였으며 대부분 바로 일상생활이 가능합니다.',
      },
      {
        q: '보톡스 효과는 언제부터 나타나나요?',
        a: '주름 보톡스는 3~7일, 사각턱·바디 보톡스는 2~4주에 걸쳐 서서히 부드럽고 자연스러운 변화가 나타납니다.',
      },
    ],
  },
  {
    slug: 'laser-body',
    enName: 'Laser & Body',
    shortEn: 'Laser & Body',
    krName: '레이저 제모·바디',
    gnbLabel: '레이저 제모·바디',
    oneLiner: '프리미엄 멀티 파장 장비로 통증은 줄이고 매끈한 실루엣을 완성합니다.',
    heroSummary:
      '프라이빗 1인 시술실에서 하이엔드 알렉산드라이트·엔디야그 듀얼 레이저 제모와 비침습 바디 컨투어링으로 사계절 당당한 바디 라인을 관리합니다.',
    image: IMAGES.heroInterior,
    subItems: ['젠틀맥스 프로 플러스', '아포지 엘리트 플러스', '바디 인모드', '바디 울쎄라', '승모근·종아리 라인'],
    programs: [
      {
        name: '젠틀맥스 프로 플러스 제모',
        enName: 'GentleMax Pro Plus',
        summary: '755nm·1064nm 듀얼 파장과 DCD 냉각 가스 시스템으로 모낭만 정밀 타겟팅하여 통증과 모낭염 위험을 최소화합니다.',
        duration: '약 15~30분',
        recommendedFor: '남성 수염, 여성 인중·겨드랑이·팔다리·브라질리언',
      },
      {
        name: '바디 인모드 & 탄력 컨투어링',
        enName: 'Body InMode',
        summary: '고주파 열에너지로 팔뚝, 복부, 허벅지의 불필요한 지방층과 늘어진 바디 피부 탄력을 동시에 관리합니다.',
        duration: '약 40분',
        recommendedFor: '다이어트 후 탄력 저하, 군살 라인 정돈',
      },
      {
        name: '승모근·어깨·종아리 실루엣 케어',
        enName: 'Silhouette Care',
        summary: '과도하게 발달한 근육의 긴장을 부드럽게 완화해 직각 어깨선과 매끈한 하체 라인을 완성합니다.',
        duration: '약 20분',
        recommendedFor: '웨딩·프로필 준비, 뭉친 어깨선과 종아리 고민',
      },
    ],
    targetList: [
      '완벽히 분리된 프라이빗 1인실에서 위생적인 레이저 제모를 받고 싶은 분',
      '수술이나 흉터 부담 없이 군살과 바디 탄력을 함께 개선하고 싶은 분',
      '웨딩이나 휴가 시즌을 앞두고 단기간 내 매끈한 라인을 완성하고 싶은 분',
    ],
    process: [
      { step: '01', title: '모질·피부톤·바디 진단', detail: '털의 굵기와 피부톤, 지방·근육 비율을 세밀히 파악합니다.' },
      { step: '02', title: '프라이빗 1인실 준비', detail: '완벽한 프라이버시가 보장되는 단독 룸에서 준비합니다.' },
      { step: '03', title: '맞춤 파장·쿨링 시술', detail: '강력한 쿨링 시스템으로 열감과 통증을 최소화하며 진행합니다.' },
      { step: '04', title: '진정 쿨링 애프터케어', detail: '자극 완화 진정 젤과 보습 관리로 모낭염을 예방합니다.' },
    ],
    faqs: [
      {
        q: '레이저 제모 전 면도는 언제 해야 하나요?',
        a: '시술 하루 전날 또는 당일 아침에 자극 없이 가볍게 면도 후 내원해 주시면 되며, 족집게나 왁싱으로 털을 뽑지 말아 주세요.',
      },
      {
        q: '제모는 보통 몇 회 정도 권장되나요?',
        a: '털의 성장 주기에 맞춰 4~6주 간격으로 5~10회 이상 진행하시면 깔끔하고 오래 유지되는 결과를 기대할 수 있습니다.',
      },
    ],
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  title: string;
  branch: '강남점' | '압구정점' | '일산점';
  specialty: string;
  quote: string;
  credentials: string[];
  accentCode: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'doc-1',
    name: '김도윤',
    title: '대표원장 · 피부과 전문의',
    branch: '강남점',
    specialty: '울쎄라·써마지 리프팅 · AI 3D 안티에이징 총괄',
    quote: '과한 시술보다 5년 뒤에도 자연스러운 탄력을 남기는 설계가 진짜 실력입니다.',
    credentials: [
      '서울대학교 의과대학 졸업 · 의학석사',
      '서울대학교병원 피부과 전문의 수료',
      '대한피부과학회 정회원 · 대한피부항노화학회 이사',
      '멀츠(Merz) 울쎄라 글로벌 키닥터 자문위원',
    ],
    accentCode: 'DR. KIM DO YOON',
  },
  {
    id: 'doc-2',
    name: '서지혜',
    title: '원장 · 피부과 전문의',
    branch: '강남점',
    specialty: '스킨부스터 · 콜라겐 재생 · 민감성 피부 장벽 복원',
    quote: '피부가 스스로 건강해지는 속도를 존중하며 한 방울까지 정밀하게 디자인합니다.',
    credentials: [
      '연세대학교 의과대학 졸업',
      '세브란스병원 피부과 전문의 수료',
      '대한피부레이저학회 정회원',
      '리쥬란·쥬베룩 학술 심포지엄 연자',
    ],
    accentCode: 'DR. SEO JI HYE',
  },
  {
    id: 'doc-3',
    name: '박현우',
    title: '대표원장 · 피부과 전문의',
    branch: '압구정점',
    specialty: '난치성 기미·흑자 · 복합 색소 및 혈관 레이저',
    quote: '색소는 지우는 것보다 다시 올라오지 않게 다스리는 진단력이 전부입니다.',
    credentials: [
      '성균관대학교 의과대학 졸업',
      '삼성서울병원 피부과 전문의 및 임상강사 역임',
      '대한색소학회 정회원 · 대한피부과학회 학술위원',
      '피코슈어 프로·리팟 임상 자문 전문의',
    ],
    accentCode: 'DR. PARK HYUN WOO',
  },
  {
    id: 'doc-4',
    name: '이수연',
    title: '원장 · 피부과 전문의',
    branch: '압구정점',
    specialty: '여드름·패인 흉터 재건 · 모공 리모델링',
    quote: '피부결이 매끄러워질 때 되찾는 자신감, 흉터의 깊이별로 해답을 찾습니다.',
    credentials: [
      '고려대학교 의과대학 졸업',
      '고려대학교의료원 피부과 전문의 수료',
      '대한여드름주사학회 정회원',
      '포텐자·미라젯 복합 흉터 치료 임상 연구진',
    ],
    accentCode: 'DR. LEE SOO YEON',
  },
  {
    id: 'doc-5',
    name: '정민재',
    title: '대표원장 · 피부과 전문의',
    branch: '일산점',
    specialty: '쁘띠 윤곽 디자인 · 커스텀 필러 · 레이저 바디 컨투어링',
    quote: '티 나지 않는 미세한 1mm의 조화가 가장 세련된 인상을 완성합니다.',
    credentials: [
      '가톨릭대학교 의과대학 졸업',
      '서울성모병원 피부과 전문의 수료',
      '대한미용피부외과학회 정회원',
      '벨로테로·제오민 안전 시술 아카데미 트레이너',
    ],
    accentCode: 'DR. JUNG MIN JAE',
  },
];

export interface BranchInfo {
  id: string;
  name: '강남점' | '압구정점' | '일산점';
  enName: string;
  badge: string;
  address: string;
  subway: string;
  parking: string;
  phone: string;
  hoursWeekday: string;
  hoursSaturday: string;
  hoursLunch: string;
  closedDays: string;
  features: string[];
  coordinatesText: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'gangnam',
    name: '강남점',
    enName: 'GANGNAM FLAGSHIP',
    badge: '본점 · AI 진단센터',
    address: '서울특별시 강남구 테헤란로 128, 미모최강 타워 14층',
    subway: '2호선·신분당선 강남역 12번 출구 도보 2분',
    parking: '건물 지하 주차장 2시간 무료 발렛 지원',
    phone: '02-000-0000',
    hoursWeekday: '평일 10:00 ~ 20:00',
    hoursSaturday: '토요일 10:00 ~ 16:00',
    hoursLunch: '점심시간 13:00 ~ 14:00',
    closedDays: '일요일·공휴일 휴진',
    features: ['3D AI 피부진단 전용 랩', '전 시술실 프라이빗 1인 VIP 스위트', '울쎄라 프라임·써마지 FLX 전담 센터'],
    coordinatesText: '37.4981° N, 127.0285° E',
  },
  {
    id: 'apgujeong',
    name: '압구정점',
    enName: 'APGUJEONG PRESTIGE',
    badge: '색소·흉터 특화센터',
    address: '서울특별시 강남구 압구정로 168, 프레스티지 빌딩 6층',
    subway: '3호선 압구정역 4번 출구 도보 3분',
    parking: '지정 주차장 2시간 무료 주차 지원',
    phone: '02-000-0000',
    hoursWeekday: '평일 10:00 ~ 20:00',
    hoursSaturday: '토요일 10:00 ~ 16:00',
    hoursLunch: '점심시간 13:00 ~ 14:00',
    closedDays: '일요일·공휴일 휴진',
    features: ['피코슈어 프로·리팟 색소 마스터 룸', '프라이빗 회복 라운지', '전문의 1:1 전담 케어'],
    coordinatesText: '37.5270° N, 127.0284° E',
  },
  {
    id: 'ilsan',
    name: '일산점',
    enName: 'ILSAN SIGNATURE',
    badge: '리프팅·쁘띠·바디센터',
    address: '경기도 고양시 일산동구 중앙로 1261번길 45, 시그니처 스퀘어 5층',
    subway: '3호선 정발산역 1번 출구 도보 4분 (라페스타 인근)',
    parking: '건물 내 대형 주차장 3시간 무료 지원',
    phone: '02-000-0000',
    hoursWeekday: '평일 10:00 ~ 20:00',
    hoursSaturday: '토요일 10:00 ~ 16:00',
    hoursLunch: '점심시간 13:00 ~ 14:00',
    closedDays: '일요일·공휴일 휴진',
    features: ['가족·부부 동반 프라이빗 상담실', '젠틀맥스 프로 플러스 전용 제모실', '넓은 주차 및 편리한 접근성'],
    coordinatesText: '37.6596° N, 126.7734° E',
  },
];

export interface PatientReview {
  id: string;
  category: string;
  treatment: string;
  branch: string;
  author: string;
  ageGroup: string;
  date: string;
  headline: string;
  content: string;
  visitCount: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    category: '리프팅',
    treatment: '울쎄라 프라임 400샷 + LDM 진정',
    branch: '강남점',
    author: '박*연 님',
    ageGroup: '30대 후반',
    date: '2026.11',
    headline: '볼 패임 걱정 없이 턱선만 깔끔하게 정리되었어요',
    content:
      '상담 전 3D AI 피부 분석으로 제 얼굴의 처짐 방향과 지방층 두께를 화면으로 직접 보여주시며 설계해 주셔서 신뢰가 갔습니다. 김도윤 대표원장님이 시술 전 정품 팁을 앞에서 바로 개봉해 주셨고, 한 달이 지나니 주변에서 살 빠졌냐는 이야기를 자주 듣습니다.',
    visitCount: '재방문 3회',
  },
  {
    id: 'rev-2',
    category: '색소·미백',
    treatment: '피코슈어 프로 + 혈관 복합 트리플 토닝',
    branch: '압구정점',
    author: '김*현 님',
    ageGroup: '40대 초반',
    date: '2026.10',
    headline: '재발하던 양 볼 기미가 5회 만에 확연히 맑아졌습니다',
    content:
      '다른 곳에서 토닝을 받으면 잠시 밝아졌다가 금방 다시 짙어져 고민이 컸는데, 압구정점에서 기미 아래 혈관성 홍조까지 함께 잡아주는 프로토콜로 진행하니 피부 톤 자체가 차분하고 투명해졌습니다. 1인실이라 프라이빗하게 쉴 수 있어 좋았어요.',
    visitCount: '패키지 5회차',
  },
  {
    id: 'rev-3',
    category: '스킨부스터·재생',
    treatment: '리쥬란 힐러 2cc + 쥬베룩 스킨',
    branch: '강남점',
    author: '정*아 님',
    ageGroup: '30대 초반',
    date: '2026.11',
    headline: '오후마다 당기던 속건조가 사라지고 자연스러운 속광이 올라와요',
    content:
      '통증이 걱정되어 망설였는데 마취부터 진정까지 세심하게 배려해 주셔서 생각보다 훨씬 편안하게 받았습니다. 일주일 뒤부터 세안할 때 피부결이 보들보들해지고 메이크업 밀착력이 확 달라졌어요.',
    visitCount: '재방문 2회',
  },
  {
    id: 'rev-4',
    category: '여드름·흉터',
    treatment: '포텐자 펌핑팁 + 미라젯 쥬베룩',
    branch: '압구정점',
    author: '최*훈 님',
    ageGroup: '20대 후반',
    date: '2026.09',
    headline: '조명 아래서 도드라지던 양 볼 패인 자국이 많이 부드러워졌어요',
    content:
      '오래된 여드름 흉터 때문에 반포기 상태였는데 흉터 모양마다 시술 방식을 다르게 적용해 주셨습니다. 3회차부터 모공과 패인 경계가 완만해진 것이 눈에 보여 꾸준히 관리받고 있습니다.',
    visitCount: '패키지 4회차',
  },
  {
    id: 'rev-5',
    category: '보톡스·필러',
    treatment: '제오민 보톡스 + 벨로테로 턱끝·앞볼',
    branch: '일산점',
    author: '이*진 님',
    ageGroup: '30대 중반',
    date: '2026.12',
    headline: '티 나지 않으면서 인상만 세련되게 또렷해졌어요',
    content:
      '과한 필러는 절대 원하지 않는다고 말씀드렸더니 정민재 대표원장님이 정말 필요한 최소 용량만 추천해 주셨습니다. 지인들도 시술받은 줄 모르고 피곤해 보이던 인상이 훨씬 밝아졌다고 합니다.',
    visitCount: '첫 방문',
  },
  {
    id: 'rev-6',
    category: '레이저 제모·바디',
    treatment: '젠틀맥스 프로 플러스 + 승모근 라인',
    branch: '일산점',
    author: '한*솔 님',
    ageGroup: '20대 후반',
    date: '2026.11',
    headline: '웨딩 촬영 전 1인 프라이빗 룸에서 편안하게 관리받았어요',
    content:
      '쿨링 시스템 덕분에 제모 통증이 거의 없었고, 대기 시간 없이 예약 시간에 맞춰 바로 단독 룸으로 안내해 주셔서 호텔 스파에 온 듯한 기분이었습니다. 드레스 라인이 깔끔하게 정돈되어 만족스럽습니다.',
    visitCount: '재방문 5회',
  },
];

export interface PricingItem {
  id: string;
  category: ClinicSlug;
  categoryLabel: string;
  name: string;
  spec: string;
  regularPrice: string;
  eventPrice: string;
  note: string;
}

export const PRICING_LIST: PricingItem[] = [
  { id: 'p-1', category: 'lifting', categoryLabel: '리프팅', name: '울쎄라 프라임 정품 팁', spec: '300샷 · 정품 인증서 제공', regularPrice: '1,350,000원', eventPrice: '1,090,000원', note: 'LDM 진정 포함' },
  { id: 'p-2', category: 'lifting', categoryLabel: '리프팅', name: '써마지 FLX 정품 팁', spec: '600샷 · 아이/페이스 선택', regularPrice: '2,400,000원', eventPrice: '1,980,000원', note: '전용 팁 개봉 확인' },
  { id: 'p-3', category: 'lifting', categoryLabel: '리프팅', name: '티타늄 3파장 리프팅', spec: '60KJ · 풀페이스', regularPrice: '850,000원', eventPrice: '650,000원', note: '즉각 광채·윤곽' },
  { id: 'p-4', category: 'skinbooster', categoryLabel: '스킨부스터·재생', name: '리쥬란 힐러 정품', spec: '2cc · 원장 직접 손주사', regularPrice: '380,000원', eventPrice: '290,000원', note: '정품 스티커 증정' },
  { id: 'p-5', category: 'skinbooster', categoryLabel: '스킨부스터·재생', name: '쥬베룩 스킨 / 볼륨', spec: '4cc / 1병 기준', regularPrice: '450,000원', eventPrice: '350,000원', note: '모공·탄력 맞춤' },
  { id: 'p-6', category: 'skinbooster', categoryLabel: '스킨부스터·재생', name: '레디어스 자가 콜라겐', spec: '1실린지 (1.5cc)', regularPrice: '990,000원', eventPrice: '790,000원', note: '장기 탄력 재생' },
  { id: 'p-7', category: 'pigment', categoryLabel: '색소·미백', name: '피코슈어 프로 755nm', spec: '1회 · 진정 미백 관리 포함', regularPrice: '250,000원', eventPrice: '180,000원', note: '5회 패키지 할인' },
  { id: 'p-8', category: 'pigment', categoryLabel: '색소·미백', name: '트리플 기미·혈관 토닝', spec: '5회 집중 프로그램', regularPrice: '1,100,000원', eventPrice: '850,000원', note: '3D 색소 추적 포함' },
  { id: 'p-9', category: 'acne-scar', categoryLabel: '여드름·흉터', name: '포텐자 펌핑팁 + 쥬베룩', spec: '1회 · 모공/흉터 집중', regularPrice: '490,000원', eventPrice: '370,000원', note: '일회용 정품 팁' },
  { id: 'p-10', category: 'acne-scar', categoryLabel: '여드름·흉터', name: '미라젯 무바늘 흉터 재생', spec: '양 볼 국소 집중 1회', regularPrice: '420,000원', eventPrice: '330,000원', note: '재생 LED 포함' },
  { id: 'p-11', category: 'petit', categoryLabel: '보톡스·필러', name: '제오민 순수 보톡스', spec: '주름 1부위 / 사각턱 50U', regularPrice: '180,000원', eventPrice: '130,000원', note: '독일 멀츠 정품' },
  { id: 'p-12', category: 'petit', categoryLabel: '보톡스·필러', name: '벨로테로 커스텀 필러', spec: '1cc · 미세 캐뉼라 포함', regularPrice: '420,000원', eventPrice: '340,000원', note: '부위별 밀도 선택' },
  { id: 'p-13', category: 'laser-body', categoryLabel: '레이저 제모·바디', name: '젠틀맥스 프로 플러스 제모', spec: '겨드랑이·인중 5회 패키지', regularPrice: '250,000원', eventPrice: '190,000원', note: '1인 프라이빗 룸' },
  { id: 'p-14', category: 'laser-body', categoryLabel: '레이저 제모·바디', name: '바디 인모드 컨투어링', spec: '팔뚝 또는 복부 1부위', regularPrice: '350,000원', eventPrice: '270,000원', note: '지방·탄력 동시' },
];

export interface EventPopupSlide {
  id: number;
  tag: string;
  title: string;
  subtitle: string;
  period: string;
  image: string;
  targetSlug: ClinicSlug | 'pricing' | 'reservation';
}

export const EVENT_POPUP_SLIDES: EventPopupSlide[] = [
  {
    id: 1,
    tag: 'WINTER SIGNATURE',
    title: 'AI 3D 피부진단\n초진 무료 체험',
    subtitle: '온라인 예약 후 첫 내원 시 정밀 3D 스킨 분석 리포트를 무료로 제공합니다.',
    period: '강남·압구정·일산 전 지점',
    image: IMAGES.heroDiagnostic,
    targetSlug: 'reservation',
  },
  {
    id: 2,
    tag: 'LIFTING EDITION',
    title: '울쎄라 프라임\n정품 팁 실명제 프로모션',
    subtitle: '300샷 이상 시술 시 LDM 진정 재생 관리 + 정품 인증 보증서 제공.',
    period: '상시 운영 · VAT 별도',
    image: IMAGES.clinicLifting,
    targetSlug: 'lifting',
  },
  {
    id: 3,
    tag: 'COLLAGEN BOOST',
    title: '리쥬란 · 쥬베룩\n겨울 장벽 재생 프로그램',
    subtitle: '건조하고 민감해진 겨울철 피부 속부터 탄탄하게 채우는 3회 집중 케어.',
    period: '전문의 직접 시술',
    image: IMAGES.heroCollagen,
    targetSlug: 'skinbooster',
  },
  {
    id: 4,
    tag: 'PIGMENT CARE',
    title: '피코슈어 프로\n트리플 기미 토닝',
    subtitle: '재발하는 기미와 홍조의 근본 원인을 동시에 다스리는 맞춤 색소 클리닉.',
    period: '강남·압구정·일산',
    image: IMAGES.clinicPigment,
    targetSlug: 'pigment',
  },
];

export const AI_EXAMPLE_CHIPS = [
  'ex) 볼에 기미가 짙어졌어요',
  'ex) 턱선이 무너지고 처져요',
  'ex) 여드름 자국이 패여 있어요',
  'ex) 피부가 건조하고 탄력이 떨어져요',
];
