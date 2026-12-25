# CosmOS fork of Cap

This is a public fork of [CapSoftware/Cap](https://github.com/CapSoftware/Cap). The work branch is `cosmos`. The `main` branch stays equal to upstream.

The code keeps the upstream license. See [LICENSE](./LICENSE). The share page links to the exact commit that the running image was built from, as section 13 of the AGPL asks.

## What we changed

| Change | Files |
| --- | --- |
| The sign-in window on `/s/<id>` shows a "Login with ..." button when `OIDC_ISSUER`, `OIDC_CLIENT_ID` and `OIDC_CLIENT_SECRET` are set. After sign-in the viewer returns to the same video. `OIDC_NAME` sets the name on the button. | `apps/web/app/s/[videoId]/_components/AuthOverlay.tsx`, `apps/web/__tests__/unit/share-auth-overlay.test.ts` |
| The share page shows a "Source code" link to this fork. | `apps/web/app/s/[videoId]/_components/ShareHeader.tsx`, `apps/web/lib/source-code-url.ts` |
| The image build takes the commit for that link. | `apps/web/Dockerfile` |
| Our builds run in one workflow. | `.github/workflows/cosmos.yml` |

`NEXT_PUBLIC_IS_CAP` is not set in our image. Do not set it: self-hosted Cap then opens all Pro features.

## What a push to `cosmos` builds

- `ghcr.io/artile/cap-web:<commit sha>` for `linux/amd64`. Pin it by digest. The run summary prints the full reference.
- A GitHub release `cosmos-<first 12 characters of the sha>` with `cap-cli-x86_64-unknown-linux-gnu.tar.gz` and its SHA-256 file.

The archive holds `bin/cap`, `bin/cap-cli`, `bin/cap-muxer` and the FFmpeg and ONNX Runtime libraries in `lib/cap`. Keep `bin` and `lib` side by side: the programs find their libraries by relative path. The build needs glibc 2.35 or later and these system libraries: PipeWire, ALSA, PulseAudio client, libva, X11, xkbcommon, Wayland, EGL, Vulkan and OpenSSL 3.

The web image runs database migrations when it starts. Back up the database before you move to a newer image.

## Other workflows

The upstream workflows are turned off in this fork. They need upstream secrets or paid runners, or they publish releases. We turn them off in the repository settings, not in the files, so that updates do not conflict. After an update, look for new ones:

```sh
gh workflow list --repo artile/Cap
gh workflow disable <file> --repo artile/Cap
```

Only `cosmos.yml` must be active.

## Update from upstream

```sh
git remote add upstream https://github.com/CapSoftware/Cap
git fetch upstream
git switch main && git merge --ff-only upstream/main && git push origin main
git switch cosmos && git merge main
```

Resolve conflicts in the files from the table, then push `cosmos`. Wait for a green "Fork build" run. Open a share page while signed out, and check the sign-in button and the "Source code" link before you deploy the new image.
