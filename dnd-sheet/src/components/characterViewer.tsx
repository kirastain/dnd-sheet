import type { LssInnerCharacter, AbilityKey } from "../types/lss";

type Props = {
  character: LssInnerCharacter;
};

const abilityOrder: AbilityKey[] = ["str", "dex", "con", "int", "wis", "cha"];

function formatAbilityLabel(key: AbilityKey): string {
  return key.toUpperCase();
}

export default function CharacterViewer({ character }: Props) {
  const name = character.name?.value ?? "Unnamed Character";
  const charClass = character.info?.charClass?.value ?? "Unknown class";
  const subclass = character.info?.charSubclass?.value ?? "";
  const level = character.info?.level?.value ?? "?";
  const race = character.info?.race?.value ?? "Unknown race";
  const background = character.info?.background?.value ?? "Unknown background";

  const hpMax = character.vitality?.["hp-max"]?.value ?? 0;
  const hpCurrent = character.vitality?.["hp-current"]?.value ?? 0;
  const hpTemp = character.vitality?.["hp-temp"]?.value ?? 0;
  const ac = character.vitality?.ac?.value ?? 0;
  const speed = character.vitality?.speed?.value ?? 0;
  const hitDie = character.vitality?.["hit-die"]?.value ?? "-";

  const weapons = character.weaponsList ?? [];

  const spellEntries = Object.entries(character.spells ?? {}).filter(([key]) =>
    key.startsWith("slots-"),
  );

  return (
    <div className="viewer">
      <section className="panel">
        <h1>{name}</h1>
        <p>
          Level {level} {race} {charClass}
          {subclass ? ` (${subclass})` : ""}
        </p>
        <p>{background}</p>
      </section>

      <section className="panel">
        <h2>Abilities</h2>
        <div className="abilities-grid">
          {abilityOrder.map((key) => {
            const stat = character.stats?.[key];
            return (
              <div key={key} className="stat-card">
                <div className="stat-label">{formatAbilityLabel(key)}</div>
                <div className="stat-score">{stat?.score ?? "-"}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="panel">
        <h2>Combat</h2>
        <div className="combat-grid">
          <div>HP: {hpCurrent} / {hpMax}</div>
          <div>Temp HP: {hpTemp}</div>
          <div>AC: {ac}</div>
          <div>Speed: {speed}</div>
          <div>Hit Die: {hitDie}</div>
          <div>Proficiency Bonus: {character.proficiency ?? "-"}</div>
        </div>
      </section>

      <section className="panel">
        <h2>Weapons</h2>
        {weapons.length === 0 ? (
          <p>No weapons listed.</p>
        ) : (
          <div className="table-like">
            <div className="row header">
              <div>Name</div>
              <div>Attack Mod</div>
              <div>Damage</div>
            </div>
            {weapons.map((weapon, index) => (
              <div className="row" key={weapon.id ?? index}>
                <div>{weapon.name?.value || "-"}</div>
                <div>{weapon.mod?.value || "-"}</div>
                <div>{weapon.dmg?.value || "-"}</div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="panel">
        <h2>Spell Slots</h2>
        {spellEntries.length === 0 ? (
          <p>No spell slots listed.</p>
        ) : (
          <div className="table-like">
            <div className="row header">
              <div>Slot</div>
              <div>Total</div>
              <div>Used</div>
            </div>
            {spellEntries.map(([slotKey, slotData]) => {
              const used = slotData.filled ?? 0;
              const total = slotData.value ?? 0;

              return (
                <div className="row" key={slotKey}>
                  <div>{slotKey.replace("slots-", "Level ")}</div>
                  <div>{total}</div>
                  <div>{used}</div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}