---
layout: essay
title: "Design Patterns: The Reusable Blueprints Behind Good Code"
date_written: 2026-12-18
project_date: null
tags:
  - Design Patterns
  - Software Engineering
  - Final Project
  - Programming
hidden: false
---

<!-- Prompt: https://courses.ics.hawaii.edu/ics314f26/morea/design-patterns/experience-design-patterns-technical-essay.html -->

A design pattern is a reusable solution to a recurring software design problem. It is not a piece of code to copy and paste, and it is not a rule that every project must follow. A pattern is a description of how responsibilities can be organized so that a system is easier to understand, change, and extend.

Think of a pattern as a blueprint for a room rather than the room itself. The blueprint explains where the door, windows, and load-bearing walls should be, but the builder still chooses the dimensions and materials. In software, a pattern gives a team a shared structure while leaving room for the specific data, interface, and behavior of the application.

## Patterns make decisions visible

The value of a pattern is that it names a design decision. When a developer says “module pattern,” another developer can infer that the code has been divided into units with clear responsibilities. The pattern does not guarantee good code, but it makes the intended structure easier to discuss.

Patterns also help a team avoid solving the same problem in a new way every time. A project may need to organize data, notify several parts of the application when state changes, or create objects without exposing all of their construction details. A familiar pattern gives the team a starting point and a vocabulary for explaining why that structure was chosen.

The danger is treating patterns as a checklist. Adding a pattern to code without a real problem can make the code harder to read. A good pattern should reduce complexity, not create a new layer of abstraction for its own sake.

## The module pattern in the final project

The clearest pattern in our final project was the module pattern. We divided the application into focused units rather than placing all behavior in one large file. Each module had a specific responsibility, such as presenting a screen, managing data, or performing a calculation.

This structure made the project easier to navigate. A change to one area did not require reading every line of the application, and a teammate could work on a separate responsibility without needing to know every implementation detail. The module pattern also made it easier to test a function because its inputs and outputs could be considered independently.

The module pattern is not limited to web applications. The same idea applies to an embedded system, a robotics controller, or a data-processing script. A system becomes easier to maintain when each module has a clear purpose and communicates through a small, well-defined interface.

## Separation of concerns is the larger lesson

The final project also used separation of concerns. Presentation logic, application behavior, and data handling were kept in distinct areas whenever possible. This is related to the module pattern, but it describes the broader goal: each part of the system should know only what it needs to know.

Separation of concerns made the project more resilient to change. A visual adjustment did not need to rewrite the underlying data behavior, and a data change did not need to rebuild every interface element. The project was not perfect, and some responsibilities still overlapped, but the structure gave us a useful way to identify where the code was becoming difficult to understand.

Design patterns are therefore most useful as a language for reasoning about tradeoffs. They help a developer explain how the system is organized and why a particular structure was selected. In an interview, I would describe a design pattern by naming the recurring problem it solves, explaining the responsibilities it creates, and giving a concrete example from the final project. For me, the module pattern and separation of concerns provide that concrete example.

I did not use AI to identify the patterns in the final project or to write this essay. The pattern analysis was more useful when I traced the application's responsibilities and described them in my own words.
