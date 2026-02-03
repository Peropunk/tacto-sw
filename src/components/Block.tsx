import React from 'react';
import { clsx } from 'clsx';
import { Play, Square, MessageSquare, Plus, Minus, X } from 'lucide-react';
import type { BlockDefinition, BlockType } from '../data/blockTypes';

interface BlockProps {
  id: string;
  blockDef: BlockDefinition;
  value?: number;
  onValueChange?: (id: string, val: number) => void;
  isOverlay?: boolean;
  isPaletteItem?: boolean;
}

const getBlockColor = (type: BlockType): string => {
  switch (type) {
    case 'START':
    case 'END':
      return '#F59E0B'; // amber-500
    case 'NUMBER':
      return '#3B82F6'; // blue-500
    case 'ADD':
    case 'SUBTRACT':
    case 'MULTIPLY':
      return '#8B5CF6'; // violet-500
    case 'SPEAK':
      return '#10B981'; // emerald-500
    default:
      return '#6B7280'; // gray-500
  }
};

const getBlockContent = (type: BlockType, label: string) => {
  switch (type) {
    case 'START': 
      return (
        <div className="flex items-center gap-2">
          <Play size={18} fill="currentColor" strokeWidth={2.5} />
          <span>{label}</span>
        </div>
      );
    case 'END': 
      return (
        <div className="flex items-center gap-2">
          <Square size={18} fill="currentColor" strokeWidth={2.5} />
          <span>{label}</span>
        </div>
      );
    case 'SPEAK': 
      return (
        <div className="flex items-center gap-2">
          <MessageSquare size={18} strokeWidth={2.5} />
          <span>{label}</span>
        </div>
      );
    case 'ADD': 
      return <Plus size={28} strokeWidth={4} />;
    case 'SUBTRACT': 
      return <Minus size={28} strokeWidth={4} />;
    case 'MULTIPLY': 
      return <X size={28} strokeWidth={4} />;
    default: 
      return label;
  }
};

const getBlockPath = (type: BlockType, width: number, height: number) => {
  const tabHeight = 8; // Depth of the notch/bump
  const tabWidthTop = 16; 
  const tabWidthBottom = 24; // Trapezoid shape
  const startX = 20; // Notch/Tab horizontal position

  const hasTopNotch = type !== 'START';
  const hasBottomTab = type !== 'END';

  let path = `M 0 0`; // Start Top Left

  // Top Edge
  if (hasTopNotch) {
    // Draw indentation (notch)
    path += ` H ${startX}`;
    path += ` l 4 ${tabHeight} h ${tabWidthTop} l 4 -${tabHeight}`;
    path += ` H ${width}`;
  } else {
    // Flat top
    path += ` H ${width}`;
  }

  // Right Edge
  path += ` V ${height}`;

  // Bottom Edge (drawing right to left)
  if (hasBottomTab) {
    // Draw protrusion (tab)
    // We want the tab to match the notch geometry.
    // Notch: startX to startX+tabWidthBottom+8 ?
    // Let's re-verify the notch math:
    // M 0 0 -> H startX -> l 4 8 -> h 16 -> l 4 -8 -> H width
    // Total notch width = 4 + 16 + 4 = 24.
    // Starts at startX. Ends at startX + 24.
    
    // Bottom tab must be exactly the same shape but protruding down.
    // We are at (width, height). We go left to startX + 24.
    const endX = startX + 24;
    path += ` H ${endX}`;
    path += ` l -4 ${tabHeight} h -${tabWidthTop} l -4 -${tabHeight}`;
    path += ` H 0`;
  } else {
    path += ` H 0`;
  }

  // Close path
  path += ` Z`;

  return path;
};

export const Block: React.FC<BlockProps> = ({ 
  id, 
  blockDef, 
  value, 
  onValueChange, 
  isOverlay = false, 
  isPaletteItem = false 
}) => {
  const width = 140;
  const height = 56;
  
  const path = getBlockPath(blockDef.type, width, height);
  const color = getBlockColor(blockDef.type);

  // Using inline grid to stack SVG and content perfectly
  return (
    <div 
      className={`relative select-none transition-transform ${
        isOverlay ? "scale-105 z-50 drop-shadow-2xl" : "drop-shadow-md"
      }`}
      style={{
        width: `${width}px`,
        height: `${height + (blockDef.type !== 'END' ? 8 : 0)}px`,
        display: 'grid',
        gridTemplateAreas: '"stack"',
      }}
    >
      {/* Layer 1: SVG Background */}
      <div style={{ gridArea: 'stack' }}>
        <svg 
          width={width} 
          height={height + 12} 
          viewBox={`0 0 ${width} ${height + 12}`} 
          className="overflow-visible"
        >
          <path d={path} fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
        </svg>
      </div>
      
      {/* Layer 2: Text/Icon Content */}
      <div 
        className="flex items-center justify-center pointer-events-none z-10"
        style={{ 
          gridArea: 'stack',
          width: `${width}px`,
          height: `${height}px`,
          alignSelf: 'start', // Align to top
        }}
      >
        {!blockDef.hasInput ? (
          <span className="text-white font-bold tracking-wide uppercase text-sm drop-shadow-sm">
            {getBlockContent(blockDef.type, blockDef.label)}
          </span>
        ) : null}
      </div>

      {/* Layer 3: Inputs (still absolute for precise positioning) */}
      {blockDef.hasInput && !isPaletteItem && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
           <div className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 flex items-center justify-center pointer-events-auto">
              <input
                type="number"
                value={value ?? 0}
                onChange={(e) => onValueChange?.(id, Number(e.target.value))}
                onPointerDown={(e) => e.stopPropagation()} 
                className="w-full h-8 text-center text-lg font-bold text-gray-800 bg-white/90 rounded-md border-2 border-white/50 focus:border-blue-300 focus:ring-0 shadow-inner"
              />
           </div>
        </div>
      )}
      
       {/* Palette Item Static Representation */}
       {blockDef.hasInput && isPaletteItem && (
         <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-[28px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 flex items-center justify-center">
              <div className="w-full h-8 bg-white/50 rounded-md border-2 border-white/30 flex items-center justify-center">
                 <span className="text-white/80 font-bold text-sm">#</span>
              </div>
            </div>
         </div>
       )}
    </div>
  );
};
