import style from '../styles/CardItens.module.css';

export default function CardItens() {
    return (
        <div className={style.card}>
            <div className={style.cardContainer}>
                <div className={style.productImage}>📱 Xiaomi</div>
                <div className={style.productTitle}>Xiaomi 13 Pro 256GB Leica</div>
                <div className={style.productPrice}>R$ 3.999,00</div>
                <div className={style.productDescription}>
                    Smartphone premium com câmeras Leica, carregamento ultra-rápido 120W e tela AMOLED.
                </div>
                <div className={style.productRating}>
                    <span className={style.stars}>⭐⭐⭐⭐⭐</span>
                    <span>(4.5) - 654 avaliações</span>
                </div>
            </div>
        </div>
    );
}