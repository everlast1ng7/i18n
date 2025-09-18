<script setup lang="ts">
    import PolicyLayout from '@/components/PolicyLayout.vue';
    import { useI18n } from 'vue-i18n';
    import { computed } from 'vue';

    const { t, tm } = useI18n();

    interface ISection {
        title: string;
        paragraphs: string[];
    }

    const privacySections = computed<ISection[]>(() => {
        return tm('privacyPolicy.sections') as ISection[];
    });
</script>

<template>
    <policy-layout
        :title="$t('privacyPolicy.title')"
        :text="$t('privacyPolicy.intro')"
        :sections="privacySections"
    ></policy-layout>
</template>
