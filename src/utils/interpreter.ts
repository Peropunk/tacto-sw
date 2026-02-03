import type { ProgramBlock } from '../components/Workspace';

const speak = (text: string) => {
  return new Promise<void>((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.onend = () => resolve();
    window.speechSynthesis.speak(u);
  });
};

const wait = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export async function executeProgram(program: ProgramBlock[]) {
  if (program.length === 0) {
    await speak("Program is empty");
    return;
  }

  if (program[0].type !== 'START') {
    await speak("Program must start with a Start block");
    return;
  }

  if (program[program.length - 1].type !== 'END') {
    await speak("Program must end with an End block");
    return;
  }

  const stack: number[] = [];
  
  await speak("Program started");
  await wait(500);

  // Skip START and END for execution loop mostly, but loop all is finer
  for (let i = 0; i < program.length; i++) {
    const block = program[i];
    
    switch (block.type) {
      case 'START':
        break;
      
      case 'NUMBER':
        if (block.value !== undefined) {
           stack.push(block.value);
        }
        break;
        
      case 'ADD':
        if (stack.length < 2) {
          await speak("Error. Not enough values for addition.");
          return;
        }
        const b = stack.pop()!;
        const a = stack.pop()!;
        stack.push(a + b);
        break;

      case 'SUBTRACT':
        if (stack.length < 2) {
          await speak("Error. Not enough values for subtraction.");
          return;
        }
        const sub_b = stack.pop()!;
        const sub_a = stack.pop()!;
        stack.push(sub_a - sub_b);
        break;

      case 'MULTIPLY':
         if (stack.length < 2) {
          await speak("Error. Not enough values for multiplication.");
          return;
        }
        const mul_b = stack.pop()!;
        const mul_a = stack.pop()!;
        stack.push(mul_a * mul_b);
        break;
        
      case 'SPEAK':
        if (stack.length < 1) {
          await speak("Stack empty. Nothing to speak.");
        } else {
          const val = stack[stack.length - 1]; // Peek
          await speak(`Result is ${val}`);
        }
        break;
        
      case 'END':
        await speak("Program finished");
        break;
    }
    
    await wait(400); // Small pause between blocks
  }
}
