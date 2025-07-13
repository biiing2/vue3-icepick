import request from "@/utils/http";

// 获取用户地址列表
export const getAddressListAPI = () => {
    return request({
        url: '/member/address'
    })
}

// 添加地址
export const addAddressAPI = (data) => {
    return request({
        url: '/member/address',
        method: 'POST',
        data
    })
}

// 修改地址
export const updateAddressAPI = (id, data) => {
    console.log('修改地址API发送的数据:', data)
    return request({
        url: `/member/address/${id}`,
        method: 'PUT',
        data: {
            receiver: data.receiver,
            contact: data.contact,
            provinceCode: data.provinceCode,
            cityCode: data.cityCode,
            countyCode: data.countyCode,
            address: data.address,
            postalCode: data.postalCode,
            addressTags: data.addressTags,
            isDefault: data.isDefault,
            fullLocation: data.fullLocation,
            id: data.id
        }
    })
}

// 删除地址
export const deleteAddressAPI = (id) => {
    return request({
        url: `/member/address/${id}`,
        method: 'DELETE'
    })
}

// 设置默认地址
export const setDefaultAddressAPI = (id) => {
    return request({
        url: `/member/address/${id}/default`,
        method: 'PUT'
    })
} 