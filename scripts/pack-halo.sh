set -eu

# Only a release needs the private instrument workspace. Vite builds into an
# empty directory so stale assets and local preview files cannot ship.
site=$PWD
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
cd "${1:?Pass the path to the software checkout}"
if [ -n "$(git status --porcelain)" ]; then
  echo 'Commit the instrument changes before packing.' >&2
  exit 1
fi
revision=$(git rev-parse HEAD)
version=$(node -p "require('./apps/halo-demo/package.json').version")
pnpm exec turbo run build --filter='@tempest/halo-demo^...'
pnpm --dir apps/halo-demo run build --base=/apps/halo/ --outDir "$stage/dist"

{
  printf 'halo\nBuilt from htz/software at %s\n\n' "$revision"
  cat shared/dsp/THIRD_PARTY_NOTICES.txt
  printf '\nReact, React DOM and Scheduler\n'
  cat apps/halo-demo/node_modules/react/LICENSE
  printf '\n'
  cat node_modules/@htz/design/LICENCE
} > "$stage/dist/NOTICES.txt"

cd "$stage"
printf '{"name":"@htz/halo-demo","version":"%s-git.%s","private":true,"files":["dist"]}\n' \
  "$version" "$revision" > package.json
mkdir -p "$site/vendor"
pnpm pack --out "$site/vendor/halo-demo.tgz"
