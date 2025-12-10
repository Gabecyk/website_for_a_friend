import React, { useState } from 'react'
import styles from './pageOne.module.css'
import Arrows from '../../component/arrows/Arrows'
import { useNavigate } from 'react-router-dom'
import img1 from '../../assets/f1.jpg';
import img2 from '../../assets/f2.jpg';
import img3 from '../../assets/f3.jpg';
import img5 from '../../assets/f5.jpg';
import img6 from '../../assets/f6.jpg';

function PageOne() {

    const navigate = useNavigate();

    const textos = [
        "Oi minha rosa... sei que não fui tão criativo assim nas últimas tentativas, mas dessa vez entregarei tudo o que tenho de mim como prometi... e inovando ao meu limite!",
        "Li o pequeno príncipe, e não pude deixar de me identificar com tantas coisas, principalmente no fato de que saber que a minha rosa está por ai em algum lugar, me deixa feliz, já faz um tempo que não conversamos e eu verdadeiramente espero que esteja bem...",
        "Preparei algumas coisas para a quarta feira que combinamos, e me perdoe por te fazer esperar, mas a surpresa era meio grande, a propósito, eu espero que goste muito! Pensei e preparei tudo com muito carinho e dedicação, somente para você!",
        "Mas, preciso da sua confirmação com algo, na quarta feira, as 17:00, estarei aguardando no mesmo lugar em que tentei entregar o sapato para podermos sair para um lugar um tanto quanto bem legal e interessante!",
        "A propósito, não se preocupe tanto quanto as roupas, pode ficar a vontade! vou estar usando uma calça preta, camisa social azul (afinal, preciso estar bonito se quiser reconquistar o amor da minha vida, não é!?)"
    ];

    const imagens = [
        img1, 
        img2, 
        img3, 
        img5, 
        img6 
    ];

    const [index, setIndex] = useState(0);

    const handleRight = () => {
        if (index < textos.length - 1) {
            setIndex(index + 1);
        } else {
            navigate('/endPage'); 
        }
    };

    const handleLeft = () => {
        if (index > 0) {
            setIndex(index - 1);
        }
    };

    const currentImageUrl = imagens[index];

    return (
        <div className={styles.container}>
            <div className={styles.containerInside}>
                {/* Aplique o estilo dinâmico usando a URL da imagem atual */}
                <div 
                    className={styles.photo}
                    style={{ backgroundImage: `url(${currentImageUrl})` }}
                >
                    <div className={styles.text}>
                        {textos[index]}
                    </div>
                </div>

                <div className={styles.component}>
                    <Arrows onLeft={handleLeft} onRight={handleRight} />
                </div>
            </div>
        </div>
    )
}

export default PageOne
