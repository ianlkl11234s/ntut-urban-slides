import type { Page, SlideMeta } from '@open-slide/core';
import pages, { LangForce, notes as zhNotes } from '../week08/index';
import { glossary } from './glossary';

// Week 08 英文版：頁面直接沿用 slides/week08（正本），只強制顯示 .en 文字。
// 內容要改請改 week08；這裡的講者備註＝頁面英文對照（glossary.ts）＋ week08 的中文講稿。

const en =
  (P: Page): Page =>
  () => (
    <LangForce.Provider value="en">
      <P />
    </LangForce.Provider>
  );

export const meta: SlideMeta = {
  title: 'Week 08 · Concepts & Cases (English)',
  createdAt: '2026-10-27T03:00:00.000Z',
};

export const notes: (string | undefined)[] = zhNotes.map((n, i) =>
  [glossary[i], n && `**講稿**\n${n}`].filter(Boolean).join('\n\n'),
);

export default pages.map(en);
