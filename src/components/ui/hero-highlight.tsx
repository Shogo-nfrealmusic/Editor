"use client";
import { cn } from "../../../lib/utils";
import { useMotionValue, motion, useMotionTemplate } from "motion/react";
import React from "react";


/**
 * 画面中央に子要素を配置し、背景にドット＋マウス追従のハイライトを敷く
 * - デフォルト配色はニュートラル（紫なし）
 * - className / containerClassName で自由に拡張可能
 */
export const HeroHighlight = ({
  children,
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // ニュートラルなドットパターン（ライト/ダーク）
  const dotPatterns = {
    light: {
      default: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16'%3E%3Ccircle fill='%23e5e5e5' cx='10' cy='10' r='2.5'/%3E%3C/svg%3E")`,
      hover:   `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16'%3E%3Ccircle fill='%23909090' cx='10' cy='10' r='2.5'/%3E%3C/svg%3E")`,
    },
    dark: {
      default: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16'%3E%3Ccircle fill='%233a3a3a' cx='10' cy='10' r='2.5'/%3E%3C/svg%3E")`,
      hover:   `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='16' height='16'%3E%3Ccircle fill='%236a6a6a' cx='10' cy='10' r='2.5'/%3E%3C/svg%3E")`,
    },
  };

  function handleMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    if (!currentTarget) return;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={cn(
        // 高さはお好みで。h-[70vh] 前後が使いやすい
        "group relative flex h-[70vh] w-full items-center justify-center bg-white dark:bg-black",
        containerClassName
      )}
      onMouseMove={handleMouseMove}
    >
      {/* ドット背景（ライト） */}
      <div
        className="pointer-events-none absolute inset-0 dark:hidden"
        style={{ backgroundImage: dotPatterns.light.default }}
      />
      {/* ドット背景（ダーク） */}
      <div
        className="pointer-events-none absolute inset-0 hidden dark:block"
        style={{ backgroundImage: dotPatterns.dark.default }}
      />

      {/* ホバー時の“スポットライト”—ライトテーマ */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 dark:hidden"
        style={{
          backgroundImage: dotPatterns.light.hover,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              220px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
          maskImage: useMotionTemplate`
            radial-gradient(
              220px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
        }}
      />
      {/* ホバー時の“スポットライト”—ダークテーマ */}
      <motion.div
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition duration-300 group-hover:opacity-100 dark:block"
        style={{
          backgroundImage: dotPatterns.dark.hover,
          WebkitMaskImage: useMotionTemplate`
            radial-gradient(
              220px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
          maskImage: useMotionTemplate`
            radial-gradient(
              220px circle at ${mouseX}px ${mouseY}px,
              black 0%,
              transparent 100%
            )
          `,
        }}
      />

      {/* コンテンツ（中央） */}
      <div className={cn("relative z-20", className)}>{children}</div>
    </div>
  );
};

/**
 * テキストの一部をグラデでハイライト
 * デフォルトはニュートラル（白系）—紫は使わない
 */
export const Highlight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.span
      // 左→右に帯が伸びる
      initial={{ backgroundSize: "0% 100%" }}
      animate={{ backgroundSize: "100% 100%" }}
      transition={{ duration: 0.9, ease: "linear", delay: 0.15 }}
      className={cn(
        "relative inline-block rounded-md px-2 py-0.5",
        // 視認性を保ちつつ上品に見えるニュートラル系グラデ
        "bg-gradient-to-r from-neutral-200/80 to-neutral-400/80 text-black",
        "dark:from-white/18 dark:to-white/36 dark:text-white",
        // 少しだけ持ち上げて読みやすく
        "shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]",
        className
      )}
      style={{
        display: "inline-block",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "left center",
      }}
    >
      {children}
    </motion.span>
  );
};
