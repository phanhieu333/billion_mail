import { instance } from '@/api'
import i18n from '@/i18n'

const { t } = i18n.global

export interface AccountListParams {
	page: number
	page_size: number
	username?: string
	email?: string
	status?: number
}

export interface AccountCreateParams {
	username: string
	password: string
	email?: string
	roleIds?: number[]
	status?: number
	lang?: string
}

export interface AccountUpdateParams {
	accountId: number
	username?: string
	email?: string
	roleIds?: number[]
	status?: number
	lang?: string
}

export const getAccountList = (params: AccountListParams) => {
	return instance.get('/account/list', {
		params: {
			page: params.page,
			pageSize: params.page_size,
			username: params.username,
			email: params.email,
			status: params.status,
		},
	})
}

export const createAccount = (params: AccountCreateParams) => {
	return instance.post('/account/create', params, {
		fetchOptions: {
			successMessage: true,
		},
	})
}

export const updateAccount = (params: AccountUpdateParams) => {
	return instance.post('/account/update', params, {
		fetchOptions: {
			successMessage: true,
		},
	})
}

export const updateAccountPassword = (params: { accountId: number; newPassword: string }) => {
	return instance.post('/account/password', params, {
		fetchOptions: {
			successMessage: true,
		},
	})
}

export const deleteAccount = (params: { accountId: number }) => {
	return instance.post('/account/delete', params, {
		fetchOptions: {
			successMessage: true,
		},
	})
}
