<script setup lang="ts">
    interface INavList {
        path: string;
        name: string;
    }

    interface IProps {
        listItem: INavList;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <router-link :to="props.listItem.path" class="header-list__item">{{
        props.listItem.name
    }}</router-link>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .header-list__item {
        color: #fff;
        @include adaptive-font(24, 20);
        font-weight: 600;
        text-transform: uppercase;
        cursor: pointer;
        text-decoration: none;
        white-space: nowrap;

        &:hover {
            color: #ffd400;
        }
    }
</style>
