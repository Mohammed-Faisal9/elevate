import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";
import InnerHero from "../components/InnerHero";

export default function Contact() {
  return (
    <div>
        <InnerHero 
            badge="Get In Touch"
            title="Let's Start a"
            gradientText="Conversation"
            description="Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible."
            image="/contact.jpg"
        />
        <ContactInfo />
        <ContactForm />
    </div>
  )
}
