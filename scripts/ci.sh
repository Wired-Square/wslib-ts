#!/usr/bin/env bash
# The CI definition. The pre-push hook, the release script and a future Actions
# workflow call this rather than restating it. --tag adds the peer-floor check,
# which needs the network.
#
#   scripts/ci.sh [--tag]
set -euo pipefail
cd "$(dirname "$0")/.."

all=false
[[ ${1:-} == --tag ]] && all=true

die() { printf 'ci: %s\n' "$*" >&2; exit 1; }
step() { printf '\n== %s\n' "$*"; }

step "Installed packages match the lockfile"
npm ls --all >/dev/null || die "node_modules is out of step with package-lock.json: npm ci"

step "No other repository is named in a commit message"
! git log --format=%B | grep -nIiE -f scripts/forbidden-names.txt || die "say 'a prior appliance' instead"

step "No reference to the project dossier"
! git grep -nIE --untracked '\[\[[A-Za-z][^]]*\]\]' -- ':!scripts/ci.sh' || die "the dossier is cited; state the constraint here"

step "The packages have no runtime dependencies but appliance-ui's and qr's uqr, tokens, appliance-types and chart no peers, qr only solid-js, and kit's, mcp-bridge's, canvas's, icons' and store's peers optional"
node -e 'const [kit, tokens, bridge, types, ui, canvas, chart, icons, store, qr] = ["kit", "tokens", "mcp-bridge", "appliance-types", "appliance-ui", "canvas", "chart", "icons", "store", "qr"].map((name) => require(`./packages/${name}/package.json`));
const declared = { ...kit.dependencies, ...tokens.dependencies, ...tokens.peerDependencies, ...bridge.dependencies, ...types.dependencies, ...types.peerDependencies, ...canvas.dependencies, ...chart.dependencies, ...chart.peerDependencies, ...icons.dependencies, ...store.dependencies };
const onlyOptional = (pkg, peers) => Object.keys(pkg.peerDependencies).join() === peers && peers.split(",").every((peer) => pkg.peerDependenciesMeta[peer].optional);
const uqrOnly = [ui, qr].every((pkg) => Object.keys(pkg.dependencies).join() === "uqr");
process.exit(Object.keys(declared).length || !onlyOptional(kit, "solid-js,vitest") || !onlyOptional(bridge, "@tauri-apps/api") || !onlyOptional(canvas, "react,react-dom,solid-js") || !onlyOptional(icons, "solid-js") || !onlyOptional(store, "react,solid-js") || Object.keys(qr.peerDependencies).join() !== "solid-js" || !uqrOnly ? 1 : 0)' \
  || die "a package declares dependencies beyond appliance-ui's and qr's uqr, tokens, appliance-types or chart declares peers, qr a peer beyond solid-js, kit a peer beyond optional solid-js and vitest, mcp-bridge one beyond an optional @tauri-apps/api, canvas one beyond optional react, react-dom and solid-js, icons one beyond an optional solid-js, or store one beyond optional react and solid-js"

step "Build, gates, typecheck, tests and the consumer fixture"
npm run check

if $all; then
  step "The serial console's wire types are generated from their pinned tag"
  tag=$(sed -n 's/^const TAG = "\(.*\)";$/\1/p' scripts/serial-console-sync.mjs)
  [[ $(<packages/appliance-ui/src/serial/generated/SOURCE) == "$tag" ]] \
    || die "src/serial/generated is not from $tag: node scripts/serial-console-sync.mjs"

  step "Peer floors"
  npm run floor
fi

printf '\nci: ok\n'
