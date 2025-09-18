<script setup lang="ts">
    import logo1 from '@/assets/img/catalog/logo1.webp';
    import logo2 from '@/assets/img/catalog/logo2.webp';
    import logo3 from '@/assets/img/catalog/logo3.webp';
    import logo4 from '@/assets/img/catalog/logo4.webp';

    import MainLogo from '@/components/logo/MainLogo.vue';
    import FooterList from '@/components/FooterList.vue';
    import FooterLogos from '@/components/FooterLogos.vue';

    import { Paths } from '@/router/routes';
    import { useI18n } from 'vue-i18n';
    import { computed } from 'vue';

    const { t } = useI18n();

    interface ILogos {
        logo: string;
        id: number;
        link: string;
    }

    const logos: ILogos[] = [
        { logo: logo1, id: 1, link: Paths.car1Link },
        { logo: logo2, id: 2, link: Paths.car1Link },
        { logo: logo3, id: 3, link: Paths.car1Link },
        { logo: logo4, id: 4, link: Paths.car1Link },
        { logo: logo1, id: 5, link: Paths.car1Link }
    ];

    interface INavList {
        path: string;
        name: string;
    }

    const footerList = computed<INavList[]>(() => [
        { path: Paths.aboutPage, name: t('footer.aboutUs') },
        { path: Paths.privacyPolicyPage, name: t('footer.privacyPolicy') },
        { path: Paths.responsibleGamingPage, name: t('footer.responsibleMobility') },
        { path: Paths.termsAndConditionsPage, name: t('footer.termsAndConditions') },
        { path: Paths.disclaimerPage, name: t('footer.disclaimer') },
        { path: Paths.contactsPage, name: t('footer.contactUs') }
    ]);
</script>

<template>
    <div class="footer-section section_content_center">
        <div class="content_wrapper">
            <div class="footer">
                <footer-logos :logos="logos"></footer-logos>
                <main-logo width="270px" widthMobile="240px"></main-logo>
                <FooterList :footerList="footerList"></FooterList>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .footer-section {
        padding-top: rem(120px);
        padding-bottom: rem(40px);
        background-color: #20381d;

        @include media-md {
            padding-top: rem(60px);
        }
    }

    .footer {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: rem(60px);

        @include media-md {
            gap: rem(40px);
        }
    }
</style>
