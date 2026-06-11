"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CaretRight,
  CircleNotch,
  GoogleLogo,
  WarningCircle,
} from "@phosphor-icons/react";
import { MobileFrame } from "./_components/mobile-frame";

type AuthStatus = "idle" | "loading" | "error";

// 채워지는 줄 미리보기용 더미 구성 — 각 줄이 서로 다른 진척으로 채워진다.
// (mint는 상호작용/선택 전용이므로 사진 타일은 중립 톤 그라데이션으로 둔다)
const TILE_GRADIENTS = [
  "linear-gradient(135deg, #e8efe9, #cdd9d2)",
  "linear-gradient(135deg, #efe9e2, #d9cfc3)",
  "linear-gradient(135deg, #e6ebf0, #cdd6df)",
  "linear-gradient(135deg, #f0ece6, #ddd3c6)",
  "linear-gradient(135deg, #e9ece9, #d2d8d1)",
];

const TILES_PER_ROW = 11;
const PREVIEW_ROWS = [
  { filled: 4 },
  { filled: 3 },
  { filled: 2 },
];

function FillingPreview() {
  return (
    <div
      className="flex flex-col gap-2.5"
      aria-hidden
    >
      {PREVIEW_ROWS.map((row, rowIndex) => (
        <div key={rowIndex} className="flex items-center gap-1.5">
          {Array.from({ length: TILES_PER_ROW }).map((_, tileIndex) => {
            const isFilled = tileIndex < row.filled;
            // 왼쪽→오른쪽, 위→아래 순으로 잔잔히 자리 잡도록 stagger
            const delay = (rowIndex * 2 + tileIndex) * 90;
            return (
              <div
                key={tileIndex}
                className={
                  isFilled
                    ? "animate-tile-fill aspect-square flex-1 rounded-[2px]"
                    : "aspect-square flex-1 rounded-[2px] border border-hairline bg-surface-neutral"
                }
                style={
                  isFilled
                    ? {
                        background:
                          TILE_GRADIENTS[
                            (rowIndex * 2 + tileIndex) % TILE_GRADIENTS.length
                          ],
                        animationDelay: `${delay}ms`,
                      }
                    : undefined
                }
              />
            );
          })}
          <CaretRight
            size={14}
            weight="bold"
            className="shrink-0 text-hairline"
          />
        </div>
      ))}
    </div>
  );
}

export default function WelcomeScreen() {
  const router = useRouter();
  const [status, setStatus] = useState<AuthStatus>("idle");
  const attempts = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleStart() {
    if (status === "loading") return;
    setStatus("loading");
    attempts.current += 1;

    // 실제 Google OAuth는 목업 범위 밖. 연결 지연을 흉내 낸다.
    // 첫 시도는 인증 실패를 보여주고, 다시 시도하면 다음 화면(S002)으로 진입한다.
    timer.current = setTimeout(() => {
      if (attempts.current === 1) {
        setStatus("error");
      } else {
        router.push("/new-roll");
      }
    }, 1200);
  }

  const isLoading = status === "loading";
  const isError = status === "error";

  return (
    <MobileFrame>
      <main className="flex min-h-dvh flex-col px-6 pb-10 pt-14">
        {/* 가치 + 미리보기: 화면 중앙에서 제품 정체성을 전한다 */}
        <div className="flex flex-1 flex-col justify-center gap-12">
          <FillingPreview />

          <div className="flex flex-col gap-3">
            <span className="text-[13px] font-bold tracking-tight text-brand">
              데일리롤
            </span>
            <h1 className="text-[28px] font-bold leading-[1.3] tracking-[-0.5px] text-fg sm:text-[32px]">
              사진첩 속 장면으로,
              <br />
              해온 시간을 돌아보다
            </h1>
            <p className="text-sm leading-[1.5] text-muted">
              체크가 아니라 내가 고른 한 장이 칸을 채워요.
            </p>
          </div>
        </div>

        {/* 단일 CTA (하단 고정 느낌) + 인라인 오류 안내 */}
        <div className="flex flex-col gap-3">
          {isError && (
            <div className="flex items-start gap-2 rounded-[2px] border-l-2 border-warning bg-surface-alt px-3 py-2.5">
              <WarningCircle
                size={16}
                weight="fill"
                className="mt-px shrink-0 text-warning-deep"
              />
              <p className="text-[13px] leading-[1.4] text-body">
                잠깐 연결이 안 됐어요. 다시 시도해 볼까요?
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleStart}
            disabled={isLoading}
            aria-busy={isLoading}
            className="flex h-14 w-full items-center justify-center gap-2.5 rounded-[2px] border border-[#d8dfe6] bg-canvas text-base font-bold text-fg shadow-soft transition-colors hover:bg-surface-neutral disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:bg-canvas"
          >
            {isLoading ? (
              <>
                <CircleNotch
                  size={20}
                  weight="bold"
                  className="animate-spin-slow text-muted"
                />
                <span className="text-body">연결 중</span>
              </>
            ) : (
              <>
                <GoogleLogo size={20} weight="bold" className="text-fg" />
                <span>{isError ? "다시 시도하기" : "Google로 시작하기"}</span>
              </>
            )}
          </button>
        </div>
      </main>
    </MobileFrame>
  );
}
