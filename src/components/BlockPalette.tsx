import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { BLOCKS, type BlockType } from '../data/blockTypes';
import { Block } from './Block';

interface PaletteItemProps {
  type: BlockType;
}

const PaletteItem: React.FC<PaletteItemProps> = ({ type }) => {
  const { attributes, listeners, setNodeRef } = useDraggable({
    id: `palette-${type}`,
    data: {
      type,
      isPalette: true,
    }
  });

  return (
    <div ref={setNodeRef} {...listeners} {...attributes} className="mb-4 cursor-grab active:cursor-grabbing hover:scale-105 transition-transform">
      <Block id={`palette-${type}`} blockDef={BLOCKS[type]} isPaletteItem />
    </div>
  );
};

interface BlockPaletteProps {
  onLoadExample: (type: 'ADD' | 'MULTIPLY') => void;
}

export const BlockPalette: React.FC<BlockPaletteProps> = ({ onLoadExample }) => {
  return (
    <div className="w-72 bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col items-center py-6 shadow-xl z-30">
      {/* <h2 className="text-2xl font-black mb-6 text-gray-800 tracking-tight">TACTO</h2> */}
      
      <div className="w-full px-6 mb-6">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0">Examples</h3>
        <div className="flex gap-2">
            <button 
              onClick={() => onLoadExample('ADD')}
              className="flex-1 bg-blue-100 text-blue-700 text-xs font-bold py-2 px-2 rounded hover:bg-blue-200 transition-colors"
            >
              2 + 3
            </button>
            <button 
              onClick={() => onLoadExample('MULTIPLY')}
              className="flex-1 bg-orange-100 text-orange-700 text-xs font-bold py-2 px-2 rounded hover:bg-orange-200 transition-colors"
            >
              4 × 5
            </button>
        </div>
      </div>

      <div className="w-full border-t border-gray-100 my-2"></div>

      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 mt-4">Blocks</h3>
      
      <div className="flex flex-col gap-2 pb-10">
        {(Object.keys(BLOCKS) as BlockType[]).map((type) => (
          <PaletteItem key={type} type={type} />
        ))}
      </div>
    </div>
  );
};
