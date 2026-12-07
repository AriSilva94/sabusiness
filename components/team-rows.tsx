import type { ReactNode } from "react";

export function TeamRows({ rows, className = "" }: { rows: { title: ReactNode; text: string }[]; className?: string }) {
  return (
    <div className={`flex flex-col gap-[30px] ${className}`}>
      {rows.map(({ title, text }, index) => (
        <div
          key={index}
          className="mx-auto flex w-full max-w-[1140px] items-center justify-center rounded-[30px] border border-body p-2.5 max-tabletx:justify-between max-tablet:flex-col max-mobilex:justify-start"
        >
          <div className="flex w-[23.488%] flex-col items-start justify-center p-2.5 max-tabletx:w-[30%] max-tabletx:items-center max-tablet:w-full">
            <h3 className="font-kalista text-[17px] leading-[25px] text-ink max-tabletx:text-center max-mobile:text-[23px] max-mobile:leading-[1.5]">
              {title}
            </h3>
          </div>
          <div className="flex w-[72.414%] justify-around pt-[13px] max-tabletx:w-[70%] max-tablet:w-full">
            <p className="w-[98.883%] self-center text-[20px] leading-6 max-laptop:leading-[30px] max-mobile:text-justify max-mobile:text-[17px]">
              {text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
