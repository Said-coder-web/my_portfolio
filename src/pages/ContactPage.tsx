import {faFacebook, faGithub} from "@fortawesome/free-brands-svg-icons";
import {
  faAt,
  faPhone,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import ContactForm from "../components/ContactForm";
import {useLanguage} from "../hooks/useLanguage";

type Contact = {
  id: number;
  icon: IconDefinition;
  title: string;
  info: string;
};

function ContactPage() {
  const {languageMood} = useLanguage();
  const contact: Contact[] = [
    {id: 1, icon: faAt, title: "Email", info: "sydm57866@gmail.com"},
    {id: 2, icon: faFacebook, title: "Facebook", info: "Muhamed Said"},
    {id: 3, icon: faGithub, title: "Github", info: "Said-web-coder"},
    {id: 4, icon: faPhone, title: "Phone/Whatsapp", info: "+20 115 574 9926"},
  ];

  return (
    <section className="contact p-5">
      <div className="title mb-5 text-(--text)">
        <h2 className="text-3xl font-semibold mb-2.5">
          {languageMood === "ar" ? "للتواصل معنا" : "Get in touch"}
        </h2>
        <p className="opacity-90 mb-2.5">
          {languageMood === "ar"
            ? "هل لديك مشروع في ذهنك أو ترغب في التعاون؟ لا تتردد في التواصل معنا!"
          : "Have a project in mind or want to collaborate? Feel free to reach out!"}
        </p>
      </div>
      <div className="content flex gap-y-10 gap-x-5 max-lg:flex-col">
        <ul className="flex-1/2 grid grid-cols-[repeat(2,1fr)] gap-2.5 max-sm:grid-cols-1">
          {contact.map((con) => (
            <li
              key={con.id}
              data-id={con.id}
              className="p-5 bg-(--bg-900) border border-(--bg-600)/40 rounded-xl flex flex-col items-center justify-center gap-2.5 max-sm:p-2.5">
              <FontAwesomeIcon
                icon={con.icon}
                className="text-3xl px-2.5 py-2.5 border border-(--bg-600)/40 rounded-xl max-sm:text-2xl"
              />
              <div className="info flex flex-col gap-1.25 text-center">
                <span className="text-(--text)/40 text-sm font-extralight">
                  {con.title}
                </span>
                <span
                  className="text-(--text)"
                  dir="ltr"
                >{con.info}</span>
              </div>
            </li>
          ))}
        </ul>

        <ContactForm />
      </div>
    </section>
  );
}

export default ContactPage;
