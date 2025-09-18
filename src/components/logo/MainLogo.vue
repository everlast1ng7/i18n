<script setup lang="ts">
    import logo from '@/assets/img/logo/logo.svg';

    import { useRouter } from 'vue-router';
    import { Paths } from '@/router/routes';

    const router = useRouter();

    function routeHome(): void {
        router.push({ path: Paths.root });
    }

    interface IProps {
        width: string;
        widthMobile: string;
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div
        class="logo"
        @click="routeHome"
        :style="{
            '--logo-width': `${props.width}`,
            '--logo-width-mobile': `${props.widthMobile}`
        }"
    >
        <img :src="logo" alt="logo" />
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .logo {
        cursor: pointer;
        width: var(--logo-width);

        @include media-sm {
            width: var(--logo-width-mobile);
        }

        img {
            display: block;
            width: 100%;
        }
    }
</style>
