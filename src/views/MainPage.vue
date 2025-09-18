<script setup lang="ts">
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';
    import MainSection from '@/components/MainSection/MainSection.vue';
    import InfoSection from '@/components/InfoSection/InfoSection.vue';
    import CatalogSection from '@/components/CatalogSection/CatalogSection.vue';
</script>

<template>
    <div class="main-page">
        <header-block variant="primary"></header-block>
        <main-section></main-section>
        <catalog-section></catalog-section>
        <info-section></info-section>
        <footer-block></footer-block>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .main-page {
        background-image: url('../assets/img/main/main-bg.webp');
        background-repeat: no-repeat;
        background-size: cover;
    }
</style>
