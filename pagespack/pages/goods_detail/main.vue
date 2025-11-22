<template>
	<view id="goods_detail">
		<uni-segmented-control styleType="text" activeColor="#c00000" @clickItem="tabsClickI" :current="current"
			:values="goods_title">
		</uni-segmented-control>
		<swiper class="swiper" indicator-dots autoplay circular :style="'height:'+uheight+'px'">
			<swiper-item v-for="(v,i) in goods_info.pics" :key="v.pics_id">
				<view @click="swiperClick(i)">
					<image :src="v.pics_big||v.pics_big_url" @load="imgLoad" mode="widthFix" lazy-load webp></image>
				</view>
			</swiper-item>
		</swiper>
		<view class="main">
			<view class="main-item-1">￥{{(goods_info.goods_price||0)|toFixed}}</view>
			<view class="main-item-2">
				<text v-text="goods_info.goods_name"></text>
				<view @click="setCollect">
					<uni-icons size="17" :type="isCollect?'star-filled':'star'" :color="isCollect?'#0000c0':'#888'">
					</uni-icons>
					<text :style="isCollect?'color:#0000c0':'color:#888'">收藏</text>
				</view>
			</view>
			<view class="main-item-3">
				<text>快递 : 免运费</text>
				<text v-text="goods_info.is_promote?'促销':'非促销'" class="center"></text>
				<text v-text="(goods_info.hot_mumber||0)+'人付款'"></text>
			</view>
		</view>
		<uni-list>
			<uni-list-item title="上架" :rightText="goods_info.add_time+''|toFormat" clickable link></uni-list-item>
			<uni-list-item title="上新" :rightText="goods_info.upd_time+''|toFormat" clickable link></uni-list-item>
			<uni-list-item title="数量" :rightText="goods_info.goods_number+''||'0'" clickable link></uni-list-item>
			<uni-list-item title="重量" :rightText="goods_info.goods_weight+''||'0'" clickable link></uni-list-item>
			<uni-list-item class="list" title="评价" rightText="查看全部" clickable link></uni-list-item>
		</uni-list>
		<view class="more">
			<text space="emsp">——— 详情 ———</text>
			<rich-text class="rich-text" :nodes="goods_info.goods_introduce"></rich-text>
		</view>
		<uni-goods-nav fill :options="options" @click="navClick" @buttonClick="navBtnClick"></uni-goods-nav>
	</view>
</template>

<script>
	import {
		mapState,
		mapGetters,
		mapMutations
	} from 'vuex'
	export default {
		data: () => ({
			uid: 1,
			timer: null,
			seconds: 3,
			uheight: 0,
			utop: 0,
			utop1: 0,
			current: 0,
			isCollect: false,
			goods_title: ['商品', '详情', '评价'],
			goods_info: {},
			options: [{
				icon: 'shop',
				text: '店铺',
				info: 0
			}, {
				icon: 'cart',
				text: '购物车',
				info: 0
			}]
		}),
		methods: {
			...mapMutations('User', ['updateRedir']),
			...mapMutations('Cart', ['addToCart']),
			async getGoodsDetail(id) {
				const {
					data
				} = await uni.$http.get('goods/detail', {
					goods_id: id
				})
				console.log(data)
				if (data.meta.status === 200) {
					data.message.goods_introduce = data.message.goods_introduce.replace(/<img/g,
						'<img style="display:block"').replace(/<br>/g, '').replace(/\.webp/g, '.jpg')
					this.goods_info = data.message
				}
				uni.showToast({
					title: data.meta.msg,
					icon: 'none'
				})
			},
			imgLoad(e) {
				uni.createSelectorQuery().select('.swiper').boundingClientRect((rect) => {
					var uheight = rect.width * e.detail.height / e.detail.width
					this.uheight < uheight ? this.uheight = uheight : ''
				}).exec()
			},
			swiperClick(i) {
				uni.previewImage({
					current: i,
					loop: true,
					indicator: 'number',
					urls: this.goods_info.pics.map((item) => {
						return item.pics_big_url
					})
				})
			},
			tabsClickI(e) {
				if (e.currentIndex === 0) {
					uni.pageScrollTo({
						scrollTop: 0
					})
				} else if (e.currentIndex === 1) {
					uni.pageScrollTo({
						scrollTop: this.utop
					})
				} else if (e.currentIndex === 2) {
					uni.pageScrollTo({
						scrollTop: this.utop1
					})
				}
			},
			setCollect() {
				if (!this.token) {
					uni.showToast({
						title: '未注册登录',
						icon: 'none'
					})
				} else {
					this.isCollect = !this.isCollect
				}
			},
			navClick(e) {
				if (e.index === 1) {
					uni.switchTab({
						url: '/pages/cart/cart'
					})
				}
			},
			navBtnClick(e) {
				if (e.index === 0) {
					this.addToCart({
						goods_id: this.goods_info.goods_id,
						goods_count: 1,
						goods_name: this.goods_info.goods_name,
						goods_price: this.goods_info.goods_price,
						goods_small_logo: this.goods_info.goods_small_logo,
						goods_state: true
					})
				} else if (e.index === 1) {
					if (!this.token) {
						this.timer = setInterval(() => {
							if (this.seconds <= 0) {
								this.seconds = 3
								clearInterval(this.timer)
								uni.switchTab({
									url: '/pages/my/my',
									success: () => {
										this.updateRedir({
											openType: 'navigateTo',
											url: '/pagespack/pages/goods_detail/main?goods_id=' +
												this.uid,
											delta: null
										})
									}
								})
								return
							}
							uni.showToast({
								title: '未注册登录,' + this.seconds + 's后前往登录',
								mask: true,
								icon: 'none'
							})
							this.seconds -= 1
						}, 1000)
					} else {
						uni.showToast({
							title: '请等待付款',
							icon: 'none'
						})
					}
				}
			}
		},
		computed: {
			...mapState('User', ['token']),
			...mapGetters('Cart', ['cartTotal'])
		},
		filters: {
			toFixed(num) {
				return Number(num).toFixed(2)
			},
			toFormat(date) {
				return (new Date(date - 0)).toDateString()
			}
		},
		watch: {
			cartTotal: {
				immediate: true,
				handler(newVal, oldVal) {
					this.options[1].info = newVal
				}
			}
		},
		onLoad: function(options) {
			this.uid = options.goods_id
			this.getGoodsDetail(options.goods_id)
		},
		onPageScroll: function(e) {
			if (e.scrollTop < this.utop) {
				this.current = 0
			} else if (e.scrollTop >= this.utop) {
				this.current = 1
			}
		},
		onShareAppMessage: function() {
			return {
				title: '积点商城',
				path: '/pagespack/pages/goods_detail/main?goods_id=' + this.uid
			}
		},
		mounted: function() {
			uni.createSelectorQuery().select('.more').boundingClientRect((rect) => {
				this.utop = rect.width + rect.top
			}).exec()
			uni.createSelectorQuery().select('.list').boundingClientRect((rect) => {
				this.utop1 = rect.width + rect.top
			}).exec()
		}
	}
</script>

<style lang="scss">
	#goods_detail {
		position: relative;
		padding-bottom: 50px;

		image {
			width: 100%
		}

		.segmented-control {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
			height: 86upx;
			padding: 0 10px;
			background: #ffffff;
		}

		.uni-goods-nav {
			position: fixed;
			left: auto;
			bottom: 0;
			z-index: 999;
			width: 100%;
			max-width: 540px;
		}

		.main {
			padding: 10px;

			.main-item-1 {
				font-size: 36upx;
				color: #c00000;
				padding: 20upx 0;
			}

			.main-item-2 {
				display: flex;
				justify-content: space-between;
				font-size: 26upx;

				view {
					display: flex;
					flex-direction: column;
					align-items: center;
					justify-content: center;
					font-size: 24upx;
					width: 240upx;
					margin-left: 10px;
					border-left: 2upx solid #efefef;
				}
			}

			.main-item-3 {
				display: flex;
				font-size: 24upx;
				justify-content: space-between;
				position: relative;
				color: #444444;
				padding: 20upx 0;

				.center {
					text-align: center;
					position: absolute;
					left: 0;
					right: 0;
					top: 20upx;
				}
			}
		}

		.more {
			background: #f7f7f7;

			text {
				display: block;
				font-size: 24upx;
				text-align: center;
				color: #444444;
				padding: calc(20upx + 10px) 0;
			}

			.rich-text {
				border-top: 1px solid #c8c7cc;
				border-bottom: 1px solid #c8c7cc;
			}
		}
	}
</style>
