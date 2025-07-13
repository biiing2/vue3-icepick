<script setup>
import { getCheckInfoAPI , creteOrderAPI} from '@/apis/checkout';
import { addAddressAPI, deleteAddressAPI, getAddressListAPI, updateAddressAPI } from '@/apis/address';
import { onMounted, ref } from 'vue';
import {useRouter} from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus';
import { useUserStore } from '@/stores/userStore';
import { useCartStore } from '@/stores/cartStore';
import {
  provinceAndCityData,//省市二级联动数据,汉字+code
  pcTextArr,//省市联动数据，纯汉字
  regionData,//省市区数据
  pcaTextArr,//省市区联动数据，纯汉字
  codeToText,//是个大对象，属性是区域码，属性值是汉字
} from "element-china-area-data";


const userStore = useUserStore()
const checkInfo = ref({}) // 订单对象
const curAddress = ref({})   // 地址对象
const defaultAddress = ref({})
const router = useRouter()
const cartStore = useCartStore()

//创建订单
const creteOrder = async ()=> {
  const res = await creteOrderAPI({
    deliveryTimeType:1,
    payType:1,
    payChannel:1,
    buyerMessage:'',
    goods:checkInfo.value.goods.map(item=>{
      return {
        skuId:item.skuId,
        count:item.count
      }
    }),
    addressId:curAddress.value.id
  })
  const orderId = res.result.id
  router.push({
    path:'/pay',
    query:{
      id:orderId
    }
  })
  //更新购物车
    cartStore.updateNewList()
}

// 省市区级联选择器数据
const selectedOptions = ref([]) // 已选中的省市区数据
// 获取地址列表
const getAddressList = async () => {
  try {
    const res = await getAddressListAPI()
    console.log('地址列表接口返回:', res)
    return res.result || []
  } catch (error) {
    console.error('获取地址列表失败:', error)
    return []
  }
}

const getCheckInfo = async ()=> {
  try {
    // 检查用户是否登录
    if (!userStore.userInfo.token) {
      ElMessage.warning('请先登录')
      return
    }
    
    const res = await getCheckInfoAPI()
    checkInfo.value = res.result
    
    // 单独获取地址列表，确保数据准确性
    const addressList = await getAddressList()
    console.log('单独获取的地址列表:', addressList)
    
    // 更新订单信息中的地址列表
    checkInfo.value.userAddresses = addressList
    
    // 检查是否有地址数据
    if (checkInfo.value.userAddresses && checkInfo.value.userAddresses.length > 0) {
      //默认地址 isDefault === 0
      const item = checkInfo.value.userAddresses.find(item=>item.isDefault === 0)
      console.log('找到的默认地址:', item)
      
      if (item) {
        defaultAddress.value = item
        // 将默认地址设置为当前地址
        curAddress.value = item
      } else {
        // 如果没有默认地址，使用第一个地址作为当前地址
        console.log('没有默认地址，使用第一个地址')
        curAddress.value = checkInfo.value.userAddresses[0]
        defaultAddress.value = checkInfo.value.userAddresses[0]
      }
    } else {
      // 如果没有地址，清空当前地址
      console.log('没有找到地址数据')
      curAddress.value = {}
      defaultAddress.value = {}
    }
  } catch (error) {
    console.error('获取订单信息失败:', error)
    // 如果获取失败，确保地址列表为空
    checkInfo.value.userAddresses = []
    curAddress.value = {}
    defaultAddress.value = {}
  }
}
// 初始化省市区数据
const initRegionData = () => {
  regionData.value = regionData
}


// 级联选择器变化处理
const handleRegionChange = (value) => {
  console.log('选中的省市区：', value)
  if (value && value.length >= 3) {
    // 根据选中的编码获取对应的文本
    const provinceText = codeToText[value[0]]
    const cityText = codeToText[value[1]]
    const countyText = codeToText[value[2]]
    
    // 设置完整地区文本
    addressForm.value.fullLocation = `${provinceText} ${cityText} ${countyText}`
    
    // 设置编码
    addressForm.value.provinceCode = value[0]
    addressForm.value.cityCode = value[1]
    addressForm.value.countyCode = value[2]
  }
}

onMounted(() => {
  getCheckInfo()
})

//控制弹框打开
const showDialog = ref(false)

//切换地址
const activeAddress = ref({})
const switchAddress = (item)=> {
  activeAddress.value = item
}
const confirm = ()=> {
  if (activeAddress.value.id) {
    curAddress.value = activeAddress.value
    showDialog.value = false
    activeAddress.value = {}
    ElMessage.success('地址切换成功')
  } else {
    ElMessage.warning('请选择一个地址')
  }
}

// 添加地址相关
const addFlag = ref(false)
const addressForm = ref({
  receiver: '',
  contact: '',
  provinceCode: '',
  cityCode: '',
  countyCode: '',
  address: '',
  postalCode: '',
  addressTags: '',
  isDefault: 1,
  fullLocation: ''
})

// 修改地址相关
const editFlag = ref(false)
const editAddressId = ref('')

// 添加地址
const addAddress = async () => {
  try {
    // 检查用户是否登录
    if (!userStore.userInfo.token) {
      ElMessage.warning('请先登录')
      return
    }
    
    // 检查地址数量限制
    if (checkInfo.value.userAddresses && checkInfo.value.userAddresses.length >= 10) {
      ElMessage.warning('最多只能添加10个地址')
      return
    }
    
    // 表单验证
    if (!addressForm.value.receiver) {
      ElMessage.warning('请输入收货人姓名')
      return
    }
    if (!addressForm.value.contact) {
      ElMessage.warning('请输入联系方式')
      return
    }
    // 验证手机号码格式
    const phoneRegex = /^1[3-9]\d{9}$/
    if (!phoneRegex.test(addressForm.value.contact)) {
      ElMessage.warning('请输入正确的手机号码')
      return
    }
    if (!addressForm.value.fullLocation) {
      ElMessage.warning('请输入所在地区')
      return
    }
    if (!addressForm.value.address) {
      ElMessage.warning('请输入详细地址')
      return
    }
    if (!addressForm.value.postalCode) {
      ElMessage.warning('请输入邮政编码')
      return
    }
    // 验证邮政编码格式
    const postalRegex = /^\d{6}$/
    if (!postalRegex.test(addressForm.value.postalCode)) {
      ElMessage.warning('请输入6位数字的邮政编码')
      return
    }
    if (!addressForm.value.addressTags) {
      ElMessage.warning('请输入地址标签')
      return
    }

    // 验证是否选择了省市区
    if (!addressForm.value.provinceCode || !addressForm.value.cityCode || !addressForm.value.countyCode) {
      ElMessage.warning('请选择完整的省市区')
      return
    }

    // 如果是第一个地址，自动设为默认地址
    if (!checkInfo.value.userAddresses || checkInfo.value.userAddresses.length === 0) {
      addressForm.value.isDefault = 0
    }

    console.log('发送的地址数据:', addressForm.value)
    await addAddressAPI(addressForm.value)
    ElMessage.success('地址添加成功')
    
    // 重新获取地址列表
    await getCheckInfo()
    
    // 重置表单
    resetAddressForm()
    addFlag.value = false
  } catch (error) {
    console.error('添加地址失败:', error)
    ElMessage.error('地址添加失败')
  }
}

// 修改地址
const editAddress = async () => {
  try {
    // 表单验证（与添加地址相同）
    if (!addressForm.value.receiver) {
      ElMessage.warning('请输入收货人姓名')
      return
    }
    if (!addressForm.value.contact) {
      ElMessage.warning('请输入联系方式')
      return
    }
    const phoneRegex = /^1[3-9]\d{9}$/
    if (!phoneRegex.test(addressForm.value.contact)) {
      ElMessage.warning('请输入正确的手机号码')
      return
    }
    if (!addressForm.value.fullLocation) {
      ElMessage.warning('请输入所在地区')
      return
    }
    if (!addressForm.value.address) {
      ElMessage.warning('请输入详细地址')
      return
    }
    if (!addressForm.value.postalCode) {
      ElMessage.warning('请输入邮政编码')
      return
    }
    const postalRegex = /^\d{6}$/
    if (!postalRegex.test(addressForm.value.postalCode)) {
      ElMessage.warning('请输入6位数字的邮政编码')
      return
    }
    if (!addressForm.value.addressTags) {
      ElMessage.warning('请输入地址标签')
      return
    }

    // 验证是否选择了省市区
    if (!addressForm.value.provinceCode || !addressForm.value.cityCode || !addressForm.value.countyCode) {
      ElMessage.warning('请选择完整的省市区')
      return
    }

    // 添加地址ID到表单数据
    const updateData = {
      ...addressForm.value,
      id: editAddressId.value
    }

    console.log('修改地址数据:', updateData)
    await updateAddressAPI(editAddressId.value, updateData)
    ElMessage.success('地址修改成功')
    
    // 重新获取地址列表
    await getCheckInfo()
    
    // 重置表单
    resetAddressForm()
    editFlag.value = false
  } catch (error) {
    console.error('修改地址失败:', error)
    ElMessage.error('地址修改失败')
  }
}

// 重置地址表单
const resetAddressForm = () => {
  addressForm.value = {
    receiver: '',
    contact: '',
    provinceCode: '',
    cityCode: '',
    countyCode: '',
    address: '',
    postalCode: '',
    addressTags: '',
    isDefault: 1,
    fullLocation: ''
  }
  selectedOptions.value = [] // 重置级联选择器
  editAddressId.value = ''
}

// 打开编辑地址弹窗
const openEditAddress = (address) => {
  editAddressId.value = address.id
  addressForm.value = {
    receiver: address.receiver,
    contact: address.contact,
    provinceCode: address.provinceCode,
    cityCode: address.cityCode,
    countyCode: address.countyCode,
    address: address.address,
    postalCode: address.postalCode || '',
    addressTags: address.addressTags || '',
    isDefault: address.isDefault,
    fullLocation: address.fullLocation
  }
  // 设置级联选择器的值
  selectedOptions.value = [address.provinceCode, address.cityCode, address.countyCode]
  editFlag.value = true
}

// 取消添加/编辑
const cancelAddress = () => {
  addFlag.value = false
  editFlag.value = false
  resetAddressForm()
}

// 删除地址
const deleteAddress = async (addressId) => {
  try {
    // 检查是否要删除当前选中的地址
    const isCurrentAddress = curAddress.value.id === addressId
    const isDefaultAddress = checkInfo.value.userAddresses.find(item => item.id === addressId)?.isDefault === 0
    
    let message = '确定要删除这个地址吗？'
    if (isDefaultAddress) {
      message = '这是默认地址，删除后系统会自动选择其他地址作为默认地址。确定要删除吗？'
    }
    
    await ElMessageBox.confirm(message, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    await deleteAddressAPI(addressId)
    ElMessage.success('地址删除成功')
    
    // 重新获取地址列表
    await getCheckInfo()
    
    // 如果删除的是当前选中的地址，清空选择
    if (isCurrentAddress) {
      activeAddress.value = {}
    }
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('地址删除失败')
    }
  }
}

// 设置默认地址
const setDefaultAddress = async (addressId) => {
  try {
    // 找到要设置为默认的地址
    const address = checkInfo.value.userAddresses.find(item => item.id === addressId)
    if (!address) {
      ElMessage.error('地址不存在')
      return
    }
    
    // 更新地址的isDefault为0（默认地址）
    const updateData = {
      ...address,
      isDefault: 0
    }
    
    await updateAddressAPI(addressId, updateData)
    ElMessage.success('默认地址设置成功')
    await getCheckInfo()
  } catch (error) {
    ElMessage.error('设置默认地址失败')
  }
}

</script>

<template>
  <div class="xtx-pay-checkout-page">
    <div class="container">
      <div class="wrapper">
        <!-- 收货地址 -->
        <h3 class="box-title">收货地址</h3>
        <div class="box-body">
          <div class="address">
            <div class="text">
              <div class="none" v-if="!curAddress || !curAddress.id">您需要先添加收货地址才可提交订单。</div>
              <ul v-else>
                <li><span>收<i />货<i />人：</span>{{ curAddress.receiver }} <span v-if="curAddress.isDefault === 0" class="default-tag">默认</span></li>
                <li><span>联系方式：</span>{{ curAddress.contact }}</li>
                <li><span>收货地址：</span>{{ curAddress.fullLocation }} {{ curAddress.address }}</li>
              </ul>
            </div>
            <div class="action">
              <el-button size="large" @click="showDialog = true">切换地址</el-button>
              <el-button size="large" @click="addFlag = true" :disabled="(checkInfo.userAddresses?.length || 0) >= 10">添加地址</el-button>
              <div class="address-count">
                当前地址数量: {{ checkInfo.userAddresses?.length || 0 }}/10
              </div>
            </div>
          </div>
        </div>
        <!-- 商品信息 -->
        <h3 class="box-title">商品信息</h3>
        <div class="box-body">
          <table class="goods">
            <thead>
              <tr>
                <th width="520">商品信息</th>
                <th width="170">单价</th>
                <th width="170">数量</th>
                <th width="170">小计</th>
                <th width="170">实付</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="i in checkInfo.goods" :key="i.id">
                <td>
                  <a href="javascript:;" class="info">
                    <img :src="i.picture" alt="">
                    <div class="right">
                      <p>{{ i.name }}</p>
                      <p>{{ i.attrsText }}</p>
                    </div>
                  </a>
                </td>
                <td>&yen;{{ i.price }}</td>
                <td>{{ i.price }}</td>
                <td>&yen;{{ i.totalPrice }}</td>
                <td>&yen;{{ i.totalPayPrice }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <!-- 配送时间 -->
        <h3 class="box-title">配送时间</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">不限送货时间：周一至周日</a>
          <a class="my-btn" href="javascript:;">工作日送货：周一至周五</a>
          <a class="my-btn" href="javascript:;">双休日、假日送货：周六至周日</a>
        </div>
        <!-- 支付方式 -->
        <h3 class="box-title">支付方式</h3>
        <div class="box-body">
          <a class="my-btn active" href="javascript:;">在线支付</a>
          <a class="my-btn" href="javascript:;">货到付款</a>
          <span style="color:#999">货到付款需付5元手续费</span>
        </div>
        <!-- 金额明细 -->
        <h3 class="box-title">金额明细</h3>
        <div class="box-body">
          <div class="total">
            <dl>
              <dt>商品件数：</dt>
              <dd>{{ checkInfo.summary?.goodsCount }}件</dd>
            </dl>
            <dl>
              <dt>商品总价：</dt>
              <dd>¥{{ checkInfo.summary?.totalPrice.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>运<i></i>费：</dt>
              <dd>¥{{ checkInfo.summary?.postFee.toFixed(2) }}</dd>
            </dl>
            <dl>
              <dt>应付总额：</dt>
              <dd class="price">{{ checkInfo.summary?.totalPayPrice.toFixed(2) }}</dd>
            </dl>
          </div>
        </div>
        <!-- 提交订单 -->
        <div class="submit">
          <el-button @click="creteOrder" type="primary" size="large" >提交订单</el-button>
        </div>
      </div>
    </div>
  </div>
  <!-- 切换地址 -->
  <el-dialog v-model="showDialog" title="切换收货地址" width="50%" center>
  <div class="addressWrapper">
    <div v-if="!checkInfo.userAddresses || checkInfo.userAddresses.length === 0" class="no-address">
      <p>暂无收货地址，请先添加地址</p>
      <el-button type="primary" @click="addFlag = true; showDialog = false">添加地址</el-button>
    </div>
    <div v-else>
      <div class="text item" :class="{active:activeAddress.id === item.id}" v-for="item in checkInfo.userAddresses" :key="item.id">
        <div class="address-content" @click="switchAddress(item)">
          <ul>
            <li><span>收<i />货<i />人：</span>{{ item.receiver }} <span v-if="item.isDefault === 0" class="default-tag">默认</span></li>
            <li><span>联系方式：</span>{{ item.contact }}</li>
            <li><span>收货地址：</span>{{ item.fullLocation }} {{ item.address }}</li>
          </ul>
        </div>
        <div class="address-actions">
          <el-button 
            v-if="item.isDefault !== 0" 
            type="primary" 
            size="small" 
            @click="setDefaultAddress(item.id)"
          >
            设为默认
          </el-button>
          <el-button type="warning" size="small" @click="openEditAddress(item)">编辑</el-button>
          <el-button type="danger" size="small" @click="deleteAddress(item.id)">删除</el-button>
        </div>
      </div>
    </div>
  </div>
  <template #footer>
    <span class="dialog-footer">
      <el-button @click="showDialog = false">取消</el-button>
      <el-button type="primary" @click="confirm">确定</el-button>
    </span>
  </template>
    </el-dialog>
  <!-- 添加地址 -->
  <el-dialog v-model="addFlag" title="添加收货地址" width="50%" center>
    <el-form :model="addressForm" label-width="100px">
      <el-form-item label="收货人">
        <el-input v-model="addressForm.receiver" placeholder="请输入收货人姓名" />
      </el-form-item>
      <el-form-item label="联系方式">
        <el-input v-model="addressForm.contact" placeholder="请输入手机号码" />
      </el-form-item>
      <el-form-item label="所在地区">
        <el-cascader 
          v-model="selectedOptions"
          :options="regionData"
          :props="{
            value: 'value',
            label: 'label',
            children: 'children'
          }"
          placeholder="请选择省市区"
          @change="handleRegionChange"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="详细地址">
        <el-input
          v-model="addressForm.address"
          type="textarea"
          :rows="3"
          placeholder="请输入详细地址"
        />
      </el-form-item>
      <el-form-item label="邮政编码">
        <el-input v-model="addressForm.postalCode" placeholder="请输入邮政编码" style="width: 200px;" />
      </el-form-item>
      <el-form-item label="地址标签">
        <el-input v-model="addressForm.addressTags" placeholder="请输入地址标签，如：家里、公司等" />
      </el-form-item>
      <el-form-item label="设为默认">
        <el-switch v-model="addressForm.isDefault" :active-value="0" :inactive-value="1" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="cancelAddress">取消</el-button>
        <el-button type="primary" @click="addAddress">确定</el-button>
      </span>
    </template>
  </el-dialog>

  <!-- 编辑地址 -->
  <el-dialog v-model="editFlag" title="编辑收货地址" width="50%" center>
    <el-form :model="addressForm" label-width="100px">
      <el-form-item label="收货人">
        <el-input v-model="addressForm.receiver" placeholder="请输入收货人姓名" />
      </el-form-item>
      <el-form-item label="联系方式">
        <el-input v-model="addressForm.contact" placeholder="请输入手机号码" />
      </el-form-item>
      <el-form-item label="所在地区">
        <el-cascader 
          v-model="selectedOptions"
          :options="regionData"
          :props="{
            value: 'value',
            label: 'label',
            children: 'children'
          }"
          placeholder="请选择省市区"
          @change="handleRegionChange"
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="详细地址">
        <el-input
          v-model="addressForm.address"
          type="textarea"
          :rows="3"
          placeholder="请输入详细地址"
        />
      </el-form-item>
      <el-form-item label="邮政编码">
        <el-input v-model="addressForm.postalCode" placeholder="请输入邮政编码" style="width: 200px;" />
      </el-form-item>
      <el-form-item label="地址标签">
        <el-input v-model="addressForm.addressTags" placeholder="请输入地址标签，如：家里、公司等" />
      </el-form-item>
      <el-form-item label="设为默认">
        <el-switch v-model="addressForm.isDefault" :active-value="0" :inactive-value="1" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="cancelAddress">取消</el-button>
        <el-button type="primary" @click="editAddress">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style scoped lang="scss">
.xtx-pay-checkout-page {
  margin-top: 20px;

  .wrapper {
    background: #fff;
    padding: 0 20px;

    .box-title {
      font-size: 16px;
      font-weight: normal;
      padding-left: 10px;
      line-height: 70px;
      border-bottom: 1px solid #f5f5f5;
    }

    .box-body {
      padding: 20px 0;
    }
  }
}

.address {
  border: 1px solid #f5f5f5;
  display: flex;
  align-items: center;

  .text {
    flex: 1;
    min-height: 90px;
    display: flex;
    align-items: center;

    .none {
      line-height: 90px;
      color: #999;
      text-align: center;
      width: 100%;
    }

    >ul {
      flex: 1;
      padding: 20px;

      li {
        line-height: 30px;

        span {
          color: #999;
          margin-right: 5px;

          >i {
            width: 0.5em;
            display: inline-block;
          }
        }
      }
    }

    >a {
      color: $xtxColor;
      width: 160px;
      text-align: center;
      height: 90px;
      line-height: 90px;
      border-right: 1px solid #f5f5f5;
    }
  }

  .action {
    width: 420px;
    text-align: center;

    .btn {
      width: 140px;
      height: 46px;
      line-height: 44px;
      font-size: 14px;

      &:first-child {
        margin-right: 10px;
      }
    }
    
    .address-count {
      margin-top: 10px;
      font-size: 12px;
      color: #999;
    }
  }
}

.goods {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;

  .info {
    display: flex;
    text-align: left;

    img {
      width: 70px;
      height: 70px;
      margin-right: 20px;
    }

    .right {
      line-height: 24px;

      p {
        &:last-child {
          color: #999;
        }
      }
    }
  }

  tr {
    th {
      background: #f5f5f5;
      font-weight: normal;
    }

    td,
    th {
      text-align: center;
      padding: 20px;
      border-bottom: 1px solid #f5f5f5;

      &:first-child {
        border-left: 1px solid #f5f5f5;
      }

      &:last-child {
        border-right: 1px solid #f5f5f5;
      }
    }
  }
}

.my-btn {
  width: 228px;
  height: 50px;
  border: 1px solid #e4e4e4;
  text-align: center;
  line-height: 48px;
  margin-right: 25px;
  color: #666666;
  display: inline-block;

  &.active,
  &:hover {
    border-color: $xtxColor;
  }
}

.total {
  dl {
    display: flex;
    justify-content: flex-end;
    line-height: 50px;

    dt {
      i {
        display: inline-block;
        width: 2em;
      }
    }

    dd {
      width: 240px;
      text-align: right;
      padding-right: 70px;

      &.price {
        font-size: 20px;
        color: $priceColor;
      }
    }
  }
}

.submit {
  text-align: right;
  padding: 60px;
  border-top: 1px solid #f5f5f5;
}

.addressWrapper {
  max-height: 500px;
  overflow-y: auto;
}

.text {
  flex: 1;
  min-height: 90px;
  display: flex;
  align-items: center;

  &.item {
    border: 1px solid #f5f5f5;
    margin-bottom: 10px;
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.3s ease;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px;

    &.active,
    &:hover {
      border-color: $xtxColor;
      background: lighten($xtxColor, 50%);
      transform: translateY(-2px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .address-content {
      flex: 1;
      cursor: pointer;

      >ul {
        padding: 0;
        font-size: 14px;
        line-height: 30px;
        margin: 0;
      }
    }

    .address-actions {
      margin-left: 10px;
      display: flex;
      gap: 5px;
    }
  }
}

.default-tag {
  background: $xtxColor;
  color: white;
  padding: 2px 6px;
  border-radius: 2px;
  font-size: 12px;
  margin-left: 10px;
}

// 添加地址表单样式
.el-form-item {
  margin-bottom: 20px;
}

.el-switch {
  margin-left: 10px;
}

.no-address {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  
  p {
    margin-bottom: 20px;
    font-size: 16px;
  }
}
</style>