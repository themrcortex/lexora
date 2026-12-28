set -eu
for cmd in 'npm ci' 'npm run lint' 'npm run typecheck' 'npm run validate:content' 'npm test' 'npm run build';do echo "$cmd"; if $cmd;then echo exit=0;else echo exit=$?;exit 1;fi;done
