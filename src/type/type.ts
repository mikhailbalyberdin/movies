export interface genreObj {
    id: number;
    name: string;
}

export interface langObj {
    english_name: string;
    iso_639_1: string;
    name: string;
}

export interface movieByGenreObj {
    page: string;
    results: movieObj[],
    total_pages: number;
    total_results: number;
}

export interface movieObj {
    adult: boolean;
    backdrop_path: string;
    genre_ids: number[],
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    softcore: boolean;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
}


// export interface