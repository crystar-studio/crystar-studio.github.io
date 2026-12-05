import { buildKeyVisual } from '../components/key-visual.js';

/**
 * STORYブロック。
 * キービジュアル ＋ 本文 ＋ 任意のリンクボタン。
 * novel を持つ作品はサイト内の小説ビューへ、data.link があれば外部にも案内する。
 */
export function renderStory({ data, resolve, work }) {
  const visuals = (data.visuals ?? []).map(resolve);
  const links = [];
  if (work?.novel) {
    links.push({ href: `read.html?code=${work.code}`, label: data.novelLabel ?? 'READ' });
  }
  if (data.link) {
    links.push({ href: data.link.href, label: data.link.label ?? 'GO', external: true });
  }

  // キービジュアル → 本文 → ボタン の順に、少しずつ遅らせて出す
  return `
    ${visuals.length ? buildKeyVisual(visuals, 'scale') : ''}

    <div class="block-text" data-reveal style="--reveal-delay: 120ms">
      ${toParagraphs(data.text)}
    </div>

    ${links.map(link => `<a class="go-button" href="${link.href}" ${link.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
              data-reveal style="--reveal-delay: 220ms">
             <span class="go-button__label">${link.label}</span>
           </a>`).join('\n')}
  `;
}

/**
 * 改行を段落に変換する。データ側では普通に改行を書けばよい。
 * 行頭の全角スペース（字下げ）はそのまま残す。trim() や \s は全角スペースも
 * 空白として削ってしまうため、ここでは半角の空白と改行だけを対象にしている。
 */
export const toParagraphs = (text = '') =>
  text
    .replace(/^(?:[ \t]*\r?\n)+/, '')   // 書き始めの空行だけを落とす
    .replace(/\s+$/, '')
    .split(/\r?\n[ \t]*\r?\n/)         // 空行で段落に分ける
    .filter((block) => block.trim())
    .map((block) => `<p>${block.replace(/\r?\n/g, '<br>')}</p>`)
    .join('');
