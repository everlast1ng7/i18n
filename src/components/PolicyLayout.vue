<script setup lang="ts">
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import HeaderBlock from '@/components/HeaderBlock.vue';
    import FooterBlock from '@/components/FooterBlock.vue';

    interface IProps {
        title: string;
        text?: string;
        sections: ISection[];
    }

    interface ISection {
        title: string;
        paragraphs: string[];
    }

    const props = withDefaults(defineProps<IProps>(), {
        text: ''
    });
</script>

<template>
    <div>
        <header-block variant="secondary"></header-block>
        <div class="policy-section section_content_center">
            <div class="content_wrapper">
                <div class="policy">
                    <variant-title variant="h2" color="secondary" position="left">{{
                        props.title
                    }}</variant-title>
                    <p class="policy__text">
                        {{ props.text }}
                    </p>
                    <div
                        v-for="(section, index) in props.sections"
                        :key="index"
                        class="policy-info"
                    >
                        <variant-title variant="h3" color="secondary" position="left">{{
                            section.title
                        }}</variant-title>
                        <div class="policy-info__text">
                            <p v-for="(paragraph, pIndex) in section.paragraphs" :key="pIndex">
                                {{ paragraph }}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <footer-block></footer-block>
    </div>
</template>

<style lang="scss" scoped>
    @import '@/assets/styles/index.scss';

    .policy-section {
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

    .policy {
        display: flex;
        flex-direction: column;
        gap: rem(40px);

        &__text {
            color: #fff;
            font-weight: 500;
            @include adaptive-font(18, 14);
        }

        &-info {
            display: flex;
            flex-direction: column;
            gap: rem(20px);

            &__text {
                display: flex;
                flex-direction: column;
                color: #fff;
                font-weight: 500;
                @include adaptive-font(18, 14);
                gap: rem(8px);
            }
        }
    }
</style>
