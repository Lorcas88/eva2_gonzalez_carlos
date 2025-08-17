import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const SocialMediaBar = ({ socialLinks, transparencyLinks }) => {
  return (
    <div className="md:block hidden h-social w-full bg-[#242424]">
      <div className="max-w-[1024px] mx-auto text-white px-6 flex justify-between items-center">
        <div className="flex">
          {socialLinks.map((item) => (
            <div
              key={item.name}
              className={`border-r border-gray-50 py-3 px-2 transition duration-300 ${item.className}`}
            >
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:underline"
                aria-label={item.name}
              >
                <FontAwesomeIcon icon={item.icon} />
              </a>
            </div>
          ))}
        </div>
        <div className="flex gap-4">
          {transparencyLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              className={`text-xs text-left hover:opacity-75 transition duration-300 ${link.className}`}
            >
              <div className="text-white">{link.label}</div>
              <div className="text-accent uppercase">{link.subLabel}</div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialMediaBar;
