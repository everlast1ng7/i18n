<script setup lang="ts">
    import HeaderListItem from '@/components/HeaderListItem.vue';

    interface INavList {
        path: string;
        name: string;
    }

    interface IProps {
        headerList: INavList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="header-list">
        <header-list-item
            v-for="listItem in props.headerList"
            :key="listItem.path"
            :listItem="listItem"
        ></header-list-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .header-list {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(40px);

        @include media-lg {
            display: none;
        }
    }
</style>
