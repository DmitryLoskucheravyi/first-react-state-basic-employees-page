
export function Header({employees, increased}) {
    return (
        <>
            <div className="employees-n-container">
                <h1>Облік співробітників у компанії </h1>
                <p className="all-emp">Загальна кількість співробітників: {employees}</p>
                <p className="prem-emp">премію отримають: {increased} </p>
            </div>
        </>
    )
}