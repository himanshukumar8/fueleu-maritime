# AI Agent Workflow Log

## Agents Used

* ChatGPT
* GitHub Copilot

## Example Prompt

Prompt:
"Generate a Node.js TypeScript pooling algorithm where surplus ships distribute CB to deficit ships."

Output:
The AI generated the initial greedy pooling logic.

## Corrections

Manual corrections were made to:

* handle deficit sorting
* ensure surplus ships never become negative
* ensure deficit ships cannot exit worse.

## Validation

The generated logic was tested using sample inputs and API endpoints.

## Observations

Where AI helped:

* generating boilerplate Express controllers
* designing pooling logic
* generating frontend UI components.

Where manual work was needed:

* fixing TypeScript errors
* integrating Prisma database
* debugging API responses.
