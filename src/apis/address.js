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
    return request({
        url: `/member/address/${id}`,
        method: 'PUT',
        data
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