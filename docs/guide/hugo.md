# Hugo

```html
{{< midi tempo="120" time="4/4" strict="true" metronome="true" caption="A scale" >}}
:C4/1 D4/1 E4/1 F4/1 G4/1 A4/1 B4/1 C5/1
{{< /midi >}}
```

The shortcode writes a `figure.midi-player` with a hidden `.midi-data` element that carries the text and every parameter, plus a `<noscript>`. The library reads that element and takes over.

## Parameters

| Parameter | Default | |
| --- | --- | --- |
| `tempo` | `120` | BPM. |
| `time` | `4/4` | Time signature. |
| `strict` | `false` | Complain about tracks of different lengths and measures that don't add up. |
| `caption` | | Shown under the figure. |
| `transpose` | `0` | Move every note by this many semitones. |
| `metronome` | `false` | Start with the click track on. |
| `pitch_input` | `absolute` | `absolute` or `relative`. |
| `time_input` | `absolute` | `absolute`, `relative` or `traditional`. |

## Installing it

Mount the package's Hugo folder into your layouts, or copy `dist/hugo` into your theme:

```toml
[[module.mounts]]
    source = "node_modules/@pandaqi/pq-midi/dist/hugo"
    target = "layouts"
```

## The audio files

Copy `dist/static/midi` into your static folder, so the samples end up at `<base>/midi/audio`. If your site is not served from the root, set the base once in your head partial:

```html
<script>window.PQ_BASE_URL = {{ .Site.BaseURL | relURL }};</script>
```

The library appends `/midi/audio/` to whatever you put there.
