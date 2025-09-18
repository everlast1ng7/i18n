<script setup lang="ts">
    import ManageConsentModal from '@/components/ManageConsentModal.vue';
    import { ref, onMounted } from 'vue';

    const showConsentModal = ref<boolean>(true);

    const handleCloseConsentModal = (): void => {
        showConsentModal.value = false;
    };

    onMounted(() => {
        if (document.readyState === 'complete') {
            showConsentModal.value = true;
        } else {
            window.addEventListener('load', () => {
                showConsentModal.value = true;
            });
        }
    });
</script>

<template>
    <div class="app">
        <router-view></router-view>
        <manage-consent-modal v-if="showConsentModal" @closeModal="handleCloseConsentModal" />
    </div>
</template>

<style lang="scss"></style>
