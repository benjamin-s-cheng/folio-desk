import { NOTES, type Note } from "./notes.ts";

const STOP = new Set(["the", "a", "an", "was", "on", "in", "of", "when", "did"]);

export function tokens(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9']+/g) || []).filter((word) => !STOP.has(word));
}

export function rank(question: string, notes: Note[] = NOTES) {
  const wanted = new Set(tokens(question));
  return notes
    .map((note) => {
      const have = new Set(tokens(`${note.heading} ${note.body}`));
      let overlap = 0;
      wanted.forEach((word) => {
        if (have.has(word)) overlap += 1;
      });
      const score = wanted.size === 0 ? 0 : overlap / wanted.size;
      return { ...note, score };
    })
    .filter((note) => note.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function answer(question: string) {
  const hits = rank(question);
  if (!hits.length) {
    return { answer: "I don't have a note for that.", sources: [] as string[] };
  }
  return { answer: hits[0].body, sources: hits.slice(0, 2).map((hit) => hit.source) };
}
