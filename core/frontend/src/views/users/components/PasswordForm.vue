<template>
	<modal :title="t('users.password.title')" :width="440">
		<div class="pt-16px">
			<bt-form ref="formRef" :model="form" :rules="rules">
				<n-form-item :label="t('users.password.username')">
					<n-input :value="username" disabled />
				</n-form-item>
				<n-form-item :label="t('users.password.newPassword')" path="newPassword">
					<n-input
						v-model:value="form.newPassword"
						type="password"
						show-password-on="click"
						:placeholder="t('users.password.newPasswordPlaceholder')" />
				</n-form-item>
				<n-form-item :label="t('users.password.confirmPassword')" path="confirmPassword">
					<n-input
						v-model:value="form.confirmPassword"
						type="password"
						show-password-on="click"
						:placeholder="t('users.password.confirmPasswordPlaceholder')" />
				</n-form-item>
			</bt-form>
		</div>
	</modal>
</template>

<script lang="ts" setup>
import { FormRules } from 'naive-ui'
import { useModal } from '@/hooks/modal/useModal'
import { updateAccountPassword } from '@/api/modules/account'

const { t } = useI18n()

const formRef = useTemplateRef('formRef')
const username = ref('')
const accountId = ref(0)

const form = reactive({
	newPassword: '',
	confirmPassword: '',
})

const rules = computed<FormRules>(() => ({
	newPassword: {
		required: true,
		trigger: ['blur', 'input'],
		message: t('users.password.newPasswordRequired'),
	},
	confirmPassword: {
		required: true,
		trigger: ['blur', 'input'],
		validator: () => {
			if (!form.confirmPassword) {
				return new Error(t('users.password.confirmPasswordRequired'))
			}
			if (form.confirmPassword !== form.newPassword) {
				return new Error(t('users.password.passwordMismatch'))
			}
			return true
		},
	},
}))

const [Modal, modalApi] = useModal({
	onChangeState: isOpen => {
		if (isOpen) {
			const state = modalApi.getState<{ row: any }>()
			username.value = state.row?.username || ''
			accountId.value = state.row?.id || 0
		} else {
			form.newPassword = ''
			form.confirmPassword = ''
			username.value = ''
			accountId.value = 0
		}
	},
	onConfirm: async () => {
		await formRef.value?.validate()
		await updateAccountPassword({
			accountId: accountId.value,
			newPassword: form.newPassword,
		})
		const state = modalApi.getState<{ refresh: Function }>()
		state.refresh?.()
	},
})
</script>
