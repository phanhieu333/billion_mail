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
			<bt-time-range v-model:value="dateRange" default-type="last7days" @change="fetchTrackingStats">
			</bt-time-range>
		</div>

		<div class="metrics-cards">
			<metric-card
				v-for="(item, key) in trackingStats"
				:key="key"
				:title="item.label"
				:value="item.value"
				:unit="item.unit">
			</metric-card>
		</div>

	<div class="rate-charts-card">
		<n-card :title="$t('overview.rate.openRate')">
			<line-chart
				chart-color="#1a519b"
				:date-type="openRate.column_type"
				:chart-name="$t('overview.rate.openRate')"
				:chart-data="openRateData">
			</line-chart>
		</n-card>
		<n-card :title="$t('overview.rate.clickRate')">
			<line-chart
				chart-color="#1a519b"
				:date-type="clickRate.column_type"
				:chart-name="$t('overview.rate.clickRate')"
				:chart-data="clickRateData">
			</line-chart>
		</n-card>
		<n-card :title="$t('overview.unsubscribed')">
			<line-chart
				chart-color="#f0a020"
				:date-type="unsubscribeChart.column_type"
				:chart-name="$t('overview.unsubscribed')"
				:chart-data="unsubscribeChartData"
				y-axis-name="">
			</line-chart>
		</n-card>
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
import { formatTime, getDayTimeRange, isArray, isObject } from '@/utils'
import { getTaskDetails, getTaskOverview, getTaskRecipientTracking } from '@/api/modules/market/task'
import type { MailOverview, RateData, UnsubscribeRateData } from '@/views/overview/types'

import MetricCard from '@/views/overview/components/MetricCard.vue'
import LineChart from '@/views/overview/components/LineChart.vue'

const route = useRoute()
const { t } = useI18n()

const id = computed(() => Number(route.params.id) || 0)

const subject = ref('')
const dateRange = ref(getDayTimeRange())
const loading = ref(false)
const tableList = ref<TrackingItem[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = ref(20)
const filterStatus = ref('all')
const searchEmail = ref('')

const trackingStats = reactive<RateData>({
	opened: { label: t('overview.opened'), value: 0, unit: '' },
	clicked: { label: t('overview.clicked'), value: 0, unit: '' },
	open_rate: { label: t('overview.rate.openRate'), value: 0, unit: '%' },
	click_rate: { label: t('overview.rate.clickRate'), value: 0, unit: '%' },
	unsubscribed: { label: t('overview.unsubscribed'), value: 0, unit: '' },
	unsubscribe_rate: { label: t('overview.rate.unsubscribeRate'), value: 0, unit: '%' },
})

const openRate = ref<MailOverview['open_rate_chart']>({
	column_type: 'hourly',
	data: [],
})

const clickRate = ref<MailOverview['click_rate_chart']>({
	column_type: 'hourly',
	data: [],
})

const unsubscribeChart = ref<MailOverview['unsubscribe_rate_chart']>({
	column_type: 'hourly',
	data: [],
})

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
	is_unsubscribed: boolean
	unsubscribe_time: number
}

const statusOptions = computed(() => [
	{ label: t('market.task.tracking.statusAll'), value: 'all' },
	{ label: t('market.task.tracking.statusOpened'), value: 'opened' },
	{ label: t('market.task.tracking.statusClicked'), value: 'clicked' },
	{ label: t('market.task.tracking.statusUnopened'), value: 'unopened' },
	{ label: t('market.task.tracking.statusUnsubscribed'), value: 'unsubscribed' },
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
	{
		key: 'is_unsubscribed',
		title: t('market.task.tracking.columns.unsubscribed'),
		width: 130,
		render: row => (
			<NTag size="small" bordered={false} type={row.is_unsubscribed ? 'warning' : 'default'}>
				{row.is_unsubscribed ? t('market.task.tracking.yes') : t('market.task.tracking.no')}
			</NTag>
		),
	},
	{
		key: 'unsubscribe_time',
		title: t('market.task.tracking.columns.unsubscribeTime'),
		width: 170,
		render: row => (row.unsubscribe_time ? formatTime(row.unsubscribe_time * 1000) : '--'),
	},
])

const getChartTime = (type: string, x: number) => {
	let date = new Date()
	let format = ''
	if (type === 'hourly') {
		date.setMinutes(0)
		date.setSeconds(0)
		date.setHours(x)
		format = 'yyyy-MM-dd HH:mm'
	} else if (type === 'daily') {
		date = new Date(x * 1000)
		format = 'yyyy-MM-dd'
	}
	return formatTime(date, format)
}

const openRateData = computed(() => {
	return openRate.value.data.map(item => {
		return [getChartTime(openRate.value.column_type, item.x), item.open_rate] as [string, number]
	})
})

const clickRateData = computed(() => {
	return clickRate.value.data.map(item => {
		return [getChartTime(clickRate.value.column_type, item.x), item.click_rate] as [string, number]
	})
})

const unsubscribeChartData = computed(() => {
	return unsubscribeChart.value.data.map((item: UnsubscribeRateData) => {
		return [getChartTime(unsubscribeChart.value.column_type, item.x), item.unsubscribe_count] as [string, number]
	})
})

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

async function fetchTrackingStats() {
	const res = await getTaskOverview({
		task_id: id.value,
		start_time: Math.floor(dateRange.value[0] / 1000),
		end_time: Math.floor(dateRange.value[1] / 1000),
	})

	if (isObject<MailOverview>(res)) {
		trackingStats.opened.value = res.dashboard.opened
		trackingStats.clicked.value = res.dashboard.clicked
		trackingStats.open_rate.value = res.dashboard.open_rate
		trackingStats.click_rate.value = res.dashboard.click_rate
		trackingStats.unsubscribed.value = res.dashboard.unsubscribed ?? 0
		trackingStats.unsubscribe_rate.value = res.dashboard.unsubscribe_rate ?? 0
		openRate.value = res.open_rate_chart
		clickRate.value = res.click_rate_chart
		unsubscribeChart.value = res.unsubscribe_rate_chart
	}
}

async function getDetails() {
	const res = await getTaskDetails({ id: id.value })
	if (isObject<{ subject: string }>(res)) {
		subject.value = res.subject
	}
}

getDetails()
fetchTrackingStats()
fetchData()
</script>

<style lang="scss" scoped>
.metrics-cards {
	display: flex;
	justify-content: space-between;
	gap: 20px;
	margin-bottom: 20px;
}

.rate-charts-card {
	display: flex;
	gap: 20px;
	margin-bottom: 20px;

	:deep(.n-card) {
		flex: 1;
	}
}
</style>
