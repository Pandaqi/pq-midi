import { defineConfig } from "vitepress";

export default defineConfig({
    title: "PQ MIDI",
    description: "A text-based song player and audio visualizer: write notes as text, watch and hear them.",
    base: "/pq-midi/",
    cleanUrls: true,
    themeConfig: {
        nav: [
            { text: "Guide", link: "/guide/getting-started" },
            { text: "Reference", link: "/reference/syntax" },
        ],
        sidebar: [
            {
                text: "Guide",
                items: [
                    { text: "Getting started", link: "/guide/getting-started" },
                    { text: "Writing a song", link: "/guide/song" },
                    { text: "The player", link: "/guide/player" },
                    { text: "Hugo", link: "/guide/hugo" },
                ],
            },
            {
                text: "Reference",
                items: [
                    { text: "Song syntax", link: "/reference/syntax" },
                    { text: "Configuration", link: "/reference/config" },
                    { text: "Styling", link: "/reference/styling" },
                ],
            },
        ],
        socialLinks: [{ icon: "github", link: "https://github.com/Pandaqi/pq-midi" }],
        search: { provider: "local" },
        outline: { level: [2, 3] },
        editLink: {
            pattern: "https://github.com/Pandaqi/pq-midi/edit/main/docs/:path",
            text: "Edit this page on GitHub",
        },
        footer: {
            message: "Released under the MIT license.",
            copyright: "Made by Pandaqi.",
        },
    },
});
