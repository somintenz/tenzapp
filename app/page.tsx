"use client";

import { useState } from "react";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: "runclub Running Crew",
    description: "서울에서 함께 달리는 러닝크루, runclub. 매주 새로운 코스와 함께 건강한 라이프스타일을 만들어가세요.",
    url: "https://tenzapp.netlify.app",
    logo: "https://tenzapp.netlify.app/logo.png",
    sameAs: [
      "https://instagram.com/runclub",
      "https://threads.net/runclub",
      "https://youtube.com/runclub",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "서울",
      addressCountry: "KR",
    },
    sport: "Running",
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">R</span>
              </div>
              <span className="font-bold text-xl text-zinc-900 dark:text-white">runclub</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">소개</a>
              <a href="#schedule" className="text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">스케줄</a>
              <a href="#gallery" className="text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">갤러리</a>
              <a href="#faq" className="text-zinc-600 dark:text-zinc-400 hover:text-orange-500 transition-colors">FAQ</a>
            </div>
            <a
              href="#join"
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-full font-medium transition-colors"
            >
              가입하기
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10 dark:from-orange-500/5 dark:to-amber-500/5" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-400/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-400/20 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="inline-flex items-center gap-2 bg-orange-100 dark:bg-orange-500/10 text-orange-600 dark:text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            매주 토요일 오전 7시 러닝
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-zinc-900 dark:text-white mb-6 leading-tight">
            함께 달리는
            <br />
            <span className="text-orange-500">즐거움</span>
          </h1>
          <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            서울의 다양한 코스를 함께 달리며 건강한 라이프스타일과
            <br className="hidden sm:block" />
            소중한 커뮤니티를 만들어가는 runclub 러닝크루입니다.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all hover:shadow-lg hover:shadow-orange-500/25"
            >
              크루 가입하기
            </button>
            <a
              href="#about"
              className="border-2 border-zinc-300 dark:border-zinc-700 hover:border-orange-500 dark:hover:border-orange-500 text-zinc-900 dark:text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors"
            >
              더 알아보기
            </a>
            <a
              href="https://threads.net"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 border-2 border-zinc-300 dark:border-zinc-700 hover:border-orange-500 dark:hover:border-orange-500 text-zinc-900 dark:text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.332-3.023.88-.73 2.088-1.146 3.594-1.236 1.1-.066 2.122.04 3.04.282-.058-.797-.322-1.422-.784-1.858-.58-.548-1.453-.825-2.597-.825h-.076c-.873.012-1.588.208-2.124.586-.47.33-.751.78-.837 1.34l-2.111-.352c.171-1.03.672-1.878 1.49-2.525.935-.738 2.163-1.126 3.655-1.156h.09c1.712 0 3.066.473 4.021 1.405.916.895 1.39 2.15 1.412 3.733l.003.087c.004.08.004.155.004.232 0 .08 0 .153-.004.226l-.003.09c1.065.552 1.9 1.31 2.474 2.25.797 1.31 1.062 2.81.77 4.336-.393 2.05-1.603 3.77-3.502 4.983-1.69 1.078-3.782 1.632-6.224 1.648zm.447-7.594c1.18-.072 2.065-.467 2.632-1.174.476-.593.77-1.418.872-2.455-.678-.144-1.406-.205-2.167-.162-1.038.062-1.856.333-2.432.805-.506.413-.76.947-.731 1.543.039.762.464 1.364 1.198 1.694.51.23 1.12.308 1.744.268l-.116-.52z" />
              </svg>
              Threads
            </a>
          </div>
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">150+</div>
              <div className="text-zinc-500 text-sm mt-1">크루원</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">200+</div>
              <div className="text-zinc-500 text-sm mt-1">런닝 세션</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">5km</div>
              <div className="text-zinc-500 text-sm mt-1">평균 거리</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              runclub은 이런 크루예요
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              단순히 달리는 것을 넘어, 함께하는 가치를 추구합니다
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
              title="모든 레벨 환영"
              description="처음 시작하는 분부터 마라톤 완주자까지, 모든 레벨의 러너를 환영합니다. 페이스 그룹으로 나눠 모두가 즐길 수 있어요."
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
              title="다양한 코스"
              description="한강, 남산, 올림픽공원 등 서울의 아름다운 러닝 코스를 매주 새롭게 탐험합니다."
            />
            <FeatureCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="즐거운 소셜"
              description="런닝 후 함께하는 브런치, 월간 파티, 마라톤 원정 등 다양한 소셜 활동을 즐겨요."
            />
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="schedule" className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Weekly Schedule
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              매주 정기 런닝과 함께 다양한 프로그램을 운영합니다
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <ScheduleCard
              day="토요일"
              time="오전 7:00"
              title="주간 정기 런닝"
              description="5km ~ 10km 코스 러닝. 페이스별 그룹으로 진행됩니다."
              location="장소: 매주 변경 (카카오톡 공지)"
              isMain
            />
            <ScheduleCard
              day="수요일"
              time="저녁 7:30"
              title="야간 러닝"
              description="퇴근 후 가볍게 즐기는 5km 러닝"
              location="장소: 여의도 한강공원"
            />
            <ScheduleCard
              day="매월 첫째 주"
              time="토요일"
              title="롱런 데이"
              description="10km 이상 장거리 러닝 (선택 참여)"
              location="장소: 별도 공지"
            />
            <ScheduleCard
              day="매월 마지막 주"
              time="토요일 런닝 후"
              title="브런치 모임"
              description="런닝 후 함께하는 브런치 & 네트워킹"
              location="장소: 근처 카페/레스토랑"
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-zinc-50 dark:bg-zinc-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              함께한 순간들
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              runclub과 함께 만들어가는 추억들
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-400 to-amber-500 ${
                  i === 1 || i === 6 ? "md:col-span-2 md:row-span-2 aspect-square" : "aspect-square"
                }`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-white/50 text-4xl font-bold">{i}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-600 font-medium"
            >
              인스타그램에서 더 보기
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              자주 묻는 질문
            </h2>
          </div>
          <div className="space-y-4">
            <FAQItem
              question="러닝 초보자도 참여할 수 있나요?"
              answer="물론이죠! runclub은 모든 레벨의 러너를 환영합니다. 5km를 처음 도전하시는 분부터 풀마라톤 완주자까지 다양한 멤버들이 함께합니다. 페이스별로 그룹을 나눠 모두가 즐겁게 달릴 수 있어요."
            />
            <FAQItem
              question="가입비나 월회비가 있나요?"
              answer="기본 러닝 참여는 무료입니다! 다만, 크루 유니폼, 마라톤 원정, 특별 이벤트 등은 별도 비용이 발생할 수 있어요."
            />
            <FAQItem
              question="어떻게 가입하나요?"
              answer="아래 가입하기 버튼을 클릭하시면 카카오톡 오픈채팅방 링크로 연결됩니다. 간단한 자기소개 후 바로 다음 러닝에 참여하실 수 있어요!"
            />
            <FAQItem
              question="준비물이 따로 있나요?"
              answer="편한 러닝화와 운동복만 준비해주세요. 물은 코스에 따라 개인이 준비하시거나 크루에서 제공합니다."
            />
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-24 bg-gradient-to-br from-orange-500 to-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            함께 달릴 준비 되셨나요?
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            runclub과 함께라면 러닝이 더 즐거워집니다.
            <br />
            지금 바로 가입하고 이번 주 토요일에 만나요!
          </p>
          <a
            href="https://open.kakao.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-orange-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition-shadow"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3C6.477 3 2 6.463 2 10.692c0 2.633 1.737 4.958 4.359 6.313-.144.531-.548 2.044-.576 2.228-.04.26.096.257.203.187.084-.055 2.635-1.75 3.699-2.456.42.061.858.093 1.315.093 5.523 0 10-3.463 10-7.692C22 6.463 17.523 3 12 3z" />
            </svg>
            카카오톡으로 가입하기
          </a>
          <p className="text-white/70 text-sm mt-6">
            * 오픈채팅방 링크로 연결됩니다
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-900 dark:bg-black py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-bold text-xl text-white">runclub Running Crew</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="https://threads.net" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.59 12c.025 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.96-.065-1.182.408-2.256 1.332-3.023.88-.73 2.088-1.146 3.594-1.236 1.1-.066 2.122.04 3.04.282-.058-.797-.322-1.422-.784-1.858-.58-.548-1.453-.825-2.597-.825h-.076c-.873.012-1.588.208-2.124.586-.47.33-.751.78-.837 1.34l-2.111-.352c.171-1.03.672-1.878 1.49-2.525.935-.738 2.163-1.126 3.655-1.156h.09c1.712 0 3.066.473 4.021 1.405.916.895 1.39 2.15 1.412 3.733l.003.087c.004.08.004.155.004.232 0 .08 0 .153-.004.226l-.003.09c1.065.552 1.9 1.31 2.474 2.25.797 1.31 1.062 2.81.77 4.336-.393 2.05-1.603 3.77-3.502 4.983-1.69 1.078-3.782 1.632-6.224 1.648zm.447-7.594c1.18-.072 2.065-.467 2.632-1.174.476-.593.77-1.418.872-2.455-.678-.144-1.406-.205-2.167-.162-1.038.062-1.856.333-2.432.805-.506.413-.76.947-.731 1.543.039.762.464 1.364 1.198 1.694.51.23 1.12.308 1.744.268l-.116-.52z" />
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="border-t border-zinc-800 mt-8 pt-8 text-center">
            <p className="text-zinc-500 text-sm">
              © 2026 runclub Running Crew. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Registration Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="relative bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6 animate-in">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">크루 가입 신청</h2>
              <p className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm">
                runclub과 함께 달릴 준비가 되셨나요?
              </p>
            </div>

            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  이름
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="홍길동"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  연락처
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  placeholder="010-1234-5678"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  이메일
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="example@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  러닝 경험
                </label>
                <select
                  id="experience"
                  name="experience"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                >
                  <option value="">선택해주세요</option>
                  <option value="beginner">입문 (처음이에요)</option>
                  <option value="intermediate">중급 (5km 이상 가능)</option>
                  <option value="advanced">고급 (10km 이상 가능)</option>
                  <option value="marathon">마라톤 완주 경험 있음</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                  하고 싶은 말 (선택)
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="가입 동기나 궁금한 점을 적어주세요"
                  className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold text-lg transition-all hover:shadow-lg hover:shadow-orange-500/25 mt-2"
              >
                신청하기
              </button>
            </form>

            <p className="text-center text-zinc-400 text-xs mt-4">
              신청 후 카카오톡으로 안내 메시지를 보내드립니다
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white dark:bg-zinc-800 p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-orange-100 dark:bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500 mb-5">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-3">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{description}</p>
    </div>
  );
}

interface ScheduleCardProps {
  day: string;
  time: string;
  title: string;
  description: string;
  location: string;
  isMain?: boolean;
}

function ScheduleCard({ day, time, title, description, location, isMain }: ScheduleCardProps) {
  return (
    <div
      className={`p-6 rounded-2xl border ${
        isMain
          ? "bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/20"
          : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
      }`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${
            isMain
              ? "bg-orange-500 text-white"
              : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
          }`}
        >
          {day}
        </span>
        <span className="text-zinc-500 dark:text-zinc-400 text-sm">{time}</span>
      </div>
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white mb-2">{title}</h3>
      <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-3">{description}</p>
      <p className="text-zinc-500 dark:text-zinc-500 text-xs">{location}</p>
    </div>
  );
}

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  return (
    <details className="group bg-zinc-50 dark:bg-zinc-900 rounded-xl">
      <summary className="flex items-center justify-between cursor-pointer p-6 list-none">
        <span className="font-medium text-zinc-900 dark:text-white">{question}</span>
        <svg
          className="w-5 h-5 text-zinc-500 group-open:rotate-180 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="px-6 pb-6">
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{answer}</p>
      </div>
    </details>
  );
}
