<template>
	<view class="my-address">
		<view class="choose" v-if="JSON.stringify(address)=='{}'">
			<button type="primary" size="mini" @click="chooseClick">请选择收获地址+</button>
		</view>
		<view class="address" @click="chooseClick" v-else>
			<view class="addr-item-1">
				<text v-text="'收货人：'+address.userName"></text>
				<view>
					<text v-text="'电话：'+address.telNumber"></text>
					<uni-icons size="13" type="arrowright"></uni-icons>
				</view>
			</view>
			<view class="addr-item-2">
				<text>收货地址：</text>
				<text v-text="addrInfo"></text>
			</view>
		</view>
		<image src="/static/img/cart_border@2x.png" mode="aspectFill" lazy-load webp></image>
	</view>
</template>

<script>
	import {
		mapState,
		mapGetters,
		mapMutations
	} from 'vuex'
	export default {
		data: () => ({}),
		methods: {
			...mapMutations('User', ['updateAddr']),
			async chooseClick() {
				// #ifndef MP
				uni.showModal({
					title: '提示',
					content: '请在小程序载体打开链接'
				})
				// #endif
				// #ifdef MP
				const [error, data] = await uni.chooseAddress().catch(err => err)
				console.log(error, data)
				if (data && data.errMsg === 'chooseAddress:ok') {
					this.updateAddr(data)
				}
				if (error && (error.errMsg === 'chooseAddress:fail auth deny' || error.errMsg ===
						'chooseAddress:fail authorize no response')) {
					this.reauth()
				}
				// #endif
			},
			reauth() {
				uni.showModal({
					title: '提示',
					content: '检测到您没打开地址权限,是否打开设置?',
					success(data1) {
						if (data1.confirm) {
							uni.openSetting({
								success(data2) {
									if (data2.authSetting['scope.address']) {
										uni.showToast({
											title: '授权成功',
											icon: 'none'
										})
									}
									if (!data2.authSetting['scope.address']) {
										uni.showToast({
											title: '授权失败',
											icon: 'none'
										})
									}
								}
							})
						}
					}
				})
			}
		},
		computed: {
			...mapState('User', ['address']),
			...mapGetters('User', ['addrInfo'])
		},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	.my-address {
		position: relative;
		background: #ffffff;
		height: 190upx;

		image {
			vertical-align: top;
			width: 100%;
			height: 10upx;
		}

		.choose {
			text-align: center;
			padding-top: calc(90upx - 15px);
			height: calc(90upx + 15px);
		}

		.address {
			display: flex;
			flex-direction: column;
			font-size: 24upx;
			height: 180upx;
			padding: 0 5px;

			.addr-item-1 {
				flex: 1;
				display: flex;
				align-items: center;
				justify-content: space-between;
				overflow: hidden;
				white-space: nowrap;

				.uni-icons {
					padding-left: 5px;
				}
			}

			.addr-item-2 {
				flex: 1;
				display: flex;
				align-items: center;
				overflow: hidden;
				word-break: break-word;

				text:first-child {
					white-space: nowrap;
				}
			}
		}
	}
</style>
