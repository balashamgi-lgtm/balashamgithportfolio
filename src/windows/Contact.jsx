import { WindowControls } from "#components";
import { socials } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";

const Contact = () => {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div id="window-header">
        <WindowControls target="contact" />
        <h2>Contact Me</h2>
      </div>

      <div className="contact-content p-5 space-y-5">
        <img
          src="/images/about4.png"
          alt="Portrait of Bala Shamgith"
          className="w-20 rounded-full"
        />
        <h3>Let's Connect</h3>
        <p>Got an idea? A bug to squash? Or just wanna talk tech? I'm in.</p>
        <a
          href="mailto:balashamgi@gmail.com"
          style={{
            marginTop: "1rem",
            display: "inline-block",
          }}
        >
          <p>balashamgi@gmail.com</p>
        </a>

        <ul className="social-cards-grid">
          {socials.map(({ id, bg, link, icon, text }) => (
            <li key={id}>
              <a
                href={link}
                target="_blank"x
                rel="noopener noreferrer"
                title={text}
              >
                <div
                  className="social-icon-wrapper"
                  style={{ backgroundColor: bg }}
                >
                  <img src={icon} alt={text} className="size-6" />
                </div>
                <span className="social-text">{text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const ContactWindow = WindowWrapper(Contact, "contact");

export default ContactWindow;
