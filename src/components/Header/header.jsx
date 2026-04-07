import 'bootstrap/dist/css/bootstrap.min.css';
export function Header({employees, increased}) {
    return (
        <>
            <div className="employees-n-container bg-dark bg-gradient mb-2 text-white p-4 rounded shadow-sm mb-2">
                <h1 className="h3 mb-3 fw-semibold">
                    Облік співробітників у компанії
                </h1>

                <p className="all-emp mb-2 fs-5">
                    Загальна кількість співробітників: 
                    <span className="fw-bold ms-2">{employees}</span>
                </p>

                <p className="prem-emp mb-0 fs-5">
                    Премію отримають: 
                    <span className="fw-bold ms-2 text-warning">{increased}</span>
                </p>
            </div>
        </>
    )
}