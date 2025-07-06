import { useIntersectionObserver } from '@vueuse/core'

//定义懒加载
export const lazyPlugin = {
    install(app) {
        //定义全局指令
        app.directive('img-lazy', {
            mounted(el, binding) {
                //el:指令绑定的元素
                //binding:指令的绑定值
                const { stop } = useIntersectionObserver(el,
                    ([{ isIntersecting }]) => {
                        if (isIntersecting) {
                            el.src = binding.value
                            stop() // 停止观察，避免重复触发
                        }
                    },
                )
            }
        })
    }
}