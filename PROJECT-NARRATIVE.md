# Project narrative: AI assistant workspace

## The opportunity

Teams deploying an AI assistant need more than a chat window. They need a way for clients to understand the assistant they are using and for operators to manage configuration and review what is happening. This project explores that relationship through a client-facing dashboard and an administrator workspace.

The broader source project contains a client portal, administrator views, an embeddable assistant, conversation views, knowledge-base management, and guardrail-related functionality. This public-facing demo is a fresh, deliberately smaller recreation of the workflow. It uses a fictional brand and scripted interactions; it does not reproduce or connect to the original system.

## The experience

The client dashboard presents a concise view of a fictional website assistant: its preview status, the number of enabled example policies, and the number of test messages in the current session. A visitor can enter a message and immediately see how the assistant responds. The interface provides a familiar way to inspect an assistant without needing to understand its implementation.

The admin view exposes two example policies: a personal-data reminder and a human-escalation response. An operator can turn either policy on or off, return to the client view, and repeat a test. A session activity feed makes the connection between configuration and observable behavior easier to follow.

Together, the two views tell a complete story: configure a rule, experience it from the client side, and review the resulting activity. The demonstration is intentionally transparent about its limits: the responses are scripted, the rules use basic keyword matching, and no human handoff occurs.

## Benefits demonstrated

- **Shared understanding:** Client and admin views present the same assistant from two useful perspectives, helping stakeholders discuss the experience and its configuration.
- **Faster feedback:** A local preview lets someone try a policy change immediately, making the relationship between a setting and an outcome tangible.
- **Clearer operations:** Status, settings, and session activity put relevant information in a compact workspace.
- **Safer demonstration:** Invented data and an entirely local implementation allow the workflow to be presented without accessing customer records or external accounts.
- **Approachable delivery:** A responsive interface, plain-language labels, and a dependency-free setup make the demo easy to explore.

These are design goals and demonstrated capabilities, not measured business outcomes. No adoption, revenue, time-saving, accuracy, or other performance figures are claimed. The source available for this write-up does not establish such metrics.

## Technical specifications

The demo is a static single-page application built with HTML, CSS, and vanilla JavaScript. A small in-memory state object holds the selected view, two policy flags, test messages, and session events. Rendering is driven by that state. User-entered text is escaped before it is inserted into the page. Responsive CSS adapts the navigation and panels to smaller screens, and the controls include labels and switch state for assistive technologies.

There is no application server, database, authentication system, LLM, API key, analytics, external font, or third-party integration in the demo. A local static file server is used only to serve the files during development. Refreshing the page resets all state.

The original project uses a different, broader architecture: its repository declares React and Vite dependencies, as well as integrations associated with hosted data and AI services. Those dependencies and integrations are not included in this demo. This narrative describes the demo's implementation separately from the broader project's capabilities; it does not assert that the demo represents the original system's security or production architecture.

## Boundaries and next steps

Keyword matching can miss variations and produce false positives. The switches are not access-controlled, the activity feed is not durable or tamper-resistant, and no live model or external service is called. A production system would need server-side authorization, durable audit records, evaluation of guardrail effectiveness, secure handling of sensitive information, and carefully tested integration boundaries. Those are potential future engineering requirements, not features delivered by this demo.
