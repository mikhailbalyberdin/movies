import type { genreObj } from "../../type/type";
import {Creator} from "../creator";
import { mainParams } from "./mainParams";
import { Movies } from "./movies/movies";

export class MainView {
    mainElement
    movies
    constructor() {
        this.mainElement = new Creator(mainParams).getElement();
        this.movies = new Movies();
    }

    showMovies(results:[]) {
        this.mainElement.append(this.movies.buildMovies(results));
    }

    buildMovies(genres: genreObj[], languages: Record<string, string>) {
        this.mainElement.append(this.movies.build(genres, languages));
    }

    clear() {
        this.movies.selfRemove();
    }

    deleteMovies() {
        this.movies.clear();
    }
}