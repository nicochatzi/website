set -eu

# Only a release needs the private instrument workspace. Vite builds into an
# empty directory so stale assets and local preview files cannot ship.
site=$PWD
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
app=${2:?Pass the app folder, such as halo-demo or over}
cd "${1:?Pass the path to the software checkout}"
if [ -n "$(git status --porcelain)" ]; then
  echo 'Commit the instrument changes before packing.' >&2
  exit 1
fi
revision=$(git rev-parse HEAD)
version=$(node -p "require('./apps/$app/package.json').version")
pnpm exec turbo run build --filter="@tempest/$app^..."
pnpm --dir "apps/$app" run build --base="/apps/${app%-demo}/" --outDir "$stage/dist"

{
  printf '%s\nBuilt from htz/software at %s\n\n' "${app%-demo}" "$revision"
  cat shared/dsp/THIRD_PARTY_NOTICES.txt
  printf '\nReact, React DOM and Scheduler\n'
  cat "apps/$app/node_modules/react/LICENSE"
  printf '\n'
  cat node_modules/@htz/design/LICENCE
} > "$stage/dist/NOTICES.txt"

cd "$stage"
printf '{"name":"@htz/%s","version":"%s-git.%s","private":true,"files":["dist"]}\n' \
  "$app" "$version" "$revision" > package.json
mkdir -p "$site/vendor"
pnpm pack --out "$site/vendor/$app.tgz"
