"use client";

import { useState, useRef, useEffect } from "react";

interface ChatMessage {
  role: "bot" | "user";
  text: string;
  time: string;
}

const demoStore = {
  name: "맛있는파스타",
  industry: "음식점",
  hours: "매일 11:00 - 22:00 (월요일 휴무)",
  address: "서울시 강남구 테헤란로 123 1층",
  phone: "02-1234-5678",
  menu: [
    { name: "까르보나라", price: "15,000원" },
    { name: "토마토파스타", price: "13,000원" },
    { name: "크림리조또", price: "16,000원" },
    { name: "해산물파스타", price: "18,000원" },
    { name: "스테이크", price: "25,000원" },
  ],
};

function getTimeStr() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function getBotReply(userMsg: string): string {
  const msg = userMsg.toLowerCase();

  if (msg.includes("메뉴") || msg.includes("뭐 있") || msg.includes("먹")) {
    return `🍝 저희 메뉴를 소개해드릴게요!\n\n${demoStore.menu.map((m) => `• ${m.name} — ${m.price}`).join("\n")}\n\n어떤 메뉴가 끌리시나요? 😊`;
  }
  if (msg.includes("예약") || msg.includes("자리")) {
    return `📅 예약을 도와드릴게요!\n\n아래 정보를 알려주세요:\n1️⃣ 날짜\n2️⃣ 시간\n3️⃣ 인원수\n4️⃣ 성함\n\n확인 후 바로 예약 도와드리겠습니다! ✅`;
  }
  if (msg.includes("시간") || msg.includes("영업") || msg.includes("몇시")) {
    return `⏰ 영업시간 안내드려요!\n\n${demoStore.hours}\n\n방문 전 참고해주세요 😊`;
  }
  if (msg.includes("위치") || msg.includes("어디") || msg.includes("주소") || msg.includes("찾아")) {
    return `📍 오시는 길 안내드려요!\n\n${demoStore.address}\n\n🚇 강남역 3번 출구에서 도보 5분\n🅿️ 건물 지하 주차장 이용 가능\n\n네이버 지도에서 '${demoStore.name}'을 검색해주세요!`;
  }
  if (msg.includes("전화") || msg.includes("연락")) {
    return `📞 전화번호: ${demoStore.phone}\n\n전화 주시면 친절하게 안내해드리겠습니다!`;
  }
  if (msg.includes("주차")) {
    return `🚗 주차 안내드려요!\n\n건물 지하 주차장 이용 가능합니다.\n식사 시 2시간 무료 주차 지원됩니다!`;
  }
  if (msg.includes("가격") || msg.includes("얼마")) {
    return `💰 가격 안내드려요!\n\n${demoStore.menu.map((m) => `• ${m.name}: ${m.price}`).join("\n")}\n\n런치 세트(11:00-14:00)는 2,000원 할인됩니다! 🎉`;
  }
  if (msg.includes("안녕") || msg.includes("하이") || msg.includes("hello")) {
    return `안녕하세요! 😊\n${demoStore.name}의 AI 직원입니다!\n\n무엇을 도와드릴까요?\n\n💬 메뉴가 궁금해요\n📅 예약하고 싶어요\n📍 위치가 어디예요\n⏰ 영업시간 알려주세요`;
  }

  return `죄송합니다, 정확한 답변을 드리기 어려운 질문이에요 😅\n\n아래 내용을 물어보시면 바로 답변드릴게요:\n• 메뉴/가격\n• 예약\n• 영업시간\n• 위치/주차\n• 연락처\n\n또는 ${demoStore.phone}으로 전화 주시면 상세히 안내드리겠습니다! 📞`;
}

export default function DemoPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text: `안녕하세요! ${demoStore.name}입니다 😊\n\n무엇을 도와드릴까요?\n\n💬 메뉴가 궁금해요\n📅 예약하고 싶어요\n📍 위치가 어디예요\n⏰ 영업시간 알려주세요`,
      time: getTimeStr(),
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");

    const userMessage: ChatMessage = { role: "user", text: userMsg, time: getTimeStr() };
    setMessages((prev) => [...prev, userMessage]);

    // Simulate typing delay
    setTimeout(() => {
      const reply = getBotReply(userMsg);
      setMessages((prev) => [...prev, { role: "bot", text: reply, time: getTimeStr() }]);
    }, 800);
  };

  const quickReplies = ["메뉴 보기", "예약하기", "영업시간", "위치 안내"];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-lg mx-auto px-4">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">데모 챗봇 체험</h1>
          <p className="text-gray-500 text-sm mt-1">
            &ldquo;{demoStore.name}&rdquo; AI 직원과 대화해보세요
          </p>
        </div>

        {/* KakaoTalk style chat */}
        <div className="bg-[#b2c7d9] rounded-2xl shadow-lg overflow-hidden flex flex-col" style={{ height: "600px" }}>
          {/* Header */}
          <div className="bg-[#a1b8cc] px-4 py-3 flex items-center gap-3">
            <button className="text-gray-700">←</button>
            <div className="flex-1">
              <div className="font-bold text-gray-800 text-sm">{demoStore.name}</div>
              <div className="text-xs text-gray-600">AI 직원 🤖</div>
            </div>
            <span className="text-gray-600 text-lg">☰</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
                {msg.role === "bot" && (
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-lg shrink-0 shadow-sm">
                    🤖
                  </div>
                )}
                <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
                  {msg.role === "bot" && (
                    <span className="text-xs text-gray-600 mb-1 ml-1">{demoStore.name}</span>
                  )}
                  <div className="flex items-end gap-1">
                    {msg.role === "user" && (
                      <span className="text-[10px] text-gray-500 mb-1">{msg.time}</span>
                    )}
                    <div
                      className={`px-3 py-2 rounded-xl text-sm max-w-[260px] whitespace-pre-line shadow-sm ${
                        msg.role === "user"
                          ? "bg-[#fee500] rounded-tr-sm text-gray-900"
                          : "bg-white rounded-tl-sm text-gray-800"
                      }`}
                    >
                      {msg.text}
                    </div>
                    {msg.role === "bot" && (
                      <span className="text-[10px] text-gray-500 mb-1">{msg.time}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Quick replies */}
          <div className="px-4 py-2 flex gap-2 overflow-x-auto">
            {quickReplies.map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  setTimeout(() => {
                    const userMessage: ChatMessage = { role: "user", text: q, time: getTimeStr() };
                    setMessages((prev) => [...prev, userMessage]);
                    setInput("");
                    setTimeout(() => {
                      const reply = getBotReply(q);
                      setMessages((prev) => [...prev, { role: "bot", text: reply, time: getTimeStr() }]);
                    }, 800);
                  }, 100);
                }}
                className="bg-white/80 text-gray-700 px-3 py-1.5 rounded-full text-xs font-medium shrink-0 hover:bg-white transition shadow-sm"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="bg-white px-3 py-2 flex gap-2 items-center">
            <button className="text-gray-400 text-xl">+</button>
            <input
              className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none"
              placeholder="메시지를 입력하세요"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button
              onClick={handleSend}
              className="bg-[#fee500] w-8 h-8 rounded-full flex items-center justify-center text-gray-700 font-bold text-sm hover:bg-yellow-400 transition"
            >
              ↑
            </button>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-gray-400 text-xs">이것은 데모입니다. 실제 서비스에서는 AI가 더 자연스럽게 응답합니다.</p>
        </div>
      </div>
    </div>
  );
}
