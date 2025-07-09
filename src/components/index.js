import ImageView from '@/components/ImageView/index.vue'
import Sku from '@/components/XtxSku/index.vue'



//全局注册componens的所有组件
export const componentPlugin = {
    install(app){
        app.component('ImageView', ImageView)
        app.component('Sku', Sku)
    }
}