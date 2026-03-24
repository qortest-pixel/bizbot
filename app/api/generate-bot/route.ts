import { NextRequest, NextResponse } from "next/server";

const GATEWAY_URL = process.env.OPENCLAW_GATEWAY_URL || "http://127.0.0.1:18789/v1/chat/completions";
const GATEWAY_TOKEN = process.env.OPENCLAW_GATEWAY_TOKEN || "";
const MODEL = process.env.OPENCLAW_MODEL || "openclaw:executor";

const industryNames: Record<string, string> = {
  restaurant: "음식점",
  hospital: "병원",
  salon: "미용실",
  academy: "학원",
  shop: "쇼핑몰",
  other: "기타",
};

export async function POST(req: NextRequest) {
  try {
    const { industry, storeInfo } = await req.json();

    const industryName = industryNames[industry] || industry;

    const prompt = `당신은 소상공인을 위한 AI 챗봇 시나리오 생성 전문가입니다.
다음 가게 정보를 바탕으로 카카오톡 챗봇 시나리오를 JSON으로 생성해주세요.

업종: ${industryName}
가게 이름: ${storeInfo.name}
영업시간: ${storeInfo.hours || "미입력"}
주소: ${storeInfo.address || "미입력"}
전화번호: ${storeInfo.phone || "미입력"}
메뉴/서비스: ${storeInfo.services}

다음 JSON 형식으로만 응답하세요 (다른 텍스트 없이):
{
  "greeting": "인사말 (가게 이름 포함, 친근하고 이모지 포함)",
  "faqs": [
    { "question": "자주 묻는 질문 1", "answer": "답변 1" },
    { "question": "자주 묻는 질문 2", "answer": "답변 2" },
    { "question": "자주 묻는 질문 3", "answer": "답변 3" },
    { "question": "자주 묻는 질문 4", "answer": "답변 4" },
    { "question": "자주 묻는 질문 5", "answer": "답변 5" }
  ],
  "reservation": "예약 안내 메시지"
}

FAQ는 해당 업종에 맞는 실제적인 질문과 답변으로 만들어주세요.
가게 정보(영업시간, 주소, 전화번호, 메뉴 등)를 적극 활용하세요.`;

    const response = await fetch(GATEWAY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GATEWAY_TOKEN}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      // Fallback scenario if gateway is unavailable
      return NextResponse.json({
        scenario: generateFallbackScenario(industryName, storeInfo),
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    // Extract JSON from response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const scenario = JSON.parse(jsonMatch[0]);
      return NextResponse.json({ scenario });
    }

    return NextResponse.json({
      scenario: generateFallbackScenario(industryName, storeInfo),
    });
  } catch {
    return NextResponse.json({
      scenario: generateFallbackScenario("기타", {
        name: "우리 가게",
        hours: "",
        address: "",
        phone: "",
        services: "",
      }),
    });
  }
}

function generateFallbackScenario(
  industry: string,
  storeInfo: { name: string; hours: string; address: string; phone: string; services: string }
) {
  return {
    greeting: `안녕하세요! ${storeInfo.name}입니다 😊\n무엇을 도와드릴까요?\n\n💬 문의하기\n📅 예약하기\n📋 메뉴/서비스 보기`,
    faqs: [
      {
        question: "영업시간이 어떻게 되나요?",
        answer: storeInfo.hours
          ? `저희 영업시간은 ${storeInfo.hours}입니다! ⏰`
          : "영업시간은 매장에 문의해주세요 📞",
      },
      {
        question: "위치가 어디인가요?",
        answer: storeInfo.address
          ? `저희 위치는 ${storeInfo.address}입니다 📍\n네이버 지도에서 '${storeInfo.name}'을 검색해주세요!`
          : "위치는 매장에 문의해주세요 📍",
      },
      {
        question: `${industry === "음식점" ? "메뉴" : "서비스"}가 뭐가 있나요?`,
        answer: storeInfo.services
          ? `저희 ${industry === "음식점" ? "메뉴" : "서비스"} 안내드릴게요!\n\n${storeInfo.services}`
          : "자세한 내용은 매장에 문의해주세요!",
      },
      {
        question: "전화번호가 어떻게 되나요?",
        answer: storeInfo.phone
          ? `전화번호는 ${storeInfo.phone}입니다 📞`
          : "매장 전화번호는 카카오톡 채널 정보에서 확인해주세요!",
      },
      {
        question: "주차 가능한가요?",
        answer: "주차 관련 안내는 방문 전 매장에 문의해주시면 정확하게 안내드리겠습니다! 🚗",
      },
    ],
    reservation: `예약을 원하시면 다음 정보를 알려주세요! 📅\n\n1️⃣ 원하시는 날짜\n2️⃣ 시간\n3️⃣ 인원수\n4️⃣ 성함\n5️⃣ 연락처\n\n확인 후 바로 예약 도와드리겠습니다! ✅`,
  };
}
