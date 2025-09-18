<script setup lang="ts">
    import CatalogSectionItem from '@/components/CatalogSection/CatalogSectionItem.vue';

    interface ICatalogList {
        logo: string;
        title: string;
        description: string;
        rate: string;
        link: string;
    }

    interface IProps {
        catalogList: ICatalogList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="catalog-list">
        <catalog-section-item
            v-for="listItem in props.catalogList"
            :key="listItem.title"
            :listItem="listItem"
        ></catalog-section-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .catalog-list {
        display: flex;
        flex-direction: column;
        gap: rem(40px);
        width: 100%;

        @include media-md {
            gap: rem(20px);
        }
    }
</style>
