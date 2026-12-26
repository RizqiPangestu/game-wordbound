import { Ball, Box, Capsule, Cone, Cyl, Eye, Flat, INK, Joint, Pair, Ring, Tube, sided } from "../kit";

/** Whispering Jungle's enemies. Each faces the camera; the stage turns it left, towards the hero. */

/** A leaf, pointing up, in the x/y plane. */
const LEAF: [number, number][] = [[0, 0], [0.14, 0.18], [0.12, 0.42], [0, 0.6], [-0.12, 0.42], [-0.14, 0.18]];

/** Vinesnake: a coiled green snake with a leaf crest. */
export function Vinesnake() {
  return (
    <group>
      {/* coils */}
      <Ring r={0.55} tube={0.2} p={[0, 0.2, 0]} rot={[Math.PI / 2, 0, 0]} color="#4c9f38" />
      <Ring r={0.38} tube={0.18} p={[0.05, 0.52, -0.02]} rot={[Math.PI / 2, 0, 0.3]} color="#5cb544" />
      <Joint name="torso" at={[0.28, 0.6, 0.08]}>
        {/* neck rising to the head */}
        <Tube points={[[0.3, 0.65, 0.1], [0.25, 1.0, 0.15], [0.05, 1.3, 0.2], [0, 1.45, 0.25]]} r={0.16} color="#6cc852" />
        {[0.85, 1.0, 1.15].map((y, i) => <Ring key={i} r={0.15} tube={0.025} p={[0.24 - i * 0.07, y, 0.16]} rot={[Math.PI / 2 - 0.3, 0, 0]} color="#3f8a2e" line={false} />)}
        <Joint name="head" at={[0, 1.45, 0.15]}>
          {/* lower jaw, with the red inside of the mouth on it */}
          <Joint name="jaw" at={[0, 1.47, 0.08]}>
            <Ball r={0.33} s={[1.1, 0.42, 1.18]} p={[0, 1.4, 0.32]} color="#a5e388" />
            <Ball r={0.27} s={[1.1, 0.25, 1.18]} p={[0, 1.49, 0.34]} color="#b3263a" line={false} />
          </Joint>
          <Pair>{(x) => <Cone r={0.045} h={0.24} p={[x * 0.17, 1.42, 0.56]} rot={[Math.PI, 0, 0]} color="#fffbe8" line={0.4} />}</Pair>
          {/* head */}
          <Ball r={0.36} s={[1.15, 0.72, 1.2]} p={[0, 1.59, 0.3]} color="#7bd65c" />
          <Pair>{(x) => <Eye p={[x * 0.16, 1.68, 0.55]} r={0.1} angry={x} />}</Pair>
          <Pair>{(x) => <Ball r={0.025} p={[x * 0.08, 1.52, 0.72]} color={INK} line={false} />}</Pair>
          {/* forked tongue */}
          <Joint name="tongue" at={[0, 1.45, 0.68]}>
            <Tube points={[[0, 1.45, 0.68], [0, 1.42, 0.85], [0, 1.4, 0.95]]} r={0.025} color="#e5484d" line={0.4} />
            <Pair>{(x) => <Cone r={0.022} h={0.12} p={[x * 0.04, 1.4, 1.0]} rot={[Math.PI / 2, 0, x * 0.5]} color="#e5484d" line={0.4} />}</Pair>
          </Joint>
          {/* leaf crest */}
          <Flat outline={LEAF} depth={0.05} p={[0, 1.78, 0.2]} rot={[-0.6, 0, 0]} color="#3f8f2f" />
          <Flat outline={LEAF} depth={0.05} p={[0.1, 1.75, 0.1]} rot={[-0.9, 0, -0.5]} s={0.8} color="#3f8f2f" />
        </Joint>
      </Joint>
    </group>
  );
}

/** Bog Frog: a wide frog wearing a lily pad. */
export function BogFrog() {
  const skin = "#7d9c3b";
  return (
    <group>
      <Pair>{(x) => <Ball r={0.22} s={[1.4, 0.55, 1.6]} p={[x * 0.62, 0.1, 0.25]} color="#62822c" />}</Pair>
      <Ball r={0.75} s={[1.2, 0.85, 1]} p={[0, 0.6, 0]} color={skin} />
      <Ball r={0.5} s={[1.2, 0.7, 0.5]} p={[0, 0.45, 0.45]} color="#dbe4a3" line={0.6} />
      {/* wide grin */}
      <Ring r={0.55} tube={0.03} arc={Math.PI} p={[0, 0.82, 0.55]} rot={[0, 0, Math.PI]} s={[1, 0.35, 1]} color={INK} line={false} />
      {/* spots */}
      {[[-0.5, 0.95, 0.4], [0.55, 0.85, 0.42], [0.3, 1.1, 0.35], [-0.65, 0.6, 0.45]].map(([x, y, z], i) => (
        <Ball key={i} r={0.08} s={[1, 1, 0.4]} p={[x, y, z]} color="#5c7a26" line={false} />
      ))}
      {/* eyes on bumps */}
      <Pair>{(x) => <Ball r={0.26} p={[x * 0.38, 1.18, 0.15]} color={skin} />}</Pair>
      <Pair>{(x) => <Eye p={[x * 0.38, 1.22, 0.32]} r={0.15} angry={x} />}</Pair>
      {/* lily pad hat with a flower */}
      <Cyl top={0.42} h={0.05} p={[-0.05, 1.42, -0.12]} rot={[0.55, 0, 0.12]} color="#4caf50" />
      <Ball r={0.1} p={[0.1, 1.55, -0.1]} color="#ff8fb8" />
      <Ball r={0.045} p={[0.1, 1.58, -0.0]} color="#ffd84a" line={0.5} />
      {/* open mouth and tongue, for its attack */}
      <Joint name="mouth" at={[0, 0.72, 0.66]} hidden>
        <Ball r={0.24} s={[1.7, 0.8, 0.5]} p={[0, 0.72, 0.68]} color="#7a1f2e" line={0.7} />
      </Joint>
      <Joint name="tongue" at={[0, 0.7, 0.7]} hidden>
        <Capsule r={0.08} len={0.55} p={[0, 0.7, 1.0]} rot={[Math.PI / 2, 0, 0]} color="#f0677f" line={0.7} />
        <Ball r={0.16} p={[0, 0.7, 1.38]} color="#f0677f" line={0.7} />
      </Joint>
    </group>
  );
}

/** Mischief Monkey: quick, cheeky, holding a banana. */
export function Monkey() {
  const fur = "#8b5a33";
  const face = "#e8c39e";
  return (
    <group>
      <Joint name="tail" at={[0, 0.45, -0.3]}>
        <Tube points={[[0, 0.45, -0.3], [0.4, 0.4, -0.55], [0.7, 0.7, -0.5], [0.65, 1.0, -0.35], [0.45, 0.95, -0.3]]} r={0.07} color="#6e4426" />
      </Joint>
      <Pair>{(x) => <Joint name={sided("leg", x)} at={[x * 0.18, 0.36, 0]}><Capsule r={0.1} len={0.2} p={[x * 0.18, 0.18, 0]} color="#6e4426" /></Joint>}</Pair>
      <Joint name="torso" at={[0, 0.4, 0]}>
        <Ball r={0.38} s={[1, 1.1, 0.9]} p={[0, 0.65, 0]} color={fur} />
        <Ball r={0.24} s={[1, 1.15, 0.55]} p={[0, 0.62, 0.22]} color={face} line={0.6} />
        {/* arms: one waving the banana */}
        <Joint name="armL" at={[0.32, 0.88, 0.05]}>
          <Capsule r={0.09} len={0.4} p={[0.42, 0.65, 0.05]} rot={[0, 0, 0.4]} color={fur} />
        </Joint>
        <Joint name="armR" at={[-0.27, 0.78, 0.08]}>
          <Capsule r={0.09} len={0.4} p={[-0.45, 0.95, 0.1]} rot={[0, 0, -2.4]} color={fur} />
          <Joint name="weapon" at={[-0.62, 1.15, 0.1]}>
            <Tube points={[[-0.62, 1.15, 0.1], [-0.72, 1.32, 0.12], [-0.68, 1.5, 0.1]]} r={0.06} taper={0.5} color="#ffd84a" line={0.6} />
          </Joint>
        </Joint>
        <Joint name="head" at={[0, 0.98, 0]}>
          {/* head */}
          <Ball r={0.42} s={[1.05, 0.95, 0.95]} p={[0, 1.3, 0]} color={fur} />
          <Ball r={0.3} s={[1.15, 1, 0.55]} p={[0, 1.27, 0.27]} color={face} line={0.6} />
          <Ball r={0.15} s={[1.3, 0.75, 0.8]} p={[0, 1.15, 0.38]} color={face} />
          <Pair>{(x) => <Ball r={0.035} p={[x * 0.05, 1.18, 0.5]} color={INK} line={false} />}</Pair>
          <Pair>{(x) => <Eye p={[x * 0.13, 1.36, 0.38]} r={0.09} />}</Pair>
          <Pair>{(x) => <Ball r={0.15} s={[0.6, 1, 1]} p={[x * 0.45, 1.32, 0]} color={fur} />}</Pair>
          <Pair>{(x) => <Ball r={0.09} s={[0.5, 1, 1]} p={[x * 0.5, 1.32, 0.02]} color={face} line={0.5} />}</Pair>
        </Joint>
      </Joint>
    </group>
  );
}

/** Venom Weaver: a purple spider with a red mark and eight legs. */
export function Spider() {
  return (
    <group>
      {/* legs: four on each side, bent */}
      <Pair>
        {(x) => (
          <>
            {[0, 1, 2, 3].map((i) => {
              const z = 0.35 - i * 0.25;
              return (
                <Joint key={i} name={`${sided("leg", x)}${i}`} at={[x * 0.35, 0.5, z]}>
                  <Tube
                    points={[[x * 0.35, 0.5, z], [x * 0.85, 0.85, z * 1.4], [x * 1.15, 0.05, z * 1.7]]}
                    r={0.06}
                    taper={0.4}
                    color="#5b2a86"
                  />
                </Joint>
              );
            })}
          </>
        )}
      </Pair>
      <Joint name="torso" at={[0, 0.6, -0.4]}>
        {/* abdomen with the red mark, and head */}
        <Ball r={0.55} s={[1, 0.9, 1.1]} p={[0, 0.75, -0.45]} color="#6d35a0" />
        <Ball r={0.16} s={[0.8, 1.3, 0.4]} p={[0, 1.05, -0.0]} rot={[-0.6, 0, 0]} color="#e5484d" line={0.5} />
        <Ball r={0.4} s={[1.05, 0.9, 1]} p={[0, 0.6, 0.25]} color="#6d35a0" />
        {/* eyes: two big, four small */}
        <Pair>{(x) => <Eye p={[x * 0.14, 0.72, 0.57]} r={0.1} angry={x} />}</Pair>
        <Pair>{(x) => <Ball r={0.04} p={[x * 0.3, 0.82, 0.48]} color="#ffffff" line={0.4} />}</Pair>
        <Pair>{(x) => <Ball r={0.035} p={[x * 0.08, 0.88, 0.55]} color="#ffffff" line={0.4} />}</Pair>
        {/* fangs */}
        <Joint name="fangs" at={[0, 0.48, 0.56]}>
          <Pair>{(x) => <Cone r={0.04} h={0.16} p={[x * 0.07, 0.42, 0.58]} rot={[Math.PI, 0, 0]} color="#f5f0e1" line={0.5} />}</Pair>
        </Joint>
      </Joint>
    </group>
  );
}

/** Rhino Beetle: armoured from horn to toe. */
export function Beetle() {
  return (
    <group>
      <Pair>
        {(x) => (
          <>
            {[0.3, 0, -0.3].map((z, i) => (
              <Joint key={i} name={`${sided("leg", x)}${i}`} at={[x * 0.35, 0.35, z]}>
                <Tube points={[[x * 0.35, 0.35, z], [x * 0.7, 0.3, z * 1.3], [x * 0.8, 0.02, z * 1.4]]} r={0.05} color="#1f355a" />
              </Joint>
            ))}
          </>
        )}
      </Pair>
      {/* shell, split down the middle */}
      <Pair>
        {(x) => (
          <Joint name={sided("shell", x)} at={[0, 0.9, -0.3]}>
            <Ball r={0.55} s={[0.55, 0.62, 1.05]} p={[x * 0.27, 0.62, -0.1]} rot={[0.15, 0, x * -0.08]} color="#2d4a7a" />
            <Ball r={0.12} s={[1, 0.5, 1.6]} p={[x * 0.3, 0.98, -0.05]} color="#4f6fa5" line={false} />
          </Joint>
        )}
      </Pair>
      <Joint name="head" at={[0, 0.55, 0.3]}>
        {/* head and horns */}
        <Ball r={0.33} s={[1.1, 0.85, 1]} p={[0, 0.58, 0.48]} color="#1f355a" />
        <Tube points={[[0, 0.62, 0.7], [0, 0.85, 0.95], [0, 1.25, 1.0], [0, 1.45, 0.85]]} r={0.09} taper={0.7} color="#d9c387" />
        <Cone r={0.06} h={0.25} p={[0, 0.98, 0.58]} rot={[0.4, 0, 0]} color="#d9c387" line={0.6} />
        <Pair>{(x) => <Eye p={[x * 0.2, 0.66, 0.74]} r={0.08} angry={x} />}</Pair>
      </Joint>
    </group>
  );
}

/** Chief Grumbleback: the jungle's gorilla boss, with a leaf crown. */
export function Gorilla() {
  const fur = "#3b3b44";
  return (
    <group>
      <Pair>{(x) => <Joint name={sided("leg", x)} at={[x * 0.32, 0.5, 0]}><Capsule r={0.2} len={0.25} p={[x * 0.32, 0.26, 0]} color={fur} /></Joint>}</Pair>
      <Joint name="torso" at={[0, 0.5, 0]}>
        <Ball r={0.72} s={[1.1, 1, 0.85]} p={[0, 1.0, 0]} color={fur} />
        <Ball r={0.68} s={[1.05, 0.7, 0.75]} p={[0, 1.25, -0.08]} color="#9aa0ab" line={0.6} />
        <Ball r={0.45} s={[1.05, 1, 0.5]} p={[0, 0.95, 0.42]} color="#5c5c68" line={0.6} />
        {/* huge arms with fists on the ground */}
        <Pair>
          {(x) => (
            <Joint name={sided("arm", x)} at={[x * 0.72, 1.25, 0]}>
              <Capsule r={0.24} len={0.7} p={[x * 0.85, 0.72, 0.1]} rot={[0.25, 0, x * 0.25]} color={fur} />
              <Ball r={0.3} s={[1, 0.85, 1]} p={[x * 0.98, 0.22, 0.25]} color="#4a4a55" />
            </Joint>
          )}
        </Pair>
        <Joint name="head" at={[0, 1.6, 0.1]}>
          {/* head */}
          <Ball r={0.45} s={[1.1, 0.95, 0.95]} p={[0, 1.9, 0.18]} color={fur} />
          <Ball r={0.33} s={[1.2, 0.9, 0.7]} p={[0, 1.8, 0.45]} color="#6e6a73" line={0.6} />
          <Box size={[0.62, 0.12, 0.2]} p={[0, 2.03, 0.52]} color="#2a2a31" round={0.05} line={0.5} />
          <Pair>{(x) => <Eye p={[x * 0.16, 1.93, 0.62]} r={0.075} glow="#ff5a5a" angry={x} />}</Pair>
          <Pair>{(x) => <Ball r={0.035} p={[x * 0.08, 1.75, 0.76]} color={INK} line={false} />}</Pair>
          {/* leaf crown */}
          {[-0.32, -0.16, 0, 0.16, 0.32].map((x, i) => (
            <Flat key={i} outline={LEAF} depth={0.05} p={[x, 2.22, 0.1 + (i === 2 ? 0.05 : 0)]} rot={[-0.2, 0, -x * 1.2]} s={i === 2 ? 0.75 : 0.6} color="#4caf50" />
          ))}
          <Ring r={0.36} tube={0.05} p={[0, 2.22, 0.12]} rot={[Math.PI / 2 - 0.1, 0, 0]} color="#3f8f2f" line={0.6} />
        </Joint>
      </Joint>
    </group>
  );
}

export const JUNGLE_MODELS = { vinesnake: Vinesnake, bogfrog: BogFrog, monkey: Monkey, spider: Spider, beetle: Beetle, gorilla: Gorilla };
