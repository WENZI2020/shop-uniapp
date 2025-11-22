<template>
	<view id="goods_list">
		<my-search class="search" bgcolor="#f8f8f8" @click="searchClick"></my-search>
		<view v-for="item in goodsList" :key="item.goods_id">
			<my-goods :item="item" @click="goodsClick(item.goods_id)"></my-goods>
		</view>
		<uni-load-more :status="status" :iconSize="17"></uni-load-more>
	</view>
</template>

<script>
	export default {
		data: () => ({
			queryInfo: {
				query: '',
				cid: null,
				pagenum: 1,
				pagesize: 10
			},
			total: 0,
			goodsList: [],
			status: 'more',
			isLoading: false
		}),
		methods: {
			async getGoodsList(callback) {
				this.isLoading = true
				this.status = 'loading'
				uni.showNavigationBarLoading()
				const {
					data
				} = await uni.$http.get('goods/search', this.queryInfo)
				console.log(data)
				this.isLoading = false
				this.status = 'more'
				uni.hideNavigationBarLoading()
				if (data.meta.status === 200) {
					this.goodsList = [...this.goodsList, ...data.message.goods]
					this.total = data.message.total
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
				callback && callback()
			},
			searchClick() {
				uni.navigateTo({
					url: '/pagespack/pages/goods_search/main'
				})
			},
			goodsClick(id) {
				uni.navigateTo({
					url: '/pagespack/pages/goods_detail/main?goods_id=' + id
				})
			}
		},
		onLoad: function(options) {
			uni.setNavigationBarTitle({
				title: options.name ? `"${options.name}"` : options.query
			})
			this.queryInfo.cid = options.cid || ''
			this.queryInfo.query = options.query || ''
			this.getGoodsList()
		},
		onPullDownRefresh: function() {
			this.isLoading = false
			this.queryInfo.pagenum = 1
			this.total = 0
			this.goodsList = []
			this.getGoodsList(() => {
				uni.stopPullDownRefresh()
				uni.showToast({
					title: '页面刷新了'
				})
			})
		},
		onReachBottom: function() {
			if (!this.isLoading) {
				this.queryInfo.pagenum += 1
				this.getGoodsList()
			}
			if (this.total <= this.queryInfo.pagenum * this.queryInfo.pagesize) {
				this.status = 'noMore'
				uni.showToast({
					title: '页面到底了'
				})
			}
		}
	}
</script>

<style lang="scss">
	#goods_list {
		position: relative;

		.search {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
		}
	}
</style>
