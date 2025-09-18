<script setup lang="ts">
    import MainLogo from '@/components/logo/MainLogo.vue';
    import LanguageSelect from '@/components/UI/LanguageSelect.vue';
    import HeaderList from '@/components/HeaderList.vue';
    import MainBurger from '@/components/MainBurger/MainBurger.vue';
    import BurgerMenu from '@/components/MainBurger/BurgerMenu.vue';

    import { Paths } from '@/router/routes';
    import { useI18n } from 'vue-i18n';

    import { ref, onMounted, computed, watch, onBeforeUnmount } from 'vue';

    const { t } = useI18n();

    interface INavList {
        path: string;
        name: string;
    }

    const headerList = computed<INavList[]>(() => [
        { path: Paths.aboutPage, name: t('header.aboutUs') },
        { path: Paths.contactsPage, name: t('header.contactUs') }
    ]);

    const burgerMenuList = computed<INavList[]>(() => [
        { path: Paths.aboutPage, name: t('header.aboutUs') },
        { path: Paths.privacyPolicyPage, name: t('footer.privacyPolicy') },
        { path: Paths.responsibleGamingPage, name: t('footer.responsibleGaming') },
        { path: Paths.termsAndConditionsPage, name: t('footer.termsAndConditions') },
        { path: Paths.disclaimerPage, name: t('footer.disclaimer') },
        { path: Paths.contactsPage, name: t('header.contactUs') }
    ]);

    let isOpenBurger = ref<boolean>(false);

    function toggleMenu(): void {
        isOpenBurger.value = !isOpenBurger.value;
    }

    interface IProps {
        variant: string;
    }

    const props = withDefaults(defineProps<IProps>(), {
        variant: 'primary'
    });

    const headerElement = ref<HTMLElement | null>(null);

    watch(
        (): boolean => isOpenBurger.value,
        (newValue: boolean): void => {
            document.body.style.overflow = newValue ? 'hidden' : 'auto';
        }
    );

    onBeforeUnmount((): void => {
        document.body.style.overflow = 'auto';
    });

    onMounted(() => {
        if (headerElement.value) {
            const headerHeight: number = headerElement.value.clientHeight;
            document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);

            window.addEventListener('resize', () => {
                if (headerElement.value) {
                    const updatedHeight: number = headerElement.value.clientHeight;
                    document.documentElement.style.setProperty(
                        '--header-height',
                        `${updatedHeight}px`
                    );
                }
            });
        }
    });
</script>

<template>
    <div
        ref="headerElement"
        :class="[`header-section`, `section_content_center`, `header-section--${props.variant}`]"
    >
        <div class="content_wrapper">
            <div class="header">
                <main-burger @click="toggleMenu" :isOpenBurger="isOpenBurger"></main-burger>
                <burger-menu v-if="isOpenBurger" :burgerMenuList="burgerMenuList"></burger-menu>
                <main-logo width="120px" widthMobile="120px"></main-logo>
                <div class="header-right">
                    <HeaderList :headerList="headerList"></HeaderList>
                    <language-select></language-select>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .header-section {
        padding-top: rem(28px);
        padding-bottom: rem(28px);
        position: relative;
        z-index: 110;

        &--primary {
            background-color: rgba(32, 56, 29, 0.8);
        }

        &--secondary {
            background-color: #20381d;
        }

        @include media-md {
            padding-top: rem(16px);
            padding-bottom: rem(16px);
        }
    }

    .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(20px);

        @include media-lg {
            flex-direction: row-reverse;
        }

        &-right {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: rem(40px);
        }
    }
</style>
