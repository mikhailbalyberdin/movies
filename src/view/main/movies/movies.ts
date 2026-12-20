import { actionTextParams, bigTitleParams, crossParams, filterHeaderParams, filterParams, formParams, genreButtonParams, genreContainerParams, genreHeaderParams, genreLabelParams, genreListParams, genreTextParams, highYearParams, imageContainerParams, langLabelParams, langOptionParams, langParams, langSelectParams, langSortContainerParams, lowYearParams, movieCardParams, movieListParams, moviesParams, movieTitleParams, openFilterParams, radioGenreParams, rateContainerParams, rateParams, rateRangeParams, ratingParams, ratingTitleParams, realImageContainerParams, realImageParams, resetParams, resetSubmitParams, searchParams, smallTitleParams, sortContainerParams, sortLabelParams, sortOptionParams, sortSelectParams, starParams, submitButtonParams, submitParams, subTitleParams, textCrossContainerParams, titleContainerParams, titleParams, titleRateContainerParams, yearHeaderParams, yearInputContainerParams, yearTitleParams } from "./moviesParams";
import { Creator } from "../../creator";


export class Movies{
    moviesElement: HTMLElement|null
    movieList: HTMLElement|null
    form: HTMLElement|null
    languages: string[]
    sortOptions: string[]
    constructor() {
        this.moviesElement = null;
        this.movieList = null;
        this.form = null;
    }


    build(genres, languages) {
        this.moviesElement = new Creator(moviesParams).getElement();
        this.moviesElement.append(this.buildTitle(), this.buildSearch(), this.buildGenres(genres), this.buildFilters(genres, languages));
        return this.moviesElement;
    }

    buildFilters(genres, languages) {
        console.log(languages);
        const filters = new Creator(filterParams).getElement();

        const filterHeader = new Creator(filterHeaderParams).getElement();
        const textCross = new Creator(textCrossContainerParams).getElement();
        const smallTitle = new Creator(smallTitleParams).getElement();
        const cross = new Creator(crossParams).getElement();
        textCross.append(smallTitle, cross);
        const bigTitle = new Creator(bigTitleParams).getElement();
        filterHeader.append(textCross, bigTitle);

        const genreHeader = new Creator(genreHeaderParams).getElement();
        const genreText = new Creator(genreTextParams).getElement();
        const genreList = new Creator(genreListParams).getElement();
        genreHeader.append(genreText);
        for (const genre of genres) {
            const currentRadioParams = {
                ...radioGenreParams,
                attributes: {
                    ...radioGenreParams.attributes,
                    id: genre.id,
                    value: genre.id,
                }
            }
            const currentGenreLableParams = {
                ...genreLabelParams,
                attributes: {
                    ...genreLabelParams.attributes,
                    for: genre.id,
                },
                text: genre.name,
            }
            const radioGenre = new Creator(currentRadioParams).getElement();
            const radioLabel = new Creator(currentGenreLableParams).getElement();
            genreList.append(radioGenre, radioLabel);
        }
        genreHeader.append(genreList);

        const yearHeader = new Creator(yearHeaderParams).getElement();
        const yearTitle = new Creator(yearTitleParams).getElement();
        const yearInputContainer = new Creator(yearInputContainerParams).getElement();
        const lowYear = new Creator(lowYearParams).getElement();
        const highYear = new Creator(highYearParams).getElement();
        yearInputContainer.append(lowYear, highYear);
        yearHeader.append(yearTitle, yearInputContainer);

        const rating = new Creator(ratingParams).getElement();
        const rateTitle = new Creator(ratingTitleParams).getElement();
        const rateRange = new Creator(rateRangeParams).getElement();
        rating.append(rateTitle, rateRange);

        const langSortContainer = new Creator(langSortContainerParams).getElement();

        const langHeader = new Creator(langParams).getElement();
        const langLabel = new Creator(langLabelParams).getElement();
        const langSelect = new Creator(langSelectParams).getElement();
        const langOption = new Creator(langOptionParams).getElement();
        langSelect.append(langOption);
        for (const lang in languages) {
            const currentLangOptionParams = {
                ...langOptionParams,
                attributes: {
                    ...langOptionParams.attributes,
                    value: languages[lang],
                },
                text: lang,
            }
            const langOption = new Creator(currentLangOptionParams).getElement();
            langSelect.append(langOption);
        }
        langHeader.append(langLabel, langSelect);


        const sortOptions = {"popularity": "popularity.desc", "release date": "primary_release_date.desc", "title": "title.asc", "rate": "vote_average.desc", "vote": "vout_count.desc", "revenue": "revenue.desc"}
        const sortContainer = new Creator(sortContainerParams).getElement();
        const sortSelect = new Creator(sortSelectParams).getElement();
        for (const option in sortOptions) {
            const currentSortOptionParams = {
                ...sortOptionParams,
                attributes: {
                    ...sortOptionParams.attributes,
                    value: sortOptions[option],
                },
                text: option,
            }
            const sortOption = new Creator(currentSortOptionParams).getElement();
            sortSelect.append(sortOption);
        }
        const sortLabel = new Creator(sortLabelParams).getElement();
        sortContainer.append(sortLabel, sortSelect);

        langSortContainer.append(langHeader, sortContainer);

        const resetSubmit = new Creator(resetSubmitParams).getElement();
        const reset = new Creator(resetParams).getElement();
        const submit = new Creator(submitParams).getElement();
        resetSubmit.append(reset, submit);


        filters.append(filterHeader, genreHeader, yearHeader, rating, langSortContainer, resetSubmit);
        return filters;
    }

    buildTitle() {    
        const titleContainer = new Creator(titleContainerParams).getElement();
        const actionText = new Creator(actionTextParams).getElement();
        const title = new Creator(titleParams).getElement();
        const subtitle = new Creator(subTitleParams).getElement();
        titleContainer.append(actionText, title, subtitle);
        return titleContainer;
}

    buildSearch() {
        this.form = new Creator(formParams).getElement();
        const searchTitle = new Creator(searchParams).getElement();
        const submitButton = new Creator(submitButtonParams).getElement();
        const openFilter = new Creator(openFilterParams).getElement();

        this.form.append(searchTitle, submitButton, openFilter);
        return this.form;
    }

    buildGenres(genres) {
        const genreContainer = new Creator(genreContainerParams).getElement();

        for ( const genre of genres ) {
            const currentGenreParams = {
                ...genreButtonParams,
                attributes: {
                    ...genreButtonParams.attributes,
                    "data-genre": genre.id,
                },
                text: genre.name,
            }
            const genreElement = new Creator(currentGenreParams).getElement();
            genreContainer.append(genreElement);
        }

        return genreContainer;
    }

    buildMovies(results) {
        this. movieList = new Creator(movieListParams).getElement();
        results.forEach(element => {
            const card = new Creator(movieCardParams).getElement();
            
            const titleRateContainer = new Creator(titleRateContainerParams).getElement();
            const rateContainer = new Creator(rateContainerParams).getElement();
            const currentRateParams = {
                ...rateParams,
                text: element.vote_average,
            }
            const rate = new Creator(currentRateParams).getElement();
            const star = new Creator(starParams).getElement();
            movieTitleParams.text = element.title;
            const cardTitle = new Creator(movieTitleParams).getElement();
            rateContainer.append(rate, star);
            titleRateContainer.append(cardTitle, rateContainer);

            const currentImageContainerParams = {
                ...imageContainerParams,
                attributes: {src: `https://image.tmdb.org/t/p/w500/${element.poster_path}`}
            }

            const imageContainer = new Creator(currentImageContainerParams).getElement();

        
            const currentRealImageParams = {
                ...realImageParams,
                // attributes: {src: `https://image.tmdb.org/t/p/w500/${element.poster_path}`},
            }
            const realImage = new Creator(currentRealImageParams).getElement();
            realImage.style.backgroundImage = `url(https://image.tmdb.org/t/p/w500/${element.poster_path})`;
            const realImageContainer = new Creator(realImageContainerParams).getElement();
            realImageContainer.append(realImage);

            card.append(imageContainer, realImageContainer, titleRateContainer);
            this.movieList?.append(card);
        });
        return this.movieList;
    }

    clear() {
        this.movieList?.remove();
    }

    selfRemove() {
        this.moviesElement?.remove();
    }
}