# 2016 DoCSoc campaign archive

[Browse the archive](https://votepaul2016.pbio.xyz/). The root files preserve the 2016 site. The build reuses its photos, text and HTML5 UP theme and replaces the old contact section and scripts with archive navigation. The original and its credits stay in the repo.

From this directory, run `node build.mjs`, then `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist`. Publish with `npx cf@1.1.0 deploy dist`.
