<script setup lang="ts">
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import { useI18n } from 'vue-i18n';
    import { computed } from 'vue';

    const { t, tm } = useI18n();

    interface ISection {
        title: string;
        paragraphs: string[];
    }

    const responsibleGamingSections = computed<ISection[]>(() => {
        return tm('responsibleGaming.sections') as ISection[];
    });
</script>

<template>
    <policy-layout
        :title="$t('responsibleGaming.title')"
        :text="$t('responsibleGaming.intro')"
        :sections="responsibleGamingSections"
    ></policy-layout>
</template>
