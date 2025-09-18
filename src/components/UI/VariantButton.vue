<script setup lang="ts">
    const emit = defineEmits(['click']);

    interface IProps {
        variant: string;
        type?: 'button' | 'submit' | 'reset';
    }

    const props = withDefaults(defineProps<IProps>(), {
        variant: 'primary',
        type: 'button'
    });
</script>

<template>
    <button
        :type="props.type"
        @click="emit('click')"
        :class="['button', `button--${props.variant}`]"
    >
        <slot></slot>
    </button>
</template>

<style lang="scss" scoped>
    @import '../../assets/styles/index.scss';

    .button {
        display: flex;
        justify-content: center;
        align-items: center;
        text-align: center;
        width: 100%;
        height: 77px;
        outline: none;
        cursor: pointer;
        padding: rem(10px);
        @include adaptive-font(24, 14);
        border-radius: 16px;
        text-transform: uppercase;
        font-weight: 700;

        @include media-lg {
            height: 60px;
        }

        @include media-sm {
            height: 52px;
        }

        &--catalog {
            background-color: #ffd400;
            color: #20381d;
            max-width: 290px;

            @include media-md {
                max-width: 100%;
            }

            &:hover {
                border: 1px solid #fff4bb;
                background: #ffe500;
                box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.5);
            }
        }

        &--modal-accept {
            background-color: #ffd400;
            color: #20381d;
            max-width: 100%;

            &:hover {
                border: 1px solid #fff4bb;
                background: #ffe500;
                box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.5);
            }
        }

        &--modal-deny {
            border: 2px solid rgba(255, 255, 255, 0.8);
            background: rgba(255, 255, 255, 0.2);
            color: #fff;
            max-width: 100%;

            &:hover {
                border: 2px solid rgba(255, 255, 255, 0.8);
                background: rgba(255, 255, 255, 0);
            }
        }

        &--form {
            background-color: #ffd400;
            color: #20381d;
            max-width: 848px;

            @include media-md {
                max-width: 100%;
            }

            &:hover {
                border: 1px solid #fff4bb;
                background: #ffe500;
                box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.5);
            }
        }
    }
</style>
