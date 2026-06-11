# 벤치마크 리서치 — 데일리롤

> Vibe UX · benchmark-research 산출물
> 조사일: 2026-06-10
> 기반: docs/idea.md
> 심화: 일부 수행 — 1차 출처(App Store/공식) 정밀 확인으로 가격·카피 보강. **2026-06-10 추가 심화:** Momentum 공식 사이트·App Store를 내장 브라우징(WebFetch)으로 재확인해 플랫폼·사진 추가 방식·카피를 정정(아래 `(심화)` 표시). 구조화 스크랩(Firecrawl)·스크린샷 캡처(Playwright)는 해당 MCP가 커넥터 설정에서 비활성화돼 여전히 미수행 — 디자인 화면 관찰은 못 함.

## 한 줄 요약
사진 기반 습관 앱은 거의 전부 "지금 찍어 인증 → 스트릭 → (AI) 검증"으로 수렴해 있고, **이미 찍어둔 사진을 골라 채우며 부담 없이 돌아보는 회고형**과 **습관을 가로지르는 전체 모자이크 보기**는 비어 있다 — 데일리롤이 들어갈 빈틈이다.

## 경쟁·참고 서비스 한눈에 보기

### 직접 경쟁 (Direct)
| # | 서비스 | URL | 한 줄 포지셔닝 | 타깃 | 가격 |
|---|--------|-----|--------------|------|------|
| 1 | Momentum (Photo habit tracker) | [trymomentum.app](https://www.trymomentum.app/) · [App Store](https://apps.apple.com/us/app/photo-habit-tracker-momentum/id6746295673) | "습관을 영상으로" — 습관마다 사진을 쌓아 영상 리캡으로. 플랫폼: iPhone·Mac(M1+)·Apple Vision (Apple 전용, 웹·Android 없음) (심화 정정) | 비주얼 기록 선호하는 습관러 | 무료 + Pro $2.99/$9.99/$19.99 · Lifetime $14.99 (심화) |
| 2 | Proofs: Photo Habit Tracker | [App Store](https://apps.apple.com/us/app/proofs-photo-habit-tracker/id6746654626) | AI가 사진을 검증하는 "인증" 습관 트래커, 솔로/그룹 | 부정 없이 인증하고 싶은 사람 | 무료 + 구독 月 $9.99~$12.99 · 年 $24.99~$49.99 (심화, ※1회 구매 아님) |
| 3 | PhotoHabit (Habit Tracker - Photo Habit) | [App Store](https://apps.apple.com/us/app/habit-tracker-photo-habit/id6747147474) | 매번 사진으로 인증하며 캘린더에 스트릭을 쌓는 트래커 | 시각적 증거로 동기 얻는 사람 | 미표기(별도 확인 필요) |
| 4 | ReelHabits | [App Store](https://apps.apple.com/us/app/reelhabits-pic-habit-tracking/id6475118464) | 사진으로 습관을 기록해 "성취 갤러리"를 만든다 | 사진으로 성취감 느끼는 사람 | 미표기(별도 확인 필요) |
| 5 | Day N (데이 엔) | [참고](https://edu.dasfl.com/entry/%EC%8A%B5%EA%B4%80-%EC%9D%B8%EC%A6%9D%EC%83%B7-%EB%8B%AC%EB%A0%A5-%ED%83%80%EC%9E%84%EB%9E%A9%EC%8A%A4-day-n-%EA%B0%80%EC%9D%B4%EB%93%9C) | 매일 한 장 → 타임랩스 영상으로 변화 추이 보기 (국내) | 성장/다이어트/육아 기록러 | 미표기(별도 확인 필요) |

### 간접 경쟁·대체재 / 참고 레퍼런스
| # | 서비스 | URL | 왜 참고하는가 | 겹치는 지점 |
|---|--------|-----|--------------|------------|
| 1 | HabitKit | [habitkit.app](https://www.habitkit.app/) | idea.md가 말한 "타일형 습관 추적"의 원형 — GitHub 잔디식 그리드 (무료 + Pro 月 $1.99·年 $11.99·Lifetime $29.99, 심화) | 습관마다 줄/그리드를 채우는 밀도감·시각화 |
| 2 | 1 Second Everyday | [1se.co](https://1se.co/) | "Remember & Relive Years In Minutes" — 회고의 정수 | 과거를 모아 한눈에 돌아보는 무게중심 |
| 3 | See How You Eat / FoodView | [seehowyoueat.com](https://seehowyoueat.com/) · [App Store](https://apps.apple.com/us/app/foodview-photo-food-diary/id1490525916) | idea.md가 말한 "식사 사진 피드"의 원형, **사진첩 불러오기 지원** | 사진을 쭉 모아 회고하는 피드, 라이브러리 import |
| 4 | Day One | [App Store](https://apps.apple.com/us/app/day-one-journal-private-diary/id1044867788) | 사진 그리드 + "On this day" 회고 장치 | 사진 그리드 레이아웃, 과거 돌아보기 |

## 핵심 기능 비교
데일리롤의 핵심 기능을 기준으로, 각 서비스가 그걸 어떻게(혹은 안) 다루는지.

| 기능/측면 | Momentum | HabitKit | Proofs | 1 Second Everyday |
|----------|----------|----------|--------|-------------------|
| 사진으로 칸 채우기 | ✅ 사진 썸네일 | ❌ 색 타일만 | ✅ 사진(증거) | △ 1초 영상 클립 |
| 사진첩에서 불러오기 | △ "지금 찍기" 중심, import 불명확 | — (사진 안 씀) | ❌ 인증샷 촬영 전제 | ✅ Smart-Fill로 과거 채움 |
| 무게중심: 회고 vs 인증 | 인증·기록(+영상 리캡) | 인증·스트릭 | **인증·AI검증·반부정** | **회고("relive")** |
| 멀티 습관 동시 운영 | ✅ 습관별 줄 | ✅ 습관별 그리드 | ✅ | ❌ 보통 1개 타임라인 |
| 습관별 가로 타임라인(줄) | ✅ 거의 동일 | △ 잔디 그리드 | ❌ 갤러리형 | ❌ |
| 전체 모자이크(습관 무관) | ❌ | ❌ | △ 통합 갤러리 | ❌(영상 한 편) |
| 스트릭/연속 압박 | ✅ 불꽃 카운터 | ✅ 강조 | ✅ 강조 | ❌ 약함 |
| 플랫폼 | iOS 앱 | iOS·Android | iOS | iOS·Android |
| 공유(한 장/한 편) | ✅ 영상 리캡 | ✅ 그리드 이미지 | △ 친구 공유 | ✅ 영상 |

## 관찰 — 잘하는 점 / 아쉬운 점
- **Momentum**: 잘함 — 습관마다 가로 줄에 사진 썸네일이 채워지는 레이아웃이 데일리롤 컨셉과 가장 가깝고 깔끔하다(images/01.png). 카피도 "스트릭·압박이 아니라 돌아보기"를 표방해 회고 지향이 분명. 아쉬움 — 막상 UI엔 스트릭 불꽃이 있고(images/01.png), Apple 생태계 전용(웹·Android 없음) + **습관별 줄만 있고 전체 모자이크 뷰는 없음**(*"Every habit stays organized in its own timeline"*). **(심화 정정)** 사진 추가 방식은 단정할 수 없다 — App Store는 *"Snap a photo every time you complete a habit"*(즉석)이지만 공식 사이트는 *"Upload the visual proof as is"*(업로드 시사)로 두 1차 출처가 엇갈린다. 즉 "즉석 촬영 전제"는 과장이며, 다만 **"기존 사진첩에서 골라 채우기"를 핵심 동선으로 내세운 곳은 없음**.
- **HabitKit**: 잘함 — 잔디 그리드의 "채워지는 맛"과 밀도감이 강력하다(images/03.png). 아쉬움 — 사진이 아니라 **색 타일**이라 "내가 이렇게 해왔구나"를 사진으로 보는 회고감이 없다. idea.md의 절반(타일)만 충족.
- **Proofs**: 잘함 — AI 검증으로 "진짜 했다"는 신뢰가 강함. 아쉬움 — 반부정·검증이 핵심이라 **부담 없는 회고**와 정반대. 사진첩 불러오기 자체가 컨셉에 어긋남.
- **1 Second Everyday**: 잘함 — 과거를 모아 "다시 본다"는 회고 무게중심이 데일리롤과 같은 결. 아쉬움 — 결과물이 영상 한 편이라 **여러 습관을 한눈에 비교**하거나 사진첩식 밀도로 훑는 맛은 없음.

## 사이트 메시징·가격 상세 (심화 · 1차 출처 정밀 확인)
> Firecrawl 정밀 스크랩이 비활성화돼, App Store/공식 페이지를 직접 읽어 **문구를 그대로 인용**했다. 스크린샷 기반 디자인 관찰은 Playwright 비활성화로 미수행.

### Momentum  *(2026-06-10 WebFetch 재확인)*
- **서브타이틀(App Store):** "Turn habits into a video"
- **헤드라인(공식 사이트):** *"turn your habits into beautiful visual journals."*
- **서브카피(공식 사이트):** *"With Momentum, snap a photo to track habit you want to build — watch your progress turn into a shareable video."*
- **본문 핵심 인용:** *"It's not about streaks or pressure — it's about proof that you're trying, and a way to remember how far you've come."* / *"Snap a photo every time you complete a habit."* / *"…being able to look back and say, 'I did it.'"* / **(심화)** *"No pressure to be perfect. Upload the visual proof as is."* / *"Every habit stays organized in its own timeline."*
- **사진 출처 (심화 정정):** App Store 설명은 *"Snap a photo every time you complete a habit"*(즉석)인데, 공식 사이트는 *"Upload the visual proof as is"*(업로드)로 **두 1차 출처가 엇갈린다.** → "즉석 촬영 전제"는 단정 불가. 단 **"기존 사진첩에서 큐레이션해 채우기"를 핵심으로 내세운 문구는 어디에도 없음.** (정확한 입력 메커니즘은 실제 앱 설치 없이는 확정 불가 — 추가 확인 필요.)
- **플랫폼 (심화 정정):** iPhone(iOS 17+) · **Mac(macOS 14+, M1 이상)** · **Apple Vision(visionOS 1+)**. → 기존 "iOS 앱 전용"은 부정확. 단 **웹·Android는 없음** → 우리의 "반응형 웹" 빈틈은 유지.
- **가격:** 무료 + Momentum Pro 인앱 $2.99 / $9.99 / $19.99, Lifetime $14.99.
- **메모(중요):** 카피상으로는 "스트릭·압박이 아니라 돌아보기"를 표방 — 데일리롤의 회고 무게중심과 **표면적으로 가장 겹친다**. 그러나 ①습관별 줄만 있고 **전체 모자이크 없음**(*"Every habit stays organized in its own timeline"*) ②**웹·Android 없음** ③사진 입력은 큐레이션 회고가 아니라 "완료 시 한 장"의 인증/기록 프레임 — 우리의 빈틈(웹·전체 모자이크·사진첩 큐레이션 무게중심)은 유지된다.

### Proofs
- **서브타이틀:** "Daily AI Proof Tracking"
- **본문 인용:** *"Prove each habit with a quick photo. AI checks it, streak grows, progress is visible—solo or with friends."*
- **가격:** 무료 + 구독 — 월 $9.99~$12.99, 연 $24.99~$49.99. **기본 조사의 "1회 구매"는 오류**였음(심화로 정정).

### HabitKit
- **헤드라인:** "Change Your Life One Habit at a Time"
- **서브카피:** "Track your habits with ease and view your daily progress in a clear, intuitive way…"
- **가격:** 무료 + Pro 월 $1.99 · 연 $11.99 · Lifetime $29.99.

## 참고 이미지
| 파일 | 무엇인지 | 출처 |
|------|----------|------|
| images/01.png | Momentum 메인 — 습관별 가로 줄에 사진 썸네일이 채워짐(데일리롤 컨셉과 최근접) | [trymomentum.app](https://www.trymomentum.app/images/hero.png) |
| images/02.png | Momentum 작동 방식 화면 | [trymomentum.app](https://www.trymomentum.app/images/how_it_works_1.png) |
| images/03.png | HabitKit 메인 — GitHub 잔디식 색 타일 그리드(타일 레퍼런스) | [habitkit.app](https://www.habitkit.app/screens/screen_1.png) |
| images/04.png | HabitKit 화면 — 그리드/스트릭 상세 | [habitkit.app](https://www.habitkit.app/screens/screen_2.png) |

## 우리의 차별 프레이밍  ← 이 리서치의 결론
사진 습관 시장은 "지금 찍어 인증 → 스트릭 → AI 검증"이라는 **인증·압박 축**에 빽빽하게 몰려 있다(Proofs·PhotoHabit·ReelHabits). 회고 쪽엔 1SE가 있지만 영상 한 편이라 여러 습관의 결을 사진첩처럼 훑지 못한다. 타일의 밀도감(HabitKit)은 사진이 아니라 색이다. 데일리롤은 이 셋이 비운 교차점 — **사진 × 회고 × 멀티습관 밀도** — 에 선다.

**(심화로 드러난 핵심 · 2026-06-10 정정)** 가장 가까운 Momentum은 카피상 "스트릭·압박이 아니라 돌아보기"를 표방해 우리와 표면이 겹친다. 1차 출처를 다시 긁어 두 가지를 **정정**했다: ①Momentum은 "iOS 앱 전용"이 아니라 **iPhone·Mac·Apple Vision**(그러나 **웹·Android는 없음**) ②사진 입력은 "즉석 촬영 전제"로 단정할 수 없다 — 사이트가 *"Upload the visual proof as is"*로 업로드를 시사한다. **그럼에도** 데일리롤의 wedge는 더 또렷해졌다: 정정 후에도 Momentum에는 ⓐ**반응형 웹이 없고** ⓑ**습관을 가로지르는 전체 모자이크가 없으며**(*"Every habit stays organized in its own timeline"*) ⓒ업로드를 허용하더라도 그건 "완료 인증 한 장"이지 **"사진첩을 큐레이션해 돌아보는" 무게중심은 아니다**. 즉 우리의 진짜 차별점은 단순 "import 지원 여부"가 아니라 **사진첩 큐레이션을 회고의 중심에 놓는 경험 · 반응형 웹 · 전체 모자이크** 세 가지다.

- **빈틈/기회:** 사진 import 자체는 일부 존재한다(1SE Smart-Fill, Momentum의 "Upload"). 하지만 그걸 **회고의 핵심 동선으로 삼아 "사진첩을 큐레이션해 일상을 돌아보게" 만드는 제품은 없다.** 여기에 **습관을 가로지르는 전체 모자이크 보기**(경쟁군에 사실상 부재)와 **반응형 웹**(Apple 전용 Momentum·iOS 위주 경쟁군에 없음)을 더한 교차점이 빈틈이다.
- **우리의 자리(포지셔닝):** 인증 도구가 아니라 **"내 사진첩으로 습관을 돌아보는 회고 캔버스"**. 습관 트래커의 줄 구조 + 사진첩 피드의 회고감을 합친, 폰 브라우저에서 바로 쓰는 **반응형 웹**.
- **차별 포인트:**
  1. **촬영 인증이 아닌 사진첩 큐레이션** — 스트릭·검증 압박을 빼고 "골라 채우며 돌아보는" 경험으로 무게중심 이동.
  2. **전체 모자이크 뷰** — 습관 구분 없이 모든 사진을 사진첩처럼 모아 일상 전체를 한 장으로 보여주는, 경쟁사에 없는 회고 화면.

## 출처
- [Momentum — Photo habit tracker](https://www.trymomentum.app/)
- [Proofs: Photo Habit Tracker (App Store)](https://apps.apple.com/us/app/proofs-photo-habit-tracker/id6746654626)
- [Habit Tracker - Photo Habit (App Store)](https://apps.apple.com/us/app/habit-tracker-photo-habit/id6747147474)
- [ReelHabits (App Store)](https://apps.apple.com/us/app/reelhabits-pic-habit-tracking/id6475118464)
- [Day N 가이드 (dasfl)](https://edu.dasfl.com/entry/%EC%8A%B5%EA%B4%80-%EC%9D%B8%EC%A6%9D%EC%83%B7-%EB%8B%AC%EB%A0%A5-%ED%83%80%EC%9E%84%EB%9E%A9%EC%8A%A4-day-n-%EA%B0%80%EC%9D%B4%EB%93%9C)
- [HabitKit](https://www.habitkit.app/)
- [1 Second Everyday](https://1se.co/)
- [See How You Eat](https://seehowyoueat.com/) · [FoodView (App Store)](https://apps.apple.com/us/app/foodview-photo-food-diary/id1490525916)
- [Day One (App Store)](https://apps.apple.com/us/app/day-one-journal-private-diary/id1044867788)
