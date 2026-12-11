<script setup lang="ts">
import { computed, ref } from 'vue';
import { Button, Checkbox, Icon, Input, LocaleProvider, Progress } from '@sycee-ui/vue';
import { useDocsLocale } from '../docsLocale';

const locale = useDocsLocale();
const copy = {
  en: {
    title: 'Release checklist',
    tasks: ['Review design tokens', 'Test component states', 'Publish documentation'],
    placeholder: 'New task',
    add: 'Add',
    progress: 'Completed tasks',
  },
  zh: {
    title: '发布清单',
    tasks: ['核对设计变量', '检查组件状态', '发布文档'],
    placeholder: '新任务',
    add: '添加',
    progress: '已完成任务',
  },
};
const labels = computed(() => copy[locale.value]);
const tasks = ref(labels.value.tasks.map((label, index) => ({ label, done: index < 2 })));
const completed = computed(() => tasks.value.filter(task => task.done).length);
const draft = ref('');

function addTask() {
  const label = draft.value.trim();
  if (!label) return;
  tasks.value.push({ label, done: false });
  draft.value = '';
}
</script>

<template>
  <LocaleProvider :locale="locale">
    <section class="hero-demo" :aria-label="labels.title">
      <header class="hero-demo__heading">
        <span class="hero-demo__icon" aria-hidden="true"><Icon name="folder" /></span>
        <h2>{{ labels.title }}</h2>
        <span class="hero-demo__count">{{ completed }} / {{ tasks.length }}</span>
      </header>
      <Progress :aria-label="labels.progress" :value="100 * completed / tasks.length" :height="5" :show-text="false" />
      <ul class="hero-demo__tasks">
        <li v-for="(task, index) in tasks" :key="index">
          <Checkbox v-model="task.done" :label="task.label" />
        </li>
      </ul>
      <form class="hero-demo__form" @submit.prevent="addTask">
        <Input v-model="draft" :aria-label="labels.placeholder" :placeholder="labels.placeholder" required />
        <Button type="submit"><Icon name="plus" />{{ labels.add }}</Button>
      </form>
    </section>
  </LocaleProvider>
</template>
