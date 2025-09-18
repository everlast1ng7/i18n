<script setup lang="ts">
    import { ref, onMounted } from 'vue';
    import VariantButton from './UI/VariantButton.vue';

    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();

    interface IConsentData {
        consentShown: boolean;
        lastShownTimestamp: number;
    }

    const CONSENT_STORAGE_KEY: string = 'cookie-consent-data';
    const CONSENT_TIMEOUT_MS: number = 10 * 60 * 1000;

    const showModal = ref<boolean>(true);

    const saveConsentData = (): void => {
        const consentData: IConsentData = {
            consentShown: true,
            lastShownTimestamp: Date.now()
        };
        localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consentData));
    };

    const getConsentData = (): IConsentData | null => {
        const storedData: string | null = localStorage.getItem(CONSENT_STORAGE_KEY);
        if (!storedData) return null;

        try {
            return JSON.parse(storedData) as IConsentData;
        } catch (error) {
            console.error('Error:', error);
            return null;
        }
    };

    const shouldShowModal = (): boolean => {
        const consentData: IConsentData | null = getConsentData();

        if (!consentData) return true;

        const currentTime: number = Date.now();
        const timeSinceLastShown: number = currentTime - consentData.lastShownTimestamp;

        return timeSinceLastShown >= CONSENT_TIMEOUT_MS;
    };

    const handleCloseModal = (accepted: boolean = false): void => {
        saveConsentData();
        showModal.value = false;
        emit('closeModal', accepted);
    };

    onMounted((): void => {
        showModal.value = shouldShowModal();
    });

    const emit = defineEmits(['closeModal']);
</script>

<template>
    <div v-if="showModal" class="modal-overlay">
        <div class="modal" @click.stop>
            <div @click="handleCloseModal()" class="modal-close">X</div>
            <p class="modal-title">{{ t('cookieModal.title') }}</p>
            <p class="modal-text">
                {{ t('cookieModal.text') }}
            </p>
            <div class="modal__buttons">
                <variant-button @click="handleCloseModal(true)" variant="modal-accept">{{
                    t('cookieModal.accept')
                }}</variant-button>
                <variant-button @click="handleCloseModal(false)" variant="modal-deny">{{
                    t('cookieModal.deny')
                }}</variant-button>
            </div>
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
    }

    .modal {
        position: absolute;
        bottom: 20px;
        max-width: 1280px;
        width: 100%;
        border-radius: 24px;
        border: 1px solid #ffd400;
        background: #0d260a;
        box-shadow: 0px 0px 24px 0px rgba(255, 212, 0, 0.5);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: rem(40px);
        padding: rem(40px);

        @include media-sm {
            max-width: 300px;
            padding: rem(20px);
            gap: rem(20px);
        }

        &-title {
            @include adaptive-font(48, 28);
            font-weight: 700;
            color: #fff;
            text-align: center;
        }

        &-text {
            @include adaptive-font(24, 14);
            font-weight: 500;
            color: #fff;
        }

        &__buttons {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: rem(20px);
            width: 100%;

            @include media-sm {
                flex-direction: column;
            }
        }
    }
</style>
