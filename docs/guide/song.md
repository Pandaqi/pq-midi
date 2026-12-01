# Writing a song

A song is plain text. One line is one track, and the notes on a line play one after the other.

## Tracks

```
:C4/1 D4/2 A3/1 | A3/1 A3/1 C4/2 |
:F2/4 | C3/4 |
:A3/2 R/2 | G3/4 |
```

Every track starts with `:`. Three tracks means three voices playing at the same time, so you get a melody, a bass and an accompaniment by writing three lines.

There is no limit on the number of tracks, and each gets its own colour in the visual.

`|` marks a bar line. It is ignored when playing; it is there so that you can see where a measure starts, which matters when you are lining tracks up.

## Notes

A note is `PITCH/TIME/VOLUME`:

```
:C4/1/80
```

- The slash between pitch and time is required.
- The slash before volume is optional. Without it, the volume is 100.
- A rest is the pitch `R`.

```
:R/1        one beat of silence
:C4/2       a C4 for two beats, at volume 100
:A3/1/50    a soft A3 for one beat
```

## Pitch

Two ways to write it:

- **Absolute**: note letter plus octave, like `C4`, `E3`, `F#2`. The samples cover C2 to C6.
- **Relative**: `^2` is two notes higher than the previous one, `_1` is one lower. The first note on a track has to be absolute, because there is nothing to be relative to.

If you leave the pitch out entirely, the note extends the previous one instead of starting a new one. That is how you tie two durations together.

## Time

Three ways, set by `data-timeinput` on the element:

| Mode | Looks like | Meaning |
| --- | --- | --- |
| `absolute` (default) | `2` | Two beats. |
| `relative` | `+1`, `-1` | One beat longer or shorter than the previous. |
| `traditional` | `2`, `4`, `8`, `4.` | Half, quarter, eighth, dotted quarter. |

If the time is left out entirely, the note is one beat long.

## Volume

0 to 100. Leave it out and the note is at 100. Write the slash with nothing after it to reuse the previous note's volume.

## A worked example

```
:C4/1 D4/2 A3/1 | A3/1 A3/1 C4/2 |
:F2/4 | C3/4 |
:A3/2 R/2 | G3/4 |
```

Three tracks. The first plays a melody of six notes, the second holds a bass note for four beats twice, the third plays two notes and a rest. Press play and the canvas scrolls, showing each note as it is reached.

## Checking your syntax

The `strict` option (off by default) makes the parser complain about tracks that are not the same length and measures that do not add up. Turn it on while writing; turn it off when you are sketching.
