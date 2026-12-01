// Side-effect entry for a plain <script> tag: puts the whole library on `globalThis.PQ_MIDI`
// and initializes the players on the page.
import * as PQ from "./index";
import "./auto";

const root = globalThis as any;
root.PQ_MIDI = Object.assign(root.PQ_MIDI ?? {}, PQ);

export {};
