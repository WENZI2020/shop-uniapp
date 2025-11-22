<template>
	<view class="my-settle">
		<view class="orders">
			<label @click="setAllStated(cartTotal!=checkTotal)">
				<radio color="#c00000" :checked="cartTotal==checkTotal"></radio>
				<text>全选</text>
			</label>
			<view class="amount">合计:<text v-text="'￥'+checkAmount"></text></view>
			<view class="submit" v-text="'提交订单('+checkTotal+')'" @click="settleClick"></view>
		</view>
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
			timer: null,
			seconds: 3
		}),
		methods: {
			...mapMutations('User', ['updateRedir']),
			...mapMutations('Cart', ['setAllStated']),
			settleClick() {
				if (!this.checkTotal) {
					uni.showToast({
						title: '未选择商品',
						icon: 'none'
					})
				} else if (!this.token) {
					this.timer = setInterval(() => {
						if (this.seconds <= 0) {
							this.seconds = 3
							clearInterval(this.timer)
							uni.switchTab({
								url: '/pages/my/my',
								success: () => {
									this.updateRedir({
										openType: 'switchTab',
										url: '/pages/cart/cart',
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
		},
		computed: {
			...mapState('User', ['token']),
			...mapGetters('User', ['addrInfo']),
			...mapGetters('Cart', ['cartTotal', 'checkTotal', 'checkAmount'])
		},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	.my-settle {
		position: relative;
		background: #ffffff;
		height: 50px;
		border-top: 2upx solid #f0f0f0;

		.orders {
			display: flex;
			align-items: center;
			justify-content: space-between;
			font-size: 26upx;
			height: inherit;
			padding: 0 5px;

			label {
				flex: 1;
				display: flex;
				align-items: center;
			}

			.amount {
				display: flex;
				align-items: center;

				text {
					color: #c00000;
					font-size: 36upx;
				}
			}

			.submit {
				color: #ffffff;
				background: #c00000;
				text-align: center;
				cursor: pointer;
				width: 200upx;
				height: 40px;
				line-height: 40px;
				padding: 0 10px;
				margin-left: 10px;
				border-radius: 100px;

			}
		}
	}
</style>
