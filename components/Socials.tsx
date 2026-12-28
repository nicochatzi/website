import { GitHub, Linkedin } from "react-feather";
import siteConfig from "@/data/siteConfig";

const iconProps = { className: "w-4 h-4" };

const SOCIAL_ICONS: { [key: string]: React.ReactNode } = {
  github: <GitHub {...iconProps} />,
  linkedin: <Linkedin {...iconProps} />,
};

const Socials: React.FC = () => (
  <div className="mt-auto py-12">
    {siteConfig.social ? (
      <ul className="flex justify-center space-x-4">
        {Object.entries(siteConfig.social).map(([key, href]) => {
          return (
            <li key={key}>
              <a
                href={href}
                className="grid size-11 place-items-center text-muted hover:text-action"
                title={key}
              >
                {SOCIAL_ICONS[key]}
              </a>
            </li>
          );
        })}
      </ul>
    ) : null}
  </div>
);

export default Socials;
