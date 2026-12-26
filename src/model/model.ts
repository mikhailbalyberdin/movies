import type { genreObj, langObj, movieByGenreObj, movieObj } from "../type/type";

export class Model {
    token: string;
    genreList: genreObj[]|null;
    movieList
    langCode: Object|null;
    filter: Object|null;
    
    constructor() {
        this.filter = null;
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

        const languages: langObj[] = await(await fetch("https://api.themoviedb.org/3/configuration/languages", options)).json();
        this.langCode = Object.fromEntries(languages.map(lang =>([`${lang.name}`.toLowerCase(), lang.iso_639_1])));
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

    const  genreData = await (await fetch('https://api.themoviedb.org/3/genre/movie/list?language=en', options)).json();
    console.log(genreData);
    this.genreList = await genreData.genres;
    }

    async getByGenreId(genreId: string): Promise<movieObj[]> {
        const options = {
            method: 'GET',
            headers: {
        accept: 'application/json',
        Authorization: `Bearer ${this.token}`,
        }
    };

    const movieData: movieByGenreObj =  await (await fetch(`https://api.themoviedb.org/3/discover/movie?with_genres=${genreId}`, options)).json();
    console.log(movieData);
    const movieList = movieData.results;
    return movieList;
    }

    async getByForm(form: HTMLFormElement|null) {
        const formData = new FormData(form);
        const title = formData.get("search");
        const genre = formData.get("radio-genre");
        const minYear = formData.get("low-year");
        const maxYear = formData.get("high-year");
        const minRate = formData.get("min-rate");
        const lang = formData.get("lang-select");
        const sortOption = formData.get("sort-select");

        this.filter = {
            genre: genre,
            minYear: minYear,
            maxYear: maxYear,
            minRate: minRate,
            lang: lang,
            sortOption: sortOption,
        }

        const options = {
            method: 'GET',
            headers: {
                accept: 'application/json',
                Authorization: `Bearer ${this.token}`,
            },
        };

    const movieData = await (await fetch(`https://api.themoviedb.org/3/search/movie?query=${title}`, options)).json();
    this.movieList = movieData.results;
    console.log(this.movieList);
    }

    filterMovies() {
        this.filterMovie = this.movieList.filter((movie)=>{
            // language
            const isAny = this.filter.lang==="any";
            const isLang = isAny ? true : movie["with_original_language"]===this.filter.lang;
            // genre
            const isGenre = this.filter.genre ? movie.genre_ids.includes(Number(this.filter.genre)) : true;
            // year
            const date = new Date(movie.release_date);
            const dateYear = date.getFullYear();
            const isYear = Number(dateYear)<=Number(this.filter.maxYear)&&Number(dateYear)>=Number(this.filter.minYear);
            // rate
            const isRate = movie.vote_average>=this.filter.minRate;
            return isGenre&&isLang&&isYear&&isRate;
        })
    }

    sortMovies() {
        console.log(this.filter.sortOption);

        if (this.filter.sortOption==="primary_release_date.desc") {
            this.movieList.sort((a, b) => {
                const dateA = new Date(a.release_date);
                const dateB = new Date(b.release_date);
                return dateB.getTime()-dateA.getTime();
            })
        }

        if (this.filter.sortOption === "vote_average.desc") {
            this.movieList.sort((a, b) => {
                return b.vote_average - a.vote_average;
            })
        }

        if (this.filter.sortOption === "popularity.desc") {
            this.movieList.sort((a, b) => {
                return b.vote_count-a.vote_count;
            })
        }

        if (this.filter.sortOption === "title.asc") {
            this.movieList.sort((a, b) => {
                if (a.title<b.title) {
                    return -1;
                } else { return 1};
            })
        }

        return this.movieList;
    }
}
