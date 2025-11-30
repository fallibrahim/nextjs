"use client";
import { useRouter } from "next/navigation";
export default function Contact() {
    const router = useRouter();

    const handleContactForm = () => {
        console.log("Formulaire de contact envoyé avec succès!");
      //  router.push("/");
        router.back();
    }
    return (
    <>
    <h1>Contact</h1>
    <button onClick={handleContactForm}>Valider le formulaire</button>
    </>
);
}