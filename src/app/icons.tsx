import { Icon as Glyph } from "@iconify/react";
export type Icon = React.FC<{ size?: number; weight?: string }>;
export const House: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M16 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5A4 4 0 0 1 20 11.815V17a4 4 0 0 1-4 4"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21H8a4 4 0 0 1-4-4v-5.185a4 4 0 0 1 1.366-3.01l4-3.5a4 4 0 0 1 5.268 0l4 3.5A4 4 0 0 1 20 11.815V17a4 4 0 0 1-4 4z"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Books: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M5 19V7a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v8a2 2 0 0 1-2 2H7a2 2 0 0 0-2 2"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 17h10a2 2 0 0 0 2-2V7a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v12m2-2a2 2 0 1 0 0 4m0 0h6a4 4 0 0 0 4-4"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Cards: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M7 8h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-5a4 4 0 0 1 4-4"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm8.413-8a4 4 0 0 1 3.43-.922l2.941.588a4 4 0 0 1 3.138 4.707l-.98 4.903A4 4 0 0 1 18 15.966"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Timer: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M4 13a8 8 0 1 1 16 0a8 8 0 0 1-16 0"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 13a8 8 0 1 0 16 0a8 8 0 0 0-16 0m6-10h4m-2 0v2m6 2l2-2m-8 8V9"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const SquaresFour: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M6 4h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2m10 0h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2M6 14h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2m10 0h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm0 10a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Zm10 0a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2Zm0-10a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2Z"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Exam: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M19 13v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2m-6 9l2 2l4-4"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const BookOpen: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M13 19v-9l-1-1a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v5a3 3 0 0 1-3 3h-1c-1.041 0-2.236.237-3 1ZM8 5a4 4 0 0 1 4 4l-1 1v9l-1-1c-.764-.763-1.959-1-3-1H6a3 3 0 0 1-3-3V9a4 4 0 0 1 4-4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 20V9a4 4 0 0 1 4-4h1a4 4 0 0 1 4 4v5a3 3 0 0 1-3 3h-1c-1.28 0-2.36.36-3 1zm0 0V9a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v5a3 3 0 0 0 3 3h1c1.28 0 2.36.36 3 1z"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const GameController: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M3 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm4 3h6m-3-3v6m6-1h.01M18 10h.01"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Notebook: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M8 20a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Zm4-4v16m4-12h4m-4 4h4"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const WarningCircle: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v8m0 4h.01"/>',
    }}
    width={size}
    height={size}
  />
);
export const ChartBar: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M13 4a2 2 0 0 1 2 2v14H9V6a2 2 0 0 1 2-2Zm3 6c0-.741.268-1.449.764-2H19a2 2 0 0 1 2 2v10h-5Zm-8 3v7H3v-7a2 2 0 0 1 2-2h2.236c.494.552.766 1.259.764 2"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 20v-5a4 4 0 0 1 4-4h2V7a3 3 0 0 1 6 0v1h2a4 4 0 0 1 4 4v8zm6 0v-9m6 9V8"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Gear: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M20.35 8.92c.6.34.9.5 1.11.74c.195.205.342.451.43.72c.1.31.1.65.1 1.33l.01.58c0 .68 0 1.02-.1 1.32c-.092.27-.238.519-.43.73c-.22.24-.52.41-1.12.74l-.36.2h-.01c-.035.021-.071.047-.11.06c-.27.17-.504.396-.67.67c-.03.03-.047.075-.07.11c-.021.036-.037.075-.06.11a2.1 2.1 0 0 0-.24.91v.13l.01.44l.001.089c.006.378.039.869-.081 1.231c-.08.271-.22.52-.41.73c-.21.24-.51.41-1.1.76l-.49.28c-.36.213-.798.5-1.21.59a2.2 2.2 0 0 1-.84-.01c-.32-.07-.61-.25-1.2-.6l-.38-.23c-.031-.015-.059-.035-.09-.05a1.96 1.96 0 0 0-.91-.25a.6.6 0 0 0-.26 0c-.318.01-.633.092-.91.25c-.039.013-.073.042-.11.06l-.35.21c-.355.217-.79.51-1.2.6a2 2 0 0 1-.84.01c-.32-.07-.61-.24-1.21-.58l-.49-.28c-.59-.35-.89-.52-1.11-.76c-.19-.21-.33-.459-.41-.73c-.12-.372-.087-.862-.081-1.248l.001-.092l.01-.41v-.13a2.1 2.1 0 0 0-.23-.9a1 1 0 0 1-.07-.12c-.022-.038-.038-.088-.07-.12a2.14 2.14 0 0 0-.67-.67c-.042-.014-.081-.04-.12-.06l-.36-.2c-.6-.34-.89-.5-1.11-.74a1.9 1.9 0 0 1-.43-.72c-.1-.31-.1-.65-.1-1.33L2 11.73c0-.69 0-1.04.1-1.34c.092-.27.238-.519.43-.73c.22-.24.52-.41 1.12-.74l.37-.2c.035-.021.071-.047.11-.06c.271-.171.499-.399.67-.67c.03-.03.047-.075.07-.11c.021-.036.037-.075.06-.11c.148-.281.23-.592.24-.91v-.13l-.01-.43l-.001-.089c-.006-.385-.038-.871.081-1.241c.08-.271.22-.52.41-.73c.21-.24.51-.41 1.1-.76l.49-.28c.6-.35.89-.52 1.21-.59c.277-.049.565-.051.84.01c.32.07.61.25 1.2.6l.36.22c.037.018.071.047.11.06c.277.158.592.24.91.25h.26c.318-.01.633-.092.91-.25c.039-.013.073-.042.11-.06l.35-.21l.01-.01c.352-.212.785-.499 1.19-.59c.276-.059.563-.069.84-.01c.32.07.61.24 1.21.58l.49.28c.59.35.89.52 1.11.76c.19.21.33.459.41.73c.119.37.087.856.081 1.241l-.001.089l-.01.43v.13c.009.318.091.629.24.91c.023.035.039.074.06.11c.026.039.044.081.07.12c.169.268.402.491.67.66c.039.013.075.039.11.06Zm-7.386-.805c.022 0 .026-.035.004-.039a4 4 0 0 0-1.662-.058c-.024.004-.021.04.003.04a4 4 0 0 0-1.447.559c.018-.016-.003-.043-.024-.032a4 4 0 0 0-1.567 1.86c-.008.021.02.038.034.02a4 4 0 0 0-.189.572q0-.016-.017-.021q-.017 0-.022.015a4 4 0 0 0-.059 1.663c.005.026.045.019.04-.006a4 4 0 0 0 .603 1.517c-.012-.018-.042-.088-.07-.071a.02.02 0 0 0-.006.028a4 4 0 0 0 1.86 1.567c.021.009.037-.017.022-.033q.276.116.567.188c-.021.002-.025.034-.003.039a4 4 0 0 0 1.663.059a.02.02 0 0 0 .017-.021q-.002-.016-.018-.019a4 4 0 0 0 1.442-.557c-.013.018.008.041.027.03a4.03 4.03 0 0 0 1.567-1.86c.004-.008.002-.019-.006-.024q-.012-.008-.025 0q.115-.275.187-.565c.004.02.034.024.039.002c.136-.544.156-1.11.058-1.662c-.004-.021-.036-.023-.04-.001a4 4 0 0 0-.556-1.44a.02.02 0 0 0 .026-.001a.02.02 0 0 0 .003-.026a4.03 4.03 0 0 0-1.86-1.567a.02.02 0 0 0-.024.007c-.006.007-.005.018.001.025a4 4 0 0 0-.568-.188"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m20.35 8.92l-.37-.2c-.05-.03-.08-.05-.11-.06c-.27-.17-.5-.39-.67-.66c-.02-.03-.03-.06-.07-.12c-.03-.05-.04-.08-.06-.11c-.15-.28-.23-.59-.24-.91v-.13l.01-.43c.01-.68.02-1.02-.08-1.33c-.08-.27-.22-.52-.41-.73c-.22-.24-.52-.41-1.11-.76l-.49-.28c-.6-.34-.89-.51-1.21-.58c-.28-.06-.56-.05-.84.01c-.31.07-.61.24-1.19.59l-.01.01l-.35.21c-.06.03-.08.05-.11.06c-.28.16-.59.24-.91.25h-.26c-.32-.01-.63-.09-.91-.25c-.03-.01-.05-.03-.11-.06l-.36-.22c-.59-.35-.88-.53-1.2-.6c-.27-.06-.56-.06-.84-.01c-.32.07-.61.24-1.21.59l-.49.28c-.59.35-.89.52-1.1.76c-.19.21-.33.46-.41.73c-.1.31-.09.65-.08 1.33l.01.43v.13c-.01.31-.09.63-.24.91c-.02.03-.03.06-.06.11c-.04.06-.05.09-.07.11c-.17.27-.4.5-.67.67c-.03.01-.06.03-.11.06l-.37.2c-.6.33-.9.5-1.12.74c-.19.21-.34.46-.43.73c-.1.3-.1.65-.1 1.34l.01.56c0 .68 0 1.02.1 1.33c.09.27.23.51.43.72c.22.24.51.4 1.11.74l.36.2c.06.03.09.05.12.06c.27.17.5.4.67.67c.02.02.03.05.07.12c.03.06.05.09.07.12c.14.27.22.58.23.9v.13l-.01.41c-.01.69-.02 1.03.08 1.34c.08.27.22.52.41.73c.22.24.52.41 1.11.76l.49.28c.6.34.89.51 1.21.58c.28.06.56.05.84-.01c.32-.07.61-.24 1.2-.6l.35-.21c.06-.03.08-.05.11-.06c.28-.16.59-.24.91-.25c.03-.01.06-.01.13-.01c.06 0 .1 0 .13.01c.32.01.63.09.91.25c.02.01.05.03.09.05l.38.23c.59.35.88.53 1.2.6c.28.06.56.06.84.01c.32-.07.62-.24 1.21-.59l.49-.28c.59-.35.89-.52 1.1-.76c.19-.21.33-.46.41-.73c.1-.3.09-.64.08-1.32l-.01-.44v-.13c.01-.32.09-.63.24-.91c.02-.03.03-.06.06-.11c.04-.06.05-.09.07-.11c.17-.28.4-.5.67-.67c.03-.01.06-.03.11-.06h.01l.36-.2c.6-.33.9-.5 1.12-.74c.19-.21.34-.46.43-.73c.1-.3.1-.64.1-1.32l-.01-.58c0-.68 0-1.02-.1-1.33c-.09-.27-.23-.51-.43-.72c-.21-.24-.51-.4-1.11-.74M8 12a4 4 0 1 0 8 0a4 4 0 0 0-8 0"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const TextAa: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 6V5h12v1m-6-1v14m-2 0h4"/>',
    }}
    width={size}
    height={size}
  />
);
export const PuzzlePiece: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M17 7a4 4 0 0 1 4 4v1a2.235 2.235 0 1 0 0 4v1a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4v-1a2.235 2.235 0 1 1 0-4v-1a4 4 0 0 1 4-4h1a2.235 2.235 0 1 1 4 0Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7h1a4 4 0 0 1 4 4v1a2.236 2.236 0 1 0 0 4v1a4 4 0 0 1-4 4h-6a4 4 0 0 1-4-4v-1a2.236 2.236 0 1 1 0-4v-1a4 4 0 0 1 4-4h1a2.236 2.236 0 1 1 4 0"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Article: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="m13 3l.034.034q-.01-.01-.022-.004a.02.02 0 0 0-.012.018V7a2 2 0 0 0 2 2h3.952a.02.02 0 0 0 .018-.012q.006-.012-.004-.022L19 9v8a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 3H9a4 4 0 0 0-4 4v10a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4M9 13h6m-6 4h6"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Headphones: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M5 12h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2m13 0h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12a7 7 0 0 1 14 0M3 14a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm13 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2Z"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const PencilLine: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M4 16L14 6a2.828 2.828 0 1 1 4 4L8 20H4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16L14 6a2.828 2.828 0 1 1 4 4L8 20m4-12l4 4m-8 8H4v-4"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Chats: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M4 16A8.944 8.944 0 0 1 18.325 5.675A8.944 8.944 0 0 1 8 20l-5 1Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16a8.944 8.944 0 1 1 4 4l-5 1Z"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const ClipboardText: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M19 13v4a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V9a4 4 0 0 0-4-4M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Microphone: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M9 6a3 3 0 1 1 6 0v5a3 3 0 1 1-6 0Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 6v5a3 3 0 0 0 6 0V6a3 3 0 0 0-6 0m3 12v3M5 10v1a7 7 0 0 0 14 0v-1"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const CheckCircle: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M3 12a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9a9 9 0 0 1-9-9"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m5 0l3 3l5-6"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const SidebarSimple: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h14"/>',
    }}
    width={size}
    height={size}
  />
);
export const Translate: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M12 21a9 9 0 0 1-9-9a9 9 0 0 1 9-9a9 9 0 0 1 9 9a9 9 0 0 1-9 9"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m9-9c-2.21 0-4 4.03-4 9s1.79 9 4 9m0-18c2.21 0 4 4.03 4 9s-1.79 9-4 9m-9-9h18"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const ArrowLeft: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m10 7l-5 5l5 5m-5-5h14"/>',
    }}
    width={size}
    height={size}
  />
);
export const ArrowRight: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m14 17l5-5l-5-5m5 5H5"/>',
    }}
    width={size}
    height={size}
  />
);
export const Play: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="m10.59 4.456l8 5a3 3 0 0 1 0 5.088l-8 5A2.999 2.999 0 0 1 6 17V7a3 3 0 0 1 4.59-2.544"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m10.59 4.456l8 5c1.88 1.175 1.88 3.913 0 5.088l-8 5C8.592 20.793 6 19.356 6 17V7c0-2.356 2.592-3.793 4.59-2.544"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const ArrowUpRight: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 7h7v7m0-7L7 17"/>',
    }}
    width={size}
    height={size}
  />
);
export const SpeakerHigh: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M11 17c0 1.107-1.262 1.738-2 1l-1-1c-.521-.52-1.237-1-2-1H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1c.763 0 1.479-.48 2-1l1-1c.738-.738 2-.107 2 1Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 7v10c0 1.107-1.262 1.738-2 1l-1-1c-.64-.64-1.36-1-2-1H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1c.64 0 1.36-.36 2-1l1-1c.738-.738 2-.107 2 1m4 1a7.21 7.21 0 0 1 0 8m3-11a11.4 11.4 0 0 1 0 14"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const Star: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<g fill="none"><path fill="currentColor" fill-opacity=".2" d="M21.01 9.859a.499.499 0 0 1 .283.848l-3.929 3.929a1 1 0 0 0-.279.872l.751 4.506a.51.51 0 0 1-.73.539l-4.659-2.329a1 1 0 0 0-.894 0l-4.659 2.329a.51.51 0 0 1-.73-.539l.751-4.506a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.491-.785a1 1 0 0 0 .753-.543l2.319-4.637a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m18.5 9.5l2.51.359a.5.5 0 0 1 .283.848l-3.93 3.93a1 1 0 0 0-.278.87l.75 4.507a.51.51 0 0 1-.73.539l-4.658-2.33a1 1 0 0 0-.894 0l-4.659 2.33a.51.51 0 0 1-.73-.54l.751-4.505a1 1 0 0 0-.279-.872l-3.929-3.929a.5.5 0 0 1 .283-.848l5.491-.785a1 1 0 0 0 .753-.543l2.319-4.637a.5.5 0 0 1 .894 0l2.319 4.637a1 1 0 0 0 .753.543z"/></g>',
    }}
    width={size}
    height={size}
  />
);
export const ArrowsLeftRight: Icon = ({ size = 22 }) => (
  <Glyph
    icon={{
      width: 24,
      height: 24,
      body: '<path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 4L5 8l4 4M5 8h14m-4 12l4-4l-4-4m4 4H5"/>',
    }}
    width={size}
    height={size}
  />
);
