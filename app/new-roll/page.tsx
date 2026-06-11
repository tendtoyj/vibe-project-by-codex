import Link from "next/link";
import { CaretLeft } from "@phosphor-icons/react/dist/ssr";
import { MobileFrame } from "../_components/mobile-frame";

/**
 * S002 습관 줄 만들기 — 아직 미구현(다음 목업 단계).
 * S001 환영 화면의 CTA 흐름이 끊기지 않도록 둔 최소 placeholder.
 */
export default function NewRollPlaceholder() {
  return (
    <MobileFrame>
      <main className="flex min-h-dvh flex-col px-6 pb-10 pt-6">
        <Link
          href="/"
          className="-ml-1 inline-flex w-fit items-center gap-1 py-2 text-sm font-medium text-muted transition-colors hover:text-brand"
        >
          <CaretLeft size={18} weight="bold" />
          돌아가기
        </Link>

        <div className="flex flex-1 flex-col justify-center gap-3">
          <span className="text-[13px] font-bold tracking-tight text-brand">
            다음 화면
          </span>
          <h1 className="text-[24px] font-bold leading-[1.3] tracking-[-0.5px] text-fg">
            습관 줄 만들기
          </h1>
          <p className="text-sm leading-[1.6] text-muted">
            로그인이 끝나면 첫 줄을 만들 차례예요. 이 화면(S002)은 다음
            목업 단계에서 채워집니다.
          </p>
        </div>
      </main>
    </MobileFrame>
  );
}
