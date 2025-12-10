import React, { useEffect, useState } from 'react'
import styles from './pageTwo.module.css'
import img7 from '../../assets/f7.jpg';

function PageTwo() {

  const [timeLeft, setTimeLeft] = useState("");

  // Horário alvo (mude aqui)
  const targetHour = 41;
  const targetMinute = 10;
  const targetSecond = 0;

  useEffect(() => {
    const interval = setInterval(() => {

      const now = new Date();
      const target = new Date();

      target.setHours(targetHour);
      target.setMinutes(targetMinute);
      target.setSeconds(targetSecond);

      const diff = target - now;

      // Acabou o tempo
      if (diff <= 0) {
        setTimeLeft("00:00:00");
        clearInterval(interval);

        alert("Acabou o tempo!"); 
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const formatted =
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`;

      setTimeLeft(formatted);

    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={styles.container}>
      <div>
        <h1>Horas até Quarta ás 17:00</h1>
      </div>
      <div className={styles.hour}>
        {timeLeft}
      </div>
      <div 
        className={styles.img}
        style={{ backgroundImage: `url(${img7})` }}
      >
        <div>
          <p>Espero que tenha gostado do convite, e o timer irá te conduzir até o momento em que você deve me encontrar, muito obrigado pela sua atenção minha Rosa, espero que goste muito de tudo, e aproveite bastante...</p>
        </div>
      </div>
    </div>
  );
}

export default PageTwo;
