/** True for a plain click; ctrl, cmd, shift or middle click keep opening the image itself */
export const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey
