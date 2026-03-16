import axios from 'axios';
import type { AxiosResponse } from 'axios';

interface Todo { // jo bhi data ana ha ye bhejna ha uska structure define karna hota ha ts me
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

axios.get('https://jsonplaceholder.typicode.com/todos/1')
    .then(response => {
        console.log(response);
})

// {
//   "userId": 1,
//   "id": 1,
//   "title": "delectus aut autem",
//   "completed": false
// }

// const fetchData = async (): Promise<AxiosResponse<Todo>> => {
//     return await axios.get<Todo>('https://jsonplaceholder.typicode.com/todos/1');
// }

// using axios
const fetchData = async () => {
    try {
        const response: AxiosResponse<Todo> = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
        console.log("Data: ", response.data);
        console.log("Status: ", response.status);
        console.log("Headers: ", response.headers);
        return response;
    } catch (error: any) {
        if(axios.isAxiosError(error)){
            console.log("Axios error message: ", error.message);
            if(error.response){
                console.log("Axios error response data: ", error.response.data);
                console.log("Axios error response status: ", error.response.status);
            }
        }

    }
}

// using fetch function
const fetchDataWithFetch = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: Todo = await response.json();
        console.log("Data: ", data);
        return data;
    }
    catch (error) {
        console.log("Fetch error: ", error);
    }
}