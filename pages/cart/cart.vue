<template>
	<view id="cart">
		<my-address class="address"></my-address>
		<view class="shop">
			<radio color="#c00000" disabled></radio>
			<uni-icons size="17" type="shop"></uni-icons>
			<text class="text">积点商城专营店</text>
			<uni-icons size="17" type="arrowright"></uni-icons>
		</view>
		<view class="empty" v-if="cart.length==0">
			<uni-icons size="90" type="cart-filled"></uni-icons>
			<text class="text">您的购物车没有商品!</text>
		</view>
		<uni-swipe-action v-else>
			<uni-swipe-action-item v-for="item in cart" :key="item.goods_id" :right-options="options"
				@click="swipeActClick($event,item.goods_id)">
				<my-goods :item="item" @radioChange="cartStated" @numboxChange="cartCounted" radioable numboxable>
				</my-goods>
			</uni-swipe-action-item>
		</uni-swipe-action>
		<my-settle class="settle"></my-settle>
	</view>
</template>

<script>
	import tabbarBadge from '@/mixins/tabbar_badge.js'
	import {
		mapState,
		mapMutations
	} from 'vuex'
	export default {
		mixins: [tabbarBadge],
		data: () => ({
			options: [{
				text: '收藏',
				style: {
					backgroundColor: '#ffa200'
				}
			}, {
				text: '删除',
				style: {
					backgroundColor: '#ff0000'
				}
			}]
		}),
		methods: {
			...mapMutations('Cart', ['delInCart', 'cartStated', 'cartCounted']),
			swipeActClick(e, id) {
				if (e.index === 1) {
					this.delInCart(id)
				}
			}
		},
		computed: {
			...mapState('Cart', ['cart'])
		},
		onLoad: function(options) {}
	}
</script>

<style lang="scss">
	#cart {
		position: relative;
		padding-bottom: 50px;

		.address {
			position: sticky;
			top: 0;
			left: 0;
			z-index: 999;
		}

		.settle {
			position: fixed;
			left: auto;
			bottom: var(--window-bottom);
			z-index: 999;
			width: 100%;
			max-width: 540px;
		}

		.shop {
			display: flex;
			align-items: center;
			font-size: 26upx;
			height: 80upx;
			padding: 0 5px;
			border-bottom: 2upx solid #efefef;

			.text {
				padding: 0 10px;
			}
		}

		.empty {
			display: flex;
			flex-direction: column;
			align-items: center;

			.uni-icons {
				display: block;
				padding: 30upx 0;
			}

			.text {
				color: #333333;
				font-size: 24upx;
			}
		}
	}
</style>
