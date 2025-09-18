<script setup lang="ts">
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';
    import VariantTitle from '@/components/UI/VariantTitle.vue';

    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();
</script>

<template>
    <div>
        <header-block variant="secondary"></header-block>
        <div class="about-section section_content_center">
            <div class="content_wrapper">
                <div class="about">
                    <variant-title variant="h1" color="secondary" position="left"
                        >{{ $t('aboutPage.title') }}</variant-title
                    >
                    <div class="about-info">
                        <p>
                            {{ $t('aboutPage.text1') }}
                        </p>
                        <p>
                            {{ $t('aboutPage.text2') }}
                        </p>
                        <p>
                            {{ $t('aboutPage.text3') }}
                        </p>
                    </div>
                    <div class="about-contacts">
                        <variant-title variant="h2" color="secondary" position="left">{{
                            $t('aboutPage.contactTitle')
                        }}</variant-title>
                        <div class="about-contacts__info">
                            <p>Address: 45 Greenway Street, London, UK</p>
                            <p>Phone: +44 20 7946 0123</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <footer-block></footer-block>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .about-section {
        padding-top: rem(120px);
        padding-bottom: rem(48px);
        background-color: #0d260a;

        @include media-lg {
            padding-top: rem(80px);
            padding-bottom: rem(42px);
        }

        @include media-md {
            padding-top: rem(40px);
            padding-bottom: rem(40px);
        }
    }

    .about {
        display: flex;
        flex-direction: column;
        gap: rem(60px);

        @include media-md {
            gap: rem(40px);
        }

        &-info {
            display: flex;
            flex-direction: column;
            gap: rem(30px);
            color: #fff;
            font-weight: 700;
            @include adaptive-font(24, 14);

            @include media-md {
                gap: rem(20px);
            }
        }

        &-contacts {
            display: flex;
            flex-direction: column;
            gap: rem(40px);

            @include media-md {
                gap: rem(20px);
            }

            &__info {
                display: flex;
                flex-direction: column;
                color: #fff;
                font-weight: 700;
                @include adaptive-font(24, 14);
            }
        }
    }
</style>
