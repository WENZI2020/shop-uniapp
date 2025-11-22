export default {
	state: () => ({
		cart: JSON.parse(uni.getStorageSync('cart') || '[]')
	}),
	getters: {
		cartTotal(state) {
			var sum = 0
			state.cart.forEach((item) => {
				sum += item.goods_count
			})
			return sum
		},
		checkTotal(state) {
			return state.cart.filter((item) => {
				return item.goods_state
			}).reduce((sum, item) => {
				return sum += item.goods_count
			}, 0)
		},
		checkAmount(state) {
			return state.cart.filter((item) => {
				return item.goods_state
			}).reduce((sum, item) => {
				return sum += item.goods_count * item.goods_price
			}, 0).toFixed(2)
		}
	},
	mutations: {
		addToCart(state, goods) {
			var findRes = state.cart.find((item) => {
				return item.goods_id === goods.goods_id
			})
			if (!findRes) {
				state.cart.push(goods)
			} else {
				findRes.goods_count++
			}
			uni.setStorageSync('cart', JSON.stringify(state.cart))
		},
		delInCart(state, id) {
			var findIRes = state.cart.findIndex((item) => {
				return item.goods_id === id
			})
			if (findIRes !== -1) {
				state.cart.splice(findIRes, 1)
				uni.setStorageSync('cart', JSON.stringify(state.cart))
			}
		},
		cartStated(state, goods) {
			var findRes = state.cart.find((item) => {
				return item.goods_id === goods.goods_id
			})
			if (findRes) {
				findRes.goods_state = goods.goods_state
				uni.setStorageSync('cart', JSON.stringify(state.cart))
			}
		},
		cartCounted(state, goods) {
			var findRes = state.cart.find((item) => {
				return item.goods_id === goods.goods_id
			})
			if (findRes) {
				findRes.goods_count = goods.goods_count
				uni.setStorageSync('cart', JSON.stringify(state.cart))
			}
		},
		setAllStated(state, bool) {
			state.cart.forEach((item) => {
				item.goods_state = bool
			})
			uni.setStorageSync('cart', JSON.stringify(state.cart))
		}
	},
	actions: {},
	namespaced: true
}
