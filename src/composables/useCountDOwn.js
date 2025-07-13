import { computed, ref } from "vue"
import dayjs from "dayjs"


//倒计时函数
export const useCountDown = () => {
    let timer = null
    const time = ref(0)
    //格式化
    const formatTime = computed(()=> dayjs.unix(time.value).format('mm分ss秒'))
    const start = (currentTime) => {
        time.value = currentTime
        if (timer) clearInterval(timer)
        timer = setInterval(() => {
            if (time.value > 0) {
                time.value--
            } else {
                clearInterval(timer)
            }
        }, 1000)
    }
    return {
        formatTime,
        start
    }
}