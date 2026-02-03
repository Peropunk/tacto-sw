import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Block } from './Block';
import type { BlockDefinition } from '../data/blockTypes';

interface SortableBlockProps {
  id: string;
  blockDef: BlockDefinition;
  value?: number;
  onValueChange: (id: string, val: number) => void;
}

export const SortableBlock: React.FC<SortableBlockProps> = ({ id, blockDef, value, onValueChange }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="mb-[-8px] relative z-0 hover:z-10">
        {/* Negative margin for 'snapping' visual if connectors overlap? 
            The images have tabs.
            Start block: bump bottom.
            Next block: dent top.
            If we stack them, they should overlap slightly.
            Let's try -12px margin-bottom based on the visual "tab" size. 
            Adjust logic as needed.
        */}
      <Block 
        id={id} 
        blockDef={blockDef} 
        value={value} 
        onValueChange={onValueChange} 
      />
    </div>
  );
};
