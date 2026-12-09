// Blocks the "/" menu offers. Section and Image work; the others show a toast (no Figma design yet).
const uid = () => Math.random().toString(36).slice(2, 9);
/** a body block: { id, type: 'p' | 'section' | 'image', text, body?, src?, generating?, uploading? } */
export const newBlock = (type, extra = {}) => ({ id: uid(), type, text: '', ...extra });

export const BLOCK_MENU = [
  { id: 'section', label: 'Section', icon: 'text-longer' },
  { id: 'image', label: 'Image', icon: 'image-20' },
  { id: 'video', label: 'Video', icon: 'play' },
  { id: 'audio', label: 'Audio', icon: 'sound' },
  { id: 'code', label: 'Code', icon: 'code' },
  { id: 'file', label: 'File', icon: 'file' },
  { id: 'table', label: 'Table', icon: 'table' },
];
export const WORKING_BLOCKS = ['section', 'image'];
