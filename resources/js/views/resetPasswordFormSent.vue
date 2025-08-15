<script>
import axios from 'axios';
import { ref } from 'vue';


export default {
    name: "resetPasswordFormSent",

    data() {
            return {
                password: '',
                passwordConfirm: '',
                loggoin: false,
                token: null,
                user: {} // Utiliser un objet pour stocker les informations de l'utilisateur
            }
        },

        mounted() {
        // Load Lora Font
        const link = document.createElement('link');
        link.href ='https://fonts.googleapis.com/css2?family=Lora:wght@400;700&display=swap';
        link.rel='stylesheet';
        document.head.appendChild(link);

        // Form Submission animation
        const form = document.getElementById('dreamscapeForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('.dreamscape-btn');
                const Interface = document.querySelector('.dreamscape-interface');

                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = 'scale(1.15)';
                    Interface.style.animation = 'dreamShift 1.6s ease-in forwards';

                    /* setTimeout(() => alert('Dreamscape Portal Accessed! (Demo)'), 1600);*/
                }, 150); 
            });
        }

        // Stardust wisp mouse interaction
        const wispField = document.querySelector('.stardust-wisps');
        document.addEventListener('mousemove', (e) => {
            const wisp = document.createElement('div');
            wisp.className = 'wisp';
            wisp.style.left = `${e.clientX}px`;
            wisp.style.top = `${e.clientY}px`;
            wisp.style.animation = 'wispDance 3.5s ease-out forwards';
            wispField.appendChild(wisp);
            setTimeout(() => wisp.remove(), 3500);
        });

        // Mouse Tilt Effect
        document.addEventListener('mousemove', (e) => {
            const Interface = document.querySelector('.dreamscape-interface');
            const orb = document.querySelector('.orb-field');
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            Interface.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
            orb.style.transform = `translate(-50%, -50%) rotateX(${y * 0.5}deg) rotateY(${x * 0.5}deg) `;
        });

        /* // Add keyframes for animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes dreamShift {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.3) rotate(30deg); opacity: 0.7; }
                100% { transform: scale(0.5) rotate(60deg); opacity: 0; }
            }
        `; 
        document.head.appendChild(style);*/
    },

        methods: {

            async logout() {
                axios.get('/logout').then((res)=>{
                    localStorage.removeItem('token')
                    window.location.href='/login'
                }).catch((err)=>{
                    console.log(err) 
                })

                localStorage.removeItem('token')
                    window.location.href='/login'
            },

            async getInfoUser() {
            axios.get('/user') // Appel à l'API pour récupérer les informations de l'utilisateur
                .then((res) => {
                    this.user = res.data.user; // Stocker les informations utilisateur
                    console.log('Informations utilisateur récupérées:', this.user); // Pour le débogage
                })
                .catch((err) => {
                    console.error('Erreur lors de la récupération des informations utilisateur:', err); // Afficher l'erreur
                });
        },

            /* async confirmPass(){
                if (this.password !== this.passwordConfirm) {
                    alert('password not Match');
                    return; // Ne pas continuer si les mots de passe ne correspondent pas
                }
            }, */

            async ResetPass() {
    if (this.password === '' || this.passwordConfirm === '') {
        alert('Please fill all fields');
    } else if (this.password !== this.passwordConfirm) {
        alert('Passwords do not match');
        return; // Sortir de la méthode
    } else {
        // Les mots de passe correspondent
        const style = document.createElement('style');
        style.textContent = `
            @keyframes dreamShift {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.3) rotate(30deg); opacity: 0.7; }
                100% { transform: scale(0.5) rotate(60deg); opacity: 0; }
            }
        `; 
        document.head.appendChild(style);
        
        // Continuez avec la requête de réinitialisation
        axios.post('/resetPass', {
            password: this.password,
            passwordConfirm: this.passwordConfirm
        }).then((res) => {
            alert(res.data.message);
            this.logout();
        }).catch((err) => {
            console.log(err);
        });
    }
},
        },

        created() {
            this.token = localStorage.getItem("token");
            if (this.token) {
                this.getInfoUser(); // Appeler la méthode pour récupérer les infos utilisateur
            }
        },
}
</script>

<template>
    <div class="wapper">
        <div class="nebula-bg">
            <div class="nebula"></div>
        </div>
        <div class="orb-field">
            <div class="orb">
                <div class="orb-face front"></div>
                <div class="orb-face back"></div>
                <div class="orb-face right"></div>
                <div class="orb-face left"></div>
            </div>
        </div>
        <div class="stardust-wisps">
            <div class="wisp" style="left: 10%; top: 15%; animation-delay: 0s;"></div>
            <div class="wisp" style="left: 85%; top: 25%; animation-delay: -1s;"></div>
            <div class="wisp" style="left: 15%; top: 75%; animation-delay: -2s;"></div>
            <div class="wisp" style="left: 75%; top: 10%; animation-delay: -3s;"></div>
        </div>
        <div class="dreamscape-interface">
            <h2>{{user.name}}, <i>Réinitialisez votre password</i></h2>
            <p></p>
            <form @submit.prevent="ResetPass()" id="dreamscapeForm">
                <div class="input-dreamscape">
                    <input type="password" v-model="password" required>
                    <label>Password</label>
                </div>
                <div class="input-dreamscape">
                    <input type="password" v-model="passwordConfirm" required>
                    <label>Password Confirm</label>
                </div>
                <button type="submit" class="dreamscape-btn">ResetPass</button>
                <div class="dreamscape-link"> 
                    New Dreamer? <a href="#">weave Dreams</a>
                </div>
            </form>
        </div>
    </div>
</template>

<style scoped>

.wapper{
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #0a1a2e;
    overflow: hidden;
}

*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Lora", serif;
}

/* Nebula background */
.nebule-bg{
    position: absolute;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #0a1a2e, #1e3a5f);
    z-index: 0;
}

.nebule{
    position: absolute;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, rgba(51, 204, 204, 0.4), rgba(204, 153, 255, 0.4), rgba(255, 102, 153, 0.4), transparent 70%);
    animation: nebulaSwirl 10s infinite ease-in-out;
}

@keyframes nebulaSwirl {
  0% {transform: translateY(0) scale(1); opacity: 0.5; }
  50% {transform: translateY(-40px) scale(1.05); opacity: 0.8; }
  100% {transform: translateY(0) scale(1); opacity: 0.5; }
}

/* 3D Dream Orb */
.orb-field{
    position: absolute;
    width: 650px;
    height: 650px;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    perspective: 1800px;
    z-index: 1;
}

.orb{
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    animation: orbPulse 12s infinite ease-in-out;
}

.orb-face{
    position: absolute;
    width: 100%;
    height: 100%;
    border: 2px solid rgba(51, 204, 204, 0.7);
    background: radial-gradient(circle, rgba(204, 153, 255, 0.2), transparent);
    border-radius: 50%;
    box-shadow: 0 0 70px rgba(51, 204, 204, 0.6);
}

.orb-face.font {transform: rotateY(0deg) translateZ(325px);}
.orb-face.back {transform: rotateY(180deg) translateZ(325px);}
.orb-face.right {transform: rotateY(90deg) translateZ(325px);}
.orb-face.left {transform: rotateY(-90deg) translateZ(325px);}

@keyframes orbPulse {
  0% {transform: rotateX(0deg) rotateY(0deg) scale(1); box-shadow: 0 0 70px rgba(51, 204, 204, 0.6); }
  50% {transform: rotateX(180deg) rotateY(180deg) scale(1.15); box-shadow: 0 0 90px rgba(51, 204, 204, 0.8);}
  100% {transform: rotateX(360deg) rotateY(360deg) scale(1); box-shadow: 0 0 70px rgba(51, 204, 204, 0.6);}
}

/* stardust wisps*/
.stardust-wisps{
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: 2;
}

.wisp{
    position: absolute;
    width: 8px;
    height: 8px;
    background: radial-gradient(circle, #33cccc, #cc99ff);
    border-radius: 50%;
    box-shadow: 0 0 35px #33cccc, 0 0 70px #cc99ff;
    animation: wispDance 4s infinite ease-in-out;
}

@keyframes wispDance {
  0% {transform: translate(0, 0) scale(0.5) rotate(0deg); opacity: 0.3; }
  50% {transform: translate(20px, -20px) scale(1.3) rotate(180deg); opacity: 1; }
  100% {transform: translate(0, 0) scale(0.5) rotate(360deg); opacity: 0.3; }
}

/* Dreamscape Interface */
.dreamscape-interface{
    position: relative;
    width: 440px;
    padding: 60px;
    background: rgba(10, 26, 46, 0.9);
    border: 3 solid #33cccc;
    border-radius: 35px;
    box-shadow: 0 0 110px rgba(51, 204, 204, 0.8), inset 0 0 60px rgba(204, 153, 255, 0.4);
    backdrop-filter: blur(30px);
    z-index: 3;
    animation: dreamGlow 4s infinite ease-in-out;
}

@keyframes wispDance {
  0% {box-shadow: 0 0 110px rgba(51, 204, 204, 0.8), inset 0 0 60px rgba(204, 153, 255, 0.4); }
  50% {box-shadow: 0 0 150px rgba(51, 204, 204, 1), inset 0 0 80px rgba(204, 153, 255, 0.6); }
  100% {box-shadow: 0 0 110px rgba(51, 204, 204, 0.8), inset 0 0 60px rgba(204, 153, 255, 0.4); }
}

/* Title with Iridescent Glow */
h2{
    color: #33cccc;
    text-align: center;
    font-size: 36px;
    margin-bottom: 55px;
    text-transform: uppercase;
    letter-spacing: 7px;
    text-shadow: 0 0 35px #33cccc, 0 0 70px #cc99ff ;
    animation: iridescentGlow 3s infinite ease-in-out;
}

@keyframes iridescentGlow {
  0% {text-shadow: 0 0 35px #33cccc, 0 0 70px #cc99ff; }
  50% {text-shadow: 5px 5px 45px #33cccc, -5px -5px 90px #cc99ff; }
  100% {text-shadow: 0 0 35px #33cccc, 0 0 70px #cc99ff; }
}

/* input Fields with Prismatic Ripple */
.input-dreamscape{
    position: relative;
    margin-bottom: 50px;
}

.input-dreamscape input{
    width: 100%;
    padding: 20px;
    background: rgba(51, 204, 204, 0.1);
    border: 3px solid #33cccc;
    border-radius: 18px;
    color: #33cccc;
    font-size: 18px;
    outline: none;
    transition: all 0.5s ease;
}

.input-dreamscape input:focus{
    border-color: #cc99ff;
    box-shadow: 0 0 40px #cc99ff;
    transform: scale(1.06);
    animation: prismaticRipple 1.5s infinite linear;
}

@keyframes prismaticRipple {
  0% { box-shadow: 0 0 40px #cc99ff; }
  50% { box-shadow: 6px 6px 50px #cc99ff, -6px -6px 50px #33cccc; }
  100% { box-shadow: 0 0 40px #cc99ff; }
}

.input-dreamscape label{
   position: absolute;
   top: -18px;
   left: 20px;
   color: #33cccc;
   font-size: 16px;
   background: rgba(10, 26, 46, 0.9);
   padding: 6px 16px;
   border-radius: 14px;
   transition: all 0.5s ease;
}

.input-dreamscape input:focus + label{
    color: #cc99ff;
    transform: translateY(-12px);
}

/* Nebula Burst Button */
.dreamscape-btn{
    width: 100%;
    padding: 22px;
    background: linear-gradient(135deg, #33cccc, #cc99ff, #ff6699);
    background-size: 600% 600%;
    border: none;
    border-radius: 45px;
    color: #0a1a2e;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    position: relative;
    transition: all 0.5s ease;
    animation: nebulaFlow 7s infinite ease-in-out;
}

@keyframes nebulaFlow {
  0% { background-position: 0% 0%; }
  50% { background-position: 600% 600%; }
  100% { background-position: 0% 0%; }
}

.dreamscape-btn:hover{
    transform: scale(1.15);
    box-shadow: 0 0 80px rgba(51, 204, 204, 1);
}

.dreamscape-btn::before{
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.9), transparent);
    transform: translate(-50%, -50%);
    transition: all 0.9s ease;
    border-radius: 50%;
}

.dreamscape-btn:hover::before{
    width: 400px;
    height: 400px;
    animation: nebulaBurst 1.5s infinite ease-out;
}

@keyframes nebulaBurst {
  0% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  100% { opacity: 0; transform: translate(-50%, -50%) scale(1.8); }
}

/* Sign-up Link with stardust Trail */
.dreamscape-link{
    text-align: center;
    margin-top: 45px;
    color: #33cccc;
    font-size: 17px;
}

.dreamscape-link a{
    color: #cc99ff;
    text-decoration: none;
    position: relative;
    transition: all 0.5s ease;
}

.dreamscape-link a:hover{
    text-shadow: 0 0 35px #cc99ff;
}

.dreamscape-link a::after{
    content: '';
    position: absolute;
    bottom: -12px;
    left: 0;
    width: 0;
    height: 6px;
    background: #cc99ff;
    box-shadow: 0 0 30px #cc99ff;
    transition: width 0.5s ease;
}

.dreamscape-link a:hover:after{
    width: 100%;
    animation: stardustTrail 1.4s infinite linear;
}

@keyframes stardustTrail {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
</style>


<!--<template>
    <div class="container">
        
        <div class="row justify-content-center">
            <div class="col-xl-10 col-log-12 col-md-9">
                <div class="card o-hidden border-0 shadow-lg my-5">
                    <div class="card-body p-0">
                        
                        <div class="row">
                            <div class="col-lg-6 d-none d-lg-block bg-pass-image"></div>
                            <div class="col-lg-6">
                                <div class="p-5">
                                    <div class="text-center">
                                        <h1 class="h4 text-gray-900 mb-4">Reset Password Form</h1>
                                        
                                        

                                    </div>
                                    <form class="user">
                                        
                                        <div class="form-group row">
                                            <div class="col-sm-6 mb-3 mb-sm-0">
                                                <input type="password" v-model="password" class="form-control form-control-user" id="exampleInputPassword" placeholder="Password">
                                            </div>
                                            <div class="col-sm-6">
                                                <input type="password" @change="confirmPass()" v-model="passwordConfirm" class="form-control form-control-user"
                                            id="exampleRepeatPassword" placeholder="Repeat Password">
                                            </div>
                                        </div>
                                        <a @click="ResetPass()" class="btn btn-primary btn-user btn-block">
                                            ResetPass
                                        </a>
                                    </form>
                                    <hr/>


                                </div>
                            </div>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
    </div> 
</template>-->