import Link from "next/link";

const plans = [
  {
    name: "무료",
    price: "0",
    period: "원/월",
    desc: "시작하기 딱 좋은",
    features: [
      "월 100건 응답",
      "기본 챗봇 템플릿 3종",
      "웹 채팅 위젯",
      "기본 FAQ 자동 답변",
      "이메일 지원",
    ],
    notIncluded: [
      "카카오톡 연동",
      "예약 관리",
      "다국어 지원",
      "커스텀 시나리오",
    ],
    cta: "무료로 시작",
    popular: false,
    color: "gray",
  },
  {
    name: "Pro",
    price: "99,000",
    period: "원/월",
    desc: "성장하는 사업을 위한",
    features: [
      "무제한 응답",
      "모든 업종 템플릿",
      "카카오톡 채널 연동",
      "예약 관리 기능",
      "다국어 지원 (4개국어)",
      "커스텀 시나리오 무제한",
      "실시간 대시보드",
      "우선 이메일/채팅 지원",
    ],
    notIncluded: [
      "API 접근",
      "전담 매니저",
    ],
    cta: "Pro 시작하기",
    popular: true,
    color: "emerald",
  },
  {
    name: "Enterprise",
    price: "199,000",
    period: "원/월",
    desc: "대규모 비즈니스를 위한",
    features: [
      "Pro의 모든 기능",
      "멀티 채널 연동 (인스타, 네이버 등)",
      "REST API 접근",
      "전담 매니저 배정",
      "맞춤 개발 지원",
      "SLA 99.9% 보장",
      "화이트라벨 지원",
      "온보딩 교육",
      "전화 지원",
    ],
    notIncluded: [],
    cta: "상담 신청",
    popular: false,
    color: "gray",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            💰 합리적인 가격
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            직원 한 명 월급보다<br />
            <span className="text-emerald-500">훨씬 저렴해요</span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            AI 직원은 야근 수당도, 4대 보험도 필요 없어요.<br />
            24시간 쉬지 않고 일하는 직원을 합리적인 가격에 고용하세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col ${
                plan.popular
                  ? "bg-emerald-500 text-white shadow-2xl shadow-emerald-200 relative md:scale-105"
                  : "bg-white text-gray-900 shadow-sm border border-gray-100"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                  가장 인기 🔥
                </div>
              )}
              <div className={`text-sm font-medium mb-1 ${plan.popular ? "text-emerald-100" : "text-gray-500"}`}>
                {plan.desc}
              </div>
              <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
              <div className="mb-6">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                <span className={`text-sm ${plan.popular ? "text-emerald-100" : "text-gray-500"}`}>{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-6 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5">{plan.popular ? "✅" : "✅"}</span>
                    <span>{feat}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feat) => (
                  <li key={feat} className={`flex items-start gap-2 text-sm ${plan.popular ? "text-emerald-200" : "text-gray-400"}`}>
                    <span className="mt-0.5">—</span>
                    <span className="line-through">{feat}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/builder"
                className={`block text-center py-3 rounded-full font-bold transition ${
                  plan.popular
                    ? "bg-white text-emerald-600 hover:bg-gray-100"
                    : "bg-emerald-500 text-white hover:bg-emerald-600"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-10">자주 묻는 질문</h2>
          <div className="space-y-4">
            {[
              {
                q: "무료 플랜으로도 충분한가요?",
                a: "월 100건 이하의 문의가 들어오는 소규모 매장이라면 무료 플랜으로 충분합니다. 필요할 때 언제든 업그레이드할 수 있어요.",
              },
              {
                q: "카카오톡 연동은 어떻게 하나요?",
                a: "Pro 플랜 이상에서 카카오톡 채널 연동을 지원합니다. 카카오 비즈니스 계정만 있으면 5분 만에 연동할 수 있어요.",
              },
              {
                q: "언제든 해지할 수 있나요?",
                a: "네! 약정 없이 월 단위 구독이라 언제든 해지 가능합니다. 해지해도 남은 기간까지는 이용할 수 있어요.",
              },
              {
                q: "여러 매장에서 쓸 수 있나요?",
                a: "Pro 플랜은 매장 1개, Enterprise 플랜은 최대 10개 매장까지 지원합니다. 그 이상은 별도 문의해주세요.",
              },
            ].map((item) => (
              <div key={item.q} className="bg-white rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-2">Q. {item.q}</h3>
                <p className="text-gray-600 text-sm">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-4">아직 고민되시나요?</p>
          <Link
            href="/builder"
            className="inline-block bg-emerald-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-emerald-600 transition shadow-lg shadow-emerald-200"
          >
            무료로 먼저 체험하기 →
          </Link>
        </div>
      </div>
    </div>
  );
}
