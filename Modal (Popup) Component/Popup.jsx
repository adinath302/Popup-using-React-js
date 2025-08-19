import React from 'react'
import { AnimatePresence, motion } from 'framer-motion';

const Popup = ({ SetActive }) => {
    return (
        <AnimatePresence mode='wait'>

            <motion.div className={`relative flex items-center justify-center h-[100vh] z-50`} onClick={() => SetActive(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration0: 0.3 }}
            >
                <div className=' bg-white border w-[400px] flex p-2 rounded-md'>
                    <div>Modal/popup Component</div>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ratione, tempore fuga tempora nam eveniet doloribus ab provident non fugit quibusdam repellendus modi assumenda?</p>
                    <div className='backdrop-blur-md'>
                        <button onClick={() => SetActive(false)}>❌</button>
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    )
}

export default Popup;