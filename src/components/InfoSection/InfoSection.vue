<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';

    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();
</script>

<template>
    <div class="info-section section_content_center">
        <div class="content_wrapper">
            <div class="info">
                <variant-title variant="h2" color="primary" position="center"
                    >{{ t('infoSection.title') }}</variant-title
                >
                <p class="info-text">
                    {{ t('infoSection.text') }}
                </p>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .info-section {
        padding-top: rem(120px);
        padding-bottom: rem(120px);
        background-color: transparent;

        @include media-md {
            padding-top: rem(80px);
            padding-bottom: rem(80px);
        }
    }

    .info {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        @include media-md {
            gap: rem(20px);
        }

        &-text {
            color: #fff;
            @include adaptive-font(24, 14);
            font-weight: 500;
            line-height: 33px;
        }
    }
</style>
