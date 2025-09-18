<script setup lang="ts">
    import { ref, reactive } from 'vue';
    import VariantTitle from '@/components/UI/VariantTitle.vue';
    import FormField from '@/components/UI/FormField.vue';
    import VariantButton from '@/components/UI/VariantButton.vue';
    import ContactsModal from '@/components/ContactsModal.vue';
    import { useI18n } from 'vue-i18n';

    const { t } = useI18n();

    interface IFormData {
        name: string;
        email: string;
        message: string;
    }

    interface IFormValidation {
        name: boolean;
        email: boolean;
    }

    interface FormFieldInstance {
        validate: () => boolean;
    }

    const nameFieldRef = ref<FormFieldInstance | null>(null);
    const emailFieldRef = ref<FormFieldInstance | null>(null);

    const formData: IFormData = reactive<IFormData>({
        name: '',
        email: '',
        message: ''
    });

    const showModal = ref<boolean>(false);
    const isFormValid = ref<IFormValidation>({
        name: false,
        email: false
    });

    const validateForm = (): boolean => {
        return isFormValid.value.name && isFormValid.value.email;
    };

    const handleSubmit = (event: Event): void => {
        event.preventDefault();

        if (nameFieldRef.value) {
            const isNameValid: boolean = nameFieldRef.value.validate();
        }
        
        if (emailFieldRef.value) {
            const isEmailValid: boolean = emailFieldRef.value.validate();
        }

        if (validateForm()) {
            showModal.value = true;

            formData.name = '';
            formData.email = '';
            formData.message = '';

            isFormValid.value = {
                name: false,
                email: false
            };
        }
    };

    const closeModal = (): void => {
        showModal.value = false;
    };

    const handleValidate = (field: keyof IFormValidation, isValid: boolean): void => {
        isFormValid.value[field] = isValid;
    };
</script>

<template>
    <div class="form-container">
        <variant-title variant="h2" color="secondary" position="center">{{ $t('contactsPage.title') }}</variant-title>
        <form @submit="handleSubmit">
            <FormField
                ref="nameFieldRef"
                :title="t('contactsPage.name')"
                :required="true"
                type="text"
                variant="input"
                v-model="formData.name"
                @validate="(isValid: boolean) => handleValidate('name', isValid)"
            ></FormField>
            <FormField
                ref="emailFieldRef"
                :title="t('contactsPage.email')"
                :required="true"
                type="email"
                variant="input"
                v-model="formData.email"
                @validate="(isValid: boolean) => handleValidate('email', isValid)"
            ></FormField>
            <FormField
                :title="t('contactsPage.message')"
                type="text"
                variant="textarea"
                v-model="formData.message"
            ></FormField>
            <variant-button type="submit" variant="form">{{ $t('contactsPage.submit') }}</variant-button>
        </form>

        <ContactsModal v-if="showModal" @closeModal="closeModal" />
    </div>
</template>

<style scoped lang="scss">
    @import '../assets/styles/index.scss';

    .form-container {
        width: 100%;
        display: flex;
        flex-direction: column;
        gap: rem(32px);

        @include media-md {
            gap: rem(20px);
        }

        form {
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            gap: rem(32px);
            width: 100%;

            @include media-md {
                gap: rem(20px);
            }
        }
    }
</style>
