<template>
<h1>store component A</h1>
<div>지역변수값 : {{ count }}</div>
<v-btn @click="increamentCount()">지역변수 count값 증가 </v-btn>
<div>전역변수값 : {{ getStoredCount }}</div>
<v-btn @click="increamentStoreCount()">전역변수 count값 증가 </v-btn>
</template>
<script>
import { practiceStore } from '@/store/practice';

export default{
    data(){
        return{
            count: 0,
        }
    },
    computed:{
        getStoredCount(){
            const store = practiceStore();
            return store.getCount;
        }
    
    },
    methods:{
        increamentCount(){
            this.count++;
        },
        increamentStoreCount(){
            const store = practiceStore();
            store.increamentCount();
        }
    }
}
</script>