---
date: '2026-08'
weight: 0
title: 'PhD Research: Micromechanics of Humid Paper Fiber Networks'
cover: './scales.png'
slug: '/featured/paper-fiber-networks'
description: 'Building a finite-strain simulation framework that links single cellulose fibers and their bonds to the behavior of paper under load and humidity.'
tech:
  - MOOSE (C++)
  - Nonlinear FEM
  - Cohesive Zone Models
  - GeoDict
  - Python
  - HPC
---

## Project Overview

Paper is a network of cellulose fibers held together by small bonds. When humidity changes, the fibers swell and soften, and the bonds are loaded. My PhD at **TU Darmstadt**, within the collaborative research center **CRC 1767 PAPER**, builds simulation models that explain this behavior from the single fiber up. The long-term goal is to support the design of new paper materials.

![From the single fiber to the bond and the network](./scales.png)

<p align="center"><em>Figure 1: The three scales of the model (schematic)</em></p>

---

## What I Am Building

- **Fiber model**  
  A finite-strain material model for a single fiber. It is stiffer along the fiber than across it, softens and swells with humidity, and includes time-dependent (viscoelastic) behavior.

- **Bond model**  
  Cohesive zone elements that describe how two crossing fibers open, slide, and separate.

- **Network models**  
  Three-dimensional fiber networks, generated with GeoDict and Python and solved on high-performance computing clusters.

- **Surrogate models**  
  PyTorch models that learn effective properties from the microstructure, to speed up sensitivity studies.

---

## How I Build Trust in the Results

The material models are written in C++ in my own application, built on the open-source **MOOSE** framework. I keep three questions apart:

1. **Convergence:** does the solution stay the same when mesh and time step are refined?
2. **Verification:** does the code solve the equations correctly? I check it against independent reference solutions.
3. **Validation:** do the equations describe real paper fibers? This needs measured data and is ongoing work.

---

## Status

The project started in August 2026 and is in its first phase, the single-fiber model. Results will be added here once they are published.
