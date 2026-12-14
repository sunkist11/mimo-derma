import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY_MISSING');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const CLINIC_CATALOG = `
1. slug: "lifting" | name: "리프팅 클리닉" | treatments: 울쎄라 프라임, 써마지 FLX, 티타늄 리프팅, 온다 리프팅, 인모드 FX
2. slug: "skinbooster" | name: "스킨부스터·재생 클리닉" | treatments: 리쥬란 힐러, 쥬베룩 볼륨, 엑소좀 스킨부스터, 레디어스, 스킨바이브
3. slug: "pigment" | name: "색소·미백 클리닉" | treatments: 피코슈어 프로, 레블라이트 SI, 리팟 레이저, BBL 히어로, 듀얼 토닝
4. slug: "acne-scar" | name: "여드름·흉터 클리닉" | treatments: 포텐자, 미라젯 흉터 재생, 아그네스 피지선 치료, PDT 광역동, 서브시전
5. slug: "petit" | name: "보톡스·필러 클리닉" | treatments: 제오민 프리미엄 보톡스, 벨로테로 커스텀 필러, 스킨보톡스, 입술·턱끝 디자인 필러
6. slug: "laser-body" | name: "레이저 제모·바디 클리닉" | treatments: 아포지 엘리트 플러스 제모, 젠틀맥스 프로 플러스, 바디 인모드, 지방분해 윤곽 케어
`;

app.post('/api/ai-consult', async (req, res) => {
  try {
    const rawQuery = typeof req.body?.query === 'string' ? req.body.query.trim() : '';
    if (!rawQuery) {
      res.status(400).json({ error: '피부 고민을 입력해 주세요.' });
      return;
    }
    if (rawQuery.length > 500) {
      res.status(400).json({ error: '입력은 500자 이내로 작성해 주세요.' });
      return;
    }

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `환자/방문자 피부 고민: "${rawQuery}"`,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        systemInstruction: `당신은 '미모최강피부과의원(MIMOCHOEGANG DERMATOLOGY)'의 프리미엄 AI 피부 상담 어시스턴트입니다.
사용자의 피부 고민을 바탕으로 아래 규칙에 맞춰 정중하고 신뢰감 있는 한국어로 JSON 응답을 작성하세요.

[필수 의료 윤리 규칙]
1. 의학적 확진이나 처방처럼 단정하지 마세요. ("~로 진단됩니다", "~가 확실합니다" 금지 -> "~일 가능성이 있습니다", "~와 연관될 수 있습니다", "~를 고려해 볼 수 있습니다" 등 부드러운 추정 표현 사용).
2. 아래 미모최강피부과 클리닉 목록 중에서만 가장 적합한 2~3개의 추천 클리닉/시술을 선택하세요.
${CLINIC_CATALOG}
3. disclaimer 필드에는 반드시 "정확한 진단은 내원 상담이 필요합니다. 본 AI 안내는 일반적인 피부과 정보 제공 목적이며, 피부과 전문의의 3D 정밀 진단 후 개인 피부 상태에 맞는 시술 계획이 확정됩니다."를 포함하세요.
4. 모든 설명은 간결하고 고급스러운 톤으로 작성하세요.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suspectedConcern: {
              type: Type.OBJECT,
              properties: {
                title: {
                  type: Type.STRING,
                  description: '의심되는 피부 고민 핵심 요약 제목 (예: 진피층 탄력 저하 및 하안면 처짐 가능성)',
                },
                summary: {
                  type: Type.STRING,
                  description: '단정하지 않는 톤으로 원인 및 피부 상태에 대한 2~3문장 안내',
                },
                careTips: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: '내원 전 일상에서 주의하면 좋은 간단한 스킨케어 팁 2가지',
                },
              },
              required: ['title', 'summary', 'careTips'],
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  clinicSlug: {
                    type: Type.STRING,
                    description: 'lifting, skinbooster, pigment, acne-scar, petit, laser-body 중 하나',
                  },
                  clinicName: {
                    type: Type.STRING,
                    description: '추천 클리닉 이름',
                  },
                  treatmentName: {
                    type: Type.STRING,
                    description: '추천 대표 시술명',
                  },
                  reason: {
                    type: Type.STRING,
                    description: '해당 고민에 이 시술을 추천하는 이유 1~2문장',
                  },
                  expectedBenefit: {
                    type: Type.STRING,
                    description: '기대할 수 있는 변화 키워드 (예: 근막층 탄력 개선 · 턱선 정돈)',
                  },
                },
                required: ['clinicSlug', 'clinicName', 'treatmentName', 'reason', 'expectedBenefit'],
              },
              description: '추천 클리닉 및 시술 2~3개',
            },
            disclaimer: {
              type: Type.STRING,
              description: '정확한 진단은 내원 상담이 필요합니다로 시작하는 필수 안내문',
            },
          },
          required: ['suspectedConcern', 'recommendations', 'disclaimer'],
        },
      },
    });

    const text = (response.text ?? '').trim();
    if (!text) {
      res.status(502).json({ error: 'AI 분석 응답을 생성하지 못했습니다. 잠시 후 다시 시도해 주세요.' });
      return;
    }

    const parsed = JSON.parse(text);
    res.json(parsed);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('[AI Consult Error]', message);

    if (message === 'GEMINI_API_KEY_MISSING') {
      res.status(503).json({
        error: 'AI 상담 서비스 키가 설정되어 있지 않습니다. Settings > Secrets 패널에서 GEMINI_API_KEY를 확인해 주세요.',
      });
      return;
    }

    if (message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED') || message.includes('403')) {
      res.status(403).json({
        error: 'Gemini API 인증에 실패했습니다. Settings > Secrets 패널에서 API 키를 확인해 주세요.',
      });
      return;
    }

    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      res.status(429).json({
        error: '현재 AI 상담 요청이 많아 잠시 지연되고 있습니다. 잠시 후 다시 시도해 주세요.',
      });
      return;
    }

    res.status(500).json({
      error: 'AI 피부 분석 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MIMOCHOEGANG Dermatology Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
