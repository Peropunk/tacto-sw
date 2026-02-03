import { useState } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  type DragStartEvent,
  type DragEndEvent,
  useSensor, 
  useSensors, 
  PointerSensor,
  closestCenter 
} from '@dnd-kit/core';
import { arrayMove } from '@dnd-kit/sortable';
import { BlockPalette } from './components/BlockPalette';
import { Workspace, type ProgramBlock } from './components/Workspace';
import { Block } from './components/Block';
import { ControlPanel } from './components/ControlPanel';
import { BLOCKS, type BlockType } from './data/blockTypes';
import { executeProgram } from './utils/interpreter';

function App() {
  const [program, setProgram] = useState<ProgramBlock[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<BlockType | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const id = active.id as string;
    
    setActiveId(id);
    
    if (id.startsWith('palette-')) {
      const type = active.data.current?.type as BlockType;
      setActiveType(type);
    } else {
      const block = program.find(b => b.id === id);
      if (block) setActiveType(block.type);
    }
  };

  const handleDragOver = () => {
    // Optional
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (!over) {
      setActiveId(null);
      setActiveType(null);
      return;
    }

    const activeStringId = active.id as string;
    const isPaletteItem = activeStringId.startsWith('palette-');

    if (isPaletteItem) {
      const type = active.data.current?.type as BlockType;
      if (!type) return;

      const isOverWorkspace = over.id === 'workspace-droppable' || program.some(p => p.id === over.id);

      if (isOverWorkspace) {
        const newBlock: ProgramBlock = {
          id: crypto.randomUUID(),
          type,
          value: type === 'NUMBER' ? 0 : undefined,
        };

        setProgram((prev) => {
           const overIndex = prev.findIndex((p) => p.id === over.id);
           
           if (overIndex >= 0) {
             const newProgram = [...prev];
             newProgram.splice(overIndex, 0, newBlock);
             return newProgram;
           } else {
             return [...prev, newBlock];
           }
        });

        const utterance = new SpeechSynthesisUtterance(`${BLOCKS[type].label} block added`);
        window.speechSynthesis.speak(utterance);
      }
    } 
    else if (active.id !== over.id) {
       setProgram((items) => {
         const oldIndex = items.findIndex((item) => item.id === active.id);
         const newIndex = items.findIndex((item) => item.id === over.id);
         return arrayMove(items, oldIndex, newIndex);
       });
    }

    setActiveId(null);
    setActiveType(null);
  };

  const handleValueChange = (id: string, val: number) => {
    setProgram(prev => prev.map(p => p.id === id ? { ...p, value: val } : p));
  };

  const handleRun = async () => {
    setIsRunning(true);
    try {
      await executeProgram(program);
    } catch (e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setProgram([]);
    window.speechSynthesis.cancel();
  };

  const handleLoadExample = (type: 'ADD' | 'MULTIPLY') => {
    const newProgram: ProgramBlock[] = [];
    if (type === 'ADD') {
         newProgram.push(
            { id: crypto.randomUUID(), type: 'START' },
            { id: crypto.randomUUID(), type: 'NUMBER', value: 2 },
            { id: crypto.randomUUID(), type: 'NUMBER', value: 3 },
            { id: crypto.randomUUID(), type: 'ADD' },
            { id: crypto.randomUUID(), type: 'SPEAK' },
            { id: crypto.randomUUID(), type: 'END' }
        );
    } else {
         newProgram.push(
            { id: crypto.randomUUID(), type: 'START' },
            { id: crypto.randomUUID(), type: 'NUMBER', value: 4 },
            { id: crypto.randomUUID(), type: 'NUMBER', value: 5 },
            { id: crypto.randomUUID(), type: 'MULTIPLY' },
            { id: crypto.randomUUID(), type: 'SPEAK' },
            { id: crypto.randomUUID(), type: 'END' }
        );
    }
    setProgram(newProgram);
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance("Example program loaded");
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="relative flex h-screen w-full bg-gray-50 overflow-hidden text-gray-900 font-sans">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <BlockPalette onLoadExample={handleLoadExample} />
        <Workspace program={program} onValueChange={handleValueChange} />
        
        <ControlPanel onRun={handleRun} onReset={handleReset} isRunning={isRunning} />

        <DragOverlay>
           {activeId && activeType ? (
             <Block 
               id={activeId} 
               blockDef={BLOCKS[activeType]} 
               isOverlay 
             />
           ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}

export default App;
