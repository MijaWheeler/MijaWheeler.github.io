---
layout: essay
title: It's Time to Think About Estimating Time
date_written: 2026-12-12
project_date: 2026-12-12
tags:
  - Professional Development
  - Software Engineering
  - Time Estimation
hidden: false
---
Date: Dec 12, 2026

&nbsp;&nbsp;&nbsp;&nbsp;For [ICS 314](https://courses.ics.hawaii.edu/ics314f26/), I kept an estimation log for the homework assignments and quizzes completed during the semester. The goal was not simply to predict a completion time. It was to make my effort visible and then compare that prediction with the time the work actually required.

## Building estimates without pretending to have perfect data

&nbsp;&nbsp;&nbsp;&nbsp;I initially chose the upper end of each assignment's standard estimated time. That decision was partly practical: my computer hardware was slow, so compiling code and pushing repositories to GitHub took longer than expected. It was also based on prior experience. Earlier programming exams suggested that I work at an average programming pace, not an unusually fast one.

&nbsp;&nbsp;&nbsp;&nbsp;For later tasks, I tried to estimate from the work I could identify before starting. Setup, reading documentation, coding, testing, debugging, and pushing changes were all separate sources of effort. I noticed that setup-oriented work was especially easy to underestimate because a task could involve several hidden steps, such as installing a package, fixing a configuration, or resolving a hardware problem.

&nbsp;&nbsp;&nbsp;&nbsp;An estimate was therefore a planning assumption rather than a promise. When I made the estimate, I considered the type of task, the likely steps, my previous programming experience, and known environmental problems. I did not have detailed historical timing records at the start, so those early estimates were more judgment than measurement. As the semester progressed, completed entries gave me a better sense of how long similar work tended to take.

## Estimating was useful even when the numbers were wrong

&nbsp;&nbsp;&nbsp;&nbsp;Making an estimate before work began forced me to think through the assignment instead of starting immediately. This was useful for scheduling, especially when I had a limited amount of time. An estimate made a surprising problem visible: if an assignment appeared manageable only when everything worked correctly, a slow compiler or a configuration issue could turn it into a much larger task.

&nbsp;&nbsp;&nbsp;&nbsp;The estimates were not always accurate. The difference between the predicted and actual time helped me distinguish unfamiliar programming work from ordinary overhead. A code implementation might take close to the estimate, while debugging, setup, or an environment failure could push the entire task far beyond it. Even an inaccurate estimate provided useful information because it showed which assumptions were missing.

&nbsp;&nbsp;&nbsp;&nbsp;For example, I could plan for the obvious coding portion but forget to reserve time for a package installation, a GitHub issue, or a failed test after a repository was pushed. That changed how I approached later work: I began thinking about setup and recovery as real parts of the task, not as interruptions to it.

## A log was easy to keep, but not always easy to complete

&nbsp;&nbsp;&nbsp;&nbsp;I tracked estimates and actual effort in a simple Google Doc instead of a spreadsheet. A document was mobile-friendly and did not require me to maintain a complicated data format. I also knew that a highly detailed spreadsheet could take more time to build than it saved. Recording tasks manually was therefore a reasonable compromise for the semester.

<img src="/assets/images/time-estimation-tracker.png" alt="Time estimation tracker" width="800" height="600">

&nbsp;&nbsp;&nbsp;&nbsp;My tracking was more consistent once I became familiar with the course workflow, and later entries were often within a couple of minutes of their estimates. It was less accurate when hardware problems or other disruptions occurred, since those factors were difficult to predict and sometimes difficult to stop and time separately.

&nbsp;&nbsp;&nbsp;&nbsp;I do not consider all of my actual-effort records equally precise. I sometimes forgot to record the final time after pushing a repository, and I also forgot to start a timer at the beginning of a task. As a result, the log captured many useful intervals but was not a complete measurement system. Its trend was more reliable than any individual entry.

## What I would change next time

&nbsp;&nbsp;&nbsp;&nbsp;Next time, I would use a timer plugin or an application that starts with one command, records elapsed time by task, and automatically produces an entry. This would reduce the number of estimates and actual times lost through memory or a missed timer. I would also record work by phase rather than as one large block. Separating setup, implementation, testing, debugging, and recovery would make it easier to identify exactly where an estimate went wrong.

&nbsp;&nbsp;&nbsp;&nbsp;I would begin every timer at the start of a task, stop it during interruptions, and create a short review entry immediately after finishing. The review would include the estimate, the recorded time, the largest source of uncertainty, and one change for the next estimate. With that information, future estimates would be based on observed category data rather than on a vague sense that a task would take “a while.”

&nbsp;&nbsp;&nbsp;&nbsp;I did not use an AI tool for effort estimation or time tracking. As a result, there was no AI prompt engineering, generation, or verification time to report, and no AI-generated response was accepted or edited.
