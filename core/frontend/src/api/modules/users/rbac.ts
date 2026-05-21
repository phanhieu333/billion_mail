import { instance } from '@/api'

interface RoleListReq {
	page: number
	pageSize: number
}

export interface RoleInfoItem {
	id: number
	name: string
}

interface RoleListRes {
	list: RoleInfoItem[]
	total: number
	page: number
}

export const getAllRoles = (params: RoleListReq) => {
	return instance.get<any, RoleListRes>('/role/list', {
		params,
		fetchOptions: {
			successMessage: false,
		},
	})
}
