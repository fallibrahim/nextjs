import { notFound } from "next/navigation";
export default async function ProductComment(
    { 
        params 
    }: {
         params: Promise<{ id: string, commentId: string }>
         }) {
            
  const { id, commentId } = await params;
  if(parseInt(id) > 50) {
         notFound();
  }
  return (
    <div>
      <h1>Commentaire {commentId} pour le Produit {id}</h1>
    </div>
  );
}