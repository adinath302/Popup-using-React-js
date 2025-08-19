import { useScroll } from 'framer-motion'
import React, { useState } from 'react'
import Popup from './Popup';

const PopupComponent = () => {

    const [Active, SetActive] = useState(false);
    console.log(Active);

    return (
        <div className={`bg-green-200`}>
            <button className='p-2 border-1 rounded' onClick={() => SetActive(true)}>OK</button>

            {Active && (
                <div className=''>
                    <div
                        className='absolute inset-0 bg-black/40 backdrop-blur-md'
                        onClick={() => SetActive(false)}
                    ></div>

                    < Popup SetActive={SetActive} />
                </div>
            )
            }

        </div>
    )
}

export default PopupComponent;