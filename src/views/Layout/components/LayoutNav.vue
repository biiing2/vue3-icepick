<script setup>
import { useUserStore } from '@/stores/userStore';
import {useRouter} from 'vue-router'

const userStore = useUserStore()
const router = useRouter()

const confirm = ()=> {
  //清除用户信息
  userStore.clearUserInfo()
  //跳转
  router.push('/login')
}
</script>

<template>
  <nav class="app-topnav">
    <div class="container">
      <ul>
        <template v-if="userStore.userInfo.token">
          <li><a href="javascript:;"><i class="iconfont icon-yonghu"></i>{{userStore.userInfo.account}}</a></li>
          <li>
            <el-popconfirm @confirm="confirm" title="确认退出吗?" confirm-button-text="确认" cancel-button-text="取消">
              <template #reference>
                <a href="javascript:;">退出登录</a>
              </template>
            </el-popconfirm>
          </li>
          <li><a href="javascript:;" @click="router.push('/member/order')">我的订单</a></li>
          <li><a href="javascript:;" @click="router.push('/member/user')">会员中心</a></li>
        </template>
        <template v-else>
          <li><a href="javascript:;" @click="$router.push('/login')">请先登录</a></li>
          <li><a href="javascript:;">帮助中心</a></li>
          <li><a href="javascript:;">关于我们</a></li>
        </template>
      </ul>
    </div>
  </nav>
</template>


<style scoped lang="scss">
.app-topnav {
  background: #333;
  ul {
      display: flex;
      height: 53px;
      justify-content: flex-end;
      align-items: center;
      li {
        a {
          padding: 0 15px;
          color: #cdcdcd;
          line-height: 1;
          display: inline-block;

          i {
            font-size:14px;
            margin-right: 2px;
          }
          //& 表示父亲 即a：hover  鼠标经过a颜色变化
          &:hover {
          color: $xtxColor;
          }
        }
       //第一个li不会有左边框 第一个li之后的所有同级li都有左边框
        ~li {
          a {
            border-left: 2px solid #666;
          }
        }
      }
  }
}

</style>