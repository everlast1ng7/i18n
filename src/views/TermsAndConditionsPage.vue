<script setup lang="ts">
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import { useI18n } from 'vue-i18n';
    import { computed } from 'vue';

    const { t, tm } = useI18n();

    interface ISection {
        title: string;
        paragraphs: string[];
    }

    const termsSections = computed<ISection[]>(() => {
        return tm('termsAndConditions.sections') as ISection[];
    });
</script>

<template>
    <policy-layout
        :title="$t('termsAndConditions.title')"
        :text="$t('termsAndConditions.intro')"  
        :sections="termsSections"
    ></policy-layout>
</template>
