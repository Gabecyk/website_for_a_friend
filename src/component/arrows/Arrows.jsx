import React from 'react'
import { FaArrowCircleLeft, FaArrowCircleRight } from "react-icons/fa";
import styles from './Arrows.module.css'

function Arrows({ onLeft, onRight }) {
  return (
    <div className={styles.arrows}>
        <FaArrowCircleLeft 
            className={styles.arrowicon} 
            onClick={onLeft}
        />
        
        <FaArrowCircleRight 
            className={styles.arrowicon} 
            onClick={onRight}
        />
    </div>
  )
}

export default Arrows