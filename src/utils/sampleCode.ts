export const sampleCode = `import { greeting } from "./greeting.ab"

main {
  greeting("World")
}
`;

export const brokenCode = `main {
  this is invalid amber code
}
`;