import Link from 'next/link';
export default function ProductList() {
  return (
    <div>
         <h1>Liste des Produits</h1>
         <Link href="/products/1">Produit 1</Link>
         <Link href="/products/2">Produit 2</Link>
         <Link href="/products/3">Produit 3</Link>
    </div>
  )
}