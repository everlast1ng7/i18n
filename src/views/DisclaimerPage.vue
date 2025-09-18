<script setup lang="ts">
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import { useI18n } from 'vue-i18n';
    import { computed } from 'vue';

    const { t, tm } = useI18n();

    interface ISection {
        title: string;
        paragraphs: string[];
    }

    const disclaimerSections = computed<ISection[]>(() => {
        return tm('disclaimer.sections') as ISection[];
    });
</script>

<template>
    <policy-layout
        :title="$t('disclaimer.title')"
        :text="$t('disclaimer.intro')"
        :sections="disclaimerSections"
    ></policy-layout>
</template>
