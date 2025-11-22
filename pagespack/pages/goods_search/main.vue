<template>
	<view id="goods_search">
		<uni-search-bar radius="18" @input="searchInput" @confirm="searchConfirm($event)"></uni-search-bar>
		<view class="sug" v-if="searchList.length!=0">
			<view v-for="item in searchList" :key="item.goods_id" @click="searchClick(item.goods_id)">
				<text class="text" v-text="item.goods_name"></text>
				<uni-icons size="13" type="arrowright"></uni-icons>
			</view>
		</view>
		<view class="hist" v-else>
			<view class="title">
				<text>搜索历史</text>
				<uni-icons size="17" type="trash" @click="trashClick"></uni-icons>
			</view>
			<view class="content">
				<uni-tag v-for="(v,i) in histList" :key="i" @click="searchConfirm(v)" :text="v" size="small" circle>
				</uni-tag>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data: () => ({
			words: '',
			timer: null,
			searchList: [],
			histList: []
		}),
		methods: {
			async getSearchList() {
				const {
					data
				} = await uni.$http.get('goods/qsearch', {
					query: this.words
				})
				console.log(data)
				if (data.meta.status === 200) {
					this.searchList = data.message
					this.histList.unshift(this.words)
					uni.setStorageSync('history', JSON.stringify(Array.from(new Set(this.histList))))
				} else {
					this.searchList = []
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
			},
			searchInput(e) {
				clearTimeout(this.timer)
				this.timer = setTimeout(() => {
					this.words = e.trim()
					this.getSearchList()
				}, 500)
			},
			searchConfirm(e) {
				var name = typeof e === 'object' ? e.value.trim() : e
				uni.navigateTo({
					url: '/pagespack/pages/goods_list?query=' + name
				})
			},
			searchClick(id) {
				uni.navigateTo({
					url: '/pagespack/pages/goods_detail/main?goods_id=' + id
				})
			},
			trashClick() {
				this.histList = []
				uni.setStorageSync('history', '[]')
			}
		},
		onLoad: function(options) {
			this.histList = JSON.parse(uni.getStorageSync('history') ||
				'["uni-app","mini program","quick app","h5 website"]')
		}
	}
</script>

<style lang="scss">
	#goods_search {
		position: relative;

		.uni-searchbar {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
			border-bottom: 2upx solid #efefef;
			background: #ffffff;
		}

		.sug {
			padding: 0 5px;

			view {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 26upx 0;
				border-bottom: 2upx solid #efefef;

				.text {
					font-size: 24upx;
					text-overflow: ellipsis;
					white-space: nowrap;
					overflow: hidden;
					margin-right: 3px;
				}
			}
		}

		.hist {
			padding: 0 5px;

			.title {
				display: flex;
				align-items: center;
				justify-content: space-between;
				font-size: 26upx;
				height: 80upx;
				border-bottom: 2upx solid #efefef;
			}

			.content {
				display: flex;
				flex-wrap: wrap;

				.uni-tag {
					margin: 5px 5px 0 0;
				}
			}
		}
	}
</style>
