import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { imageBase64, subject, problemCount } = await req.json();

    if (!imageBase64 || !subject || !problemCount) {
      return NextResponse.json({ error: '필수 값이 누락되었습니다.' }, { status: 400 });
    }

    const prompt = `당신은 중학교 ${subject} 전문 교사입니다.
업로드된 문제 사진을 분석하고 다음 JSON 형식으로 정확하게 응답하세요.

1. 문제의 주제와 핵심 개념을 파악합니다.
2. 관련 단원의 중점 개념을 요약합니다.
3. 업로드된 문제와 유사한 문제를 ${problemCount}개 생성합니다.
4. 관련 단원의 핵심 개념에 대한 빈칸 채우기 문제를 10개 생성합니다.

반드시 아래 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "topic": "문제의 주제 (예: 조선시대 붕당정치)",
  "conceptSummary": "관련 단원의 핵심 개념 요약 (3~5문장, 중점 내용 포함)",
  "similarProblems": [
    {
      "number": 1,
      "question": "문제 내용 (업로드된 문제와 유사한 유형)",
      "options": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "정답",
      "explanation": "해설 (왜 이 답인지 설명)"
    }
  ],
  "fillInTheBlank": [
    {
      "number": 1,
      "sentence": "( )는/은 ...한 개념으로, ...을/를 의미합니다.",
      "answer": "빈칸 정답"
    }
  ]
}

similarProblems는 정확히 ${problemCount}개, fillInTheBlank는 정확히 10개여야 합니다.
객관식 문제가 적절하지 않은 경우 options를 빈 배열로 두고 서술형으로 작성하세요.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: `data:image/jpeg;base64,${imageBase64}`, detail: 'high' },
            },
            { type: 'text', text: prompt },
          ],
        },
      ],
      max_tokens: 4000,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error('응답이 비어 있습니다.');

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (err) {
    console.error('분석 오류:', err);
    return NextResponse.json({ error: '문제 분석 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
