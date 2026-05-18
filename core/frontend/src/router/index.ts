import { useGlobalStore, useUserStore } from '@/store'
import { setLanguage } from '@/i18n'
import { clearPendingRequests } from '@/api'
import router from '@/router/router'
import loadingBar from '@/config/loadingBar'

// Route white list
const whitePathList = ['/login']

const userAllowedPaths = ['/overview', '/market', '/template']

function isUserAllowedPath(path: string): boolean {
	return userAllowedPaths.some(p => path === p || path.startsWith(p + '/'))
}

router.beforeEach(async (to, from, next) => {
	loadingBar.start()

	clearPendingRequests()

	const globalStore = useGlobalStore()

	// Set the language
	try {
		await globalStore.getLang()
		setLanguage(globalStore.lang)
	} catch {
		setLanguage(globalStore.lang)
	}

	// Check if the visited route exists in the registered routes
	const routeExists = to.matched.length > 0

	// If the route does not exist, go directly
	if (!routeExists) {
		next()
		return
	}

	const userStore = useUserStore()

	// User is logged in
	if (userStore.isLogin) {
		if (whitePathList.includes(to.path)) return next('/')
		if (!userStore.isAdmin && !isUserAllowedPath(to.path)) return next('/overview')
		return next()
	} else {
		if (whitePathList.includes(to.path)) return next()
		return next('/login')
	}
})

router.afterEach(() => {
	loadingBar.finish()
})

export default router
