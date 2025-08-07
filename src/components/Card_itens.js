import style from '../styles/CardItens.module.css';
import Image from 'next/image';

export default function CardItens({ imagem, modelo, preco, descricao, avaliacao_star, avaliacao_numero }) {
    
    return (
        <div className={style.card}>
            <div className={style.cardContainer}>
                <div className={style.productImage}>
                    <Image 
                        src={imagem} 
                        alt={modelo} 
                        className={style.productImg}
                        width={200}
                        height={200}
                    />
                </div>
                <div className={style.productTitle}>{modelo}</div>
                <div className={style.productPrice}>{preco}</div>
                <div className={style.productDescription}>{descricao}</div>
                <div className={style.productRating}>
                    <span className={style.stars}>{'⭐'.repeat(avaliacao_star)}</span>
                    <span>({avaliacao_numero}) - {avaliacao_numero} avaliações</span>
                </div>
            </div>
        </div>
    );
}