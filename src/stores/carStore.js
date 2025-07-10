import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cart',()=>{
    const carList = ref([])
    const addCart = (goods)=> {
        const item = carList.value.find((item)=>goods.skuId === item.skuId)
        if(item){
            item.count += goods.count
        }else{
            carList.value.push(goods)
        }
    }
    return{
        carList,
        addCart
    }
},{
    persist:true,
})