import { componentPlugin } from '@/components'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
    const cartList = ref([])
    //添加进购物车
    const addCart = (goods) => {
        const item = cartList.value.find((item) => goods.skuId === item.skuId)
        if (item) {
            item.count += goods.count
        } else {
            cartList.value.push(goods)
        }
    }
    //删除购物车的商品
    const delCart = (skuId) => {
        const idx = cartList.value.findIndex((item) => skuId === item.skuId) //在购物车列表（cartList.value）中查找第一个 skuId 等于传入参数 skuId 的商品项，并返回它的索引
        cartList.value.splice(idx, 1)  //1代表这个索引的那个商品元素
    }

    //单选功能
    const singleCheck = (skuId, selected) => {
        const item = cartList.value.find((item) => item.skuId === skuId)
        if (item) {
            item.selected = selected
        }
    }
    //计算属性
    const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))  //a就是sum c是新商品
    const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))  //a就是sum 
    const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count,0))
    const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a,c)=>a+c.count*c.price,0))

    //全选功能
    const isAll = computed(() => cartList.value.every((item)=>item.selected))
    const allCheck = (selected)=>{
        cartList.value.forEach(item => item.selected = selected)
    }
    return {
        cartList,
        addCart,
        allCount,
        allPrice,
        selectedCount,
        selectedPrice,
        isAll,
        allCheck,
        delCart,
        singleCheck,
    }
}, {
    persist: true,
})