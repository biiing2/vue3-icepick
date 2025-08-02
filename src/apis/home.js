import httpInstance from "@/utils/http";

// Mock 数据
const mockBannerData = {
    result: [
        {
            id: 1,
            imgUrl: 'https://img.alicdn.com/imgextra/i4/O1CN01c26iB51UyR3MKMFvk_!!6000000002580-0-tps-1316-736.jpg',
            hrefUrl: '#'
        },
        {
            id: 2,
            imgUrl: 'https://img.alicdn.com/imgextra/i2/O1CN01Fgolx51UyR3Q5MFvk_!!6000000002580-0-tps-1316-736.jpg',
            hrefUrl: '#'
        }
    ]
};

const mockNewData = {
    result: [
        {
            id: 1,
            name: '新鲜好物1',
            desc: '新鲜好物描述',
            price: '99.00',
            picture: 'https://img.alicdn.com/imgextra/i1/O1CN01Fgolx51UyR3Q5MFvk_!!6000000002580-0-tps-1316-736.jpg'
        }
    ]
};

const mockHotData = {
    result: [
        {
            id: 1,
            name: '人气推荐1',
            desc: '人气推荐描述',
            price: '199.00',
            picture: 'https://img.alicdn.com/imgextra/i3/O1CN01Fgolx51UyR3Q5MFvk_!!6000000002580-0-tps-1316-736.jpg'
        }
    ]
};

const mockGoodsData = {
    result: {
        hot: [
            {
                id: 1,
                name: '热门商品1',
                desc: '热门商品描述',
                price: '299.00',
                picture: 'https://img.alicdn.com/imgextra/i4/O1CN01Fgolx51UyR3Q5MFvk_!!6000000002580-0-tps-1316-736.jpg'
            }
        ],
        new: [
            {
                id: 1,
                name: '新品1',
                desc: '新品描述',
                price: '399.00',
                picture: 'https://img.alicdn.com/imgextra/i5/O1CN01Fgolx51UyR3Q5MFvk_!!6000000002580-0-tps-1316-736.jpg'
            }
        ]
    }
};

//banner
export function getBannerAPI(params = {}) {
    //默认1  商品2
    const { distributionSite = '1' } = params
    return httpInstance({
        url: "/home/banner",
        params: {
            distributionSite
        }
    }).catch(() => {
        // 如果接口请求失败，返回 mock 数据
        console.warn('接口请求失败，使用 mock 数据');
        return Promise.resolve(mockBannerData);
    });
}

//获取新鲜好物
export function findNewAPI() {
    return httpInstance({
        url: "/home/new"
    }).catch(() => {
        console.warn('接口请求失败，使用 mock 数据');
        return Promise.resolve(mockNewData);
    });
}

//获取人气推荐
export function findHotAPI() {
    return httpInstance({
        url: "/home/hot"
    }).catch(() => {
        console.warn('接口请求失败，使用 mock 数据');
        return Promise.resolve(mockHotData);
    });
}

//获取所有商品模块
export const getGoodsAPI = () => {
    return httpInstance({
        url: '/home/goods'
    }).catch(() => {
        console.warn('接口请求失败，使用 mock 数据');
        return Promise.resolve(mockGoodsData);
    });
}