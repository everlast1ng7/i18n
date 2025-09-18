<script setup lang="ts">
    interface IListItem {
        path: string;
        name: string;
    }

    interface IProps {
        listItem: IListItem;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <router-link :to="props.listItem.path" class="burger-menu__item">{{
        props.listItem.name
    }}</router-link>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .burger-menu__item {
        color: #fff;
        @include adaptive-font(24, 20);
        font-weight: 700;
        text-transform: uppercase;
        text-decoration: none;
        white-space: nowrap;
    }
</style>
