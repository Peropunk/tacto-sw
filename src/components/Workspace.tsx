import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { SortableBlock } from './SortableBlock';
import { BLOCKS, type BlockType } from '../data/blockTypes';

export interface ProgramBlock {
  id: string;
  type: BlockType;
  value?: number;
}

interface WorkspaceProps {
  program: ProgramBlock[];
  onValueChange: (id: string, val: number) => void;
}

export const Workspace: React.FC<WorkspaceProps> = ({ program, onValueChange }) => {
  const { setNodeRef } = useDroppable({
    id: 'workspace-droppable',
  });

  return (
    <div className="flex-1 bg-gray-100 h-screen flex flex-col items-center overflow-y-auto pt-10 pb-40">
       <div className="mb-4 text-gray-500 font-medium">Program Chain (Start here)</div>
       
       <div 
         ref={setNodeRef}
         className="flex flex-col items-center min-h-[500px] w-full max-w-2xl border-2 border-dashed border-gray-300 rounded-xl p-8 bg-none transition-colors hover:border-blue-300 ring-offset-2"
       >
         <SortableContext 
           items={program.map(p => p.id)} 
           strategy={verticalListSortingStrategy}
         >
           {program.map((block) => (
             <SortableBlock 
               key={block.id} 
               id={block.id} 
               blockDef={BLOCKS[block.type]} 
               value={block.value}
               onValueChange={onValueChange}
             />
           ))}
         </SortableContext>
         
         {program.length === 0 && (
           <div className="text-gray-400 mt-20 text-lg">
             Drag blocks here to build your program
           </div>
         )}
       </div>
    </div>
  );
};
