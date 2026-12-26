import { Model } from "../model/model";
import { View } from "../view/view";
import styles from "../view/main/movies/movies.module.css";

export class Controller {
    model
    view
    constructor() {
        this.model = new Model();
        this.view = new View();
        this.headerListeners();
    }

    headerListeners() {
        this.view.app?.addEventListener("click", async (event) => {
            const isElement = event.target;
            if (isElement) {
                const isAnchorLink = isElement.getAttribute("data-anchor-link");
                if (isAnchorLink) {
                    const anchorData = isElement.dataset.anchorLink;
                    if (anchorData === "Movies") {
                        await this.model.getGenre();
                        await this.model.languageConvert();
                        this.view.clearMain();
                        this.view.buildMoviesPage(this.model.genreList, this.model.langCode);
                        this.view.main.movies.form?.addEventListener("submit", async(event) => {
                            event.preventDefault();
                            const searchForm = this.view.main.movies.form;
                            this.view.clearMovieList();
                            // this.view.buildMovieCards(await this.model.getByForm(searchForm));
                            await this.model.getByForm(searchForm);
                            this.view.buildMovieCards(this.model.sortMovies());
                        })
                    }
                }
                const isGenreButton = isElement.getAttribute("data-genre");
                if(isGenreButton) {
                    this.view.clearMovieList();
                    this.model.getByGenreId(isGenreButton);
                    this.view.buildMovieCards(await this.model.getByGenreId(isGenreButton), this.model.langCode());
                    console.log(this.view.main.mainElement);
                }

                const isCloseButton = isElement.getAttribute("data-cross");
                if (isCloseButton) {
                    console.log(isElement);
                    this.view.main.movies.moviesElement.classList.remove(styles.open)
                }

                const isOpenFilter = isElement.getAttribute("data-filter");
                if (isOpenFilter) {
                    this.view.main.movies.moviesElement.classList.add(styles.open)
                }
            }
        })
    }

    filterListener() {

    }

    formListener(form) {
        form.addEventListener("submit", async (event)=> {
            this.model.getByForm(form);
        })
    }
}