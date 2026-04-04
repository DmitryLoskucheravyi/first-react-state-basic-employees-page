import 'bootstrap/dist/css/bootstrap.min.css';
import { User } from "./user"

export function UserInfo({ data, onDelete, onProp }) {
    const elements = data.map((object) => {
        const { id, ...itemProps } = object
        return (
            <User
                key={id}
                onDelete={() => { onDelete(id) }}
                onProp={(e) => { onProp(id, e.currentTarget.getAttribute('data-prop')) }}
                {...itemProps}
            />
        )
    })

    return (
        <>
            <ul className="emloyees tab1 list-group shadow-sm rounded overflow-hidden">
                {elements}
            </ul>
        </>
    )
}