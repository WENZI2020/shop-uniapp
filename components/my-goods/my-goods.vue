<template>
	<view class="my-goods">
		<view class="goods" @click="$emit('click')">
			<radio v-if="radioable" color="#c00000" :checked="item.goods_state" @click="radioClick"></radio>
			<image :src="item.goods_small_logo||empty" mode="aspectFill" lazy-load webp></image>
			<view class="goods-item">
				<text v-text="item.goods_name"></text>
				<view class="params">
					<text>￥{{(item.goods_price||0)|toFixed}}</text>
					<uni-number-box v-if="numboxable" :min="1" :value="item.goods_count" class="uni-numbox"
						@change="numboxChange">
					</uni-number-box>
					<block v-else>
						<uni-tag :text="item.is_promote?'促销':'非促销'" size="small" class="first"></uni-tag>
						<uni-tag :text="(item.hot_mumber||0)+'人付款'" size="small" class="last"></uni-tag>
					</block>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			item: {
				type: Object,
				required: true
			},
			radioable: {
				type: Boolean,
				default: false
			},
			numboxable: {
				type: Boolean,
				default: false
			}
		},
		data: () => ({
			empty: 'https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg'
		}),
		methods: {
			radioClick() {
				this.$emit('radioChange', {
					goods_id: this.item.goods_id,
					goods_state: !this.item.goods_state
				})
			},
			numboxChange(value) {
				this.$emit('numboxChange', {
					goods_id: this.item.goods_id,
					goods_count: value
				})
			}
		},
		filters: {
			toFixed(num) {
				return Number(num).toFixed(2)
			}
		},
		onLoad: function(options) {
			console.log(options)
		}
	}
</script>

<style lang="scss">
	.my-goods {
		position: relative;

		.goods {
			display: flex;
			padding: 20upx 5px;
			border-bottom: 2upx solid #f0f0f0;

			radio {
				display: inline;
				line-height: 200upx;
			}

			image {
				width: 200upx;
				height: 200upx;
				background: #ffffff;
			}

			.goods-item {
				flex: 1;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				margin-left: 5px;
				font-size: 26upx;

				.params {
					position: relative;
					color: #c00000;
					white-space: nowrap;
					font-size: 32upx;

					.uni-numbox {
						position: absolute;
						bottom: 0;
						right: 0;
						z-index: 10;
					}

					.first {
						margin-left: 5px;
					}

					.last {
						float: right;
					}
				}
			}
		}
	}
</style>
