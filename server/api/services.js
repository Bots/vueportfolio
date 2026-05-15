import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  return [
    {
      id: 1,
      title: 'Full Stack Development',
      description: {
        en: 'Building modern web applications with React, Next.js, Vue, and Node.js. From responsive frontends to scalable backend APIs and databases.',
        tr: 'React, Next.js, Vue ve Node.js ile modern web uygulamaları geliştirme.',
      },
      icon: 'code-slash-outline',
      image: null,
    },
    {
      id: 2,
      title: 'AI Agent Development',
      description: {
        en: 'Creating autonomous coding agents, voice-activated chatbots, and LLM-powered tools. Specializing in local LLM orchestration and practical AI applications.',
        tr: 'Otonom kodlama ajanları, sesli sohbet botları ve LLM destekli araçlar oluşturma.',
      },
      icon: 'brain-outline',
      image: null,
    },
    {
      id: 3,
      title: 'Voice Interfaces',
      description: {
        en: 'Building voice-activated applications with wakeword detection, speech recognition, and text-to-speech. From desktop chatbots to streaming integrations.',
        tr: 'Sıcak kelime tespiti, konuşma tanıma ve metin-okuma ile sesli uygulamalar geliştirme.',
      },
      icon: 'mic-outline',
      image: null,
    },
    {
      id: 4,
      title: 'Audio Engineering',
      description: {
        en: 'Studio monitoring setup, subwoofer tuning, and audio signal processing. Low-latency audio routing tools and ComfyUI audio-reactive workflows.',
        tr: 'Stüdyo monitör kurulumu, subwoofer ayarı ve ses işleme.',
      },
      icon: 'musical-notes-outline',
      image: null,
    },
  ]
})
