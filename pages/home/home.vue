<template>
	<view id="home">
		<my-search class="search" bgcolor="#333333" @click="searchClick"></my-search>
		<my-addtips />
		<swiper class="swiper" indicator-dots autoplay circular :style="'height:'+uheight+'px'">
			<swiper-item v-for="item in swiperList" :key="item.goods_id">
				<navigator :url="'/pagespack'+item.navigator_url" :open-type="item.open_type">
					<image :src="item.image_src" @load="imgLoad" mode="widthFix" lazy-load webp></image>
				</navigator>
			</swiper-item>
		</swiper>
		<view class="nav">
			<view v-for="(v,i) in navList" :key="i" @click="navClick(v.name)">
				<image :src="v.image_src" lazy-load webp></image>
			</view>
		</view>
		<view class="floor">
			<view v-for="(v,i) in floorList" :key="i">
				<image mode="widthFix" :src="v.floor_title.image_src" lazy-load webp></image>
				<view class="floor-item">
					<navigator :url="'/pagespack'+v.product_list[0].navigator_url"
						:open-type="v.product_list[0].open_type">
						<image :style="'width:'+v.product_list[0].image_width+'rpx'" :src="v.product_list[0].image_src"
							mode="widthFix" lazy-load webp></image>
					</navigator>
					<view class="floor-item-1">
						<view v-for="(v1,i1) in [[1,2],[3,4]]" :key="i1">
							<navigator v-for="(v2,i2) in v.product_list" :key="i2" v-if="i2==v1[0]|i2==v1[1]"
								:url="'/pagespack'+v2.navigator_url" :open-type="v2.open_type">
								<image :src="v2.image_src" :style="'width:'+v2.image_width+'rpx'" lazy-load webp>
								</image>
							</navigator>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import tabbarBadge from '@/mixins/tabbar_badge.js'
	export default {
		mixins: [tabbarBadge],
		data: () => ({
			uheight: 0,
			swiperList: [],
			navList: [],
			floorList: []
		}),
		methods: {
			async getSwiperList() {
				const {
					data
				} = await uni.$http.get('home/swiperdata')
				console.log(data)
				if (data.meta.status === 200) {
					this.swiperList = data.message
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
			},
			async getNavList() {
				const {
					data
				} = await uni.$http.get('home/catitems')
				console.log(data)
				if (data.meta.status === 200) {
					this.navList = data.message
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
			},
			async getFloorList() {
				const {
					data
				} = await uni.$http.get('home/floordata')
				console.log(data)
				if (data.meta.status === 200) {
					this.floorList = data.message
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
			},
			imgLoad(e) {
				uni.createSelectorQuery().select('.swiper').boundingClientRect((rect) => {
					this.uheight = rect.width * e.detail.height / e.detail.width
				}).exec()
			},
			navClick(name) {
				if (name === '分类') {
					uni.switchTab({
						url: '/pages/cate/cate'
					})
				}
			},
			searchClick() {
				uni.navigateTo({
					url: '/pagespack/pages/goods_search/main'
				})
			}
		},
		onLoad: function(options) {
			this.getSwiperList()
			this.getNavList()
			this.getFloorList()
		},
		onShareAppMessage: function() {
			return {
				title: '积点商城',
				path: '/pages/home/home'
			}
		}
	}
</script>

<style lang="scss">
	#home {
		position: relative;

		.search {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
		}

		image {
			width: 100%;
		}

		.nav {
			display: flex;
			justify-content: space-around;
			margin: 30upx 0;

			image {
				width: 128upx;
				height: 140upx;
			}
		}

		.floor {
			.floor-item {
				display: flex;
				justify-content: space-around;

				.floor-item-1 {
					display: flex;
					flex-direction: column;
					justify-content: space-between;

					navigator {
						display: inline-block;

						image {
							height: 188upx;
							padding-left: 12px;
						}
					}
				}
			}
		}
	}
</style>
