<script setup lang="ts">
    import ENFlag from '@/assets/img/i18n-flags/en-flag.svg';
    import PTFlag from '@/assets/img/i18n-flags/pt-flag.svg';
    import { useI18n } from 'vue-i18n';
    import { LOCALES, type LocaleType } from '@/i18n';
    import { ref, computed, ComputedRef, watch } from 'vue';

    interface ILanguage {
        code: LocaleType;
        name: string;
        flag: string;
    }

    const languages: ILanguage[] = [
        { code: LOCALES.EN, name: 'English', flag: ENFlag },
        { code: LOCALES.PT, name: 'Português', flag: PTFlag }
    ];

    const i18n = useI18n();
    const selectedLanguage = ref<LocaleType>(i18n.locale.value as LocaleType);

    const currentLanguage: ComputedRef<ILanguage> = computed(
        (): ILanguage =>
            languages.find((lang: ILanguage) => lang.code === selectedLanguage.value) ||
            languages[0]
    );

    const isDropdownOpen = ref<boolean>(false);

    const toggleDropdown = (): void => {
        isDropdownOpen.value = !isDropdownOpen.value;
    };

    const selectLanguage = (langCode: LocaleType): void => {
        selectedLanguage.value = langCode;
        isDropdownOpen.value = false;
        changeLocale(langCode);
    };

    const changeLocale = (locale: LocaleType) => {
        selectedLanguage.value = locale;
        i18n.locale.value = locale;
        localStorage.setItem('locale', locale);
    };

    watch(selectedLanguage, (newLocale) => {
        if (newLocale !== i18n.locale.value) {
            changeLocale(newLocale);
        }
    });

    const closeDropdown = (event: MouseEvent): void => {
        const target = event.target as HTMLElement;
        if (!target.closest('.language-select')) {
            isDropdownOpen.value = false;
        }
    };

    window.addEventListener('click', closeDropdown);
</script>

<template>
    <div class="language-select" @click.stop>
        <div class="language-select__wrapper" :class="{ open: isDropdownOpen }">
            <div class="language-select__container" @click="toggleDropdown">
                <div class="language-select__row">
                    <img
                        :src="currentLanguage.flag"
                        :alt="currentLanguage.code"
                        class="language-select__flag"
                    />
                    <span class="language-select__code">{{
                        currentLanguage.code.toUpperCase()
                    }}</span>
                    <div class="language-select__arrow" :class="{ 'is-open': isDropdownOpen }">
                        <svg
                            width="16"
                            height="8"
                            viewBox="0 0 24 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M2 2L12 12L22 2"
                                stroke="white"
                                stroke-width="3"
                                stroke-linecap="round"
                            />
                        </svg>
                    </div>
                </div>
            </div>

            <div v-if="isDropdownOpen" class="language-select__dropdown">
                <div
                    v-for="language in languages"
                    :key="language.code"
                    v-show="language.code !== selectedLanguage"
                    class="language-select__row"
                    @click="selectLanguage(language.code)"
                >
                    <img :src="language.flag" :alt="language.code" class="language-select__flag" />
                    <span class="language-select__code">{{ language.code.toUpperCase() }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .language-select {
        display: inline-block;
        position: relative;

        &__wrapper {
            position: relative;

            &.open .language-select__container {
                border-radius: 16px 16px 0 0;
                border-bottom: none;
            }
        }

        &__container {
            z-index: 101;
            position: relative;
            border-radius: 16px;
            border: 2px solid #ffd400;
            background-color: rgba(32, 56, 29, 0.5);
            padding: rem(20px);
            cursor: pointer;
            width: 186px;

            // &:hover {
            //     box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.5);
            // }

            @include media-sm {
                width: 120px;
                padding: rem(10px);
            }
        }

        &__dropdown {
            position: absolute;
            top: 100%;
            left: 0;
            z-index: 100;
            width: 100%;
            border-radius: 0 0 16px 16px;
            border: 2px solid #ffd400;
            border-top: none;
            background-color: rgba(32, 56, 29, 0.5);
            padding: rem(20px);

            @include media-sm {
                padding: rem(10px);
            }
        }

        &__row {
            display: flex;
            align-items: center;
            position: relative;
            cursor: pointer;

            &:not(:last-child) {
                margin-bottom: rem(15px);
            }
        }

        &__flag {
            width: 52px;
            height: 40px;
            margin-right: rem(16px);
            object-fit: cover;

            @include media-sm {
                width: 32px;
                height: 26px;
                margin-right: rem(8px);
            }
        }

        &__code {
            @include adaptive-font(24, 16);
            font-weight: 700;
            color: #fff;

            &:hover {
                color: #ffd400;
            }
        }

        &__arrow {
            position: absolute;
            right: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease;

            &.is-open {
                transform: rotate(180deg);
            }
        }
    }
</style>
