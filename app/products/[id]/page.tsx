import { Metadata } from "next";

export const generateMetadata = async ({params}: {params : Promise <{ id : string }>}) : Promise<Metadata> => {
  const { id}  = await params
   return {
     title : `Produit numéro ${id}`,
   }
}
export default async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id }= await params;
  return (
    <div>
      <h1>Détails du Produit {id}</h1>
    </div>
  )
}