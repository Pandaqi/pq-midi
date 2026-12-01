# Configuration

Two objects, both read from `window.PQ_MIDI` before the players are created:

```js
window.PQ_MIDI = {
    customConfig: { font: { family: "Arial" } },
    config: { audio: { path: "/sounds/piano" } }
};
```

Set this before the script (or before the worker creates players) and the library keeps it: it adds to `PQ_MIDI` rather than replacing it.

## `customConfig`: how it looks

| Key | Default | |
| --- | --- | --- |
| `font.light` | `#BBBBBB` | Lighter text. |
| `font.dark` | `#999999` | Darker text. |
| `font.size` | `30` | Text size. |
| `font.family` | `Dosis` | Font family. |
| `pitch.barLight` | `transparent` | Lighter pitch rows. |
| `pitch.barDark` | `#DDDDDD` | Darker pitch rows. |
| `pitch.emptyPitchesAround` | `2` | Empty rows above and below the notes. |
| `pitch.textMargin` | `20` | Offset for the pitch labels. |
| `pitch.shadowSize` | `10` | Glow around notes. |
| `pitch.shadowColor` | `#666666` | Colour of that glow. |
| `pitch.verticalScale` | `1` | Stretch the canvas vertically. |
| `time.lineWidth` | `6` | Thickness of the measure lines. |
| `time.textMargin` | `20` | Offset for the time labels. |
| `time.cursorColor` | `#0000FF` | The playhead. |
| `time.cursorWidth` | `6` | Its width. |

Each group is merged over the defaults, so you only set what you change:

```js
window.PQ_MIDI = { customConfig: { pitch: { emptyPitchesAround: 0 } } };
```

Track colours are not configurable: they come from a random hue offset per player, so two examples on one page never look identical.

## `config`: audio

| Key | |
| --- | --- |
| `audio.path` | Folder with the note samples. |
| `audio.metronomeVolume` | Click volume, 0 to 100. |

The path is used as-is. The library appends nothing to it, so point it at the folder that contains `A2.ogg`, `A3.ogg`, and so on.

## Per-piece settings

Tempo, time signature, strictness, transpose, metronome and the pitch/time input modes are not global: they belong to one piece and live on its `.midi-data` element as data attributes. The Hugo shortcode writes them for you.

```html
<div class="midi-data"
     data-tempo="120"
     data-time="4/4"
     data-strict="true"
     data-transpose="2"
     data-metronome="true"
     data-pitchinput="absolute"
     data-timeinput="traditional">
```

## Reading it back

```js
const player = PQ_MIDI.players[0];
player.config.tempoBPM;       // the parsed song's tempo
player.config.timeSignature;  // "4/4"
player.visualConfig.font.family;
```

## What you cannot change

The notation, the number of tracks, and the sample set. Adding a note outside C2-C6 clamps to the nearest sample instead of failing.
