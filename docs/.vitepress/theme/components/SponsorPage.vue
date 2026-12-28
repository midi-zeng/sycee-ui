<script setup lang="ts">
import { computed } from 'vue';
import { withBase } from 'vitepress';
import { Icon } from '@sycee-ui/vue';
import { sponsorship, sponsors } from '../../sponsor';
import { useDocsLocale } from '../docsLocale';

const locale = useDocsLocale();
const copy = {
  en: {
    title: 'Support',
    intro: 'Sycee UI is free to use under the MIT license. Your donations help us fix bugs, improve accessibility, and keep React and Vue examples up to date.',
    ways: 'Sponsor the project',
    wechat: 'WeChat Pay',
    alipay: 'Alipay',
    open: 'Open full-size code',
    scan: 'Scan with WeChat or Alipay, or tap a code to open the full image. Check the recipient before paying.',
    afdian: 'Afdian',
    contribute: 'Get involved',
    star: 'Star on GitHub',
    issues: 'Report an issue',
    guide: 'Contribution guide',
    thanks: 'Thank you to our sponsors',
  },
  zh: {
    title: '支持',
    intro: 'Sycee UI 采用 MIT 协议，免费开源。你的赞助能帮助我们修复组件问题、改进无障碍体验，持续更新 React 和 Vue 示例。',
    ways: '赞助方式',
    wechat: '微信赞赏',
    alipay: '支付宝',
    open: '查看原图',
    scan: '请用微信或支付宝扫描对应的码，点击图片可查看原图。付款前请核对收款人。',
    afdian: '爱发电',
    contribute: '参与项目',
    star: '在 GitHub 上点 Star',
    issues: '反馈问题',
    guide: '阅读贡献指南',
    thanks: '感谢赞助者',
  },
};
const labels = computed(() => copy[locale.value]);
const codes = (['wechat', 'alipay'] as const).filter(key => sponsorship[key]);
const repo = 'https://github.com/midi-zeng/sycee-ui';
</script>

<template>
  <main class="support">
    <header>
      <div>
        <h1>{{ labels.title }} <span>Sycee UI</span></h1>
        <p>{{ labels.intro }}</p>
      </div>
      <svg class="letter" viewBox="0 0 200 152" fill="none" aria-hidden="true">
        <path fill="var(--vp-c-brand-soft)" d="M14 92a66 60 0 1 1 132-28 41 41 0 1 1 6 79H59a45 45 0 0 1-45-51Z"/>
        <g transform="rotate(8 104 86)">
          <path fill="#6149be" d="m42 73 55-43q7-5 14 0l55 43v55H42Z"/>
          <rect x="56" y="33" width="96" height="86" rx="8" fill="#fff" stroke="#d1c7fa" stroke-width="2"/>
          <path fill="#ef7799" d="M104 83 88 67c-11-12 6-26 16-14 10-12 27 2 16 14Z"/>
          <path fill="#a28cec" d="M42 73 104 110l62-37v55q0 8-8 8H50q-8 0-8-8Z"/>
          <path fill="#836ade" d="m44 134 52-35q8-5 16 0l52 35q-2 2-6 2H50q-4 0-6-2Z"/>
        </g>
        <path fill="#efb545" d="M32 11q1 13 13 14-12 1-13 14-1-13-13-14 12-1 13-14Zm137 22q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10Z"/>
      </svg>
    </header>

    <section v-if="codes.length || sponsorship.afdian || sponsorship.github">
      <h2>{{ labels.ways }}</h2>
      <template v-if="codes.length">
        <div class="codes">
          <a
            v-for="key in codes"
            :key="key"
            :href="withBase(sponsorship[key])"
            :aria-label="labels[key] + ' · ' + labels.open"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span :class="key">{{ labels[key] }}</span>
            <img :src="withBase(sponsorship[key])" :alt="labels[key]" width="240" height="240" />
          </a>
        </div>
        <p class="hint">{{ labels.scan }}</p>
      </template>
      <div v-if="sponsorship.afdian || sponsorship.github" class="links">
        <a v-if="sponsorship.afdian" :href="sponsorship.afdian" target="_blank" rel="noopener noreferrer">
          <span class="vpi-heart" aria-hidden="true"></span>{{ labels.afdian }}
        </a>
        <a v-if="sponsorship.github" :href="sponsorship.github" target="_blank" rel="noopener noreferrer">
          <span class="vpi-social-github" aria-hidden="true"></span>GitHub Sponsors
        </a>
      </div>
    </section>

    <section v-if="sponsors.length">
      <h2>{{ labels.thanks }}</h2>
      <ul>
        <li v-for="name in sponsors" :key="name">{{ name }}</li>
      </ul>
    </section>

    <section>
      <h2>{{ labels.contribute }}</h2>
      <div class="links">
        <a :href="repo"><Icon name="star" />{{ labels.star }}</a>
        <a :href="repo + '/issues'"><Icon name="info" />{{ labels.issues }}</a>
        <a :href="repo + '/blob/main/CONTRIBUTING.md'"><Icon name="file" />{{ labels.guide }}</a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.support {
  max-width: 900px;
  margin: 0 auto;
  padding: clamp(36px, 6vw, 72px) 24px 80px;
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
h1 {
  font-size: clamp(30px, 5vw, 46px);
  font-weight: 720;
  line-height: 1.2;
  letter-spacing: -0.035em;
}
h1 span, .links a > :first-child {
  color: var(--vp-c-brand-1);
}
p {
  margin-top: 16px;
  max-width: 58ch;
  line-height: 1.8;
  color: var(--vp-c-text-2);
}
.letter {
  flex: 0 0 22%;
  width: 22%;
}
section {
  margin-top: 40px;
}
h2 {
  margin-bottom: 16px;
  font-size: 20px;
  font-weight: 650;
}
.codes, .links {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 14px;
}
a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 18px;
  background: var(--vp-c-bg-soft);
  border: 1px solid transparent;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
}
a:hover, a:focus-visible {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}
.codes a {
  flex-direction: column;
  gap: 14px;
  cursor: zoom-in;
}
.codes span::before {
  content: '';
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin: 0 8px 1px 0;
  background: #07b65e;
}
.codes .alipay::before {
  background: #1677ff;
}
.codes img {
  padding: 12px;
  border-radius: 12px;
  background: white;
}
.hint {
  margin: 12px 0 24px;
  font-size: 14px;
}
.links a::after {
  content: '↗';
  margin-left: auto;
  color: var(--vp-c-text-2);
}
ul {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
}
@media (max-width: 600px) {
  .letter { display: none; }
}
</style>
