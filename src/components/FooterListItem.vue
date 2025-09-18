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
    <router-link :to="props.listItem.path" class="footer-list__item">{{
        props.listItem.name
    }}</router-link>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .footer-list__item {
        color: #fff;
        @include adaptive-font(24, 18);
        font-weight: 500;
        text-decoration: underline;
        border-right: 1px solid #fff;
        padding-right: rem(14px);
        white-space: nowrap;

        &:last-child {
            border-right: none;
            padding-right: 0;
        }

        &:hover {
            color: #FFD400;
            text-decoration: none;
        }
    }
</style>
