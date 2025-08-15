/* import axios from 'axios';

export const getUserInfo= () => {
    try {
        const response = axios.get('/api/user'); // Assurez-vous que l'API renvoie les informations de l'utilisateur
        return response.data; // Renvoie les données de l'utilisateur
    } catch (error) {
        console.error('Erreur lors de la récupération des informations de l\'utilisateur:', error);
        return null; // Gérer l'erreur comme vous le souhaitez
    }
}; */

import axios from 'axios';

export const getInfoUser = async (token) => {
    try {
        const response = axios.get('/user', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data.user; // Renvoie les données de l'utilisateur
    } catch (error) {
        console.error('Erreur lors de la récupération des informations utilisateur:', error);
        throw error; // Relance l'erreur pour la gérer dans le composant
    }
};