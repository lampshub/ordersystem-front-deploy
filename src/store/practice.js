import { defineStore } from "pinia";


export const practiceStore = defineStore('practice',{

    // 1. 상태 초기화
    state: () => ({
        count: 0
    }),

    // 2. 상태값을 변경하는 메서드
    actions:{
        increamentCount(){
            this.count++;
        }
    },

    // 3. 상태값을 가져가기위한 메서드(getter)
    getters:{
        getCount: state => state.count
    }

})