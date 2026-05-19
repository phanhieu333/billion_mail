<template>
	<div class="p-24px">
		<div class="bt-title">{{ t('users.title') }}</div>
		<bt-table-layout>
			<template #toolsLeft>
				<n-button type="primary" @click="handleAdd">{{ t('users.addUser') }}</n-button>
			</template>
			<template #table>
				<n-data-table :loading="loading" :columns="columns" :data="tableList">
					<template #empty>
						<n-empty :description="t('users.noUsers')" />
					</template>
				</n-data-table>
			</template>
			<template #pageRight>
				<bt-table-page
					v-model:page="tableParams.page"
					v-model:page-size="tableParams.page_size"
					:item-count="tableTotal"
					@refresh="getTableData">
				</bt-table-page>
			</template>
			<template #modal>
				<user-form-modal />
				<password-form-modal />
			</template>
		</bt-table-layout>
	</div>
</template>

<script lang="tsx" setup>
import { DataTableColumns, NFlex, NButton, NTag } from 'naive-ui'
import { confirm } from '@/utils'
import { useModal } from '@/hooks/modal/useModal'
import { useTableData } from '@/hooks/useTableData'
import { getAccountList, deleteAccount } from '@/api/modules/account'
import type { AccountListParams } from '@/api/modules/account'
import UserForm from './components/UserForm.vue'
import PasswordForm from './components/PasswordForm.vue'

const { t } = useI18n()

interface AccountItem {
	id: number
	username: string
	email: string
	status: number
	language: string
	create_time: number
	roles: string[]
}

const { tableParams, tableList, loading, tableTotal, getTableData } = useTableData<
	AccountItem,
	AccountListParams
>({
	immediate: true,
	params: {
		page: 1,
		page_size: 10,
	},
	fetchFn: getAccountList,
})

const columns = ref<DataTableColumns<AccountItem>>([
	{
		key: 'username',
		title: () => t('users.columns.username'),
		minWidth: 120,
	},
	{
		key: 'email',
		title: () => t('users.columns.email'),
		minWidth: 180,
		render: row => row.email || '--',
	},
	{
		key: 'roles',
		title: () => t('users.columns.role'),
		minWidth: 120,
		render: row => {
			if (!row.roles || row.roles.length === 0) return '--'
			return (
				<NFlex size="small">
					{row.roles.map(role => (
						<NTag size="small" type={role === 'admin' ? 'error' : 'info'} bordered={false}>
							{role}
						</NTag>
					))}
				</NFlex>
			)
		},
	},
	{
		key: 'status',
		title: () => t('users.columns.status'),
		minWidth: 100,
		render: row => (
			<NTag size="small" type={row.status === 1 ? 'success' : 'default'} bordered={false}>
				{row.status === 1 ? t('users.status.enabled') : t('users.status.disabled')}
			</NTag>
		),
	},
	{
		key: 'create_time',
		title: () => t('users.columns.createTime'),
		minWidth: 160,
		render: row => {
			if (!row.create_time) return '--'
			return new Date(row.create_time * 1000).toLocaleString()
		},
	},
	{
		title: () => t('users.columns.actions'),
		key: 'actions',
		align: 'right',
		width: 260,
		render: row => {
			const isAdmin = row.roles?.includes('admin')
			return (
				<NFlex inline={true}>
					<NButton type="primary" text={true} onClick={() => handleEdit(row)}>
						{t('common.actions.edit')}
					</NButton>
					<NButton type="primary" text={true} onClick={() => handlePassword(row)}>
						{t('users.actions.resetPassword')}
					</NButton>
					<NButton
						type="error"
						text={true}
						disabled={isAdmin}
						onClick={() => handleDelete(row)}>
						{t('common.actions.delete')}
					</NButton>
				</NFlex>
			)
		},
	},
])

const [UserFormModal, userFormModalApi] = useModal({
	component: UserForm,
	state: {
		isEdit: false,
		refresh: getTableData,
	},
})

const [PasswordFormModal, passwordFormModalApi] = useModal({
	component: PasswordForm,
	state: {
		refresh: getTableData,
	},
})

const handleAdd = () => {
	userFormModalApi.setState({ row: null, isEdit: false })
	userFormModalApi.open()
}

const handleEdit = (row: AccountItem) => {
	userFormModalApi.setState({ row, isEdit: true })
	userFormModalApi.open()
}

const handlePassword = (row: AccountItem) => {
	passwordFormModalApi.setState({ row })
	passwordFormModalApi.open()
}

const handleDelete = (row: AccountItem) => {
	confirm({
		title: t('users.delete.title'),
		content: t('users.delete.confirm', { username: row.username }),
		confirmText: t('common.actions.delete'),
		confirmType: 'error',
		onConfirm: async () => {
			await deleteAccount({ accountId: row.id })
			getTableData()
		},
	})
}
</script>
