<template>
	<view id="my">
		<my-login v-if="!token"></my-login>
		<my-user v-else></my-user>
	</view>
</template>

<script>
	import tabbarBadge from '@/mixins/tabbar_badge.js'
	import {
		mapState
	} from 'vuex'
	export default {
		mixins: [tabbarBadge],
		data: () => ({}),
		methods: {},
		computed: {
			...mapState('User', ['token'])
		},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	#my {
		position: relative;
	}
</style>
