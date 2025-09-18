<script setup lang="ts">
    import BurgerMenuList from '@/components/MainBurger/BurgerMenuList.vue';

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
    <div class="burger-menu slide-animation">
        <burger-menu-list :burgerMenuList="props.burgerMenuList"></burger-menu-list>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .burger-menu {
        position: fixed;
        top: var(--header-height, 80px);
        left: 0;
        width: 100%;
        height: calc(100% - var(--header-height, 80px)); 
        background-color: #20381d;
        z-index: 100; 
        display: flex;
        justify-content: center;
        align-items: center;
        overflow-y: auto; 

        &__close {
            position: absolute;
            top: rem(20px);
            right: rem(20px);
            cursor: pointer;
            font-size: rem(32px);
            color: #fff;
        }
    }
</style>
