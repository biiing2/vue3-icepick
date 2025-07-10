<script setup>
import { useCartStore } from '@/stores/carStore'

const cartStore = useCartStore()
</script>

<template>
  <div class="cart-page">
    <div class="container">
      <h1>购物车</h1>
      <div v-if="cartStore.carList.length === 0" class="empty-cart">
        <p>购物车是空的，快去添加商品吧！</p>
        <router-link to="/" class="btn">去购物</router-link>
      </div>
      <div v-else class="cart-list">
        <div v-for="item in cartStore.carList" :key="item.skuId" class="cart-item">
          <img :src="item.picture" :alt="item.name">
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p>{{ item.attrsText }}</p>
            <p class="price">¥{{ item.price }}</p>
            <p>数量: {{ item.count }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.cart-page {
  padding: 20px;
  
  .empty-cart {
    text-align: center;
    padding: 50px;
    
    .btn {
      display: inline-block;
      padding: 10px 20px;
      background: $xtxColor;
      color: white;
      text-decoration: none;
      border-radius: 4px;
    }
  }
  
  .cart-list {
    .cart-item {
      display: flex;
      padding: 20px;
      border-bottom: 1px solid #eee;
      
      img {
        width: 100px;
        height: 100px;
        object-fit: cover;
        margin-right: 20px;
      }
      
      .item-info {
        flex: 1;
        
        h3 {
          margin: 0 0 10px 0;
        }
        
        .price {
          color: $priceColor;
          font-size: 18px;
          font-weight: bold;
        }
      }
    }
  }
}
</style> 