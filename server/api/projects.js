import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  return [
    {
      id: 1,
      title: 'BotStack',
      category: {
        id: 1,
        title: {
          en: 'AI / LLM',
          tr: 'AI / LLM',
        },
      },
      content: {
        en: 'A collection of tools and utilities for running local LLM coding agents. Includes configuration management, session handling, and orchestration utilities for autonomous coding workflows.',
        tr: 'Yerel LLM kodlama ajanları çalıştırmak için araçlar ve yardımcı programlar koleksiyonu.',
      },
      image: '/images/project-1.jpg',
    },
    {
      id: 2,
      title: 'openclaw-voice',
      category: {
        id: 2,
        title: {
          en: 'Voice / AI',
          tr: 'Ses / AI',
        },
      },
      content: {
        en: 'A voice wrapper for OpenClaw with wakeword detection and natural language processing. Enables hands-free interaction with AI agents through voice commands.',
        tr: 'Wakeword tespiti ve doğal dil işleme ile OpenClaw için ses arayüzü.',
      },
      image: '/images/project-2.png',
    },
    {
      id: 3,
      title: 'asiobridge',
      category: {
        id: 3,
        title: {
          en: 'Audio / Rust',
          tr: 'Ses / Rust',
        },
      },
      content: {
        en: 'A rewrite of the Asio Link Pro application in Rust. Enables low-latency audio routing between applications on Linux systems using the ALSA audio subsystem.',
        tr: 'Asio Link Pro uygulamasının Rust ile yeniden yazılması.',
      },
      image: '/images/project-3.jpg',
    },
    {
      id: 4,
      title: 'pyjippety',
      category: {
        id: 2,
        title: {
          en: 'Voice / AI',
          tr: 'Ses / AI',
        },
      },
      content: {
        en: 'A Python voice-activated chatbot with GUI. Listens for a keyword, sends queries to an AI model, and reads responses aloud. Features a clean desktop interface for interactive conversations.',
        tr: 'Python ile sesli sohbet botu ve GUI arayüzü.',
      },
      image: '/images/project-4.png',
    },
    {
      id: 5,
      title: 'Claude-VoiceBot',
      category: {
        id: 2,
        title: {
          en: 'Voice / AI',
          tr: 'Ses / AI',
        },
      },
      content: {
        en: 'Voice activated chatbot that listens for a hotword, sends your query to Claude Opus, and reads the response out loud. Fully local wakeword detection with cloud AI backend.',
        tr: 'Sıcak kelime dinleyen, Claude Opus ile sorgu yapan ve yanıtı sesli okuyan sohbet botu.',
      },
      image: '/images/project-5.png',
    },
    {
      id: 6,
      title: 'sinbin',
      category: {
        id: 1,
        title: {
          en: 'AI / LLM',
          tr: 'AI / LLM',
        },
      },
      content: {
        en: 'A "swear jar" browser source for OBS that monitors speech for bad words and adds them to the proverbial swear jar when found. Real-time speech monitoring integrated with streaming software.',
        tr: 'OBS için konuşma izleme ve "kaygı kutusu" browser source.',
      },
      image: '/images/project-6.png',
    },
    {
      id: 7,
      title: 'GPTHelper',
      category: {
        id: 2,
        title: {
          en: 'Voice / AI',
          tr: 'Ses / AI',
        },
      },
      content: {
        en: 'A simple chatbot that listens for a keyword, sends your query to GPT-4o, and reads the response aloud. Jupyter Notebook implementation with voice input/output pipeline.',
        tr: 'GPT-4o ile çalışan, sesli giriş/çıkış destekli basit sohbet botu.',
      },
      image: '/images/project-1.jpg',
    },
    {
      id: 8,
      title: 'catfactbot',
      category: {
        id: 2,
        title: {
          en: 'Voice / AI',
          tr: 'Ses / AI',
        },
      },
      content: {
        en: 'A cat fact bot for Twitch chat. Responds to commands with fun cat facts, integrates with Twitch IRC for real-time chat interaction.',
        tr: 'Twitch sohbeti için kedi bilgisi botu.',
      },
      image: '/images/project-2.png',
    },
    {
      id: 9,
      title: 'chatbot-rs',
      category: {
        id: 3,
        title: {
          en: 'Audio / Rust',
          tr: 'Ses / Rust',
        },
      },
      content: {
        en: 'A basic GPT Discord chatbot written in Rust. Processes Discord messages, queries GPT API, and posts responses back to the channel. Built with tokio for async performance.',
        tr: 'Rust ile yazılmış temel GPT Discord sohbet botu.',
      },
      image: '/images/project-3.jpg',
    },
    {
      id: 10,
      title: 'audio_reactive_video',
      category: {
        id: 4,
        title: {
          en: 'Media / ComfyUI',
          tr: 'Medya / ComfyUI',
        },
      },
      content: {
        en: 'A ComfyUI workflow for generating audio-reactive video content. Analyzes audio input and drives visual effects in real-time, creating synchronized multimedia experiences.',
        tr: 'Ses tepkili video oluşturmak için ComfyUI workflow.',
      },
      image: '/images/project-4.png',
    },
    {
      id: 11,
      title: 'dotfiles',
      category: {
        id: 5,
        title: {
          en: 'DevOps',
          tr: 'DevOps',
        },
      },
      content: {
        en: 'Arch Linux install dotfiles and configuration scripts. Automates system setup with custom shell configuration, terminal themes, and development toolchain installation.',
        tr: 'Arch Linux kurulum dotfiles ve yapılandırma scriptleri.',
      },
      image: '/images/project-5.png',
    },
    {
      id: 12,
      title: 'portfolio',
      category: {
        id: 1,
        title: {
          en: 'AI / LLM',
          tr: 'AI / LLM',
        },
      },
      content: {
        en: 'My personal website built with Nuxt 3, Tailwind CSS, and Vue. Features dark mode, multi-language support, and responsive design. This portfolio site.',
        tr: 'Nuxt 3, Tailwind CSS ve Vue ile kişisel web sitesi.',
      },
      image: '/images/project-6.png',
    },
  ]
})
