<template>
	<view id="cate">
		<my-search class="search" @click="searchClick"></my-search>
		<view class="cates">
			<scroll-view scroll-y enable-back-to-top :style="'height:'+uheight+'px'">
				<view class="view" :class="index==i?'active':''" v-for="(v,i) in cateList" :key="v.cat_id"
					@click="view1Click(i)" v-text="v.cat_name"></view>
			</scroll-view>
			<scroll-view scroll-y enable-back-to-top :style="'height:'+uheight+'px'" :scroll-top="utop">
				<view v-for="item1 in cate2List" :key="item1.cat_id">
					<view class="title" v-text="'/'+item1.cat_name+'/'"></view>
					<view class="content">
						<view v-for="item2 in item1.children" :key="item2.cat_id"
							@click="view2Click(item2.cat_id,item2.cat_name)">
							<image :src="item2.cat_icon" lazy-load webp></image>
							<text v-text="item2.cat_name"></text>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
	import tabbarBadge from '@/mixins/tabbar_badge.js'
	export default {
		mixins: [tabbarBadge],
		data: () => ({
			utop: 0,
			uheight: 0,
			index: 0,
			cateList: [],
			cate2List: []
		}),
		methods: {
			async getCateList() {
				const {
					data
				} = await uni.$http.get('categories')
				console.log(data)
				if (data.meta.status === 200) {
					this.cateList = data.message
					this.cate2List = this.cateList[0].children
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
			},
			view1Click(i) {
				this.utop = this.utop === 0 ? 0.001 : 0
				this.index = i
				this.cate2List = this.cateList[i].children
			},
			view2Click(id, name) {
				uni.navigateTo({
					url: '/pagespack/pages/goods_list?cid=' + id + '&name=' + name
				})
			},
			searchClick() {
				uni.navigateTo({
					url: '/pagespack/pages/goods_search/main'
				})
			}
		},
		onLoad: function(options) {
			this.getCateList()
		},
		mounted: function() {
			uni.createSelectorQuery().select('.search').boundingClientRect((rect) => {
				this.uheight = uni.getSystemInfoSync().windowHeight - rect.height
			}).exec()
		}
	}
</script>

<style lang="scss">
	#cate {
		position: relative;

		.cates {
			display: flex;
		}

		scroll-view:first-child {
			width: 240upx;

			.view {
				font-size: 24upx;
				text-align: center;
				line-height: 120upx;
				background: #f7f7f7;

				&.active {
					position: relative;
					background: #ffffff;

					&::before {
						content: "";
						display: block;
						position: absolute;
						width: 6upx;
						height: 60upx;
						background: #c00000;
						left: 0;
						top: 50%;
						transform: translateY(-50%);
					}
				}
			}
		}

		.title {
			font-size: 24upx;
			font-weight: 600;
			letter-spacing: 10upx;
			text-align: center;
			line-height: 120upx;
		}

		.content {
			display: flex;
			flex-wrap: wrap;

			view {
				display: flex;
				flex-direction: column;
				align-items: center;
				width: 33.333%;
				margin-bottom: 10px;
				font-size: 24upx;

				image {
					width: 120upx;
					height: 120upx;
				}
			}
		}
	}
</style>
