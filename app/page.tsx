import Link from "next/link";

const features = [
  { icon: "💬", title: "24시간 자동 응대", desc: "새벽 3시에도 고객 문의에 즉시 답변. 놓치는 고객 없이 매출 UP" },
  { icon: "📅", title: "예약 관리", desc: "카카오톡으로 자동 예약 접수. 전화 안 받아도 예약이 쌓여요" },
  { icon: "❓", title: "FAQ 자동 답변", desc: "반복되는 질문은 AI가 알아서. 사장님은 본업에 집중하세요" },
  { icon: "🌍", title: "다국어 지원", desc: "영어·중국어·일본어 자동 응대. 외국인 고객도 문제없어요" },
];

const industries = [
  { icon: "🍽️", name: "음식점", example: "메뉴 안내, 예약, 영업시간 문의" },
  { icon: "🏥", name: "병원", example: "진료 예약, 진료시간, 위치 안내" },
  { icon: "💇", name: "미용실", example: "시술 메뉴, 가격, 예약 관리" },
  { icon: "📚", name: "학원", example: "수강 문의, 시간표, 등록 안내" },
  { icon: "🛍️", name: "쇼핑몰", example: "상품 문의, 배송 추적, 교환/반품" },
];

const testimonials = [
  { name: "김사장님", biz: "강남 파스타집", text: "전화 응대하느라 요리에 집중 못했는데, 이제 챗봇이 예약까지 알아서 해줘요!", rating: 5 },
  { name: "이원장님", biz: "연세 치과", text: "환자분들이 카톡으로 예약하니까 노쇼도 줄고, 직원 업무도 확 줄었습니다.", rating: 5 },
  { name: "박대표님", biz: "뷰티살롱 헤어", text: "외국인 고객이 영어로 물어봐도 AI가 알아서 답변해줘서 너무 편해요.", rating: 5 },
];

const plans = [
  {
    name: "무료",
    price: "0",
    period: "원/월",
    desc: "시작하기 딱 좋은",
    features: ["월 100건 응답", "기본 챗봇 템플릿", "웹 채팅 위젯", "이메일 지원"],
    cta: "무료로 시작",
    popular: false,
  },
  {
    name: "Pro",
    price: "99,000",
    period: "원/월",
    desc: "성장하는 사업을 위한",
    features: ["무제한 응답", "커스텀 시나리오", "카카오톡 연동", "예약 관리 기능", "다국어 지원", "우선 지원"],
    cta: "Pro 시작하기",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "199,000",
    period: "원/월",
    desc: "대규모 비즈니스를 위한",
    features: ["Pro의 모든 기능", "멀티 채널 연동", "API 접근", "전담 매니저", "맞춤 개발", "SLA 보장"],
    cta: "상담 신청",
    popular: false,
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="text-center animate-fade-in">
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              🚀 소상공인 AI 챗봇 No.1
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              5분 만에<br />
              <span className="text-emerald-500">AI 직원</span>을 고용하세요
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              코딩 몰라도 괜찮아요. 업종만 선택하면 AI가 알아서 만들어줍니다.<br />
              카카오톡·웹사이트에 바로 연결하세요.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/builder"
                className="bg-emerald-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-emerald-600 transition shadow-lg shadow-emerald-200 hover:shadow-emerald-300"
              >
                무료로 시작하기 →
              </Link>
              <Link
                href="/demo"
                className="border-2 border-emerald-500 text-emerald-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-emerald-50 transition"
              >
                데모 체험하기
              </Link>
            </div>
          </div>
          {/* Chat preview */}
          <div className="mt-16 max-w-md mx-auto animate-fade-in-delay">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b">
                <span className="text-xl">🤖</span>
                <span className="font-bold text-gray-800">맛있는파스타 AI직원</span>
                <span className="ml-auto bg-emerald-100 text-emerald-600 text-xs px-2 py-0.5 rounded-full">온라인</span>
              </div>
              <div className="space-y-3">
                <div className="bg-yellow-100 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[80%] text-sm">
                  안녕하세요! 맛있는파스타입니다 😊<br />무엇을 도와드릴까요?
                </div>
                <div className="bg-emerald-500 text-white rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[80%] ml-auto text-sm">
                  오늘 저녁 7시 2명 예약 가능한가요?
                </div>
                <div className="bg-yellow-100 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[80%] text-sm">
                  네! 12월 24일 저녁 7시 2명 예약 가능합니다 ✅<br />성함을 알려주시면 바로 예약 도와드릴게요!
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">AI 직원이 하는 일</h2>
            <p className="text-gray-600 text-lg">사장님 대신 24시간 일하는 똑똑한 AI</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f) => (
              <div key={f.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition">{f.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">어떤 업종이든 OK</h2>
            <p className="text-gray-600 text-lg">우리 가게에 딱 맞는 AI 챗봇을 만들어보세요</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition cursor-pointer group">
                <div className="text-4xl mb-3 group-hover:scale-110 transition">{ind.icon}</div>
                <h3 className="font-bold text-gray-900 mb-1">{ind.name}</h3>
                <p className="text-gray-500 text-xs">{ind.example}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">합리적인 가격</h2>
            <p className="text-gray-600 text-lg">직원 한 명 월급보다 훨씬 저렴해요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-emerald-500 text-white shadow-2xl shadow-emerald-200 scale-105 relative"
                    : "bg-gray-50 text-gray-900"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 text-xs font-bold px-4 py-1 rounded-full">
                    가장 인기 🔥
                  </div>
                )}
                <div className="text-sm font-medium mb-1 opacity-80">{plan.desc}</div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold">{plan.price}</span>
                  <span className="text-sm opacity-70">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-sm">
                      <span>{plan.popular ? "✅" : "✓"}</span> {feat}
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
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">사장님들의 후기</h2>
            <p className="text-gray-600 text-lg">이미 수백 개 매장이 BizBot을 사용하고 있어요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition">
                <div className="flex mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="border-t pt-3">
                  <div className="font-bold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.biz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-500">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">지금 바로 AI 직원을 만들어보세요</h2>
          <p className="text-emerald-100 text-lg mb-8">5분이면 충분합니다. 무료로 시작하세요.</p>
          <Link
            href="/builder"
            className="inline-block bg-white text-emerald-600 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-lg"
          >
            무료로 시작하기 →
          </Link>
        </div>
      </section>
    </div>
  );
}
