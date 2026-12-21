# Atlas AI — portfolio demo

An adapted, fictional demonstration of a client dashboard and an administrator dashboard for managing an AI website assistant. It is a standalone recreation inspired by a broader project, not a copy of the production system. Names, branding, and example interactions are invented.

## Try it

Requires Python 3. From this directory, run:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000`. No install, account, environment variables, API keys, or network services are needed. Stop the server with Ctrl+C.

1. On **Client dashboard**, send a test message mentioning “password” or asking for a “human”.
2. Open **Admin controls** to see the session activity and disable either policy.
3. Return to the client dashboard and send the same message to see the changed scripted response.

All state is held in memory and resets on refresh. The activity feed records only interactions in the current page session.

## What is simulated

The assistant uses fixed keyword matching and scripted responses. It does not call an LLM, detect all sensitive data, enforce security policy, send messages, hand off to a person, connect to a database, or embed a widget on another site. The client/admin switch is a presentation device; there is no authentication or authorization. The activity feed is not an audit log. These examples must not be used as production guardrails.

## Implementation

Plain HTML, CSS, and JavaScript; no dependencies or build step. The UI uses responsive layouts and accessible labels for the interactive controls. `app.js` keeps a small in-memory state object and escapes user-provided messages before displaying them. See [PROJECT-NARRATIVE.md](PROJECT-NARRATIVE.md) for a longer portfolio write-up and its evidence limits.

## Publishing

This folder is a separate Git repository, ignored by the parent project. Review its files and history before creating a new remote. Do not copy the parent `.git` directory or add production configuration, records, screenshots, or credentials. The original repository's visibility is independent of this demo.
