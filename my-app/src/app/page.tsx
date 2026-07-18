import Image from "next/image";
import Link from "next/link";

function Divider() {
  return (
    <div className="h-1 w-full max-w-[1196px] shrink-0 rounded-full bg-white/5" />
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="w-full text-center text-xl font-bold text-white md:text-2xl">
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-black to-[#605c9b]">
      <div className="absolute inset-0 opacity-10">
        <Image
          src="/images/bg-rectangle.png"
          alt=""
          fill
          className="object-cover"
        />
      </div>

      <div className="relative flex flex-col items-center gap-16 px-6 py-16 sm:px-16 md:gap-[120px] md:px-[98px] md:py-[84px]">
        <p className="text-center text-sm font-light text-white">
          바이브코딩 워크샵
        </p>

        <div className="flex w-full max-w-[1235px] flex-col gap-24 md:gap-[300px]">
          {/* 표지 */}
          <div className="flex w-full flex-col items-center gap-10 text-center">
            <h1
              className="font-fraunces text-5xl font-bold text-white sm:text-7xl md:text-[120px]"
              style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
            >
              introducing myself
            </h1>
            <div className="text-sm font-normal leading-[1.4] text-[#a3a3a3] sm:text-base md:text-xl">
              <p>
                안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다
              </p>
              <p>
                안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소겠습니다
              </p>
              <p>
                안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를
              </p>
              <p>
                안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다안녕하세요 제 소개를 해보겠습니다
              </p>
            </div>
          </div>

          {/* 본문 */}
          <div className="flex w-full flex-col items-center gap-10 md:gap-[60px]">
            {/* 이름 섹션 */}
            <div className="flex w-full flex-col items-center gap-6 text-center text-white">
              <SectionLabel>이름</SectionLabel>
              <div className="flex w-full flex-col items-center gap-2">
                <p className="text-3xl font-light leading-[1.4] sm:text-4xl md:text-[60px]">
                  {"제 이름은 "}
                  <span className="font-semibold">이은비</span>
                  입니당
                </p>
                <p className="text-2xl font-bold leading-[1.4] md:text-[40px]">
                  李恩妃
                </p>
              </div>
            </div>

            <Divider />

            <div className="flex w-full flex-col items-center gap-24 md:gap-[200px]">
              <div className="flex w-full flex-col items-center gap-10 md:gap-[60px]">
                {/* 사진 섹션 */}
                <div className="flex w-full flex-col items-center gap-6">
                  <SectionLabel>사진</SectionLabel>
                  <p className="text-center text-xl font-light leading-[1.4] text-white md:text-[32px]">
                    사진이 아무거나 필요하다고 하네요
                  </p>
                  <div className="grid w-full grid-cols-2 gap-4 sm:gap-6 md:flex md:items-center md:justify-center">
                    <div className="relative aspect-[300/287] w-full overflow-hidden rounded-[10px] md:h-[287px] md:w-[300px]">
                      <Image
                        src="/images/img-6714-1.png"
                        alt="이은비 소개 사진 1"
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 300px, 45vw"
                      />
                    </div>
                    <div className="relative aspect-[300/287] w-full overflow-hidden rounded-[10px] md:h-[287px] md:w-[300px]">
                      <Image
                        src="/images/img-6714-2.png"
                        alt="이은비 소개 사진 2"
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 300px, 45vw"
                      />
                    </div>
                    <div className="relative aspect-[215/287] w-full overflow-hidden rounded-[10px] md:h-[287px] md:w-[215px]">
                      <Image
                        src="/images/img-6834-1.png"
                        alt="이은비 소개 사진 3"
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 215px, 45vw"
                      />
                    </div>
                    <div className="relative aspect-[215/287] w-full overflow-hidden rounded-[10px] md:h-[287px] md:w-[215px]">
                      <Image
                        src="/images/img-6724-1.png"
                        alt="이은비 소개 사진 4"
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 215px, 45vw"
                      />
                    </div>
                  </div>
                </div>

                <Divider />

                {/* ㅇㅇ... 섹션 */}
                <div className="flex w-full flex-col items-center gap-6">
                  <SectionLabel>ㅇㅇ...</SectionLabel>
                  <p className="whitespace-pre-wrap text-center text-xl font-light leading-[1.4] text-white md:text-[32px]">
                    마으리ㅡ이르른ㅁ너ㅏㄹ ㄴ ㄹ나ㅓㅜㅜ 넝
                  </p>
                </div>

                <Divider />

                {/* 소감 */}
                <div className="flex w-full flex-col items-center gap-6">
                  <SectionLabel>소감</SectionLabel>
                  <div className="text-center text-3xl font-light leading-[1.4] text-white sm:text-4xl md:text-[60px]">
                    <p>무슨 내용이 들어가야 하는지</p>
                    <p className="font-bold">모르겠어요</p>
                  </div>
                </div>

                <Divider />

                {/* 직업 */}
                <div className="flex w-full flex-col items-center gap-6">
                  <SectionLabel>직업</SectionLabel>
                  <p className="text-center text-3xl font-light leading-[1.4] text-white sm:text-4xl md:text-[60px]">
                    쉬었음 청년
                  </p>
                </div>

                <Divider />

                {/* 더 할 말 */}
                <div className="flex w-full flex-col items-center gap-6">
                  <SectionLabel>더 할 말</SectionLabel>
                  <p className="text-center text-3xl font-light leading-[1.4] text-white sm:text-4xl md:text-[60px]">
                    없음
                  </p>
                </div>
              </div>

              {/* 감사합니다 */}
              <div className="flex flex-wrap items-baseline justify-center gap-3 text-center text-white">
                <p className="text-4xl font-semibold leading-[1.4] sm:text-6xl md:text-[100px]">
                  감사합니다
                </p>
                <p
                  className="font-fraunces text-4xl font-bold leading-[1.4] sm:text-6xl md:text-[100px]"
                  style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
                >
                  Thankyou
                </p>
              </div>

              <Link
                href="/next"
                className="rounded-full border border-white/20 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 md:text-base"
              >
                다음으로
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
