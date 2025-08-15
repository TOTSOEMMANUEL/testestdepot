<template>
    <div class="container-wapper">
    <div class="container-fluid">
        <div class="login-box">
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
            <form>
                <div class="input-box">
                    <input v-model="email" type="email" required>
                    <label>Email</label>
                </div>
                <div class="input-box">
                    <input v-model="password" type="password" required>
                    <label>Password</label>
                </div>
                <div class="forgot-pass">
                    <a href="#">Forgot your password?</a>
                </div>
                <button @click="login" :disabled="isLoggedIn" :loading="isLoggedIn" class="btn">{{ isLoggedIn ? 'Loging...' : 'Login' }}  Login</button>
                <div class="signup-link">
                    <a href="#">Signup</a>
                </div>
            </form>
        </div>
       
            <span class="circle" v-for="i in 50" :key="i" :style="{ '--i': i - 1 }"></span>
        
    </div>
</div>
</template>

<script>
import { ref } from 'vue';
import axios from 'axios';

export default {
    name: "Login",
      
        data() {
            return {
                email: '',
                password: '',
                isLoggedIn : false,
            }
        },

        methods: {
               /* async login() {
    try {
        const response = await axios.post('/api/login', {
            email: this.email,
            password: this.password
        });

        // Vérifiez si la réponse est valide
        if (response && response.data) {
            const { access_token } = response.data; // Récupérer le token
            localStorage.setItem('token', access_token);
            this.$router.push('/home'); // Rediriger vers la page d'accueil
        } else {
            throw new Error('Réponse invalide du serveur');
        }
    } catch (error) {
        console.error('Erreur lors de la connexion:', error);
        if (error.response) {
            // Si une réponse est reçue, afficher les détails
            console.error('Détails de l\'erreur:', error.response.data);
            notify('Identifiants invalides. Veuillez réessayer.');
        } else {
            // Si aucune réponse, problème de réseau ou autre
            notify('Une erreur est survenue. Veuillez vérifier votre connexion.');
        }
    }
} */

/* async login() {
if (this.email === '' || this.password === '') {
            alert('Please fill all fields');
        }else{
             axios.post('/api/login',{
                email: this.email,
            password: this.password
             }).then((res)=>{

                 if(res.data.status === 200){ 
                  localStorage.setItem('token',res.data.access_token)
                  this.isLoggedIn = true;
                  window.location.href= '/'
                 }else{
                    alert(res.data.message);
                } 
                
             }) .catch((err)=>{
              alert(err.response.data.message);
             }); 
        }
            }, */
            
            

}
}
</script>

<style scoped>

/* animation texte clignotant MTA6 GOPIC: DEBUT */
.brand-text{
  /* color: #484848; */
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

   
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
}
.container-wapper {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: #1f293a;
}
.container-fluid {
    position: relative;
    width: 256px;
    height: 256px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.container-fluid span {
    position: absolute;
    left: 0;
    width: 32px;
    height: 6px;
    background: #2c4766;
    border-radius: 8px;
    transform-origin: 128px;
    transform: scale(2.2) rotate(calc(var(--i) * (360deg / 50)));
    animation: animateBlink 3s linear infinite;
    animation-delay: calc(var(--i) * (3s / 50));
}
@keyframes animateBlink {
    0% {
        background: #0ef;
    }
    25% {
        background: #2c4766;
    }
}
.login-box {
    position: absolute;
    width: 400px;
}
.login-box form {
    width: 100%;
    padding: 0 70px;
}
/* h2 {
    font-size: 2em;
    color: #0ef;
    text-align: center;
} */
.input-box {
    position: relative;
    margin: 25px 0;
}
.input-box input {
    width: 100%;
    height: 50px;
    background: transparent;
    border: 2px solid #2c4766;
    outline: none;
    border-radius: 40px;
    font-size: 1em;
    color: #fff;
    padding: 0 20px;
    transition: .5s ease;
}
.input-box input:focus,
.input-box input:valid {
    border-color: #0ef;
}
.input-box label {
    position: absolute;
    top: 50%;
    left: 20px;
    transform: translateY(-50%);
    font-size: 1em;
    color: #fff;
    pointer-events: none;
    transition: .5s ease;
}
.input-box input:focus~label,
.input-box input:valid~label {
    top: 1px;
    font-size: .8em;
    background: #1f293a;
    padding: 0 6px;
    color: #0ef;
}
.forgot-pass {
    margin: -15px 0 10px;
    text-align: center;
}
.forgot-pass a {
    font-size: .85em;
    color: #fff;
    text-decoration: none;
}
.forgot-pass a:hover {
    text-decoration: underline;
}
.btn {
    width: 100%;
    height: 45px;
    background: #0ef;
    border: none;
    outline: none;
    border-radius: 40px;
    cursor: pointer;
    font-size: 1em;
    color: #1f293a;
    font-weight: 600;
}
.signup-link {
    margin: 20px 0 10px;
    text-align: center;
}
.signup-link a {
    font-size: 1em;
    color: #0ef;
    text-decoration: none;
    font-weight: 600;
}
.signup-link a:hover {
    text-decoration: underline;
}

/* gerer le responsive de la section 'over': debut */

.circle {
    width: 20px; /* Ajustez la taille */
    height: 20px; /* Ajustez la taille */
    background-color: rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    margin: 5px; /* Espace entre les cercles */
    animation: pulse 1s infinite;
    position: relative;
}

@keyframes pulse {
    0% {
        transform: scale(1);
    }
    50% {
        transform: scale(1.5);
    }
    100% {
        transform: scale(1);
    }
}
/* gerer le responsive de la section 'over': fin */
</style>