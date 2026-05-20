<template>
	<div class="p-20px">
		<div class="flex justify-between items-center mb-20px">
			<n-breadcrumb>
				<n-breadcrumb-item>
					<router-link to="/send">{{ $t('api.title') }}</router-link>
				</n-breadcrumb-item>
				<n-breadcrumb-item>{{ $t('api.tracking.title') }}</n-breadcrumb-item>
				<n-breadcrumb-item>
					<n-ellipsis style="max-width: 300px">
						<span class="font-bold text-basic">{{ apiName || '--' }}</span>
					</n-ellipsis>
				</n-breadcrumb-item>
			</n-breadcrumb>
		</div>

		<n-card>
			<div class="flex items-center gap-12px mb-16px">
				<n-select
					v-model:value="filterStatus"
					:options="statusOptions"
					style="width: 160px"
					@update:value="handleFilterChange" />
				<n-input
					v-model:value="searchEmail"
					:placeholder="$t('api.tracking.searchPlaceholder')"
					clearable
					style="width: 260px"
					@keyup.enter="handleFilterChange"
					@clear="handleFilterChange" />
				<n-button type="primary" @click="handleFilterChange">
					{{ $t('common.actions.search') }}
				</n-button>
			</div>

			<n-data-table
				:loading="loading"
				:columns="columns"
				:data="tableList"
				:row-key="(row: TrackingItem) => row.message_id">
				<template #empty>
					<n-empty :description="$t('api.tracking.noData')" />
				</template>
			</n-data-table>

			<div class="flex justify-end mt-16px">
				<n-pagination
					v-model:page="page"
					v-model:page-size="pageSize"
					:item-count="total"
					show-size-picker
					:page-sizes="[10, 20, 50]"
					@update:page="fetchData"
					@update:page-size="handlePageSizeChange" />
			</div>
		</n-card>
	</div>
</template>

<script lang="tsx" setup>
import { NTag } from 'naive-ui'
import type { DataTableColumns } from 'naive-ui'
import { formatTime } from '@/utils'
import { getApiList, getApiRecipientTracking } from '@/api/modules/api'
import { isObject, isArray } from '@/utils'

const route = useRoute()
const { t } = useI18n()

const apiId = computed(() => Number(route.params.id) || 0)

const apiName = ref('')
const loading = ref(false)
const tableList = ref<TrackingItem[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(20)
const filterStatus = ref('all')
const searchEmail = ref('')

interface TrackingItem {
	recipient: string
	message_id: string
	sent_time: number
	is_opened: boolean
	first_open_time: number
	open_count: number
	is_clicked: boolean
	first_click_time: number
	click_count: number
}

const statusOptions = computed(() => [
	{ label: t('api.tracking.statusAll'), value: 'all' },
	{ label: t('api.tracking.statusOpened'), value: 'opened' },
	{ label: t('api.tracking.statusClicked'), value: 'clicked' },
	{ label: t('api.tracking.statusUnopened'), value: 'unopened' },
])

const columns = computed<DataTableColumns<TrackingItem>>(() => [
	{
		key: 'recipient',
		title: t('api.tracking.columns.recipient'),
		minWidth: 200,
		ellipsis: { tooltip: true },
	},
	{
		key: 'sent_time',
		title: t('api.tracking.columns.sentTime'),
		width: 170,
		render: row => formatTime(row.sent_time),
	},
	{
		key: 'is_opened',
		title: t('api.tracking.columns.opened'),
		width: 120,
		render: row => (
			<NTag size="small" bordered={false} type={row.is_opened ? 'success' : 'default'}>
				{row.is_opened
					? `${t('api.tracking.yes')} (${row.open_count})`
					: t('api.tracking.no')}
			</NTag>
		),
	},
	{
		key: 'first_open_time',
		title: t('api.tracking.columns.openTime'),
		width: 170,
		render: row => (row.first_open_time ? formatTime(row.first_open_time) : '--'),
	},
	{
		key: 'is_clicked',
		title: t('api.tracking.columns.clicked'),
		width: 120,
		render: row => (
			<NTag size="small" bordered={false} type={row.is_clicked ? 'info' : 'default'}>
				{row.is_clicked
					? `${t('api.tracking.yes')} (${row.click_count})`
					: t('api.tracking.no')}
			</NTag>
		),
	},
	{
		key: 'first_click_time',
		title: t('api.tracking.columns.clickTime'),
		width: 170,
		render: row => (row.first_click_time ? formatTime(row.first_click_time) : '--'),
	},
])

async function fetchData() {
	loading.value = true
	try {
		const res = await getApiRecipientTracking({
			api_id: apiId.value,
			status: filterStatus.value,
			recipient: searchEmail.value,
			page: page.value,
			page_size: pageSize.value,
		})
		if (isObject<{ list: TrackingItem[]; total: number }>(res)) {
			tableList.value = isArray(res.list) ? res.list : []
			total.value = res.total || 0
		}
	} finally {
		loading.value = false
	}
}

function handleFilterChange() {
	page.value = 1
	fetchData()
}

function handlePageSizeChange() {
	page.value = 1
	fetchData()
}

async function getApiName() {
	const now = Math.floor(Date.now() / 1000)
	const res = await getApiList({
		page: 1,
		page_size: 100,
		keyword: '',
		active: -1,
		start_time: 0,
		end_time: now,
	})
	if (isObject<{ list: Array<{ id: number; api_name: string }> }>(res) && isArray(res.list)) {
		const found = res.list.find(item => item.id === apiId.value)
		if (found) {
			apiName.value = found.api_name
		}
	}
}

getApiName()
fetchData()
</script>
