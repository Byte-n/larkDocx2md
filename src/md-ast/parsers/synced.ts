import type { BlockParser, ParserContext } from '../parser.js';
import type { DocxBlock } from '../../lib/types.js';
import type { MdBlockNode } from '../types.js';

/**
 * 同步块源块（block_type=49）：
 * 真实内容存放在 children 中，`source_synced` 仅是占位文本（“同步块”），忽略之。
 */
export const syncedBlockParser: BlockParser = {
  blockType: 49,
  consumesChildren: true,
  parse (block: DocxBlock, ctx: ParserContext): MdBlockNode {
    return {
      type: 'syncedBlock',
      children: ctx.parseChildren(block),
    };
  },
};

/**
 * 同步块引用块（block_type=50）：
 * 自身没有内容，只记录源文档与源块 id，由 transformer 异步解析源内容并替换。
 */
export const syncedBlockRefParser: BlockParser = {
  blockType: 50,
  parse (block: DocxBlock): MdBlockNode {
    const ref = block.reference_synced;
    return {
      type: 'syncedBlockRef',
      sourceDocumentId: ref?.source_document_id ?? '',
      sourceBlockId: ref?.source_block_id ?? '',
    };
  },
};
