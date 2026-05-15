<script setup>
useHead({
  title: 'Blog',
})
</script>

<template>
  <article class="blog active" data-page="blog">
    <header>
      <h2 class="h2 article-title">
        {{ $t('pageTitles.blog') }}
      </h2>
    </header>

    <section class="blog-posts">
      <ul class="blog-posts-list">
        <li class="blog-post-item">
          <a href="https://johnpaulwile.substack.com/p/a-760m-parameter-model-that-beats" target="_blank">

            <figure class="blog-banner-box">
              <img src="/images/blog-1.jpg" alt="A 760M-Parameter Model That Beats GPT-5-High on Math" loading="lazy">
            </figure>

            <div class="blog-content">

              <div class="blog-meta">
                <p class="blog-category">AI Research</p>

                <span class="dot" />

                <time datetime="2026-05-15">May 15, 2026</time>
              </div>

              <h3 class="h3 blog-item-title">A 760M-Parameter Model That Beats GPT-5-High on Math</h3>

              <p class="blog-text">
                A paper that quietly dropped on arXiv deserves more attention. A tiny model outperforming massive ones on math benchmarks.
              </p>

            </div>

          </a>
        </li>

        <li class="blog-post-item">
          <a href="https://johnpaulwile.substack.com/p/living-with-adhd-as-an-adult-in-2026" target="_blank">

            <figure class="blog-banner-box">
              <img src="/images/blog-2.jpg" alt="Living with ADHD as an adult in 2026" loading="lazy">
            </figure>

            <div class="blog-content">

              <div class="blog-meta">
                <p class="blog-category">Personal</p>

                <span class="dot" />

                <time datetime="2026-05-14">May 14, 2026</time>
              </div>

              <h3 class="h3 blog-item-title">Living with ADHD as an Adult in 2026</h3>

              <p class="blog-text">
                I can sit down and wrestle with complex problems for hours. A reflection on how ADHD shapes the life of a developer.
              </p>

            </div>

          </a>
        </li>

        <li class="blog-post-item">
          <a href="https://johnpaulwile.substack.com/p/google-silently-deploys-a-4gb-local" target="_blank">

            <figure class="blog-banner-box">
              <img src="/images/blog-3.jpg" alt="Google Silently Deploys a 4GB Local LLM to Every Chrome User" loading="lazy">
            </figure>

            <div class="blog-content">

              <div class="blog-meta">
                <p class="blog-category">AI / Privacy</p>

                <span class="dot" />

                <time datetime="2026-05-13">May 13, 2026</time>
              </div>

              <h3 class="h3 blog-item-title">Google Silently Deploys a 4GB Local LLM to Every Chrome User</h3>

              <p class="blog-text">
                Google has quietly installed a 4GB local LLM into Chrome, and billions of users have no idea it is there.
              </p>

            </div>

          </a>
        </li>

        <li class="blog-post-item">
          <a href="https://johnpaulwile.substack.com/p/running-qwen36-35b-a3b-mtp-at-55" target="_blank">

            <figure class="blog-banner-box">
              <img src="/images/blog-4.jpg" alt="Running Qwen3.6-35B-A3B-MTP at 55 tok/s on an 8GB GPU" loading="lazy">
            </figure>

            <div class="blog-content">

              <div class="blog-meta">
                <p class="blog-category">AI / Performance</p>

                <span class="dot" />

                <time datetime="2026-05-10">May 10, 2026</time>
              </div>

              <h3 class="h3 blog-item-title">Running Qwen3.6-35B-A3B-MTP at 55 tok/s on an 8GB GPU</h3>

              <p class="blog-text">
                A practical guide to getting massive open models running fast on consumer hardware.
              </p>

            </div>

          </a>
        </li>

        <li class="blog-post-item">
          <a href="https://johnpaulwile.substack.com/p/how-to-tune-your-subwoofer-and-monitors" target="_blank">

            <figure class="blog-banner-box">
              <img src="/images/blog-5.jpg" alt="How to tune your subwoofer and monitors correctly" loading="lazy">
            </figure>

            <div class="blog-content">

              <div class="blog-meta">
                <p class="blog-category">Audio Engineering</p>

                <span class="dot" />

                <time datetime="2024-06-15">Jun 15, 2024</time>
              </div>

              <h3 class="h3 blog-item-title">How to tune your subwoofer and monitors correctly</h3>

              <p class="blog-text">
                The correct way to set the cutoffs on your studio gear for accurate mixing.
              </p>

            </div>

          </a>
        </li>

        <li class="blog-post-item">
          <a href="https://johnpaulwile.substack.com/p/this-idea-might-change-how-ai-actually" target="_blank">

            <figure class="blog-banner-box">
              <img src="/images/blog-6.jpg" alt="This Idea Might Change How AI Actually Thinks" loading="lazy">
            </figure>

            <div class="blog-content">

              <div class="blog-meta">
                <p class="blog-category">AI / Theory</p>

                <span class="dot" />

                <time datetime="2026-04-09">Apr 9, 2026</time>
              </div>

              <h3 class="h3 blog-item-title">This Idea Might Change How AI Actually Thinks</h3>

              <p class="blog-text">
                It quietly reveals something deeper about knowledge, logic, and how natural thinking really works.
              </p>

            </div>

          </a>
        </li>
      </ul>
    </section>
  </article>
</template>
