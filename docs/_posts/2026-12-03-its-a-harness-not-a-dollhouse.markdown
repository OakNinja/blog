---
layout: post
title: "It's a Harness, Not a Dollhouse"
subtitle: "Why we're recreating organizational complexity in the systems designed to help us escape it."
date: '2026-12-03 10:00:00 +0100'
categories: blog
mermaid: true
---

Imagine asking an AI system to add a feature to an existing application. Something fairly ordinary, like allowing users to save their favourite projects and access them from their dashboard.

There are several things to figure out before the feature can be implemented. What should the experience look like? How does the existing application work? Where should the data live? What happens when a user removes a favourite? How do we know the implementation is correct?

Traditionally, we'd distribute this work across several roles. A Product Manager defines the requirements. A UX Designer designs the experience. A Developer implements it. A QA Engineer tests the result.

And when we started building agentic systems, we brought those roles with us.

We created Product Manager agents, UX Designer agents, Developer agents and QA Engineer agents. We gave them instructions, responsibilities and sometimes even personalities. Then we let them communicate, discuss their work, challenge each other and reach consensus.

It sounds familiar because it is.

We've essentially built miniature organizations and put them inside our AI systems.

But why?

## We finally have a way to reduce handoffs. So we brought them back.

There are good reasons why organizations distribute work across specialized roles. People have limited attention, different skills and finite capacity. We can't all know everything, and we can't all do everything.

But distributing work also means distributing context.

A Product Manager needs to communicate requirements to a Designer. The Designer needs to explain the intended experience to a Developer. The Developer needs to explain implementation details to QA. Every handoff requires someone to reconstruct enough of the context to continue the work.

As organizations grow, this becomes a significant part of the work itself.

In my previous article, I argued that distributing work also means distributing context, and that a surprising amount of organizational capacity goes towards reconstructing that context.

What's interesting is that we're now recreating the same problem in the very systems that could help us reduce it.

An AI system built around an LLM can work across product requirements, design decisions, technical architecture and implementation details. Given the right tools and context, it can inspect an existing codebase, explore the design system, make changes and run tests.

It doesn't necessarily need to hand over its understanding to another role before continuing.

Yet our instinct is to recreate the same organizational structure, complete with the same handoffs.

**The hidden cost of distributing work: every handoff also distributes context.**

The following diagram illustrates a traditional role-based workflow. Requirements, design specifications and implementation details move between specialized agents. At every handoff, the receiving agent has to reconstruct and interpret context, while feedback and clarification create additional loops.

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

## The anthropomorphic trap

I understand the appeal.

We've spent our entire working lives inside organizations. We understand teams, roles, responsibilities and collaboration. When we encounter something new, we naturally reach for familiar concepts to make sense of it.

So we give agents job titles, personalities, responsibilities and sometimes even names.

We ask them to discuss things with each other, challenge assumptions, review proposals and reach consensus.

It feels intuitive because it resembles how humans work.

But resemblance isn't necessarily a good design principle.

Human organizations are shaped by human limitations. We have limited attention, different levels of expertise, competing priorities and the need to coordinate our activities.

An AI system doesn't have to be organized around those same constraints.

It doesn't need a meeting to explain something it already has access to. It doesn't need to hand over a document to another agent simply because that agent has a different job title. And it doesn't need to reproduce an entire corporate hierarchy just because that's how we've traditionally organized the work.

We should be careful not to confuse the ability to simulate a human role with the need to create that role.

## It's a harness, not a dollhouse

A harness should provide a model with everything it needs to perform a task.

Context. Tools. Memory. Permissions. Constraints. Feedback. The ability to inspect its own work and recover from errors.

The starting point should be the intent behind the work, not a collection of job descriptions.

For our favourite-projects feature, that might mean capturing:

- **Goal:** Allow users to save projects they want to access frequently.
- **User need:** Quickly return to relevant projects without searching or navigating through the entire project list.
- **Constraints:** Follow the existing application architecture and design system.
- **Assumptions:** Favourites are personal to each user and don't change project permissions.
- **Acceptance criteria:** Users can add, remove and access favourite projects, and the state persists across sessions.

This gives the system something much more useful than a job title. It gives it an understanding of what we're trying to achieve and the boundaries within which it should operate.

The harness then provides access to the application, its documentation, source code, design system, development tools and test environment.

This doesn't mean giving an agent every piece of information at once. It means making relevant context available when needed, without having to reconstruct and transfer it between artificial roles.

The agent can move between product thinking, design and engineering without having to explain its findings to another agent.

**An intent-driven harness: preserve context while allowing execution across disciplines.**

The diagram below shows an alternative. Intent is captured once and remains available throughout execution. The harness provides shared access to the relevant context and tools, allowing an agent to work across disciplines. Independent verification checks the result against the original intent and acceptance criteria, with a feedback loop when something needs improvement.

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

## Intent is more useful than a chain of handoffs

There's an important distinction here.

In a traditional handoff model, each role receives an interpretation of the work produced by the previous role.

The Product Manager creates requirements. The Designer interprets them. The Developer interprets the design. QA interprets the original requirements and the implementation.

Every interpretation introduces another opportunity for context to be lost.

An intent-driven approach starts from a different place. The goal, constraints, assumptions and acceptance criteria remain available throughout the process.

The system can make decisions while retaining access to the original intent. It can inspect the existing implementation, discover constraints and adapt its approach without having to negotiate every change through a chain of simulated colleagues.

This doesn't mean everything should happen in one uninterrupted execution loop. Complex tasks still benefit from decomposition. Some work can happen in parallel. Some decisions require explicit approval.

But those are decisions about how to accomplish the task, not assumptions inherited from the way we organize human teams.

## More agents don't necessarily mean more perspectives

There's also a practical cost to recreating an organization.

Every agent introduces instructions, context, tool access and some definition of its responsibilities. When agents communicate, they exchange messages, summarize previous work and sometimes repeat information that another agent already has.

Then we add review loops, approval steps, debates and consensus mechanisms.

The token consumption can grow rapidly, while the actual work remains relatively small.

Imagine four agents discussing how a feature should be implemented. One proposes an approach, another disagrees, a third suggests an alternative and the fourth summarizes the discussion. They revise their proposals and eventually reach consensus.

But was consensus actually necessary?

Perhaps the original task was straightforward. Perhaps the agent could have inspected the codebase, evaluated the alternatives and implemented the simplest solution.

We shouldn't mistake simulated collaboration for useful collaboration.

And more agents don't necessarily mean more perspectives. Sometimes they just mean more copies of the same assumptions.

## Separate work when there's a reason to separate it

None of this means multiple agents are inherently a bad idea.

There are situations where separation is genuinely useful.

Independent verification is a good example. A separate reviewer, working from the original intent and acceptance criteria rather than simply inheriting the reasoning that produced the implementation, can identify problems the original agent overlooks.

Parallel research can reduce elapsed time. Specialized models can have different capabilities. Security boundaries may require different permissions. Some tasks are simply easier to manage when broken into independent pieces.

The same applies to specialization. Having an agent perform UX work or review code can be useful. The problem isn't assigning roles or defining expertise. It's turning those roles into mandatory architectural boundaries, with separate context, handoffs and communication protocols, without a reason.

But these are architectural decisions.

We should be asking:

- Does this separation reduce risk?
- Does it enable useful parallelism?
- Does it provide genuinely independent verification?
- Does it improve the quality of the result enough to justify its overhead?
- Is the additional context transfer actually necessary?

If we cannot answer those questions, perhaps we don't need another agent.

Perhaps we just need a better harness.

## Design for capabilities, not job titles

We've spent decades designing organizations around the limitations of people. Specialization, delegation and coordination are necessary parts of making human teams work.

AI gives us an opportunity to reconsider some of those structures.

We can design systems around the capabilities required to accomplish a task rather than the roles traditionally responsible for it.

That doesn't mean replacing every team with a single agent. It means having a reason for every boundary, every handoff and every additional layer of coordination.

Increased capacity amplifies direction. If we take the organizational habits we've accumulated over decades and reproduce them in agentic systems, we'll amplify those habits too.

We don't need to build little digital offices just because we know how to organize human ones.

It's a harness, not a dollhouse.
