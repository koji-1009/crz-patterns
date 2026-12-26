import { Ids } from "../../../shared/lib/ids";

// The blocks the clipboard demo shows. The template renders one per entry and
// the script binds each by the same id, so both read this one list.
export const snippets = [
  {
    id: Ids.snippetJs,
    label: "JavaScript",
    code: `const greeting = "Hello, World!";
console.log(greeting);`,
  },
  {
    id: Ids.snippetShell,
    label: "Shell",
    code: `npm create astro@latest
cd my-project
npm run dev`,
  },
  {
    id: Ids.snippetCss,
    label: "CSS",
    code: `.container {
  display: grid;
  gap: 1rem;
  max-width: 960px;
  margin: 0 auto;
}`,
  },
] as const;
