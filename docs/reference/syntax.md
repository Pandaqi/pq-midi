# Song syntax

The complete notation, on one page.

## Structure

```
:NOTE NOTE NOTE | NOTE NOTE |
:NOTE NOTE |
```

- Each track starts with `:`. Everything up to the next `:` belongs to that track.
- Notes are separated by spaces.
- `|` marks a bar line and is ignored when playing.
- Tracks play simultaneously; notes inside a track play one after the other.
- Line breaks are cosmetic. One track per line is the readable way to write it, but the parser strips them.

## A note

```
PITCH/TIME/VOLUME
```

Only the first slash is required. Everything else is optional.

| Part | Required | Default | Accepted |
| --- | --- | --- | --- |
| Pitch | no | repeat previous | `C4`, `F#2`, `R`, `^2`, `_1`, nothing |
| Time | mixed | `1` | `2`, `+1`, `-1`, `4`, `4.`, nothing |
| Volume | no | `100` | `0` to `100` |

### Pitch

| Form | Example | Meaning |
| --- | --- | --- |
| Absolute | `C4` | The C in octave 4. |
| Absolute, sharp | `F#3` | |
| Rest | `R` | Silence for this note's duration. |
| Relative up | `^2` | Two semitones above the previous note. |
| Relative down | `_1` | One semitone below the previous note. |
| Empty | `/2` | Extends the previous note by two beats. |

The samples cover C2 up to and including C6. Notes outside that range are clamped to the nearest sample.

### Time

Depends on the `timeInput` setting.

| Mode | Example | Meaning |
| --- | --- | --- |
| `absolute` | `2` | Two beats. This is the default. |
| `relative` | `^1` | One beat longer than the previous note. |
| `relative` | `_1` | One beat shorter. |
| `traditional` | `2` | Half note. |
| `traditional` | `4` | Quarter note. |
| `traditional` | `8` | Eighth note. |
| `traditional` | `4.` | Dotted quarter. |

In `traditional` mode the number is the note's denominator, exactly like sheet music. In `relative` mode the result is clamped to 1–32 beats, so a run of `^1` stops growing at the end of the bar range.

### Volume

| Form | Meaning |
| --- | --- |
| `80` | Volume 80. |
| nothing | The previous note's volume, or 100 at the start. |
| `/` with no number | The same: reuse the previous volume. |

## Comments

There are none. Every character on a track line is part of a note.

## Whitespace

Spaces separate notes. Everything else is stripped: indentation, blank lines, and line breaks all disappear before the parser sees the string. Only `:` starts a new track.

## Errors

The parser reports the line and what it expected. The most common mistakes:

- A missing `:` at the start of a track.
- A first note that is relative. There is nothing to be relative to, so the parser falls back to absolute and gives you a different note than you meant.
- A slash in the wrong place: `C4 1` instead of `C4/1`.
- An octave outside C2-C6, which is not an error but is clamped, so it sounds wrong.

Turn on `strict` to also catch tracks of different lengths and measures that do not add up to the time signature.
