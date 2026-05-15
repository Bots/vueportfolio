import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  return [
    {
      id: 1,
      title: {
        en: 'AI / LLM',
        tr: 'AI / LLM',
      },
    },
    {
      id: 2,
      title: {
        en: 'Voice / AI',
        tr: 'Ses / AI',
      },
    },
    {
      id: 3,
      title: {
        en: 'Audio / Rust',
        tr: 'Ses / Rust',
      },
    },
    {
      id: 4,
      title: {
        en: 'Media / ComfyUI',
        tr: 'Medya / ComfyUI',
      },
    },
    {
      id: 5,
      title: {
        en: 'DevOps',
        tr: 'DevOps',
      },
    },
  ]
})
