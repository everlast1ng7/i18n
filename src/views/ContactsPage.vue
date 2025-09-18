<script setup lang="ts">
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';
    import MainForm from '@/components/MainForm.vue';
</script>

<template>
    <div>
        <header-block variant="secondary"></header-block>
        <div class="contact-section section_content_center">
            <div class="content_wrapper">
                <main-form></main-form>
            </div>
        </div>
        <footer-block></footer-block>
    </div>
</template>

<style lang="scss" scoped>
    @import '@/assets/styles/index.scss';

    .contact-section {
        padding-top: rem(120px);
        padding-bottom: rem(120px);
        background: #0d260a;

        @include media-md {
            padding-top: rem(80px);
            padding-bottom: rem(80px);
        }

        @include media-sm {
            padding-top: rem(40px);
            padding-bottom: rem(40px);
        }
    }
</style>
