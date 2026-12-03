---
layout: post
title: "It's a Harness, Not a Dollhouse"
subtitle: "Why we're recreating organizational complexity in the systems designed to help us escape it."
date: '2026-12-03 10:00:00 +0100'
categories: blog
mermaid: true
---

We've spent decades figuring out how to organize people to get complex work done. We have product managers, designers, developers, testers, architects, project managers and all the processes needed to coordinate them.

Now we're building AI systems, and what do we do?

We give them the same job titles.

We create a Product Manager Agent, a UX Designer Agent, a Developer Agent and a QA Engineer Agent. We build miniature organizations, complete with handoffs, meetings (or at least messages), and workflows that look remarkably familiar.

But why?

## We finally have a way to reduce handoffs. So we brought them back.

Human organizations distribute work for good reasons. People have limited attention, different skills, and different areas of expertise. Specialization allows us to handle more complexity than any individual could manage alone.

But distributing work also distributes context.

Every handoff requires someone to understand what has happened so far, why certain decisions were made, what constraints apply, and what the intended outcome actually is. Some of that information gets documented. Some gets lost. Some has to be reconstructed through conversations.

In [my previous article]({% post_url 2026-11-29-increased-capacity-amplifies-direction %}), I argued that distributing work also means distributing context, and that a surprising amount of organizational capacity goes towards reconstructing that context.

What's interesting is that we're now recreating the same problem in the very systems that could help us reduce it.

Consider a fairly ordinary feature request: let users save favourite projects and access them from their dashboard.

A traditional workflow might look something like this:

```mermaid
flowchart TD
    A["Feature request"] --> B["Product Manager Agent"]
    B -->|"Requirements"| C["UX Designer Agent"]
    C -->|"Design specification"| D["Developer Agent"]
    D -->|"Implementation"| E["QA Engineer Agent"]
    E --> F{"Meets requirements?"}
    F -->|"Yes"| G["Feature delivered"]
    F -->|"Implementation issues"| D
    F -->|"Design needs revision"| C
    F -->|"Requirements unclear"| B
    B -.-> B1["Reconstruct context"]
    C -.-> C1["Reconstruct context"]
    D -.-> D1["Reconstruct context"]
    E -.-> E1["Reconstruct context"]
    style A fill:#dbeafe,stroke:#2563eb,color:#111827
    style G fill:#dcfce7,stroke:#16a34a,color:#111827
    style F fill:#fef3c7,stroke:#d97706,color:#111827
```

*The hidden cost of distributing work: every handoff also distributes context.*

Each agent receives an assignment and has to understand enough of the previous work to continue. Requirements become design specifications, design specifications become implementation tasks, and implementation becomes something to test.

Every transition creates an opportunity for context to be lost, assumptions to be misunderstood, or decisions to be repeated.

This is not necessarily a bad workflow when working with people. It reflects the way we organize human capabilities.

But an AI system built around an LLM can work across product requirements, design decisions, technical architecture and implementation details. Given the right tools and context, it can inspect an existing codebase, explore the design system, make changes and run tests.

It doesn't necessarily need to hand over its understanding to another artificial department.

## The anthropomorphic trap

I think we're falling into a fairly understandable trap: we keep designing AI systems around the way we organize ourselves.

We give agents names, personalities, job titles and responsibilities. We create organizational charts and communication protocols. We make them behave like colleagues because that's the mental model we already have.

There's nothing inherently wrong with that. Role-based agents can be useful. Specialization can improve results, and separating responsibilities can provide valuable boundaries.

But we should be careful not to confuse a useful mental model with a good technical architecture.

Human roles exist partly because humans have limitations. We cannot all hold the same amount of context, maintain the same level of expertise, or work on everything simultaneously.

Those constraints don't automatically apply to an AI system in the same way.

We should take advantage of what these systems can do, rather than automatically reproducing the organizational structures we've spent decades building around human limitations.

## It's a harness, not a dollhouse

Instead of defining a collection of artificial job titles, start by defining what needs to happen.

What is the goal? Who is the user? What problem are we solving? What constraints apply? What assumptions are we making? How will we know when we're done?

For our favourite projects feature, that might mean capturing the following:

- **Goal:** Allow users to save projects they frequently access.
- **User need:** Quickly find important projects without searching or navigating through the entire project list.
- **Constraints:** Follow the existing application architecture and design system.
- **Assumptions:** Favourites are personal to each user and can be changed at any time.
- **Acceptance criteria:** Users can add and remove favourites, and their favourite projects are accessible from the dashboard.

Then give the system access to the relevant context and tools.

That might include documentation, source code, the design system, application data, development tools and a test environment.

The important part is that relevant context is available when needed. This doesn't mean dumping the entire organization, codebase and documentation into one enormous prompt. It means making it possible to retrieve and inspect the information required to do the work.

A harness provides the environment around the model: context, tools, memory, permissions, constraints, feedback, and the ability to inspect its work and recover when something goes wrong.

The system can then explore the existing application, work out how the feature should fit in, make the necessary changes and test the result.

```mermaid
flowchart TD
    A["Feature request"] --> B["Capture intent"]
    B --> C["Goals, user needs, constraints, assumptions and acceptance criteria"]
    C --> D["Harness"]
    subgraph H["Shared context and tools"]
        E["Documentation"]
        F["Source code"]
        G["Design system"]
        I["Application data"]
        J["Development tools"]
        K["Test environment"]
        L["Agent: Explore, design, build and test"]
        E <--> L
        F <--> L
        G <--> L
        I <--> L
        J <--> L
        K <--> L
    end
    D --> H
    H --> M["Independent verification"]
    M --> N{"Meets intent and acceptance criteria?"}
    N -->|"Yes"| O["Feature delivered"]
    N -->|"No"| L
    style A fill:#dbeafe,stroke:#2563eb,color:#111827
    style B fill:#fef3c7,stroke:#d97706,color:#111827
    style D fill:#ede9fe,stroke:#7c3aed,color:#111827
    style L fill:#dbeafe,stroke:#2563eb,color:#111827
    style M fill:#fef3c7,stroke:#d97706,color:#111827
    style O fill:#dcfce7,stroke:#16a34a,color:#111827
    style N fill:#fef3c7,stroke:#d97706,color:#111827
```

*An intent-driven harness: preserve context while allowing execution across disciplines.*

Notice that this doesn't mean removing verification or letting the system decide for itself when the work is finished.

Quite the opposite. The original intent and acceptance criteria become the basis for independent verification. The result is checked against what was actually requested, rather than simply trusting the reasoning that produced it.

## Intent is more useful than a chain of handoffs

The interesting shift here is from organizing work around roles to organizing it around intent and capabilities.

A role-based system asks: Who should do this?

An intent-driven system asks: What needs to happen, what information is required, and what capabilities are needed to make it happen?

That changes how we think about architecture.

Instead of building separate agents for every discipline, we can provide a system with the tools and context needed to work across them. We can still introduce boundaries, permissions and verification where they make sense.

The distinction matters. We're not trying to create one enormous agent that can do absolutely everything. We're trying to avoid unnecessary boundaries that force work and understanding to move between artificial roles without adding value.

## More agents don't necessarily mean more perspectives

There is another assumption worth questioning: that adding more agents automatically gives us more independent thinking.

It doesn't.

If several agents use the same underlying model, receive the same context and inherit the same assumptions, they may simply reproduce the same mistakes in different words.

Having one agent review another agent's work can be useful, but the value comes from the independence of the review, not from the fact that another agent was involved.

A stronger approach is to have verification work from the original intent, constraints and acceptance criteria, rather than simply asking another agent whether the implementation looks reasonable.

There are, of course, good reasons to use multiple agents. Parallel research, specialized models, independent evaluation, security boundaries and tasks that genuinely benefit from decomposition can all justify it.

The point isn't to avoid multiple agents. It's to make sure the architecture reflects the problem rather than our familiarity with human organizational structures.

## Separate work when there's a reason to separate it

Specialization is useful. Separation can be useful. Independent verification is useful.

But these are design decisions, not default requirements.

If a task benefits from parallel execution, split it. If a security boundary requires isolation, enforce it. If an independent review improves confidence, introduce one.

What we should avoid is turning every human job title into an artificial architectural boundary simply because that's how we're used to organizing teams.

We have an opportunity to rethink how work gets done, not just automate the organizational structures we already have.

We don't need to build little digital offices just because we know how to organize human ones.

Give systems the context and capabilities they need to get the work done, and avoid reintroducing coordination that exists only because we're used to it.
