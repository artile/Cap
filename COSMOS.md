# CosmOS fork of Cap

This is a public fork of [CapSoftware/Cap](https://github.com/CapSoftware/Cap). The work branch is `cosmos`. The `main` branch is the upstream state from the day of the fork.

The code keeps the upstream license. See [LICENSE](./LICENSE). The share page links to the exact commit that the running image was built from, as section 13 of the AGPL asks.

## What we changed

| Change | Files |
| --- | --- |
| The sign-in window on `/s/<id>` shows a "Login with ..." button when `OIDC_ISSUER`, `OIDC_CLIENT_ID` and `OIDC_CLIENT_SECRET` are set. After sign-in the viewer returns to the same video. `OIDC_NAME` sets the name on the button. | `apps/web/app/s/[videoId]/_components/AuthOverlay.tsx`, `apps/web/__tests__/unit/share-auth-overlay.test.ts` |
| `CAP_CREATOR_EMAILS` lists the emails and domains that may create content. Every other account can only watch and comment. The check is in the code that finds out who sent a request, so a new upstream route is closed for such accounts without a change of its own. `creator-access.test.ts` fails when code starts to accept them. | `packages/database/auth/creator-access.ts`, `packages/database/auth/session.ts`, `packages/web-backend/src/Auth.ts`, `packages/web-backend/src/AgentAuth.ts`, `apps/web/app/api/utils.ts` |
| An account outside `CAP_CREATOR_EMAILS` may store 200 MB per recorded comment and 1 GB in 24 hours. The storage address is signed for the declared size. | `apps/web/lib/comment-media-quota.ts`, `apps/web/app/api/upload/[...route]/comment-media.ts`, `apps/web/actions/videos/new-media-comment.ts` |
| `CAP_DISABLE_EMAIL_AUTH=true` turns off sign-in by email code on the web and in the mobile API. | `packages/database/auth/auth-options.ts`, `apps/web/app/api/mobile/[...route]/route.ts`, the sign-in forms |
| `/s/<id>.md` gives a video to an agent as Markdown: facts, transcript, comments. It follows the access rules of the share page, and quotes the words of viewers. | `apps/web/app/s/[videoId]/markdown/route.ts`, `apps/web/lib/share-markdown.ts`, `apps/web/next.config.mjs`, `apps/web/lib/share-video-metadata.ts` |
| `cap caps context` and `GET /api/v1/caps/<id>/comments` list voice and video comments with the address of the file. | `apps/web/lib/agent-api.ts`, `apps/web/app/api/v1/[...route]/route.ts` |
| `cap caps transcript-import` adds the first transcript of a video. On the API it is `PUT /api/v1/caps/<id>/transcript` with `expectedRevision: null`. | `apps/web/app/api/v1/[...route]/route.ts`, `apps/cli/src/caps.rs` |
| The share page shows a "Source code" link to this fork. | `apps/web/app/s/[videoId]/_components/ShareHeader.tsx`, `apps/web/lib/source-code-url.ts` |
| `POST /api/v1/uploads` with `contentLength` answers with an upload address that takes one file of exactly that size, once, for ten minutes. | `packages/web-backend/src/Storage/index.ts`, `apps/web/app/api/v1/[...route]/route.ts`, `apps/web/__tests__/unit/single-use-upload-address.test.ts` |
| The image build takes the commit for that link. | `apps/web/Dockerfile` |
| Our builds run in one workflow. | `.github/workflows/cosmos.yml` |

`NEXT_PUBLIC_IS_CAP` is not set in our image. Do not set it: self-hosted Cap then opens all Pro features.

## What a push to `cosmos` builds

- `ghcr.io/artile/cap-web:<commit sha>` for `linux/amd64`. Pin it by digest. The run summary prints the full reference.
- A GitHub release `cosmos-<first 12 characters of the sha>` with `cap-cli-x86_64-unknown-linux-gnu.tar.gz` and its SHA-256 file.

The archive holds `bin/cap`, `bin/cap-cli`, `bin/cap-muxer` and the FFmpeg and ONNX Runtime libraries in `lib/cap`. Keep `bin` and `lib` side by side: the programs find their libraries by relative path. The build needs glibc 2.35 or later and these system libraries: PipeWire, ALSA, PulseAudio client, libva, X11, xkbcommon, Wayland, EGL, Vulkan and OpenSSL 3.

The web image runs database migrations when it starts. Back up the database before you move to a newer image.

## Other workflows

The upstream workflows must not run in this fork. They need upstream secrets or paid runners, or they publish releases. GitHub keeps the workflows of a fork off until something in the fork starts them. A push to `cosmos` starts only `cosmos.yml`, because the upstream push triggers name other branches.

- Do not push to `main` and do not use "Sync fork". A push to `main` starts upstream workflows.
- Do not open pull requests inside this fork. They start upstream workflows too.

This command must list only "Fork build" as active:

```sh
gh workflow list --repo artile/Cap
```

Turn off any other workflow with `gh workflow disable <file> --repo artile/Cap`.

## Update from upstream

```sh
git remote add upstream https://github.com/CapSoftware/Cap
git fetch upstream
git switch cosmos
git merge upstream/main
```

Resolve conflicts in the files from the table. Look for new upstream workflows with a push trigger that matches `cosmos`. Then push `cosmos` and wait for a green "Fork build" run. Open a share page while signed out, and check the sign-in button and the "Source code" link before you deploy the new image.
