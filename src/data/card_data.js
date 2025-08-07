

const produtos = [
        {
      "id": 1,
      "imagem": "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop&crop=center",
      "modelo": "iPhone 14 Pro Max",
      "preco": "R$ 8.999,00",
      "descricao": "iPhone 14 Pro Max com tela de 6,7 polegadas, câmera tripla de 48MP e chip A16 Bionic. Disponível em várias cores.",
      "avaliacao_star": 5,
      "avaliacao_numero": 4.8,
      "avaliacoes_total": 2847
    },
    {
      "id": 2,
      "imagem": "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=400&fit=crop&crop=center",
      "modelo": "Samsung Galaxy S23 Ultra",
      "preco": "R$ 7.499,00",
      "descricao": "Galaxy S23 Ultra com S Pen integrada, tela de 6,8 polegadas, câmera de 200MP e processador Snapdragon 8 Gen 2.",
      "avaliacao_star": 5,
      "avaliacao_numero": 4.7,
      "avaliacoes_total": 1923
    },
    {
      "id": 3,
      "imagem": "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=400&fit=crop&crop=center",
      "modelo": "Xiaomi 13 Pro",
      "preco": "R$ 3.999,00",
      "descricao": "Xiaomi 13 Pro com câmera Leica, tela AMOLED de 6,73 polegadas e processador Snapdragon 8 Gen 2.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.5,
      "avaliacoes_total": 856
    },
    {
      "id": 4,
      "imagem": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop&crop=center",
      "modelo": "Google Pixel 7 Pro",
      "preco": "R$ 4.299,00",
      "descricao": "Pixel 7 Pro com chip Google Tensor G2, câmera tripla com IA avançada e tela de 6,7 polegadas.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.4,
      "avaliacoes_total": 674
    },
    {
      "id": 5,
      "imagem": "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop&crop=center",
      "modelo": "OnePlus 11 5G",
      "preco": "R$ 3.699,00",
      "descricao": "OnePlus 11 com carregamento rápido de 100W, tela AMOLED de 6,7 polegadas e câmera Hasselblad.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.3,
      "avaliacoes_total": 523
    },
    {
      "id": 6,
      "imagem": "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop&crop=center",
      "modelo": "iPhone 13",
      "preco": "R$ 4.999,00",
      "descricao": "iPhone 13 com chip A15 Bionic, câmera dupla de 12MP e tela Super Retina XDR de 6,1 polegadas.",
      "avaliacao_star": 5,
      "avaliacao_numero": 4.6,
      "avaliacoes_total": 3421
    },
    {
      "id": 7,
      "imagem": "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop&crop=center",
      "modelo": "Samsung Galaxy A54 5G",
      "preco": "R$ 1.899,00",
      "descricao": "Galaxy A54 com tela Super AMOLED de 6,4 polegadas, câmera tripla de 50MP e bateria de 5000mAh.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.2,
      "avaliacoes_total": 1247
    },
    {
      "id": 8,
      "imagem": "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&h=400&fit=crop&crop=center",
      "modelo": "Motorola Edge 40 Pro",
      "preco": "R$ 2.999,00",
      "descricao": "Edge 40 Pro com tela curvada de 6,67 polegadas, carregamento sem fio de 125W e câmera de 50MP.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.1,
      "avaliacoes_total": 389
    },
    {
      "id": 9,
      "imagem": "https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop&crop=center",
      "modelo": "Realme GT 3",
      "preco": "R$ 2.299,00",
      "descricao": "Realme GT 3 com carregamento ultrarrápido de 240W, tela AMOLED de 6,74 polegadas e Snapdragon 8+ Gen 1.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.0,
      "avaliacoes_total": 267
    },
    {
      "id": 10,
      "imagem": "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400&h=400&fit=crop&crop=center",
      "modelo": "Nothing Phone (2)",
      "preco": "R$ 3.199,00",
      "descricao": "Nothing Phone (2) com design transparente único, luzes Glyph personalizáveis e câmera dupla de 50MP.",
      "avaliacao_star": 4,
      "avaliacao_numero": 3.9,
      "avaliacoes_total": 445
    },
    {
      "id": 11,
      "imagem": "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=400&h=400&fit=crop&crop=center",
      "modelo": "Xiaomi Redmi Note 12 Pro",
      "preco": "R$ 1.599,00",
      "descricao": "Redmi Note 12 Pro com câmera de 108MP, tela AMOLED de 6,67 polegadas e carregamento rápido de 67W.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.3,
      "avaliacoes_total": 1876
    },
    {
      "id": 12,
      "imagem": "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&h=400&fit=crop&crop=center",
      "modelo": "ASUS ROG Phone 7",
      "preco": "R$ 4.799,00",
      "descricao": "ROG Phone 7 para gamers com tela de 165Hz, sistema de resfriamento avançado e bateria de 6000mAh.",
      "avaliacao_star": 5,
      "avaliacao_numero": 4.7,
      "avaliacoes_total": 312
    },
    {
      "id": 13,
      "imagem": "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=400&h=400&fit=crop&crop=center",
      "modelo": "Sony Xperia 1 V",
      "preco": "R$ 6.999,00",
      "descricao": "Xperia 1 V com tela 4K HDR OLED de 6,5 polegadas, câmera com tecnologia Alpha e áudio de alta resolução.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.2,
      "avaliacoes_total": 189
    },
    {
      "id": 14,
      "imagem": "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7?w=400&h=400&fit=crop&crop=center",
      "modelo": "Honor Magic 5 Pro",
      "preco": "R$ 3.799,00",
      "descricao": "Magic 5 Pro com câmera periscópica, tela curvada de 6,81 polegadas e carregamento sem fio de 50W.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.1,
      "avaliacoes_total": 234
    },
    {
      "id": 15,
      "imagem": "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&h=400&fit=crop&crop=center",
      "modelo": "Vivo X90 Pro",
      "preco": "R$ 4.199,00",
      "descricao": "X90 Pro com câmera ZEISS, tela AMOLED de 6,78 polegadas e processador MediaTek Dimensity 9200.",
      "avaliacao_star": 4,
      "avaliacao_numero": 4.0,
      "avaliacoes_total": 156
    }
];

export default produtos;