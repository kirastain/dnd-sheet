import type { LssInnerCharacter, LssOuterFile } from "../types/lss";

export function parseLssCharacter(fileText: string): {
  outer: LssOuterFile;
  character: LssInnerCharacter;
} {
  const outer = JSON.parse(fileText) as LssOuterFile;

  if (!outer.data || typeof outer.data !== "string") {
    throw new Error("Invalid LSS file: missing string 'data' field.");
  }

  const character = JSON.parse(outer.data) as LssInnerCharacter;

  return { outer, character };
}