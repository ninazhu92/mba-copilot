/**
 * Rewrites the math notations models commonly write into `$...$` / `$$...$$`,
 * the form remark-math understands. Text without math is returned unchanged.
 */
export function normalizeMath(text: string): string {
  return (
    text
      // \[ ... \]  ->  display math
      .replace(/\\\[([\s\S]+?)\\\]/g, (_m, body: string) => `\n$$${body.trim()}$$\n`)
      // \( ... \)  ->  inline math
      .replace(/\\\(([\s\S]+?)\\\)/g, (_m, body: string) => `$${body.trim()}$`)
      // A line that is just "[ \something ... ]" -> display math
      .replace(/^[ \t]*\[\s+(\\[\s\S]*?)\s+\][ \t]*$/gm, (_m, body: string) => `$$${body.trim()}$$`)
  );
}
