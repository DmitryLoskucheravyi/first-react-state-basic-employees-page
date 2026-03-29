import { Component } from "react"


export class UserCreate extends Component {

    constructor(props) {
        super(props)
        this.state = {
            name: '',
            salary: ''
        }
    }

    onChangeValue = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        })
    }
    onChangeState = () => {
        this.setState({
            name: '',
            salary: ''
        })
    }
    render() {

        const { name, salary } = this.state
        const { onAdd } = this.props

        return (
            <>
                <div className="create-user-container">
                    <h2>Додайте нового співробітника</h2>
                    <form className="add-wrapper" onSubmit={(e) => {e.preventDefault()}}>
                        <input type="text"
                            className="add-user-name"
                            placeholder="Ім'я"
                            name='name'
                            onChange={this.onChangeValue}
                            value={name}

                        />
                        <input type="text"
                            className="add-user-salary"
                            placeholder="З/П в $"
                            name='salary'
                            onChange={this.onChangeValue}
                            value={salary}
                        />
                        <button className="add-user-btn bnt-hover" type="submit" onClick={(e) => {onAdd(name, salary); this.onChangeState() }}>Додати</button>
                    </form>
                </div>
            </>
        )
    }

}