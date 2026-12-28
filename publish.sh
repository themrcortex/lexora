set -eu
touch dist/.nojekyll
git add -f dist
tree=$(git write-tree --prefix=dist/)
git restore --staged dist
parent=$(git rev-parse --verify refs/remotes/origin/gh-pages 2>/dev/null || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m 'Publish Lexora production build')
git push origin "$commit:refs/heads/gh-pages"
