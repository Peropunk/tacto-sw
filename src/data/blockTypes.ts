export type BlockType = 'START' | 'NUMBER' | 'ADD' | 'SUBTRACT' | 'MULTIPLY' | 'SPEAK' | 'END';

export interface BlockDefinition {
  type: BlockType;
  label: string;
  image: string; // Path to image
  hasInput?: boolean;
}

export const BLOCKS: Record<BlockType, BlockDefinition> = {
  START: {
    type: 'START',
    label: 'Start',
    image: '/blocks/start.png',
  },
  NUMBER: {
    type: 'NUMBER',
    label: 'Number',
    image: '/blocks/number.png',
    hasInput: true,
  },
  ADD: {
    type: 'ADD',
    label: 'Add',
    image: '/blocks/add.png',
  },
  SUBTRACT: {
    type: 'SUBTRACT',
    label: 'Subtract',
    image: '/blocks/subtract.png',
  },
  MULTIPLY: {
    type: 'MULTIPLY',
    label: 'Multiply',
    image: '/blocks/multiply.png',
  },
  SPEAK: {
    type: 'SPEAK',
    label: 'Speak',
    image: '/blocks/speak.png',
  },
  END: {
    type: 'END',
    label: 'End',
    image: '/blocks/end.png',
  },
};
