<script setup lang="ts">
    interface ILogos {
        logo: string;
        id: number;
        link: string;
    }

    interface IProps {
        logos: ILogos[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="footer-logos">
        <a
            :href="logo.link"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-logos__img"
            v-for="logo in props.logos"
            :key="logo.id"
        >
            <img :src="logo.logo" alt="logo" />
        </a>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .footer-logos {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(20px);

        @include media-md {
            flex-direction: column;
        }

        &__img {
            text-decoration: none;

            img {
                display: block;
                max-width: 200px;
                width: 100%;
                height: auto;
                border-radius: 20px;
            }
        }
    }
</style>
