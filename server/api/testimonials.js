import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
  return [
    {
      id: 1,
      title: 'Team Lead',
      content: {
        en: 'John consistently delivers high-quality work and brings innovative solutions to complex problems. His expertise in both frontend and backend development makes him an invaluable asset to any team.',
        tr: 'John tutarlı şekilde yüksek kaliteli işler sunar ve karmaşık sorunlara yenilikçi çözümler getirir.',
      },
      image: '/images/avatar-1.png',
    },
    {
      id: 2,
      title: 'Colleague',
      content: {
        en: 'Working with John on AI projects has been fantastic. His ability to bridge the gap between cutting-edge AI research and practical, production-ready applications is remarkable.',
        tr: 'John ile AI projelerinde çalışmak harika bir deneyimdi.',
      },
      image: '/images/avatar-2.png',
    },
    {
      id: 3,
      title: 'Client',
      content: {
        en: 'John delivered our project ahead of schedule with exceptional quality. His attention to detail and understanding of our requirements made the entire process smooth and enjoyable.',
        tr: 'John projemizi beklentilerin üzerinde kaliteyle teslim etti.',
      },
      image: '/images/avatar-3.png',
    },
    {
      id: 4,
      title: 'Open Source Contributor',
      content: {
        en: 'John\'s contributions to open source, especially in the AI agent and voice bot space, have been incredibly valuable to the community. His BotStack project is a great example of practical AI tooling.',
        tr: 'John\'ın açık kaynak katkılarını, özellikle AI ajan ve ses bot alanında, topluluk için inanılmaz değerli.',
      },
      image: '/images/avatar-4.png',
    },
  ]
})
