import styles from "./movies.module.css";

// Title

export const moviesParams = {
    class: [styles.movies],
    tagName: "section",
    attributes: {},
}

export const titleContainerParams = {
    class: [],
    tagName: "div",
    attributes: {},
}

export const actionTextParams = {
    class: [],
    tagName: "span",
    attributes: {},
    text: "EXPLORE THE ARCHIVE",
}

export const titleParams = {
    class: [],
    tagName: "h1",
    attributes: {},
    text: "Movies",
}

export const subTitleParams = {
    class: [],
    tagName: "p",
    attributes: {},
    text: "Browse remarkable stories from every era, mood, and corner of cinema",
}

// Input - search titles

export const formParams = {
    class: [],
    tagName: "form",
    attributes: {"data-search-form": "", id: "movie-search"},
} 

export const searchParams = {
    class: [],
    tagName: "input",
    attributes: { type: "text", name: "search", placeholder: "Search titles" },
}

export const submitButtonParams = {
    class: [],
    tagName: "input",
    attributes: {type: "submit", "data-search-submit": ""},
}

export const openFilterParams = {
    class: [],
    tagName: "button",
    attributes: {"data-filter": "open"},
    text: "Filters",
}

// Genres - array of buttons

export const genreContainerParams = {
    class: [styles.genreContainer],
    tagName: "div",
    attributes: {},
}

export const genreButtonParams = {
    class: [styles.genre],
    tagName: "button",
    attributes: {},
}

// Cards of movies - ul

export const movieListParams = {
    class: [styles.movieList],
    tagName: "ul",
    attributes: {},
}

export const movieCardParams = {
    class: [styles.movieCard],
    tagName: "article",
    attributes: {},
}

export const imageContainerParams = {
    class: [styles.imageContainer],
    tagName: "img",
    attributes: {},
}

export const realImageParams = {
    class: [styles.realImage],
    tagName: "div",
    attributes: {},
}

export const movieTitleParams = {
    class: [styles.cardTitle],
    tagName: "h2",
    attributes: {},
    text: "",
}

export const realImageContainerParams = {
    class: [styles.realImageContainer],
    tagName: "div",
    attributes: {},
}

export const titleRateContainerParams = {
    class: [styles.titleRate],
    tagName: "div",
}

export const rateContainerParams = {
    class: [styles.rateStar],
    tagName: "div",
}

export const rateParams = {
    class: [styles.rate],
    tagName: "h3",
}

export const starParams = {
    class: [styles.star],
    tagName: "div",
}





// Filters

export const filterParams = {
    class: [styles.filterSection],
    tagName: "section",
}

export const filterHeaderParams = {
    class: [styles.filterHeader],
    tagName: "div",
}

export const textCrossContainerParams = {
    class: [styles.crossTextContainer],
    tagName: "div",
}

export const smallTitleParams = {
    class: [styles.smallTitle],
    tagName: "p",
    text: "REFINE RESULTS"
}

export const crossParams = {
    class: [styles.crossButton],
    tagName: "button",
    attributes: {"data-cross": "cross"},
}

export const bigTitleParams = {
    class: [styles.bigTitle],
    tagName: "p",
    text: "Filters"
}
// genres
export const genreHeaderParams = {
    class: [styles.genreHeader],
    tagName: "div",
}

export const genreTextParams = {
    class: [styles.genreTitle],
    tagName: "p",
    text: "Genre",
}

export const genreListParams = {
    class: [styles.genreList],
    tagName: "div",
    attributes: {},
}

export const radioGenreParams = {
    class: [styles.radioButton],
    tagName: "input",
    attributes: {type: "radio", id: "", name: "radio-genre", form: "movie-search", },
}

export const genreLabelParams = {
    class: [styles.genreLabel],
    tagName: "label",
    attributes: { for: "" },
}
// release year
export const yearHeaderParams = {
    class: [styles.yearHeader],
    tagName: "div",
}

export const yearTitleParams = {
    class: [styles.yearTitle],
    tagName: "div",
    attributes: {},
    text: "Release year"
}

export const yearInputContainerParams = {
    class: [styles.yearInputContainer],
    tagName: "div",
}

export const lowYearParams = {
    class: [styles.yearInput],
    tagName: "input",
    attributes: {type: "number", id: "low-year", name: "low-year", form: "movie-search", value: "1990"},
}

export const highYearParams = {
    class: [styles.yearInput],
    tagName: "input",
    attributes: {type: "number", id: "high-year", name: "high-year", form: "movie-search", value: "2026"},
}

// rating

export const ratingParams = {
    class: [styles.rateHeader],
    tagName: "div",
}

export const ratingTitleParams = {
    class: [styles.rateTitle],
    tagName: "div",
    attributes: {},
    text: "Minimum rating",
}

export const rateRangeParams = {
    class: [styles.rateRange],
    tagName: "input",
    attributes: {type: "range", id: "min-rate", name: "min-rate", form: "movie-search", value: "7", min: "0", max: "10"},
}

// original language

export const langParams = {
    class: [styles.langHeader],
    tagName: "div",
}

export const langLabelParams = {
    class: [styles.langTitle],
    tagName: "label",
    attributes: {for: "lang-select"},
    text: "Original language",
}

export const langSelectParams = {
    class: [styles.langSelect],
    tagName: "select",
    attributes: {id: "lang-select", name: "lang-select", form: "movie-search"},
    text: "Original language",
}

export const langOptionParams = {
    class: [styles.langOption],
    tagName: "option",
    attributes: {value: "any"},
    text: "any language",
}

// Lang/Sort container

export const langSortContainerParams = {
    class: [styles.langSort],
    tagName: "div",
}

// Sorting

export const sortContainerParams = {
    class: [styles.sortContainer],
    tagName: "div",
}

export const sortLabelParams = {
    class: [styles.sortTitle],
    tagName: "div",
    text: "Sort By",
}

export const sortSelectParams = {
    class: [styles.sortSelect],
    tagName: "select",
    attributes: {id: "sort-select", name: "sort-select", form: "movie-search"},
}

export const sortOptionParams = {
    class: [],
    tagName: "option",
    attributes: {value: ""},
}

// reset/submit
export const resetSubmitParams = {
    class: [styles.resetSubmit],
    tagName: "div",
}

export const resetParams = {
    class: [styles.resetSubmitButton, styles.resetButton],
    tagName: "input",
    attributes: {type: "reset", form: "movie-search"},
    text: "reset",
}

export const submitParams = {
    class: [styles.resetSubmitButton, styles.submitButton],
    tagName: "input",
    attributes: {type: "submit", form: "movie-search"},
    text: "submit",
}
