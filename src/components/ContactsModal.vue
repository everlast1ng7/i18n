<script setup lang="ts">
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();

    const emit = defineEmits(['closeModal']);
</script>

<template>
    <div class="modal-overlay" @click="$emit('closeModal')">
        <div class="modal" @click.stop>
            <div @click="$emit('closeModal')" class="modal-close">X</div>
            <p class="modal-title">{{ t('contactsModal.title') }}</p>
            <p class="modal-text">{{ t('contactsModal.text') }}</p>
        </div>
    </div>
</template>

<style lang="scss" scoped>
    @import '../assets/styles/index.scss';

    .modal-close {
        position: absolute;
        top: rem(20px);
        right: rem(20px);
        @include adaptive-font(32, 16);
        color: #fff;
        z-index: 10;
        cursor: pointer;
        font-weight: 800;
    }

    .modal-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        background: rgba(13, 38, 10, 0.5);
        backdrop-filter: blur(12px);
    }

    .modal {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 700px;
        height: 300px;
        border-radius: 24px;
        border: 1px solid #ffd400;
        background: #0d260a;
        box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.5);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: rem(16px);
        padding: rem(20px);

        @include media-lg {
            width: 400px;
        }

        @include media-sm {
            width: 240px;
            height: 140px;
        }

        &-title {
            @include adaptive-font(64, 22);
            font-weight: 800;
            color: #ffd400;
            text-align: center;
            text-transform: uppercase;
        }

        &-text {
            @include adaptive-font(40, 14);
            font-weight: 400;
            color: #fff;
            text-align: center;
            text-transform: uppercase;
        }
    }
</style>
