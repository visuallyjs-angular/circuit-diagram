---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Circuit Diagram in Angular

Design electronic circuit diagrams with a drag-and-drop component library, editable component properties, component rotation, automatic terminal connections, orthogonal wire routing, wire crossings and junctions, and SVG/PNG/JPG export.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

`App` binds [diagram options](src/app/diagram-options.ts) and model options to the Angular surface. The shape definitions describe symbols and terminals. The model holds placements, connections and the properties displayed by the inspector.

## Project structure

- [Root component](src/app/app.ts) defines `App`.
- [Template](src/app/app.html) binds the displayed controls and views.
- [model-options.ts](src/app/model-options.ts) — the default export maps model positions to x and y.

## Initialisation

Install the [dependencies](package.json), including `@visuallyjs/browser-ui-angular`, and run `npm start`. [main.ts](src/main.ts) calls `bootstrapApplication` with `App`. [Global styles](src/styles.css) load through the Angular CLI. Serve the public directory at the site root so the initial dataset resolves.

## Data model

These fields define the battery’s appearance and position in the [sample circuit](public/dataset.json).

```json
{
  "x": 490,
  "y": 410,
  "type": "battery",
  "fill": "#FFFFFF",
  "outline": "#000000"
}
```

The model uses x and y for placement. A shape type selects a definition in [electronics-components.ts](src/app/electronics-components.ts). A terminal has its own port identifier and anchor, independent of the symbol label.

## Rendering

The profile enables line crossings, a ten-unit grid and orthogonal wires with rounded corners. The palette allows automatic connections and dropping a symbol onto an edge. The mediator prevents resizing and excludes grouped objects and junctions from rotation.

## User interactions

Select a resistor. [The inspector](src/app/inspector.ts) checks the current object type and displays the node controls. The shape declares resistance as a string property. Editing a schematic value changes its annotation. The close button clears model selection.

## Custom functionality

The `terminus` helper constructs SVG connection points and records whether each is a source or target. The editor disallows unattached wire ends and detachment. A hover control at the midpoint deletes a wire. Use a real browser to check crossing geometry because it depends on SVG paths.

## Extending the application

To inspect connection points, enable the second argument of `ELECTRONICS_COMPONENTS` where the shape set is registered. Compare the terminal positions before and after rotating a battery. Restore the normal visibility once alignment is verified.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=angular) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=angular) for event handling.
