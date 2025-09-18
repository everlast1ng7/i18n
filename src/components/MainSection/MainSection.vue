<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import cupIcon from '@/assets/img/icons/cupIcon.svg';

    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();
</script>

<template>
    <div class="main-section section_content_center">
        <div class="content_wrapper">
            <div class="main">
                <variant-title variant="h1" color="secondary" position="center"
                    >{{ t('mainPage.title') }}</variant-title
                >
                <div class="main-thesis">
                    <img class="main-thesis__icon" :src="cupIcon" alt="cupIcon" />
                    <p class="main-thesis__text">{{ t('mainPage.text') }}</p>
                    <img class="main-thesis__icon" :src="cupIcon" alt="cupIcon" />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .main-section {
        background-color: transparent;
        padding-top: rem(112px);
        padding-bottom: rem(120px);

        @include media-lg {
            outline: rem(60px);
            padding-bottom: rem(60px);
        }

        @include media-md {
            padding-top: rem(24px);
            padding-bottom: rem(24px);
        }
    }

    .main {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: rem(24px);

        @include media-md {
            gap: rem(20px);
        }

        &-thesis {
            display: flex;
            align-items: center;
            gap: rem(20px);

            &__icon {
                width: 48px;
                height: 48px;

                @include media-md {
                    width: 24px;
                    height: 24px;
                }
            }

            &__text {
                color: #fff;
                font-weight: 700;
                @include adaptive-font(48, 14);
            }
        }
    }
</style>
