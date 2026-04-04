import 'bootstrap/dist/css/bootstrap.min.css';
import '../../index.css'

export const User = (props) => {

    const { name, salary, onDelete, increase, onProp, rise } = props
    let increaseIcon = rise ? 'block' : 'not'
    let bgc = {backgroundColor: increase ? '#212529'  :  '#444444'}
    return (
        <li style={bgc} className={"list-group-item d-flex mb-1 justify-content-between align-items-center text-white py-3 px-3"}>

            <p
                className='emp-name mb-0 fw-semibold me-3'
                onClick={onProp}
                data-prop='rise'
                style={{ cursor: 'pointer' }}
            >
                {name}
            </p>

            <p className="emp-salary mb-0 text-warning fw-bold me-3">
                {salary}$
            </p>

            <div className="icon d-flex align-items-center gap-2 ms-auto">

                 <svg
                    className={increaseIcon}
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="gold"
                >
                    <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                </svg>

                <button
                    onClick={onDelete}
                    className="btn btn-sm btn-outline-danger d-flex align-items-center justify-content-center"
                >
                    <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>

                <button
                    onClick={onProp}
                    data-prop='increase'
                    className="btn btn-sm btn-outline-primary d-flex align-items-center justify-content-center"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <circle cx="8" cy="8" r="1" />
                        <circle cx="15" cy="9" r="1" />
                        <circle cx="10" cy="14" r="1" />
                        <circle cx="16" cy="15" r="1" />
                    </svg>
                </button>

               

            </div>

        </li>
    )
}