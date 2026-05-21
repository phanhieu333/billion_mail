<template>
	<modal :title="title" :width="520">
		<div class="pt-16px">
			<bt-form ref="formRef" :model="form" :rules="rules">
				<n-form-item :label="t('users.form.username')" path="username">
					<n-input
						v-model:value="form.username"
						:placeholder="t('users.form.usernamePlaceholder')" />
				</n-form-item>
				<n-form-item v-if="!isEdit" :label="t('users.form.password')" path="password">
					<n-input
						v-model:value="form.password"
						type="password"
						show-password-on="click"
						:placeholder="t('users.form.passwordPlaceholder')" />
				</n-form-item>
				<n-form-item :label="t('users.form.email')" path="email">
					<n-input v-model:value="form.email" :placeholder="t('users.form.emailPlaceholder')" />
				</n-form-item>
				<n-form-item :label="t('users.form.role')" path="roleIds">
					<n-select
						v-model:value="form.roleIds"
						multiple
						:options="roleOptions"
						:placeholder="t('users.form.rolePlaceholder')" />
				</n-form-item>
				<n-form-item :label="t('users.form.status')">
					<n-switch v-model:value="form.status" :checked-value="1" :unchecked-value="0" />
				</n-form-item>
			</bt-form>
		</div>
	</modal>
</template>

<script lang="ts" setup>
import { FormRules, SelectOption } from 'naive-ui'
import { useModal } from '@/hooks/modal/useModal'
import { createAccount, updateAccount } from '@/api/modules/account'
import { getAllRoles } from '@/api/modules/users/rbac'
import { lowerFirst } from 'lodash-es'

const { t } = useI18n()

const isEdit = ref(false)
const formRef = useTemplateRef('formRef')

const title = computed(() => {
	return isEdit.value ? t('users.form.editTitle') : t('users.form.addTitle')
})

interface RoleInfoItem {
	id: number
	name: string
}

const roleOptions = ref<SelectOption[]>([])

const form = reactive({
	accountId: 0,
	username: '',
	password: '',
	email: '',
	roleIds: [] as number[],
	status: 1,
})

const rules = computed<FormRules>(() => ({
	username: {
		required: true,
		trigger: ['blur', 'input'],
		message: t('users.form.usernameRequired'),
	},
	password: isEdit.value
		? {}
		: {
				required: true,
				trigger: ['blur', 'input'],
				message: t('users.form.passwordRequired'),
			},
}))

const resetForm = () => {
	form.accountId = 0
	form.username = ''
	form.password = ''
	form.email = ''
	form.roleIds = []
	form.status = 1
}

const [Modal, modalApi] = useModal({
	onChangeState: isOpen => {
		if (isOpen) {
			const state = modalApi.getState<{ isEdit: boolean; row: any }>()
			isEdit.value = state.isEdit
			if (state.row) {
				form.accountId = state.row.id
				form.username = state.row.username
				form.email = state.row.email || ''
				form.status = state.row.status || 1
				form.roleIds = state.row.roleIds || []
			}
		} else {
			resetForm()
		}
	},
	onConfirm: async () => {
		await formRef.value?.validate()
		if (isEdit.value) {
			await updateAccount({
				accountId: form.accountId,
				username: form.username,
				email: form.email,
				roleIds: form.roleIds.length > 0 ? form.roleIds : undefined,
				status: form.status,
			})
		} else {
			await createAccount({
				username: form.username,
				password: form.password,
				email: form.email,
				roleIds: form.roleIds.length > 0 ? form.roleIds : undefined,
				status: form.status,
			})
		}
		const state = modalApi.getState<{ refresh: Function }>()
		state.refresh()
	},
})
const capitalizeFirstLetter = (str: string) => {
	return str.charAt(0).toUpperCase() + str.slice(1)
}

onMounted(async () => {
	const res = await getAllRoles({
		page: 1,
		pageSize: 100,
	})
	roleOptions.value = (res.list || []).map((item: RoleInfoItem) => {
		const name = capitalizeFirstLetter(item.name)
		return { label: name, value: item.id }
	})
})
</script>
