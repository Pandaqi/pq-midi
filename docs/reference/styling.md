# Styling

The package ships `dist/styles.css`, or `dist/sass/_midi.scss` as a partial. Link it and the player is laid out correctly.

## Variables

| Variable | Default | |
| --- | --- | --- |
| `--pq-font-header` | `"Dosis"` | Font of the buttons and labels. |
| `--pq-button-bg` | `#eeb850` | Button background. |
| `--pq-overlay-text` | `#fbfcfc` | Text on the dark controls. |
| `--pq-overlay-bg` | `rgba(0, 0, 0, 0.8)` | Background of those controls. |
| `--pq-midi-canvas-bg` | `transparent` | Behind the visual. |
| `--pq-midi-error` | `red` | Feedback text when the syntax is wrong. |

```css
.theme-dark {
    --pq-overlay-text: #211414;
    --pq-overlay-bg: rgba(255, 255, 255, 0.8);
    --pq-midi-canvas-bg: #fcfcfc;
}
```

The canvas itself draws on a transparent background, so the page colour shows through. [Configuration](/reference/config) has the colours *inside* the canvas (notes, bars, text), which are set in JavaScript rather than CSS.

## Structure

```
figure.midi-player
├── figcaption
├── .midi-data            display:none, holds the notation
├── .midi-player-metadata
│   ├── .midi-ui-buttons
│   ├── .midi-ui-inputs
│   └── .midi-parse-feedback
└── .midi-canvas
```

Target those classes for anything the variables do not cover:

```css
figure.midi-player .midi-ui-buttons button {
    border-radius: 0;
}
```

## Two sources of colour

This trips people up once: the buttons and the page background are CSS, but the notes, bars, labels and cursor are drawn on the canvas through `customConfig`. Changing `--pq-midi-canvas-bg` does not change the notes, and changing `pitch.barDark` does not change the buttons.

## Small screens

The canvas keeps its aspect ratio and scales with the page. The metadata row wraps, so the controls stack on a narrow screen. There is nothing to configure there; it is a handful of flex rules.

## Without the stylesheet

You get a canvas and a row of unstyled buttons. Functional, ugly, occasionally useful while debugging.
