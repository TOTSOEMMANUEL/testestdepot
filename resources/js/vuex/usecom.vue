<template>
    <div class="content-wrapper">
    <div class="content-header">
        <div class="container-fluid">
        
			
            <v-card class="card mt-15">
                    <h1>I will show how all other components react to changes</h1>
                    <h2>The master component : {{counter}}</h2>
                <div>
                    <comA></comA>
                </div>
                <div>
                    <comB></comB>
                </div>
                <div>
                    <comC></comC>
                </div>

                <v-btn color="primary" @click="changeCounter">Change the state of the counter</v-btn>
                </v-card>
			
            
        </div>
        </div>
        </div>
    
</template>

<script>
import comA from './comA.vue'
import comB from './comB.vue'
import comC from './comC.vue'
import {mapGetters, mapActions} from 'vuex'
    export default {

        data(){
        return {
           localVar : 'some value'
        }
    },

    methods : {
        ...mapActions([
            'changeCounterAction'
        ])
    },

    computed : {
        ...mapGetters({
            'counter' : 'getCounter'
        })
    },

    methods : {
        changeCounter(){
            this.$store.dispatch('changeCounterAction', 1)
            //this.$store.commit('changeTheCounter', 1)
        }, 
        runSomethingWhenCounterChange(){
            console.log('i am running based on each changes happening')
        }
    },

        created() {
            console.log(this.$store.state.counter)
        },
    components : {
        comA,
        comB,
        comC,
    }, 

    watch : {
        counter(value){
            console.log('counter is changing', value)
            this.runSomethingWhenCounterChange()
            console.log('local var', this.localVar)
        }
    }
    }
</script>


<!--<script>
import comA from './comA'
import comB from './comB'
import comC from './comC'
import {mapGetters, mapActions} from 'vuex'
export default {
    data(){
        return {
            localVar : 'some value'
        }
    },
    methods : {
        ...mapActions([
            'changeCounterAction'
        ])
    },
    computed : {
        ...mapGetters({
            'counter' : 'getCounter'
        })
    },
    methods : {
        changeCounter(){
            this.$store.dispatch('changeCounterAction', 1)
            //this.$store.commit('changeTheCounter', 1)
        }, 
        runSomethingWhenCounterChange(){
            console.log('i am running based on each changes happening')
        }
    },
    created(){
        
    }, 
    components : {
        comA,
        comB, 
        comC
    }, 
    watch : {
        counter(value){
            console.log('counter is changing', value)
            this.runSomethingWhenCounterChange()
            console.log('local var', this.localVar)
        }
    }
}
</script>-->