import { RouteRecordRaw } from 'vue-router'
import { Layout } from '@/router/constant'

const route: RouteRecordRaw = {
	path: '/send',
	component: Layout,
	meta: { sort: 3, key: 'api', title: 'Send API', titleKey: 'layout.menu.sendApi' },
	children: [
		{
			path: '/send',
			name: 'Api',
			component: () => import('@/views/api/index.vue'),
		},
		{
			path: '/send/tracking/:id',
			name: 'ApiTracking',
			meta: { title: 'Tracking', hidden: true },
			component: () => import('@/views/api/tracking.vue'),
		},
	],
}

export default route
