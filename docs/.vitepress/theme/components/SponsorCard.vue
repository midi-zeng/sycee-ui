<script setup lang="ts">
import { VPButton } from 'vitepress/theme';
import { sponsorPaths } from '../../sponsor';
import { useDocsLocale } from '../docsLocale';

const locale = useDocsLocale();
const copy = {
  en: {
    title: 'Support Sycee UI',
    description: 'Help us maintain the React and Vue components, improve accessibility, and write better examples.',
    action: 'Sponsor Sycee UI',
  },
  zh: {
    title: '支持 Sycee UI',
    description: '你的支持能帮助我们维护 React 和 Vue 组件、改进无障碍体验、补充文档示例。',
    action: '查看赞助方式',
  },
};
</script>

<template>
  <div class="sponsor-card">
    <div class="sponsor-card__text">
      <div class="sponsor-card__title">{{ copy[locale].title }}</div>
      <p class="sponsor-card__desc">{{ copy[locale].description }}</p>
    </div>
    <VPButton :href="sponsorPaths[locale]" :text="copy[locale].action" />
  </div>
</template>
