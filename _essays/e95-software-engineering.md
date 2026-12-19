---
layout: essay
title: "Three Software Engineering Ideas That Travel Beyond the Web"
date_written: 2026-12-18
project_date: null
tags:
  - Software Engineering
  - Configuration Management
  - Coding Standards
  - Design Patterns
hidden: false
---
<!-- e95 software eng>
<!-- Prompt: https://courses.ics.hawaii.edu/ics314f26/morea/final-project/experience-software-engineering-technical-essay.html -->

ICS 314 is built around web application development, but its most useful lessons are not limited to web applications. The course introduced software engineering concepts that apply to any project where several people, files, tools, or system components must work together. Three ideas stand out: configuration management, coding standards, and design patterns.

## Configuration management is a record of how a system is built

Configuration management is the practice of keeping track of the files, settings, dependencies, and changes needed to reproduce a system. It is more than saving code to GitHub. A configuration-managed project can identify which version is current, show why a change was made, and return to an earlier version when a new change fails.

This idea applies well beyond web development. A field instrument, for example, has firmware, hardware configuration, calibration data, library versions, and deployment instructions. If one of those elements changes without a record, the team may not know why a device behaves differently. Configuration management lets the team reproduce a known working state and understand the history of a change.

Git and issue-driven workflows made this principle concrete in ICS 314. A branch, commit, and pull request separated work into reviewable units. The same structure could support a robotics team or an embedded systems project: one engineer can change a motor controller while another updates a sensor interface, and the team can review both changes before combining them.

## Coding standards make code easier to trust

A coding standard is a shared set of rules for writing and organizing code. It includes formatting, naming, error handling, and patterns that the team considers safe. Coding standards are important because code is communication. A reader should be able to understand the intent without decoding a different style in every file.

The value of a coding standard goes beyond web applications. In a robotics controller, a confusing variable name or inconsistent unit conversion could cause a motor to move incorrectly. In a scientific instrument, an unclear error condition could hide a failed sensor reading. A team can reduce those risks by defining naming conventions, documenting units, and enforcing checks before code is accepted.

ESLint demonstrated how a standard can be automated. The tool found unused variables and suspicious comparisons while the code was still being edited. That feedback was not just about appearance; it made a programmer stop and reconsider whether the code expressed the intended behavior.

## Design patterns organize responsibilities

A design pattern is a reusable solution to a recurring design problem. It describes how responsibilities should be divided and how parts of a system should communicate. A pattern is not a finished piece of code, and it should not be added to a project without a reason.

The module pattern was especially useful in the final project. Separating code into units gave each part a clear responsibility and made it easier for a team to review and change the application. The same idea applies to a control system: one module can manage sensor input, another can process the signal, and another can control an output. The interfaces between those modules remain more important than the specific language used to implement them.

Design patterns also improve communication. When a team agrees that a component follows a particular pattern, it can discuss responsibilities without explaining every line of code. The pattern becomes a shared mental model for how the system should change.

## Applying the ideas beyond the course

These concepts reinforce one another. Configuration management records the state of the system, coding standards make each change understandable, and design patterns organize the system so that change has a predictable effect. Together, they help a team build software that another person can reproduce, review, and maintain.

I can see these ideas applying to a field instrument or robotics project. Configuration management would track firmware, calibration files, and library versions. Coding standards would make units and error handling consistent. Design patterns would separate sensor collection, control logic, and output behavior. The technology stack would be different, but the engineering questions would be the same: What changed, why did it change, and how can another person understand it?

The most important lesson from ICS 314 is that web development was the setting, not the limit. The course taught me to think about a project as a system of decisions, responsibilities, and changes. That way of thinking should remain useful no matter what language or platform I use next.

I did not use AI to complete the software engineering exercises or to write this essay. The reflection was most useful when I connected the course concepts to projects and engineering problems that I had already experienced.
