import { Component } from "react"
import 'bootstrap/dist/css/bootstrap.min.css';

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
                <div className="create-user-container bg-dark bg-gradient mt-2 text-white p-4 rounded shadow-sm">

                    <h2 className="h4 mb-3">
                        Додайте нового співробітника
                    </h2>

                    <form
                        className="add-wrapper d-flex gap-2 flex-wrap"
                        onSubmit={(e) => { e.preventDefault() }}
                    >

                        <input
                            type="text"
                            className="add-user-name form-control"
                            placeholder="Ім'я"
                            name='name'
                            onChange={this.onChangeValue}
                            value={name}
                        />

                        <input
                            type="text"
                            className="add-user-salary form-control"
                            placeholder="З/П в $"
                            name='salary'
                            onChange={this.onChangeValue}
                            value={salary}
                        />

                        <button
                            className="add-user-btn bnt-hover btn btn-warning text-dark fw-semibold"
                            type="submit"
                            onClick={() => {
                                onAdd(name, salary);
                                this.onChangeState()
                            }}
                        >
                            Додати
                        </button>

                    </form>
                </div>
            </>
        )
    }
}