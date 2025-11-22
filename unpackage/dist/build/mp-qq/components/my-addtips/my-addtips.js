(global["webpackJsonp"]=global["webpackJsonp"]||[]).push([["components/my-addtips/my-addtips"],{"592f":function(t,n,e){"use strict";(function(t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var e="SHOW_TIP",u={data:function(){return{showTip:!1}},mounted:function(){var n=this;this.showTip=!t.getStorageInfoSync().keys.includes(e),setTimeout((function(){n.showTip=!1}),1e3*this.duration)},props:{tip:{type:String,default:"点击「添加小程序」，下次访问更便捷",required:!1},duration:{type:Number,default:5,required:!1}},methods:{hideTip:function(){t.setStorageSync(e,!0),this.showTip=!1}}};n.default=u}).call(this,e("a821")["default"])},affc:function(t,n,e){"use strict";e.r(n);var u=e("f405"),i=e("c7c4");for(var r in i)"default"!==r&&function(t){e.d(n,t,(function(){return i[t]}))}(r);e("f4f2");var f,c=e("f0c5"),a=Object(c["a"])(i["default"],u["b"],u["c"],!1,null,"6cfe3ca4",null,!1,u["a"],f);n["default"]=a.exports},b86e:function(t,n,e){},c7c4:function(t,n,e){"use strict";e.r(n);var u=e("592f"),i=e.n(u);for(var r in u)"default"!==r&&function(t){e.d(n,t,(function(){return u[t]}))}(r);n["default"]=i.a},f405:function(t,n,e){"use strict";var u;e.d(n,"b",(function(){return i})),e.d(n,"c",(function(){return r})),e.d(n,"a",(function(){return u}));var i=function(){var t=this,n=t.$createElement;t._self._c},r=[]},f4f2:function(t,n,e){"use strict";var u=e("b86e"),i=e.n(u);i.a}}]);
;(global["webpackJsonp"] = global["webpackJsonp"] || []).push([
    'components/my-addtips/my-addtips-create-component',
    {
        'components/my-addtips/my-addtips-create-component':(function(module, exports, __webpack_require__){
            __webpack_require__('a821')['createComponent'](__webpack_require__("affc"))
        })
    },
    [['components/my-addtips/my-addtips-create-component']]
]);
