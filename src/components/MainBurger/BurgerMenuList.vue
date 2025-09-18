<script setup lang="ts">
    import BurgerMenuItem from '@/components/MainBurger/BurgerMenuItem.vue';

    interface IBurgerMenuList {
        path: string;
        name: string;
    }

    interface IProps {
        burgerMenuList: IBurgerMenuList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="burger-menu__list">
        <burger-menu-item
            v-for="listItem in props.burgerMenuList"
            :key="listItem.path"
            :listItem="listItem"
        ></burger-menu-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .burger-menu__list {
        display: flex;
        flex-direction: column;
        gap: rem(40px);
    }
</style>
