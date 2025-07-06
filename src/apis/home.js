import httpInstance from "@/utils/http";

//banner
export function getBannerAPI() {
    return httpInstance({
        url: "/home/banner"
    })
}


//获取新鲜好物
export function findNewAPI() {
    return httpInstance({
        url: "/home/new"
    })
}


//获取人气推荐
export function findHotAPI() {
    return httpInstance({
        url: "/home/hot"
    })
}