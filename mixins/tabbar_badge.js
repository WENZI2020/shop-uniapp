import {
	mapGetters
} from 'vuex'
const mixins = {
	data: () => ({}),
	methods: {},
	computed: {
		...mapGetters('Cart', ['cartTotal'])
	},
	watch: {
		cartTotal(newVal, oldVal) {
			uni.setTabBarBadge({
				index: 2,
				text: this.cartTotal.toString()
			})
		}
	},
	onLoad: function(options) {},
	onShow: function() {
		uni.setTabBarBadge({
			index: 2,
			text: this.cartTotal.toString()
		})
	}
}
export default mixins
