import { defineStore } from 'pinia'
import { confirm } from '@/utils'
import { getAccountMenus, logout as logoutApi } from '@/api/modules/user'
import type { AllowedMenuItem } from '@/api/modules/user'
import i18n from '@/i18n'
import router from '@/router'

export default defineStore(
	'UserStore',
	() => {
		const { t } = i18n.global

		const login = ref({
			token: '', // Token
			refresh_token: '', // Refresh Token
			ttl: 0, // Token valid time/second
			expire: 0, // Token expiration time
			roles: [] as string[], // User roles
			allowedMenus: [] as AllowedMenuItem[],
			allowedPaths: [] as string[],
		})

		/**
		 * @description Determine if the user is logged in
		 */
		const isLogin = computed(() => {
			return login.value.token && login.value.expire > Date.now()
		})

		/**
		 * @description Set user login information
		 * @param userVal
		 */
		const setLoginInfo = (userVal: {
			token: string
			refresh_token: string
			ttl: number
			roles?: string[]
			allowedMenus?: AllowedMenuItem[]
			allowedPaths?: string[]
		}) => {
			login.value.token = userVal.token
			login.value.refresh_token = userVal.refresh_token
			login.value.ttl = userVal.ttl
			login.value.expire = userVal.ttl * 1000 + Date.now()
			login.value.roles = userVal.roles || []
			login.value.allowedMenus = userVal.allowedMenus || []
			login.value.allowedPaths = userVal.allowedPaths || []
		}

		const setAllowedMenus = (menus: AllowedMenuItem[], paths: string[]) => {
			login.value.allowedMenus = menus
			login.value.allowedPaths = paths
		}

		const fetchAllowedMenus = async () => {
			const res = await getAccountMenus()
			setAllowedMenus(res?.menus || [], res?.paths || [])
			return res
		}

		const resetLoginInfo = () => {
			login.value.token = ''
			login.value.refresh_token = ''
			login.value.ttl = 0
			login.value.expire = 0
			login.value.roles = []
			login.value.allowedMenus = []
			login.value.allowedPaths = []
		}

		const logout = () => {
			confirm({
				title: t('user.logout.title'),
				content: t('user.logout.content'),
				onConfirm: async () => {
					await logoutApi()
					resetLoginInfo()
					router.push('/login')
				},
			})
		}

		const isAdmin = computed(() => {
			return login.value.roles.includes('admin')
		})

		const hasLoadedPermissions = computed(() => {
			return login.value.allowedPaths.length > 0
		})

		const isPathAllowed = (path: string) => {
			return login.value.allowedPaths.some(allowedPath => {
				return path === allowedPath || path.startsWith(`${allowedPath}/`)
			})
		}

		return {
			login,
			isLogin,
			isAdmin,
			hasLoadedPermissions,
			logout,
			fetchAllowedMenus,
			isPathAllowed,
			setLoginInfo,
			setAllowedMenus,
			resetLoginInfo,
		}
	},
	{
		persist: {
			pick: ['login'],
		},
	}
)
