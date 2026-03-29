
import { Component } from "react"


export class Search extends Component {
    constructor(props) {
        super(props)
        this.state = {
            activity: 'all'
        }
    }
    onToggleActive = (value) => {
        this.setState({activity: value}
        )
    }

    render() {
        const { onSearchEnter, onSwapFilter } = this.props;
        const { activity } = this.state;

        return (
            <>
                <div className="search-container">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Пошук співробітника"
                        onChange={onSearchEnter} />
                    <div className="filters">
                        <button className={"filter " + (activity === 'all' ? 'active' : '') } data-filter='all' onClick={(e) => { onSwapFilter(e.currentTarget.dataset.filter); this.onToggleActive(e.currentTarget.dataset.filter) }}> Усі</button>
                        <button className={"filter " + (activity === 'to-rise' ? 'active' : '') } data-filter='to-rise' onClick={(e) => { onSwapFilter(e.currentTarget.dataset.filter); this.onToggleActive(e.currentTarget.dataset.filter)}} > на підвищення</button>
                        <button className={"filter " + (activity === 'most-slary' ? 'active' : '') } data-filter='most-slary' onClick={(e) => { onSwapFilter(e.currentTarget.dataset.filter); this.onToggleActive(e.currentTarget.dataset.filter) }}> дохід більше 1000$</button>
                    </div>
                </div>
            </>
        )
    }

}