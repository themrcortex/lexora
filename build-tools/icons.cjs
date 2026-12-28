const d=require('@iconify-json/coolicons/icons.json')
const names='House Books Cards Timer SquaresFour Exam BookOpen GameController Notebook WarningCircle ChartBar Gear TextAa PuzzlePiece Article Headphones PencilLine Chats ClipboardText Microphone CheckCircle SidebarSimple Translate ArrowLeft ArrowRight Play ArrowUpRight SpeakerHigh Star ArrowsLeftRight'.split(' ')
const keys='house book cards timer grid clipboard-check book-open gamepad notebook warning chart-bar-vertical settings text puzzle file-text headphones pencil chat-circle clipboard microphone circle-check menu globe arrow-left arrow-right play arrow-up-right volume-high star arrow-left-right'.split(' ')
const out={}
for(let i in names){const k=keys[i]+'-duotone-round';if(!d.icons[k])console.log(keys[i]);else out[names[i]]={width:d.width,height:d.height,...d.icons[k]}}
require('fs').writeFileSync('src/app/icons.tsx',`import {Icon as Glyph} from '@iconify/react'
export type Icon=React.FC<{size?:number;weight?:string}>
`+Object.entries(out).map(([name,data])=>'export const '+name+': Icon=({size=22})=><Glyph icon={'+JSON.stringify(data)+'} width={size} height={size}/>').join('\n'))
