import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from './userStore'
import { insertCartAPI, findNewCartListAPI, delCartAPI } from '@/apis/cart'
import { calendarEmits } from 'element-plus'

export const useCartStore = defineStore('cart', () => {
    const userStore = useUserStore()
    const isLogin = computed(() => userStore.userInfo.token)
    const cartList = ref([])

    //获取最新购物车列表action
    const updateNewList = async () => {
        // 获取购物车列表
        const res = await findNewCartListAPI()
        //覆盖旧列表
        cartList.value = res.result
    }

    //添加进购物车
    const addCart = async (goods) => {
        const { skuId, count } = goods
        if (isLogin.value) { //用户已登录 用户购物车
            //加入购物车
            await insertCartAPI({ skuId, count })
            updateNewList()
        } else { //用户没登陆 本地购物车
            const item = cartList.value.find((item) => goods.skuId === item.skuId)
            if (item) {
                item.count = goods.count // 只设置为当前选的数量
            } else {
                cartList.value.push({ ...goods, selected: true })
            }
        }

    }

    //删除购物车的商品
    const delCart = async (skuId) => {
        if (isLogin.value) {
            //删除
            await delCartAPI([skuId])
            updateNewList()
        } else {
            const idx = cartList.value.findIndex((item) => skuId === item.skuId) //在购物车列表（cartList.value）中查找第一个 skuId 等于传入参数 skuId 的商品项，并返回它的索引
            cartList.value.splice(idx, 1)  //1代表这个索引的那个商品元素
        }
    }

    //清楚购物车 退出登录时
    const clearCart = ()=> {
        cartList.value = []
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
    const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
    const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))

    //全选功能
    const isAll = computed(() => cartList.value.every((item) => item.selected))
    const allCheck = (selected) => {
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
        clearCart,
        singleCheck,
        updateNewList,
    }
}, {
    persist: true,
})