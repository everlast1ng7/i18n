<script setup lang="ts">
    interface IProps {
        variant: string;
        color?: string;
        position?: string;
    }

    const props = withDefaults(defineProps<IProps>(), {
        variant: 'h1',
        color: 'primary',
        position: 'center'
    });
</script>

<template>
    <div
        :class="[
            'title',
            `title--${props.variant}`,
            `title--${props.color}`,
            `title--${props.position}`
        ]"
    >
        <slot></slot>
    </div>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .title {
        font-weight: 700;
        width: 100%;

        &--h1 {
            color: #fff;
            @include adaptive-font(64, 22);
        }

        &--h2 {
            @include adaptive-font(48, 20);
        }

        &--h3 {
            @include adaptive-font(24, 12);
        }

        &--primary {
            color: #ffd400;
        }

        &--secondary {
            color: #fff;
        }

        &--center {
            text-align: center;
        }

        &--right {
            text-align: right;
        }

        &--left {
            text-align: left;
        }
    }
</style>
