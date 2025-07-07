import request from "@/utils/http";

//获取一级分类
export function getCategoryAPI(id){
    return request ({
        url:'/category',
        params:{
            id
        }
    })
}

//获取二级分类
export const getCategoryFilterAPI = (id) => {
    return request({
        url:'/category/sub/filter',
        params:{
            id
        }
    })
}
