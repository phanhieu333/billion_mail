<template>
	<div class="p-20px">
		<div class="flex justify-between items-center mb-20px">
			<n-breadcrumb>
				<n-breadcrumb-item>
					<router-link to="/market/task">{{ $t('market.task.title') }}</router-link>
				</n-breadcrumb-item>
				<n-breadcrumb-item>{{ $t('market.task.tracking.title') }}</n-breadcrumb-item>
				<n-breadcrumb-item>
					<n-ellipsis style="max-width: 300px">
						<span class="font-bold text-basic">{{ subject || '--' }}</span>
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
					:placeholder="$t('market.task.tracking.searchPlaceholder')"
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
					<n-empty :description="$t('market.task.tracking.noData')" />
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
import { getTaskDetails, getTaskRecipientTracking } from '@/api/modules/market/task'
import { isObject, isArray } from '@/utils'

const route = useRoute()
const { t } = useI18n()

const id = computed(() => Number(route.params.id) || 0)

const subject = ref('')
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
	{ label: t('market.task.tracking.statusAll'), value: 'all' },
	{ label: t('market.task.tracking.statusOpened'), value: 'opened' },
	{ label: t('market.task.tracking.statusClicked'), value: 'clicked' },
	{ label: t('market.task.tracking.statusUnopened'), value: 'unopened' },
])

const columns = computed<DataTableColumns<TrackingItem>>(() => [
	{
		key: 'recipient',
		title: t('market.task.tracking.columns.recipient'),
		minWidth: 200,
		ellipsis: { tooltip: true },
	},
	{
		key: 'sent_time',
		title: t('market.task.tracking.columns.sentTime'),
		width: 170,
		render: row => formatTime(row.sent_time),
	},
	{
		key: 'is_opened',
		title: t('market.task.tracking.columns.opened'),
		width: 120,
		render: row => (
			<NTag size="small" bordered={false} type={row.is_opened ? 'success' : 'default'}>
				{row.is_opened
					? `${t('market.task.tracking.yes')} (${row.open_count})`
					: t('market.task.tracking.no')}
			</NTag>
		),
	},
	{
		key: 'first_open_time',
		title: t('market.task.tracking.columns.openTime'),
		width: 170,
		render: row => (row.first_open_time ? formatTime(row.first_open_time) : '--'),
	},
	{
		key: 'is_clicked',
		title: t('market.task.tracking.columns.clicked'),
		width: 120,
		render: row => (
			<NTag size="small" bordered={false} type={row.is_clicked ? 'info' : 'default'}>
				{row.is_clicked
					? `${t('market.task.tracking.yes')} (${row.click_count})`
					: t('market.task.tracking.no')}
			</NTag>
		),
	},
	{
		key: 'first_click_time',
		title: t('market.task.tracking.columns.clickTime'),
		width: 170,
		render: row => (row.first_click_time ? formatTime(row.first_click_time) : '--'),
	},
])

async function fetchData() {
	loading.value = true
	try {
		const res = await getTaskRecipientTracking({
			task_id: id.value,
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

async function getDetails() {
	const res = await getTaskDetails({ id: id.value })
	if (isObject<{ subject: string }>(res)) {
		subject.value = res.subject
	}
}

getDetails()
fetchData()
</script>
