"use client";

import { useState } from "react";

const industries = [
  { id: "restaurant", icon: "🍽️", name: "음식점" },
  { id: "hospital", icon: "🏥", name: "병원" },
  { id: "salon", icon: "💇", name: "미용실" },
  { id: "academy", icon: "📚", name: "학원" },
  { id: "shop", icon: "🛍️", name: "쇼핑몰" },
  { id: "other", icon: "🏢", name: "기타" },
];

interface BotScenario {
  greeting: string;
  faqs: { question: string; answer: string }[];
  reservation: string;
}

interface ChatMessage {
  role: "bot" | "user";
  text: string;
}

function ChatPreview({ scenario, storeName }: { scenario: BotScenario | null; storeName: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  const greeting = scenario?.greeting || `안녕하세요! ${storeName || "우리 가게"}입니다 😊\n무엇을 도와드릴까요?`;

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setInput("");

    const newMessages: ChatMessage[] = [...messages, { role: "user", text: userMsg }];

    // Simple FAQ matching
    let reply = "죄송합니다, 해당 문의는 담당자에게 연결해 드리겠습니다. 잠시만 기다려주세요! 🙏";
    if (scenario) {
      const matched = scenario.faqs.find(
        (faq) =>
          userMsg.includes(faq.question.slice(0, 4)) ||
          faq.question.toLowerCase().includes(userMsg.toLowerCase().slice(0, 4))
      );
      if (matched) {
        reply = matched.answer;
      } else if (userMsg.includes("예약") || userMsg.includes("reservation")) {
        reply = scenario.reservation;
      }
    }

    newMessages.push({ role: "bot", text: reply });
    setMessages(newMessages);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 flex flex-col h-[500px]">
      <div className="flex items-center gap-2 p-4 border-b">
        <span className="text-xl">🤖</span>
        <span className="font-bold text-gray-800">{storeName || "AI 챗봇"}</span>
        <span className="ml-auto bg-emerald-100 text-emerald-600 text-xs px-2 py-0.5 rounded-full">미리보기</span>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#b2c7d9]">
        <div className="bg-yellow-100 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%] text-sm whitespace-pre-line">
          {greeting}
        </div>
        {messages.map((msg, i) => (
          <div
            key={i}
            className={
              msg.role === "user"
                ? "bg-yellow-300 rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[85%] ml-auto text-sm"
                : "bg-yellow-100 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[85%] text-sm whitespace-pre-line"
            }
          >
            {msg.text}
          </div>
        ))}
      </div>
      <div className="p-3 border-t flex gap-2">
        <input
          className="flex-1 border border-gray-200 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-emerald-400"
          placeholder="메시지를 입력하세요..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button
          onClick={handleSend}
          className="bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-emerald-600 transition"
        >
          전송
        </button>
      </div>
    </div>
  );
}

export default function BuilderPage() {
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState("");
  const [storeInfo, setStoreInfo] = useState({
    name: "",
    hours: "",
    address: "",
    phone: "",
    services: "",
  });
  const [scenario, setScenario] = useState<BotScenario | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/generate-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ industry, storeInfo }),
      });
      const data = await res.json();
      if (data.scenario) {
        setScenario(data.scenario);
        setStep(3);
      } else {
        alert("챗봇 생성에 실패했습니다. 다시 시도해주세요.");
      }
    } catch {
      alert("서버 오류가 발생했습니다. 다시 시도해주세요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AI 챗봇 만들기</h1>
          <p className="text-gray-600 mt-2">4단계만 따라오세요. 5분이면 완성!</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition ${
                  step >= s ? "bg-emerald-500 text-white" : "bg-gray-200 text-gray-500"
                }`}
              >
                {step > s ? "✓" : s}
              </div>
              {s < 4 && <div className={`w-12 h-1 rounded ${step > s ? "bg-emerald-500" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Steps */}
          <div className="lg:col-span-3">
            {/* Step 1 */}
            {step === 1 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Step 1. 업종을 선택하세요</h2>
                <p className="text-gray-500 mb-6">업종에 맞는 최적의 챗봇을 만들어드려요</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {industries.map((ind) => (
                    <button
                      key={ind.id}
                      onClick={() => setIndustry(ind.id)}
                      className={`p-6 rounded-xl border-2 transition text-center ${
                        industry === ind.id
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-gray-200 hover:border-emerald-300"
                      }`}
                    >
                      <div className="text-3xl mb-2">{ind.icon}</div>
                      <div className="font-medium">{ind.name}</div>
                    </button>
                  ))}
                </div>
                <button
                  disabled={!industry}
                  onClick={() => setStep(2)}
                  className="mt-8 w-full bg-emerald-500 text-white py-3 rounded-full font-bold hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  다음 단계 →
                </button>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Step 2. 가게 정보를 입력하세요</h2>
                <p className="text-gray-500 mb-6">AI가 이 정보를 바탕으로 챗봇을 만들어요</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">가게 이름 *</label>
                    <input
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
                      placeholder="예: 맛있는파스타"
                      value={storeInfo.name}
                      onChange={(e) => setStoreInfo({ ...storeInfo, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">영업시간</label>
                    <input
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
                      placeholder="예: 매일 11:00 - 22:00 (월요일 휴무)"
                      value={storeInfo.hours}
                      onChange={(e) => setStoreInfo({ ...storeInfo, hours: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">주소</label>
                    <input
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
                      placeholder="예: 서울시 강남구 테헤란로 123"
                      value={storeInfo.address}
                      onChange={(e) => setStoreInfo({ ...storeInfo, address: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">전화번호</label>
                    <input
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500"
                      placeholder="예: 02-1234-5678"
                      value={storeInfo.phone}
                      onChange={(e) => setStoreInfo({ ...storeInfo, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">메뉴/서비스 *</label>
                    <textarea
                      className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 min-h-[120px]"
                      placeholder="예: 까르보나라 15,000원 / 토마토파스타 13,000원 / 리조또 16,000원"
                      value={storeInfo.services}
                      onChange={(e) => setStoreInfo({ ...storeInfo, services: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 border-2 border-gray-300 text-gray-600 py-3 rounded-full font-bold hover:bg-gray-50 transition"
                  >
                    ← 이전
                  </button>
                  <button
                    disabled={!storeInfo.name || !storeInfo.services || loading}
                    onClick={handleGenerate}
                    className="flex-1 bg-emerald-500 text-white py-3 rounded-full font-bold hover:bg-emerald-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "AI가 만들고 있어요... ⏳" : "챗봇 생성하기 🤖"}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && scenario && (
              <div className="bg-white rounded-2xl p-8 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Step 3. 챗봇 시나리오 미리보기</h2>
                <p className="text-gray-500 mb-6">AI가 만든 챗봇을 확인하고 오른쪽에서 테스트해보세요</p>

                <div className="space-y-4">
                  <div className="bg-emerald-50 rounded-xl p-4">
                    <h3 className="font-bold text-emerald-800 mb-2">💬 인사말</h3>
                    <p className="text-sm text-gray-700 whitespace-pre-line">{scenario.greeting}</p>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4">
                    <h3 className="font-bold text-blue-800 mb-2">❓ 자주 묻는 질문 (FAQ)</h3>
                    <div className="space-y-3">
                      {scenario.faqs.map((faq, i) => (
                        <div key={i} className="text-sm">
                          <div className="font-medium text-gray-800">Q: {faq.question}</div>
                          <div className="text-gray-600 mt-1">A: {faq.answer}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-4">
                    <h3 className="font-bold text-purple-800 mb-2">📅 예약 안내</h3>
                    <p className="text-sm text-gray-700 whitespace-pre-line">{scenario.reservation}</p>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 border-2 border-gray-300 text-gray-600 py-3 rounded-full font-bold hover:bg-gray-50 transition"
                  >
                    ← 수정하기
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    className="flex-1 bg-emerald-500 text-white py-3 rounded-full font-bold hover:bg-emerald-600 transition"
                  >
                    이대로 완성하기 ✅
                  </button>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">챗봇 생성 완료!</h2>
                <p className="text-gray-600 mb-8">
                  <strong>{storeInfo.name}</strong>의 AI 직원이 준비됐어요
                </p>

                <div className="bg-gray-50 rounded-xl p-6 text-left mb-8">
                  <h3 className="font-bold text-gray-900 mb-4">📋 연동 방법</h3>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <span className="bg-yellow-400 text-gray-900 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0">1</span>
                      <div>
                        <div className="font-medium">카카오톡 채널 연동</div>
                        <p className="text-sm text-gray-500">카카오 비즈니스 &gt; 채널 관리 &gt; 챗봇 설정에서 API URL을 입력하세요</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="bg-yellow-400 text-gray-900 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0">2</span>
                      <div>
                        <div className="font-medium">웹사이트 위젯 설치</div>
                        <p className="text-sm text-gray-500">아래 코드를 웹사이트 &lt;body&gt; 태그 끝에 붙여넣으세요</p>
                        <code className="block bg-gray-900 text-emerald-400 text-xs p-3 rounded-lg mt-2 overflow-x-auto">
                          {`<script src="https://bizbot.kr/widget.js" data-bot-id="bot_abc123"></script>`}
                        </code>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="bg-yellow-400 text-gray-900 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0">3</span>
                      <div>
                        <div className="font-medium">테스트하기</div>
                        <p className="text-sm text-gray-500">오른쪽 미리보기에서 바로 테스트해보세요!</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setStep(1);
                      setIndustry("");
                      setStoreInfo({ name: "", hours: "", address: "", phone: "", services: "" });
                      setScenario(null);
                    }}
                    className="flex-1 border-2 border-emerald-500 text-emerald-600 py-3 rounded-full font-bold hover:bg-emerald-50 transition"
                  >
                    새 챗봇 만들기
                  </button>
                  <a
                    href="/demo"
                    className="flex-1 bg-emerald-500 text-white py-3 rounded-full font-bold hover:bg-emerald-600 transition text-center"
                  >
                    데모 페이지에서 테스트 →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Chat Preview */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <h3 className="text-sm font-medium text-gray-500 mb-3">💬 실시간 미리보기</h3>
              <ChatPreview scenario={scenario} storeName={storeInfo.name} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
