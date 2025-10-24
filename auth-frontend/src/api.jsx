import axios from 'axios'


export default function googltAuth (code){
   return  axios.get(`http://localhost:3000/auth/google?code=${code}`);

}