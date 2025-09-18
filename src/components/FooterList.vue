<script setup lang="ts">
    import FooterListItem from '@/components/FooterListItem.vue';

    interface INavList {
        path: string;
        name: string;
    }

    interface IProps {
        footerList: INavList[];
    }

    const props = defineProps<IProps>();
</script>

<template>
    <div class="footer-list">
        <footer-list-item
            v-for="listItem in props.footerList"
            :key="listItem.path"
            :listItem="listItem"
        ></footer-list-item>
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .footer-list {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: rem(14px);

        @include media-lg {
            flex-direction: column;
        }
    }
</style>
