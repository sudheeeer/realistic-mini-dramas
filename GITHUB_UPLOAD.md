# Publishing this repository

The DeepSeek Harness edition lives at **https://github.com/sudheeeer/realistic-mini-dramas** (branch `main`).

The raw playbook URLs in the prompts point at this repository:

- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/PLAYBOOK.md
- https://raw.githubusercontent.com/sudheeeer/realistic-mini-dramas/main/playbook/part-1-rules-intake-script.md
- …`part-2-style-and-character.md`, `part-3-shots-and-prompts.md`, `part-4-edit-deliver-troubleshoot.md`

If you fork or rename the repository, replace `sudheeeer/realistic-mini-dramas` everywhere:

```sh
grep -rl 'sudheeeer/realistic-mini-dramas' --exclude-dir=.git . | xargs sed -i '' 's#sudheeeer/realistic-mini-dramas#YOUR-USER/YOUR-REPO#g'
```

Then, if you edited `PLAYBOOK.md` itself, regenerate the four parts:

```sh
python3 tools/split_playbook.py
```

Commit and push:

```sh
git add -A && git commit -m "Describe your change" && git push
```

Check the raw URL in a fresh browser tab: the last line of the fetched `PLAYBOOK.md` should be the `END OF PLAYBOOK … complete.` marker. GitHub can take a few seconds to serve a fresh push.

## How this copy was published

On 2026-12-27, from the working copy on the author's Mac, with the `gh` CLI already signed in to `sudheeeer` (this was the first publication, v1.4.0-dsh; later versions are pushed as normal commits to `main`):

```sh
gh repo create sudheeeer/realistic-mini-dramas --public --source=. --remote=origin --push \
  --description "Realistic mini dramas and mock documentaries in VideoExpress through DeepSeek Harness Computer Use (v1.4.0-dsh)"
```

`git` was initialized with the default branch `main`; `origin` is the new GitHub repo. The upstream project (https://github.com/ai-playbooks/realistic-mini-dramas) is credited in the README; this copy is the DeepSeek Harness adaptation and keeps the upstream app steps unchanged.

## Installing the published copy in DeepSeek Harness

Clone it and add the folder as a local plugin bundle:

```sh
git clone https://github.com/sudheeeer/realistic-mini-dramas.git
```

Then follow Route A in [DSH_SETUP.md](DSH_SETUP.md). No build step and no dependencies.
