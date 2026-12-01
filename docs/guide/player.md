# The player

The widget is a canvas with a row of controls above it.

## Controls

| Control | |
| --- | --- |
| Play / Stop | Plays from the start, stops and resets when pressed again. |
| Clear | Empties the melody. |
| Reset | Puts the original text back. |
| Loop? | Restart when the end is reached. |
| Snap? | Snap notes to the grid while editing. |
| Metronome? | A click on every beat. |
| Tempo | BPM. |
| Time | Time signature, like `4/4`. |
| Layer | How many tracks are visible. |

The inputs are live: change the tempo while it plays and the playback follows.

Editing the text (or the controls) rebuilds the piece. If the syntax is broken, the widget says so instead of playing half a song.

## The visual

The canvas draws a grid of pitches and the notes on it, then scrolls a cursor across while the music plays. Each track gets its own colour, taken from a random hue offset so that two players on one page do not look identical.

Bars are darker and lighter in turn, so you can count them. Note names are drawn to the left, and a time cursor crosses the whole thing at the current position.

It is a canvas, not SVG or DOM. That keeps it fast and makes it possible to redraw every frame, at the cost of not being styleable per note.

## Reading the state

```js
const player = PQ_MIDI.players[0];

player.toggle();      // play or stop
player.play();
player.stop();
player.clear();       // wipe the melody
player.requestRefresh();
player.progress();    // the animation tick, returns a promise
```

`player.config` is the parsed song's settings, `player.tracks` the parsed notes, `player.visualizer` the drawing and `player.ui` the controls.

## Feedback

When the parser finds a problem it writes a message under the player instead of throwing an error. That is deliberate: the widget is meant to be typed into, and a red error box on every keystroke would be worse than a short sentence.

## What it does not do

No editing notes by dragging, no recording, no export to audio or MIDI, no volume per track beyond the per-note volume. It plays what you wrote.
