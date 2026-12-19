---
layout: essay
title: "The ESLint Errors That Made Me a Better Programmer"
date_written: 2026-12-18
project_date: null
tags:
  - Coding Standards
  - ESLint
  - Software Engineering
  - Programming
hidden: true
---

<!-- Prompt: https://courses.ics.hawaii.edu/ics314f26/morea/coding-standards/experience-coding-standards-technical-essay.html -->

Coding standards are often described as a collection of style preferences: where to place braces, how many spaces to use, or whether a line should end with a semicolon. Those details matter because they make code easier to scan, but they are only the surface of a coding standard. A useful standard also tells a team how to avoid risky or confusing constructs and how to make the code's intent clear.

## ESLint made the rules visible

When I began using ESLint in VS Code, the first results felt like a list of interruptions. An unused variable, a missing semicolon, or an unexpected comparison could appear as a red underline even when the program seemed to work. It was tempting to treat those messages as minor formatting complaints.

The errors became more useful when I looked at them as feedback about the program's structure. ESLint could identify a value that was never used, a condition that was likely to be incorrect, or a variable that was declared in a confusing scope. Those findings did not always reveal a crash, but they could reveal code that would be difficult to maintain or easy to misunderstand.

Getting rid of every ESLint error was sometimes painful. The process interrupted my original plan and forced me to revisit decisions that I had already made. It was also useful because it made me slow down and explain to myself why the code was written that way.

## Standards can teach a language

Coding standards can help a programmer learn a language because they make common patterns visible. A rule about equality, for example, encourages the programmer to think about the difference between comparing values and comparing identities. A rule about unused variables encourages the programmer to notice whether a branch of code is necessary.

The standard does not replace understanding. An ESLint rule may tell a developer to change a line, but the developer still needs to know why that change is safer. The best response to an error is to understand the rule, adjust the code, and remember the lesson for the next program.

This is also why a coding standard should be automated when possible. A tool can enforce a consistent format and catch common mistakes every time the file is saved or committed. The team is then free to focus on architecture and behavior instead of debating indentation in a review.

## A standard is a form of communication

The main benefit of coding standards is communication. Code is read more often than it is written, and it may be read by someone who did not create it. A predictable style lets that reader focus on the program's logic instead of translating unfamiliar formatting.

The standard should be firm enough to create consistency but not so rigid that it prevents a better solution. A team should explain the purpose of its rules and review them when the language or project changes. An automated rule is useful only when it supports a real engineering goal.

My experience with ESLint changed my view of coding standards. They are not a punishment for imperfect formatting. They are a feedback loop that helps a programmer write clearer code, learn a language's important distinctions, and create a project that another person can maintain.

I did not use AI to resolve the ESLint errors or to write this essay. The errors were useful because I had to understand each rule and decide how to correct the code.
