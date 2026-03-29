import { Component } from "react";

export const User = (props) =>  {

   
        const {name, salary, onDelete, increase, onProp, rise} = props
        let classNames = increase ? 'emp increase' : 'emp'
        let increaseIcon = rise ? 'block' : 'not'

        return (
            <li className={classNames}>
                <p className='emp-name' onClick={onProp} data-prop='rise'>{name}</p>
                <p className="emp-salary">{salary}$</p>
                <div className="icon">
                    <button onClick={onDelete}>
                        <svg className="trash" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round">

                            <g className="lid">
                                <polyline points="3 6 5 6 21 6" />
                                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </g>

                            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                            <path d="M10 11v6" />
                            <path d="M14 11v6" />
                        </svg>
                    </button>
                   
                        
                    <button onClick={onProp} data-prop='increase'>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" />
                            <circle cx="8" cy="8" r="1" />
                            <circle cx="15" cy="9" r="1" />
                            <circle cx="10" cy="14" r="1" />
                            <circle cx="16" cy="15" r="1" />
                        </svg>
                    </button>
                     <svg className={increaseIcon} width="24" height="24" viewBox="0 0 24 24" fill="gold" >
                            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                        </svg>
                </div>

            </li>
        )

    }