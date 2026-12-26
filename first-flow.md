# Your First Flow

Design an assistant on a canvas, test it, and make it live

Flows in one line: a flow is a saved sequence of steps your agent runs automatically, for example Start, search your documents, write the answer, End.

## 1. Pick a starting point

Open Autopilots in the top bar. The quickest start is to describe what you want under What should run on autopilot? and click Build it, or to use one of the ready-made autopilots. The builder shows what still needs to be set up, lets you change the steps by chatting, test it, and then Turn on.

To build on the canvas instead, open Diagrams and choose New from template from the More (⋮) menu. Good first choices:

- Knowledge Assistant: Start, document search, answer, End. Ideal for an internal wiki or HR questions.
- Data Analyst: Start, database query, answer, End. For tables and summaries without documents.
- Blank Canvas: only Start and End, for building from scratch.

The Runs page lists what your flows have done.

## 2. Adjust the steps

Use + Tool to add things the flow can do (document search, SQL, MCP tools) and + Logic for guardrails and decisions. Click a step to set it up. For a document search step, you must select the collections it may use. A flow needs exactly one Start node, and every step must be connected.

## 3. Test before you go live

Save the flow, then send a test message in Preview. You will see the agent's reply and can open each step's output to see what it did. Fix anything odd before deploying.

## 4. Deploy

On the canvas, click Deploy (you must save first). Once deployed, the flow is the default for your chat. To let it receive messages from channels, start it as well. You can also turn on failure alerts, which email you if the flow fails repeatedly, and share a flow with your organization.

Safe by design: editing and drafting never make a flow live. Only a person pressing Deploy or Turn on does, including when you build flows from an AI assistant over [MCP](https://doc.raghim.com/mcp-setup.html).

## Next

Run flows from code or an AI assistant: [MCP Setup](https://doc.raghim.com/mcp-setup.html) and the [API Quickstart](https://doc.raghim.com/api-quickstart.html).
