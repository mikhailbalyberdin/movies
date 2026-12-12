import type { genreObj } from "../type/type";

export class Model {
    token: string;
    genreList: genreObj[]|null;
    movieList
    langCode: Object|null;
    constructor() {
        this.langCode=null;
        this.genreList = null;
        this.token = import.meta.env.VITE_TOKEN;
        this.langCode = null;

    }

    async languageConvert() {
        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${this.token}`,
            },
        };

        const languages = await(await fetch("https://api.themoviedb.org/3/configuration/languages", options)).json();
        this.langCode = Object.fromEntries(languages.map(lang=>([`${lang.name}`.toLowerCase(), lang.iso_639_1])));
        console.log(this.langCode);
    }

    async getGenre() {
        const options = {
            method: 'GET',
            headers: {
        accept: 'application/json',
        Authorization: `Bearer ${this.token}`,
        }
    };

    const genreData = await (await fetch('https://api.themoviedb.org/3/genre/movie/list?language=en', options)).json();
    this.genreList = await genreData.genres;
    }

    async getByGenreId(genreId: string) {
        const options = {
            method: 'GET',
            headers: {
        accept: 'application/json',
        Authorization: `Bearer ${this.token}`,
        }
    };

    const movieData =  await (await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}`, options)).json();
    // this.movieList = await movieData.genres;
    const movieList = movieData.results;
    return movieList;
    }

    async getByForm(form: HTMLFormElement|null) {
        const formData = new FormData(form);
        console.log(formData.get("search"), formData.get("radio-genre"), formData.get("low-year"), formData.get("high-year"), formData.get("min-rate"), formData.get("lang-select"));
        const title = formData.get("search");
        const genre = formData.get("radio-genre");
        const minYear = formData.get("low-year");
        const maxYear = formData.get("high-year");
        const minRate = formData.get("min-rate");
        const lang = formData.get("lang-select");
        const sortOption = formData.get("sort-select");
        console.log(sortOption);
        

        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${this.token}`,
            },
        };

        const filters = {
            "query": title,
            "with_genres": genre,
            "vote_average.gte": minRate,
            "with_original_language": lang,
            "sort_by": sortOption,
        }

        if (lang==="any") {
            delete filters["with_original_language"];
        }
        if(!genre) {
            delete filters["with_genres"];
        }

        const searchParams = new URLSearchParams(filters);
        const urlRequest = searchParams.toString();
        console.log(urlRequest);

    const movieData = await (await fetch(`https://api.themoviedb.org/3/discover/movie?${searchParams}`, options)).json();
    console.log(movieData);
    const movieList = movieData.results;
    const filterMovie = movieList.filter((movie)=>{
        const date = new Date(movie.release_date);
        const dateYear = date.getFullYear();
        return Number(dateYear)<=Number(maxYear)&&Number(dateYear)>=Number(minYear);
    })
    console.log(movieList);
    console.log(filterMovie);
    return movieList;
    }
}
