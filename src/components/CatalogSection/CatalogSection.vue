<script setup lang="ts">
    import logo1 from '@/assets/img/catalog/logo1.webp';
    import logo2 from '@/assets/img/catalog/logo2.webp';
    import logo3 from '@/assets/img/catalog/logo3.webp';
    import logo4 from '@/assets/img/catalog/logo4.webp';

    import CatalogSectionList from '@/components/CatalogSection/CatalogSectionList.vue';

    import { computed, ComputedRef } from 'vue';

    import { Paths } from '@/router/routes';

    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();

    interface ICatalogList {
        logo: string;
        title: string;
        description: string;
        rate: string;
        link: string;
    }

    const catalogList: ComputedRef<ICatalogList[]> = computed(() => [
        {
            logo: logo1,
            title: 'Bird1',
            description: t('catalogSection.descriptionBirdOne'),
            rate: '9.6',
            link: Paths.car1Link    
        },
        {
            logo: logo2,
            title: 'Bird2',
            description: t('catalogSection.descriptionBirdUrban'),
            rate: '9.4',
            link: Paths.car2Link
        },
        {
            logo: logo3,
            title: 'Bird3',
            description: t('catalogSection.descriptionBirdPro'),
            rate: '9.2',
            link: Paths.car2Link
        },
        {
            logo: logo4,
            title: 'Bird4',
            description: t('catalogSection.descriptionBirdCity'),
            rate: '9.1',
            link: Paths.car4Link
        }
    ]);
</script>

<template>
    <div class="catalog-section section_content_center">
        <div class="content_wrapper">
            <div class="catalog">
                <catalog-section-list :catalogList="catalogList"></catalog-section-list>
            </div>
        </div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .catalog-section {
        background-color: transparent;
    }

    .catalog {
        width: 100%;
    }
</style>
