<script setup lang="ts">
import { SPONSOR_URL } from '../../sponsor';
import { useDocsLocale } from '../docsLocale';

const locale = useDocsLocale();
const copy = {
  en: {
    title: 'Sponsor Sycee UI',
    description: 'Sycee UI is an MIT-licensed open-source project maintained in spare time. Sponsorships fund new components, accessibility audits, and docs hosting.',
    action: 'Become a sponsor',
  },
  zh: {
    title: '赞助 Sycee UI',
    description: 'Sycee UI 是一个由开发者在业余时间维护的 MIT 开源项目。赞助将用于开发新组件、检查无障碍体验和托管文档。',
    action: '成为赞助者',
  },
};
</script>

<template>
  <div class="sponsor-card">
    <div class="sponsor-card__text">
      <div class="sponsor-card__title">{{ copy[locale].title }}</div>
      <p class="sponsor-card__desc">{{ copy[locale].description }}</p>
    </div>
    <a
      class="VPButton medium brand sponsor-card__btn"
      :href="SPONSOR_URL"
      target="_blank"
      rel="noopener noreferrer"
    >
      {{ copy[locale].action }}
    </a>
  </div>
</template>

<style scoped>
.sponsor-card__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
  padding: 0 20px;
  height: 40px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
</style>
