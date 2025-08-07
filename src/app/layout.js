import React from "react";
import Header from "../components/Header"
import { Roboto } from "next/font/google";
import produtos from "../data/card_data";
import "./globals.css";

const font = Roboto ({
  variable: "--font",
  subsets: ["latin"],
});

export const metadata = {
    title: "Lojão 25",
    icons: {
    icon: "/icons/favicon.ico",
  },
    description: "Projeto pra mostrar tudo que eu sei",

};

export default function RootLayout({ children }) {
    return (
        <html>
            <div className="header-container">
              <Header totalProdutos={produtos.length} />
            </div>
            <body className={font.variable}>{children}</body>
        </html>
    );
}
