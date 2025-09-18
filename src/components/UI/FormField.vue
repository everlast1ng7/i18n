<script setup lang="ts">
    import { ref, watch } from 'vue';

    interface IProps {
        title: string;
        required?: boolean;
        type: string;
        placeholder?: string;
        variant: string;
        modelValue?: string;
    }

    const props = withDefaults(defineProps<IProps>(), {
        required: false,
        placeholder: '',
        type: 'text',
        modelValue: ''
    });

    const emit = defineEmits(['update:modelValue', 'validate']);

    const inputValue = ref<string>(props.modelValue);
    const touched = ref<boolean>(false);
    const error = ref<string>('');

    const validateInput = (): boolean => {
        touched.value = true;
        error.value = '';

        if (props.required && !inputValue.value) {
            error.value = 'This field is required';
            return false;
        }

        if (props.type === 'email' && inputValue.value) {
            const emailRegex: RegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(inputValue.value)) {
                error.value = 'Please enter a valid email address';
                return false;
            }
        }

        return true;
    };

    defineExpose<{
        validate: () => boolean;
    }>({
        validate: validateInput
    });

    const handleInput = (event: Event): void => {
        const target = event.target as HTMLInputElement | HTMLTextAreaElement;
        inputValue.value = target.value;
        emit('update:modelValue', target.value);

        if (touched.value) {
            validateInput();
        }

        emit('validate', !error.value);
    };

    const onBlur = (): void => {
        validateInput();
    };

    watch(
        (): string | undefined => props.modelValue,
        (newValue: string | undefined): void => {
            inputValue.value = newValue || '';
            if (newValue === '') {
                touched.value = false;
                error.value = '';
            }
        }
    );
</script>

<template>
    <div class="input-container">
        <div class="input-container__title">
            <p class="input-container__title-title">{{ props.title }}</p>
            <div v-if="props.required" class="input-container__title-required">*</div>
        </div>
        <input
            v-if="props.variant === 'input'"
            class="input-container__input"
            :class="{ 'input-container__input--error': error && touched }"
            :type="props.type"
            :placeholder="props.placeholder"
            :value="inputValue"
            @input="handleInput"
            @blur="onBlur"
        />
        <textarea
            v-if="props.variant === 'textarea'"
            class="input-container__textarea"
            :placeholder="props.placeholder"
            :value="inputValue"
            @input="handleInput"
            @blur="onBlur"
        ></textarea>
        <div v-if="error && touched" class="input-container__error">{{ error }}</div>
    </div>
</template>

<style scoped lang="scss">
    @import '../../assets/styles/index.scss';

    .input-container {
        display: flex;
        flex-direction: column;
        gap: rem(12px);
        max-width: 848px;
        width: 100%;

        &__title {
            display: flex;
            gap: rem(5px);

            &-title {
                color: #fff;
                @include adaptive-font(32, 22);
                font-weight: 700;
            }

            &-required {
                color: #bb2c2c;
                font-weight: 700;
                @include adaptive-font(32, 22);
            }
        }

        &__input {
            width: 100%;
            height: 72px;
            border-radius: 16px;
            border: 1px solid #fff;
            background-color: rgba(255, 255, 255, 0.2);
            padding: rem(10px);
            color: #fff;
            @include adaptive-font(24, 14);
            outline: none;

            @include media-lg {
                height: 60px;
            }

            @include media-sm {
                height: 52px;
            }

            &:active,
            &:focus {
                background-color: transparent;
                border: 2px solid #ffd400;
            }

            &--error {
                border: 2px solid #bb2c2c;
            }
        }

        &__textarea {
            height: 260px;
            width: 100%;
            resize: none;
            overflow: auto;
            border-radius: 16px;
            border: 1px solid #fff;
            background-color: rgba(255, 255, 255, 0.2);
            padding: rem(10px);
            color: #fff;
            @include adaptive-font(24, 14);
            outline: none;

            @include media-md {
                height: 180px;
            }

            &:active,
            &:focus {
                background-color: transparent;
                border: 2px solid #ffd400;
            }
        }

        &__error {
            color: #bb2c2c;
            @include adaptive-font(16, 12);
            font-weight: 500;
            margin-top: rem(-8px);
        }

        // textarea::-webkit-scrollbar {
        //     width: 0px;
        //     height: 0px;
        // }
    }
</style>
