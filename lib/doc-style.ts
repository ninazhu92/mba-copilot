/** Small helpers for how the Documents sidebar looks: file icons, folder colors, search. */

export type FileKind = 'pdf' | 'word' | 'slides' | 'sheet' | 'text';

/** What kind of file a name is, by its extension (anything unknown counts as text). */
export function fileKind(name: string): FileKind {
  const ext = name.split('.').pop()?.toLowerCase() ?? '';
  if (ext === 'pdf') return 'pdf';
  if (ext === 'doc' || ext === 'docx') return 'word';
  if (ext === 'ppt' || ext === 'pptx') return 'slides';
  if (ext === 'csv' || ext === 'xls' || ext === 'xlsx') return 'sheet';
  return 'text';
}

/** How many folder colors the sidebar has. */
export const FOLDER_COLOR_COUNT = 6;

/**
 * Which folder color a path gets. It follows the top-level folder (the "course"), so a
 * course and everything inside it share one color, and a name always keeps its color.
 */
export function folderColorIndex(path: string): number {
  const course = path.split('/')[0];
  let hash = 0;
  for (const ch of course) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return hash % FOLDER_COLOR_COUNT;
}

/** True when `path` matches what was typed in the search box (ignores case and spacing). */
export function matchesQuery(path: string, query: string): boolean {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = path.toLowerCase();
  return words.every((word) => haystack.includes(word));
}
