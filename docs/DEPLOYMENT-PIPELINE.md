# GitHub deployment pipeline

Pushes, not local Vercel deploy commands, drive releases through the native Vercel GitHub integration.

| Branch | Environment | Domain |
| --- | --- | --- |
| main | Production | desertcow.driftdrape.com |
| codex/branding-preview-19-10-26 | Development / Vercel Preview | dev-desertcow.driftdrape.com |
| Other non-main branches | Isolated Preview | Vercel-generated branch URL |

Vercel project desertcow / team potential-98 remains on Hobby. The development domain is assigned to its exact branch. Preview and production retain separate databases and environment settings. No migrations run during deployment.

Each supported branch push and pull request runs GitHub Actions tests/build. The Vercel build also runs tests before generating public assets, so failing tests stop the release. The native integration publishes deployment status back to GitHub and automatically moves the assigned domain after a successful build. A Vercel commit-status workflow checks public HTTPS, source commit metadata and shop image assets. It uses trusted main-branch verification code. deployment-meta.json contains only commit and branch, no credentials.

Slack: the existing GitHub app is invited to #desertcow. Subscribe this private repository after granting the GitHub-for-Slack app access (owner explicitly approved all personal repositories on 19 October). Command: `/github subscribe clouddevops-singh/desertcow commits:* pulls workflows deployments`. Native rich cards link commits, pull requests, runs and deployments; no Slack webhook or broad personal token is stored in this repo. Subscription confirmed in Slack on 19 October for commits, pulls and deployments. Workflow notifications explicitly include push, pull_request, status, deployment_status and workflow_dispatch for main and development branches.

Future changes: work on development; push and wait for both GitHub checks and the Vercel deployment, then review the development domain. Promote reviewed source into main with a normal reviewed merge. Do not force push, merge unrelated work, deploy from a local working tree, or enable live payments/orders as part of CI setup. For rollback, revert the source commit on the affected branch and push; verify deployment and domain after completion.

Initial main pipeline is based on already-live source 8a4ef56 so setup does not publish unreleased development branding. Main previously lagged the deployed baseline; it is advanced normally, preserving history.
