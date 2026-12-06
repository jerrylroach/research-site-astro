---
title: Marsh Edge Model
summary: A minimal state-space model of marsh-edge retreat that remembers the order of past storms.
status: active
startYear: 2023
tags: [salt-marsh, hysteresis, modelling]
featured: true
links:
  - { label: "Model code (placeholder)", url: "https://git.example/whalloway/marsh-edge-model" }
---
The model has four state variables and one idea: the edge has a memory. It is deliberately small so that a planner can read the whole thing in an afternoon.

## Why small

Large coupled models are hard to question. This one is built to be argued with, and each assumption is a labelled line in the source.
