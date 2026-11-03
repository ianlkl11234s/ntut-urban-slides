import type { Page, SlideMeta } from '@open-slide/core';
import pages, { LangForce, notes as zhNotes } from '../week09/index';
import { glossary } from './glossary';

// Week 09 英文版：頁面直接沿用 slides/week09（正本），只強制顯示 .en 文字（英文來自 week09/en.ts）。
// 內容要改請改 week09；講者備註＝頁面英文對照（glossary.ts）＋ week09 的中文講稿。

const en =
  (P: Page): Page =>
  () => (
    <LangForce.Provider value="en">
      <P />
    </LangForce.Provider>
  );

export const meta: SlideMeta = {
  title: 'Week 09 · Practice & Build (English)',
  createdAt: '2026-11-01T16:00:00.000Z',
};

export const notes: (string | undefined)[] = zhNotes.map((n, i) =>
  [glossary[i], n && `**講稿**\n${n}`].filter(Boolean).join('\n\n'),
);

export default pages.map(en);
