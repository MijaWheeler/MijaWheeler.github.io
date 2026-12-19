---
layout: essay
title: The Camera Is Only Half the Instrument
date_written: 2026-12-12
project_date: 2022-01-01
tags:
  - Field Engineering
  - Marine Technology
  - Technical Documentation
hidden: false
---

Building a field instrument does not end when its electronics work on a bench. During my work with Mālama Maunalua, I helped assemble and deploy ten low-cost cameras for marine habitat monitoring. The cameras were intended to support near-shore reef work, and the people using them were scientists and community members, not just engineers. That changed how I thought about what it means for a system to be finished.

![A field camera system assembled for the Mālama Maunalua project](/_projects/malama-project/kiloFleet.JPG)

*The camera fleet built for marine habitat monitoring.*

## A working design is not the whole system

The project started with an existing open-source camera design. I handled parts procurement, programmed ESP32-CAM boards in Arduino, and later designed an independent deployment module so the cameras could be used in the water. Those tasks were necessary, but they were only part of making the equipment useful. A system that can be programmed by its developer is not automatically a system that another person can deploy, troubleshoot, and return to service.

The gap became clear when I tried to explain the cameras to people without an engineering background. My own technical notes relied on context I already had. They did not give a new user enough guidance to work through the process independently. I wrote a 20-page manual in plain language to explain programming, troubleshooting, and deployment.

## Write for the person holding the equipment

Documentation is part of an instrument's interface. It should help a user move from one task to the next without requiring them to guess what the developer meant. That means explaining the purpose of each step, using familiar language, and organizing information around the work the reader needs to do.

Troubleshooting guidance also has to be written from the user's perspective. The developer may know which component is most likely to fail, but the user needs a clear way to recognize a problem and decide what to do next. When creating documentation, I now think about what a person will see, what they need to know at that moment, and what information would let them continue safely and confidently.

## Treat communication as engineering work

Working with marine biologists taught me to adapt how I explained technical decisions. The goal was not to remove technical detail; it was to make the information useful to the people who needed it. A clear manual helps a team share knowledge, reduces dependence on one person, and makes it easier to maintain equipment after the original builder has moved on.

The experience helped me see why I enjoy working between software, electrical engineering, and environmental conservation. The design matters, but so do the people who use it and the environment where it has to work. A field instrument is only complete when its hardware, software, deployment, and instructions work together.

I did not use AI to complete the field work or to write this essay. The conclusions came from the deployment experience, conversations with users, and the documentation process itself.
