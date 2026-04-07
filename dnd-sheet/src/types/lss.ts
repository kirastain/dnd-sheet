export type AbilityKey = "str" | "dex" | "con" | "int" | "wis" | "cha";

export type LssOuterFile = {
  edition?: string;
  spells?: unknown;
  disabledBlocks?: Record<string, unknown>;
  data: string;
};

export type LssInnerCharacter = {
  name?: { value?: string };
  info?: {
    charClass?: { value?: string };
    charSubclass?: { value?: string };
    level?: { value?: number | string };
    background?: { value?: string };
    race?: { value?: string };
  };
  proficiency?: number;
  stats?: Record<
    AbilityKey,
    {
      name?: string;
      score?: number;
      modifier?: number;
    }
  >;
  saves?: Record<
    AbilityKey,
    {
      name?: string;
      isProf?: boolean;
      customModifier?: number;
    }
  >;
  skills?: Record<
    string,
    {
      name?: string;
      baseStat?: AbilityKey;
      isProf?: number | boolean;
      customPassive?: number;
    }
  >;
  vitality?: {
    ["hp-max"]?: { value?: number };
    ["hp-current"]?: { value?: number };
    ["hp-temp"]?: { value?: number };
    ac?: { value?: number };
    speed?: { value?: number };
    ["hit-die"]?: { value?: string };
  };
  weaponsList?: Array<{
    id?: string;
    name?: { value?: string };
    mod?: { value?: string };
    dmg?: { value?: string };
    isProf?: boolean;
    modBonus?: { value?: number } | number;
  }>;
  spells?: Record<string, { value?: number; filled?: number }>;
  text?: Record<
    string,
    {
      value?: {
        data?: unknown;
      };
    }
  >;
};