# Getting started

## Install

```bash
bun add @pandaqi/pq-midi
```

## Audio files

The note samples live in `dist/static/midi/audio`. Copy `dist/static` into your site's static root so they are served at `<base>/midi/audio`.

`<base>` comes from `window.PQ_BASE_URL`, which defaults to an empty string. If your site lives under a subpath and you don't set it, the notes will not load:

```html
<script>window.PQ_BASE_URL = "/tutorials";</script>
```

Or point the library at the folder directly:

```js
window.PQ_MIDI = { config: { audio: { path: "/sounds/piano" } } };
```

## Markup

```html
<figure class="midi-player">
    <div class="midi-data" data-tempo="120" data-time="4/4" style="display:none;">
        :C4/1 D4/1 E4/1 F4/1
    </div>
</figure>
```

Then:

```js
import "@pandaqi/pq-midi/auto";
```

Every `.midi-player` becomes a player: the canvas, the controls and the metadata are created for you.

The `.midi-data` element holds the notation as text. The `data-` attributes set the piece's parameters, and they are the same ones the Hugo shortcode writes.

## Styles

```html
<link rel="stylesheet" href="/node_modules/@pandaqi/pq-midi/dist/styles.css">
```

or compile `dist/sass/_midi.scss` into your own stylesheet. [Styling](/reference/styling) lists the variables.

## Without a bundler

```html
<link rel="stylesheet" href="https://unpkg.com/@pandaqi/pq-midi/dist/styles.css">
<script src="https://unpkg.com/@pandaqi/pq-midi/dist/pq-midi.global.js"></script>
```

The standalone build exposes `globalThis.PQ_MIDI` and initializes every player. The audio files still have to be on your server.

Set `window.PQ_MIDI` before that script tag if you want to configure anything; the library adds to the object instead of replacing it.

## A player by hand

```js
import { Player } from "@pandaqi/pq-midi";

const player = new Player(0, document.querySelector("#my-player"));
```

The number is an id, used to keep players apart. The element must contain a `.midi-data` child.

## Hugo

```html
{{< midi tempo="120" time="4/4" caption="A scale" >}}
:C4/1 D4/1 E4/1 F4/1 G4/1 A4/1 B4/1 C5/1
{{< /midi >}}
```

[The Hugo page](/guide/hugo) lists every parameter.
