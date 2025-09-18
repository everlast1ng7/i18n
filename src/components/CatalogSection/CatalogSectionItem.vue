<script setup lang="ts">
    import VariantButton from '@/components/UI/VariantButton.vue';
    import arrowIcon from '@/assets/img/catalog/arrow-btn-icon.svg';
    import starIcon from '@/assets/img/catalog/star-icon.svg';

    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();

    interface ICatalogList {
        logo: string;
        title: string;
        description: string;
        rate: string;
        link: string;
    }

    interface IProps {
        listItem: ICatalogList;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="catalog-item">
        <div class="catalog-item__logo">
            <img :src="props.listItem.logo" alt="logo" />
        </div>
        <div class="catalog-item__info">
            <div class="catalog-item__row">
                <p class="catalog-item__row-title">{{ props.listItem.title }}</p>
                <div class="catalog-item__row-rate">
                    <span class="catalog-item__row-rate__icon">
                        <img :src="starIcon" alt="star" />
                    </span>
                    <span class="catalog-item__row-rate__current_rate">{{
                        props.listItem.rate
                    }}</span>
                    <span class="catalog-item__row-rate__max_rate">/10</span>
                </div>
            </div>
            <div class="catalog-item__row catalog-item__row-2">
                <p class="catalog-item__row-description">{{ props.listItem.description }}</p>
                <a
                    class="catalog-item__row-link"
                    :href="props.listItem.link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <variant-button variant="catalog"
                        >{{ t('catalogSection.buttonText') }}
                        <img
                            style="margin-left: 5px"
                            class="arrow_icon_button"
                            :src="arrowIcon"
                            alt="icon"
                    /></variant-button>
                </a>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .catalog-item {
        border-radius: 24px;
        background: rgba(32, 56, 29, 0.5);
        box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.4);
        padding: rem(40px);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(40px);
        width: 100%;

        @include media-md {
            padding: rem(12px);
            gap: rem(20px);
            flex-direction: column;
        }

        &__logo {
            background-color: rgba(32, 56, 29, 0.6);
            border-radius: 16px;
            border: 1px solid #ffd400;
            display: flex;
            justify-content: center;
            align-items: center;
            width: 360px;
            height: 290px;
            padding: rem(40px);
            flex: 1;

            @include media-md {
                width: 280px;
                height: 225px;
                min-height: 225px;
                padding: rem(20px);
            }

            img {
                display: block;
                width: 100%;
                height: 100%;
                object-fit: contain;
            }
        }

        &__info {
            display: flex;
            flex-direction: column;
            gap: rem(32px);
            flex: 3;

            @include media-md {
                gap: rem(20px);
            }
        }

        &__row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: rem(20px);

            @include media-md {
                gap: rem(10px);
            }

            &-2 {
                @include media-lg {
                    flex-direction: column;
                }
            }

            &-title {
                color: #ffd400;
                font-weight: 700;
                @include adaptive-font(48, 28);
            }

            &-rate {
                display: flex;
                align-items: center;
                gap: rem(5px);

                &__icon {
                    width: 40px;
                    height: 40px;

                    @include media-md {
                        width: 24px;
                        height: 24px;
                    }

                    img {
                        display: block;
                        width: 100%;
                    }
                }

                &__current_rate {
                    color: #fff;
                    font-weight: 600;
                    @include adaptive-font(48, 28);
                }

                &__max_rate {
                    color: #fff;
                    font-weight: 600;
                    @include adaptive-font(32, 18);
                }
            }

            &-description {
                color: #fff;
                @include adaptive-font(32, 22);
                font-weight: 600;
            }

            &-link {
                text-decoration: none;
                max-width: 290px;
                width: 100%;
            }

            .arrow_icon_button {
                width: 24px;
                height: 24px;

                @include media-md {
                    width: 20px;
                    height: 20px;
                }
            }
        }
    }
</style>
