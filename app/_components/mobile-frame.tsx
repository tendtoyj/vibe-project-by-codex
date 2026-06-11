import type { ReactNode } from "react";

/**
 * 모바일 우선 캔버스 셸.
 * - 모바일: 화면 가득(full-bleed).
 * - 데스크톱: 중앙 정렬된 폭 제한(~480px) 캔버스 위에 모바일과 같은 구성.
 * 데일리롤의 모든 목업 화면이 공유하는 기본 프레임.
 */
export function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full justify-center bg-surface-neutral">
      <div className="relative flex min-h-dvh w-full max-w-[480px] flex-col bg-canvas sm:my-0 sm:shadow-standard">
        {children}
      </div>
    </div>
  );
}
