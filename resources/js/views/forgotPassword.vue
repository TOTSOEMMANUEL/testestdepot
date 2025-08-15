<template>
    <div class="wapper">
        <div class="box">
            <div class="login">
                <div v-if="!sent" class="loginBx">
                    <h2 class="brand-text">
                        <p data-letter="M">M</p>
                        <p data-letter="T">T</p>
                        <p data-letter="A">A</p>
                        <p data-letter="-">-</p>
                        <p data-letter="G">G</p>
                        <p data-letter="O">O</p>
                        <p data-letter="P">P</p>
                        <p data-letter="I">I</p>
                        <p data-letter="C">C</p>
                    </h2>
                    
                    <h3>
                        <!-- <i class="fa-solid fa-right-to-bracket"></i> -->
                        forgot-password
                        <!-- <i class="fa-solid fa-heart"></i> -->
                    </h3>
                    <p class="mb-4">send you a link to reset your password!</p>
                    
                        <input v-if="!loading" v-model="email" type="email" placeholder="Enter Email Address...">
                        
                        <input v-if="!loading" @click="ResetPassword()" type="submit" value="Reset Password">
                        <input v-if="loading" type="submit" value="Waiting....">
                    
                    <div class="group">
                        <a href="/Login">Login?</a>
                        <a href="#">Sign up</a>
                    </div>
                </div>

                <div v-if="sent" class="loginBx">
                    <div class="text-center lien-text">
                        <p class="mb-16 text-success">Nous vous envoyons un lien pour réinitialiser votre mot de passe !</p>
                    </div>
                    
                    
                    <div class="text-center p-5">
                                
                                
                    </div>
                    
                    <div class="group">
                        <a href="/Login">Login?</a>
                        <a href="#">Sign up</a>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>

import { ref } from 'vue';

export default {
    name: "forgotPassword",

    data() {
            return {
                email: '',
                loading : false,
                sent : false,
            }
        },

        methods: {
            async ResetPassword(){
        if(this.email === ''){
            alert('Please fill all fiedls')
        }else{
            this.loading = true
            axios.post('/resetPassword', {
                email : this.email
            }).then((res) => {
                this.loading = false
                this.sent = true
                alert(res.data.message)
            }).catch((err) => {
                console.log(err)    
            })
        }
    }
        }
}
</script>

<style scoped>
.lien-text{
  color: #484848;
  text-align: center;
  font-weight: 1000;
}
.lien-text p{
  position:relative;
  display:inline-block;
}


/* animation texte clignotant MTA6 GOPIC: DEBUT */
.brand-text{
  color: #484848;
  text-align: center;
  font-weight: 1000;
}
.brand-text p{
  position:relative;
  display:inline-block;

 
}
.brand-text p::after{
  content:attr(data-letter);
  display:inline-block;
  position:absolute;
  left: 0;
  color:#fff900;
  text-shadow:
   0 0 2px #fff900
   0 0 10px #fff900;
   opacity: 0;
   animation: blinking 1.1s ease-in-out infinite;
}
/* ici ca (MTA-GOPIC) apparait et disparait juste */
@keyframes blinking {
  0%{
    opacity: 0;
  }
  30%{
    opacity: 1;
  }
  50%{
    opacity: 0;
  }
}
.brand-text p:nth-child(2)::after{animation-delay: 0.1s;}
.brand-text p:nth-child(3)::after{animation-delay: 0.2s;}
.brand-text p:nth-child(4)::after{animation-delay: 0.3s;}

.brand-text p:nth-child(5)::after{animation-delay: 0.4s;}
.brand-text p:nth-child(6)::after{animation-delay: 0.5s;}
.brand-text p:nth-child(7)::after{animation-delay: 0.6s;}

.brand-text p:nth-child(8)::after{animation-delay: 0.7s;}
.brand-text p:nth-child(9)::after{animation-delay: 0.8s;}



.wapper{
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #25252b;
}
*{
    font-family: "Poppins", sans-serif;
}
@property --a{
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
}

.box {
    position: relative;
    /* width: 400px; */
    width: 500px;
    /* height: 200px; */
    height: 250px;
    background: repeating-conic-gradient(from var(--a),
    #ff2770 0%, #ff2770 5%, transparent 5%,
    transparent 40%, #ff2770 50%);

    filter: drop-shadow(0 15px 50px #000);
    border-radius: 20px;
    animation: rotating 4s linear infinite;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: 0.5s;
}

@keyframes rotating{
    0%{
        --a:0deg;
    }
    0%{
        --a:360deg;
    }
}

.box::before{
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    background: repeating-conic-gradient(
        from var(--a), #45f3ff 0%, #45f3ff 5%,
        transparent 5%,
        transparent 40%,
        #45f3ff 50%
    );

    filter: drop-shadow(0 15px 50px #000);
    border-radius: 20px;
    animation: rotating 4s linear infinite;
    animation-delay: -1s;
}

.box::after{
    content: "";
    position: absolute;
    inset: 4px;
    background: #2d2d39;
    border-radius: 15px;
    border: 8px solid #25252b;
}

.box:hover{
    width: 450px;
    height: 500px; 
}

.box:hover .login{
    inset: 40px;
}

.box:hover .loginBx{
    transform: translateY(0px);
}

.login{
    position: absolute;
    inset: 60px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 10px;
    background: #00000033;
    color: #fff;
    z-index: 1000;
    box-shadow: inset 0 10px 20px #00000000;
    border-bottom: 2px solid #ffffff80;
    transition: 0.5s;
    overflow: hidden;
}

.loginBx{
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 20px;
    /* width: 70%; */
    width: 90%;
    transform: translateY(126px);
    transition: 0.5s;
}

h3{
    text-transform: uppercase;
    font-weight: 600;
    /* letter-spacing: 0.2em; */
}

h3 i{
    color: #ff2770;
    text-shadow: 0 0 5px #ff2770, 0 0 20px #ff2770;
}

input{
    width: 100%;
    padding: 10px 20px;
    outline: none;
    border: none;
    font-size: 1em;
    color: #fff;
    background: #0000001a;
    border: 2px solid #fff;
    border-radius: 30px;
}

input::placeholder{
    color: #999;
}

input[type="submit"]{
    background: #45f3ff;
    border: none;
    font-weight: 500;
    color: #111;
    cursor: pointer;
    transition: 0.5s;
}

input[type="submit"]:hover{
    box-shadow: 0 0 10px #45f3ff, 0 0 60px #45f3ff;
}

.group{
    width: 100%;
    display: flex;
    justify-content: space-between;
}

.group a{
    color: #fff;
    text-decoration: none;
}

.group a:nth-child(2){
    color: #ff2770;
    font-weight: 600;

}
</style>