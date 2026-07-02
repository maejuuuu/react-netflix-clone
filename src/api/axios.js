import axios from "axios";

const instance = axios.create({
        baseURL: "https://api.themoviedb.org/3",
        params: {
                api_key: "baca2e0e4e9b8e12b164fb937292c480",
                language: "ko-KR",
        },
});

export default instance;
