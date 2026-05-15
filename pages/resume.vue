<script setup>
useHead({
  title: 'Resume',
})
</script>

<template>
  <article class="resume active" data-page="resume">
    <header>
      <h2 class="h2 article-title">
        {{ $t('pageTitles.resume') }}
      </h2>
    </header>

    <section class="timeline">
      <div class="title-wrapper">
        <div class="icon-box">
          <ion-icon name="school-outline" />
        </div>

        <h3 class="h3">
          Education
        </h3>
      </div>

      <ol class="timeline-list">
        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">
            University of Colorado Boulder
          </h4>

          <span>2012 — 2016</span>

          <p class="timeline-text">
            Bachelor of Science in Computer Science. Focus on software engineering, algorithms, and distributed systems.
          </p>
        </li>

        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">
            Colorado School of Mines
          </h4>

          <span>2010 — 2012</span>

          <p class="timeline-text">
            Studied computer engineering and computational methods. Worked on embedded systems and signal processing projects.
          </p>
        </li>
      </ol>
    </section>

    <section class="timeline">
      <div class="title-wrapper">
        <div class="icon-box">
          <ion-icon name="briefcase-outline" />
        </div>

        <h3 class="h3">
          Experience
        </h3>
      </div>

      <ol class="timeline-list">
        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">
            Tech Lead
          </h4>

          <span>2022 — Present</span>

          <p class="timeline-text">
            Leading development at Forward Flow. Architecting full-stack applications, mentoring junior developers, and driving technical decisions across the engineering team.
          </p>
        </li>

        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">
            Full Stack Developer
          </h4>

          <span>2019 — 2022</span>

          <p class="timeline-text">
            Full Stack Developer at Red Mountain Scientific. Built and maintained web applications, REST APIs, and data visualization tools for scientific research platforms.
          </p>
        </li>

        <li class="timeline-item">
          <h4 class="h4 timeline-item-title">
            Software Developer
          </h4>

          <span>2016 — 2019</span>

          <p class="timeline-text">
            Developed web applications and automation tools. Worked across the full stack with JavaScript, Python, and cloud services. Built voice-activated tools and AI-powered applications.
          </p>
        </li>
      </ol>
    </section>

    <section class="skill">
      <h3 class="h3 skills-title">
        My skills
      </h3>

      <ul class="skills-list content-card">
        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">
              JavaScript / TypeScript
            </h5>
            <data value="95">95%</data>
          </div>

          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: 95%;" />
          </div>
        </li>

        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">
              React / Next.js / Vue
            </h5>
            <data value="90">90%</data>
          </div>

          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: 90%;" />
          </div>
        </li>

        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">
              Node.js / Python
            </h5>
            <data value="88">88%</data>
          </div>

          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: 88%;" />
          </div>
        </li>

        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">
              AI / LLM Tooling
            </h5>
            <data value="85">85%</data>
          </div>

          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: 85%;" />
          </div>
        </li>

        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">
              Rust
            </h5>
            <data value="65">65%</data>
          </div>

          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: 65%;" />
          </div>
        </li>

        <li class="skills-item">
          <div class="title-wrapper">
            <h5 class="h5">
              Docker / DevOps
            </h5>
            <data value="80">80%</data>
          </div>

          <div class="skill-progress-bg">
            <div class="skill-progress-fill" style="width: 80%;" />
          </div>
        </li>
      </ul>
    </section>
  </article>
</template>
