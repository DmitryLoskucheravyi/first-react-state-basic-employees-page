import { Component } from "react"
import 'bootstrap/dist/css/bootstrap.min.css';

export class Search extends Component {
    constructor(props) {
        super(props)
        this.state = {
            activity: 'all'
        }
    }

    onToggleActive = (value) => {
        this.setState({ activity: value })
    }

    render() {
        const { onSearchEnter, onSwapFilter } = this.props;
        const { activity } = this.state;

        return (
            <>
                <div className="search-container bg-dark bg-gradient mb-2 p-4 rounded shadow-sm">

                    <input
                        type="text"
                        className="search-input form-control mb-3"
                        placeholder="Пошук співробітника"
                        onChange={onSearchEnter}
                    />

                    <div className="filters d-flex gap-2 flex-wrap">

                        <button
                            className={
                                "filter btn " +
                                (activity === 'all'
                                    ? 'btn-primary'
                                    : 'btn-outline-light')
                            }
                            data-filter='all'
                            onClick={(e) => {
                                onSwapFilter(e.currentTarget.dataset.filter);
                                this.onToggleActive(e.currentTarget.dataset.filter)
                            }}
                        >
                            Усі
                        </button>

                        <button
                            className={
                                "filter btn " +
                                (activity === 'to-rise'
                                    ? 'btn-primary'
                                    : 'btn-outline-light')
                            }
                            data-filter='to-rise'
                            onClick={(e) => {
                                onSwapFilter(e.currentTarget.dataset.filter);
                                this.onToggleActive(e.currentTarget.dataset.filter)
                            }}
                        >
                            на підвищення
                        </button>

                        <button
                            className={
                                "filter btn " +
                                (activity === 'most-slary'
                                    ? 'btn-primary'
                                    : 'btn-outline-light')
                            }
                            data-filter='most-slary'
                            onClick={(e) => {
                                onSwapFilter(e.currentTarget.dataset.filter);
                                this.onToggleActive(e.currentTarget.dataset.filter)
                            }}
                        >
                            дохід більше 1000$
                        </button>

                    </div>
                </div>
            </>
        )
    }
}