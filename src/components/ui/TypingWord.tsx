"use client";

import { useEffect, useRef, useState } from "react";

/** Từ đổi dần ở banner: gõ – giữ – xoá – gõ từ kế tiếp. Người bật "giảm chuyển động" chỉ thấy từ đầu. */
export default function TypingWord({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0]);
  const state = useRef({ w: 0, i: words[0].length, del: true });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const s = state.current;
    const loop = () => {
      if (s.del) {
        s.i--;
        if (s.i <= 0) {
          s.del = false;
          s.w = (s.w + 1) % words.length;
        }
      } else {
        s.i++;
        if (s.i >= words[s.w].length) {
          s.del = true;
          setText(words[s.w]);
          timer = setTimeout(loop, 2400);
          return;
        }
      }
      setText(words[s.w].slice(0, Math.max(s.i, 0)) || " ");
      timer = setTimeout(loop, s.del ? 35 : 70);
    };
    timer = setTimeout(loop, 2400);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <span className="vg-type-mark" style={{ minWidth: "9ch", display: "inline-block" }} aria-label={words[0]}>
      {text}
    </span>
  );
}
